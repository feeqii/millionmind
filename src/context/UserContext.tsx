import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface Trade {
  id: string;
  symbol: string;
  type: 'buy' | 'sell';
  shares: number;
  price: number;
  total: number;
  timestamp: Date;
}

interface Portfolio {
  balance: number;
  totalValue: number;
  stocks: { [symbol: string]: { shares: number; avgPrice: number } };
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

interface UserState {
  name: string;
  hasCompletedLesson: boolean;
  isInRoom: boolean;
  roomCode: string;
  portfolio: Portfolio;
  trades: Trade[];
  achievements: Achievement[];
  streak: number;
}

interface UserContextType {
  user: UserState;
  updateUser: (updates: Partial<UserState>) => void;
  addTrade: (trade: Omit<Trade, 'id' | 'timestamp'>) => void;
  unlockAchievement: (achievementId: string) => void;
  resetUser: () => void;
}

const defaultUser: UserState = {
  name: '',
  hasCompletedLesson: false,
  isInRoom: false,
  roomCode: '',
  portfolio: {
    balance: 0,
    totalValue: 0,
    stocks: {},
  },
  trades: [],
  achievements: [
    {
      id: 'first-lesson',
      title: 'Scholar',
      description: 'Complete your first lesson!',
      icon: '🎓',
      unlocked: false,
    },
    {
      id: 'first-trade',
      title: 'First Investor',
      description: 'Make your first trade!',
      icon: '📈',
      unlocked: false,
    },
    {
      id: 'profit-maker',
      title: 'Profit Maker',
      description: 'Make a profitable trade!',
      icon: '💰',
      unlocked: false,
    },
    {
      id: 'diversified',
      title: 'Diversified',
      description: 'Own 3 different stocks!',
      icon: '🌟',
      unlocked: false,
    },
  ],
  streak: 0,
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserState>(() => {
    const saved = localStorage.getItem('millionmind-user');
    return saved ? JSON.parse(saved) : defaultUser;
  });

  useEffect(() => {
    localStorage.setItem('millionmind-user', JSON.stringify(user));
  }, [user]);

  const updateUser = (updates: Partial<UserState>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const addTrade = (trade: Omit<Trade, 'id' | 'timestamp'>) => {
    const newTrade: Trade = {
      ...trade,
      id: Date.now().toString(),
      timestamp: new Date(),
    };

    setUser(prev => {
      const updatedStocks = { ...prev.portfolio.stocks };
      
      if (trade.type === 'buy') {
        if (updatedStocks[trade.symbol]) {
          const currentShares = updatedStocks[trade.symbol].shares;
          const currentAvg = updatedStocks[trade.symbol].avgPrice;
          const newShares = currentShares + trade.shares;
          const newAvg = ((currentShares * currentAvg) + (trade.shares * trade.price)) / newShares;
          updatedStocks[trade.symbol] = { shares: newShares, avgPrice: newAvg };
        } else {
          updatedStocks[trade.symbol] = { shares: trade.shares, avgPrice: trade.price };
        }
      } else {
        if (updatedStocks[trade.symbol]) {
          updatedStocks[trade.symbol].shares -= trade.shares;
          if (updatedStocks[trade.symbol].shares <= 0) {
            delete updatedStocks[trade.symbol];
          }
        }
      }

      const newBalance = trade.type === 'buy' 
        ? prev.portfolio.balance - trade.total
        : prev.portfolio.balance + trade.total;

      return {
        ...prev,
        portfolio: {
          ...prev.portfolio,
          balance: newBalance,
          stocks: updatedStocks,
        },
        trades: [newTrade, ...prev.trades],
      };
    });
  };

  const unlockAchievement = (achievementId: string) => {
    setUser(prev => ({
      ...prev,
      achievements: prev.achievements.map(achievement =>
        achievement.id === achievementId
          ? { ...achievement, unlocked: true, unlockedAt: new Date() }
          : achievement
      ),
    }));
  };

  const resetUser = () => {
    setUser(defaultUser);
    localStorage.removeItem('millionmind-user');
  };

  return (
    <UserContext.Provider value={{ user, updateUser, addTrade, unlockAchievement, resetUser }}>
      {children}
    </UserContext.Provider>
  );
};
