# MillionMind - Educational Stock Market Simulator 🧠💰

An interactive web application that teaches kids about investing through gamification and real-time stock market simulation.

## 🚀 Features

### ✅ **Core MVP Features Implemented:**

#### 📚 **Educational Flow**
- **Welcome Screen**: Beautiful onboarding with name input
- **Interactive Lessons**: 3 engaging lessons about stocks, market dynamics, and investing principles
- **Achievement System**: Unlock badges and track progress

#### 🏫 **Classroom Management**
- **Room Creation**: Teachers can create classrooms with 6-digit codes
- **Room Joining**: Students join with simple codes (Kahoot-style)
- **Solo Practice**: Individual learning mode available

#### 💹 **Trading Simulator**
- **$10,000 Starting Balance**: Unlocked after completing lessons
- **Real-time Price Updates**: Mock realistic stock price movements every 5 seconds
- **10 Popular Stocks**: Apple, Tesla, Google, Microsoft, Amazon, Meta, Netflix, Disney, Nike, McDonald's
- **Buy/Sell Interface**: Intuitive trading modal with validation
- **Portfolio Tracking**: Real-time balance, holdings, and performance

#### 🎮 **Gamification**
- **Achievement Badges**: First Lesson, First Trade, Profit Maker, Diversified
- **Progress Tracking**: Visual progress bars and statistics
- **Leaderboard**: Class rankings with mock data (8 students)
- **Celebration Animations**: Kid-friendly UI with emojis and colors

#### 📊 **Advanced Features**
- **Portfolio Dashboard**: Holdings overview, recent trades, gain/loss tracking
- **Stock Market View**: Search, real-time prices, trend indicators
- **Mobile Responsive**: Works perfectly on phones and tablets
- **Local Storage**: Data persistence between sessions

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **Icons**: Lucide React
- **Charts**: Recharts (ready for implementation)
- **State Management**: React Context + Local Storage

## 📋 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd /Users/feeq/Desktop/millionmind
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`
   - The app will automatically reload when you make changes

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

### Deployment Options

- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions for automatic deployment

## 🎯 User Flow Demo

### 1. **Welcome** (`/`)
- Enter your name
- See feature overview
- Start learning journey

### 2. **Lesson** (`/lesson`)
- 3 interactive lessons about investing
- Multiple choice questions with explanations
- Unlock $10,000 virtual money upon completion

### 3. **Room Setup** (`/room`)
- **Create Room**: Become a teacher, get room code
- **Join Room**: Enter 6-digit code to join class
- **Solo Mode**: Practice alone

### 4. **Trading Simulator** (`/simulator`)
- **Portfolio Tab**: View holdings, recent trades, performance
- **Stocks Tab**: Browse and trade 10 popular stocks
- **Achievements Tab**: Track progress and unlocked badges
- **Leaderboard Tab**: See class rankings and statistics

## 🎨 Design Highlights

- **Kid-Friendly**: Bright colors, large buttons, emojis, animations
- **Modern UI**: Gradient backgrounds, rounded corners, smooth transitions
- **Mobile-First**: Responsive design that works on all devices
- **Accessibility**: Clear typography, good contrast, intuitive navigation

## 📈 Mock Data Features

- **Real-time Stock Prices**: Simulated price movements every 5 seconds
- **Class Leaderboard**: 8 mock students with realistic portfolios
- **Achievement System**: 4 main achievements + 3 "coming soon"
- **Trade History**: Persistent local storage of all trades

## 🔄 Future Enhancements

- **Real Stock API**: Integration with Alpha Vantage or Yahoo Finance
- **Backend**: User authentication and data persistence
- **More Lessons**: Extended curriculum with videos and quizzes
- **Social Features**: Chat, comments, student-to-student interaction
- **Advanced Analytics**: Detailed performance charts and insights
- **Teacher Dashboard**: Class management, progress tracking, custom lessons

## 🎉 Demo Highlights

This MVP demonstrates:
- ✅ Complete user flow from onboarding to trading
- ✅ Beautiful, engaging UI designed for children
- ✅ Functional trading with realistic stock data
- ✅ Gamification elements that encourage learning
- ✅ Classroom/teacher functionality
- ✅ Mobile-responsive design
- ✅ Professional code architecture
- ✅ Ready for production deployment

Perfect for impressing clients with a working demo that showcases both technical capability and understanding of the educational market! 🎯

---

**Built with ❤️ for teaching kids about financial literacy through interactive learning.**