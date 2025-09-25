import { motion } from 'framer-motion'
import { useUser } from '@/context/UserContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TrendingUp, DollarSign, BarChart3, Award, Users } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

const TradingSimulator = () => {
  const { user } = useUser()

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card variant="elevated">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Welcome back, {user.name}! 👋
                  </h1>
                  <p className="text-muted-foreground">
                    {user.roomCode !== 'SOLO' 
                      ? `Room: ${user.roomCode} • Ready to trade and learn!`
                      : 'Practice mode • Learn at your own pace!'
                    }
                  </p>
                </div>
                
                <div className="mt-4 lg:mt-0 lg:text-right">
                  <div className="text-3xl font-bold text-foreground">
                    {formatCurrency(user.portfolio.totalValue || 10000)}
                  </div>
                  <div className="flex items-center lg:justify-end text-green-600">
                    <TrendingUp className="w-5 h-5 mr-1" />
                    <span className="font-semibold">$0 (0.00%)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="portfolio" className="w-full">
            <TabsList variant="pills" className="grid w-full grid-cols-4 h-14">
              <TabsTrigger value="portfolio" className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Portfolio</span>
              </TabsTrigger>
              <TabsTrigger value="stocks" className="flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Stocks</span>
              </TabsTrigger>
              <TabsTrigger value="achievements" className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Achievements</span>
              </TabsTrigger>
              <TabsTrigger value="leaderboard" className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Leaderboard</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="portfolio" className="mt-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                <Card variant="gradient" className="text-center">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-center">
                      <DollarSign className="w-6 h-6 mr-2" />
                      Cash Balance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-white">
                      {formatCurrency(user.portfolio.balance || 10000)}
                    </div>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
                      Stock Value
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">
                      {formatCurrency(0)}
                    </div>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 mr-2 text-purple-600" />
                      Total Value
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">
                      {formatCurrency(user.portfolio.totalValue || 10000)}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <Card variant="elevated" className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    📊 Your Holdings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">📈</div>
                    <h3 className="text-xl font-semibold text-muted-foreground mb-2">No stocks yet!</h3>
                    <p className="text-muted-foreground">Go to the Stocks tab to start buying your first stocks!</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="stocks" className="mt-6">
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    📈 Stock Market
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🔨</div>
                    <h3 className="text-xl font-semibold text-muted-foreground mb-2">Coming Soon!</h3>
                    <p className="text-muted-foreground">Stock trading features will be available in the next update.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements" className="mt-6">
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    🏆 Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {user.achievements.map((achievement) => (
                      <Card key={achievement.id} className={`p-4 ${achievement.unlocked ? 'border-green-500 bg-green-50' : 'opacity-50'}`}>
                        <div className="flex items-center">
                          <div className="text-3xl mr-3">{achievement.icon}</div>
                          <div>
                            <h4 className="font-semibold">{achievement.title}</h4>
                            <p className="text-sm text-muted-foreground">{achievement.description}</p>
                            {achievement.unlocked && (
                              <Badge variant="success" className="mt-1">Unlocked!</Badge>
                            )}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="leaderboard" className="mt-6">
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    🏆 Class Leaderboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">👥</div>
                    <h3 className="text-xl font-semibold text-muted-foreground mb-2">Leaderboard Coming Soon!</h3>
                    <p className="text-muted-foreground">
                      {user.roomCode !== 'SOLO' 
                        ? `Compete with students in room ${user.roomCode}!`
                        : 'Join a classroom to see the leaderboard!'
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}

export default TradingSimulator
