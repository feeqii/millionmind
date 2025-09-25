import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUser } from '@/context/UserContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Sparkles, BookOpen, TrendingUp, Award, Users } from 'lucide-react'

const Welcome = () => {
  const navigate = useNavigate()
  const { user, updateUser } = useUser()
  const [name, setName] = useState(user.name || '')

  const handleStart = () => {
    if (name.trim()) {
      updateUser({ name: name.trim() })
      navigate('/lesson')
    }
  }

  const features = [
    { icon: <BookOpen className="w-5 h-5" />, text: "How the stock market works" },
    { icon: <TrendingUp className="w-5 h-5" />, text: "Smart investing strategies" },
    { icon: <Users className="w-5 h-5" />, text: "Practice with virtual money" },
    { icon: <Award className="w-5 h-5" />, text: "Earn achievements and badges" }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card variant="elevated" className="overflow-hidden">
          <CardHeader className="text-center pb-8">
            <motion.div
              className="text-6xl mb-4 inline-block"
              animate={{ 
                rotate: [0, -10, 10, -10, 0],
                scale: [1, 1.1, 1, 1.1, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                repeatDelay: 3 
              }}
            >
              🧠💰
            </motion.div>
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              MillionMind
            </CardTitle>
            <p className="text-lg text-muted-foreground mt-2">
              Learn investing the fun way!
            </p>
            <Badge variant="gradient" className="mt-4 inline-flex items-center">
              <Sparkles className="w-4 h-4 mr-1" />
              Interactive Learning Platform
            </Badge>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  What's your name?
                </label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="text-lg"
                  onKeyPress={(e) => e.key === 'Enter' && handleStart()}
                />
              </div>

              <Button
                onClick={handleStart}
                disabled={!name.trim()}
                variant="gradient"
                size="xl"
                className="w-full"
              >
                Start Your Journey! 🚀
              </Button>
            </div>

            <Card variant="glass" className="p-4 space-y-3">
              <h3 className="font-semibold text-center text-white flex items-center justify-center">
                <BookOpen className="w-5 h-5 mr-2" />
                What you'll learn:
              </h3>
              <div className="space-y-2">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="flex items-center text-white/90 text-sm"
                  >
                    {feature.icon}
                    <span className="ml-2">{feature.text}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </CardContent>
        </Card>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-6"
        >
          <p className="text-white/80 text-sm">
            Join thousands of students learning smart investing! 🌟
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Welcome
