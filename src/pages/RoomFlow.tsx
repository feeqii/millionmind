import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useUser } from '@/context/UserContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Users, Plus, Hash, ArrowRight, School, Trophy, Target, Clock } from 'lucide-react'
import { generateRoomCode } from '@/lib/utils'

const RoomFlow = () => {
  const navigate = useNavigate()
  const { updateUser } = useUser()
  const [mode, setMode] = useState<'choose' | 'create' | 'join'>('choose')
  const [roomCode, setRoomCode] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  const handleCreateRoom = async () => {
    setIsCreating(true)
    const newRoomCode = generateRoomCode()
    
    // Simulate room creation delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    updateUser({ isInRoom: true, roomCode: newRoomCode })
    setIsCreating(false)
    navigate('/simulator')
  }

  const handleJoinRoom = () => {
    if (roomCode.length === 6) {
      updateUser({ isInRoom: true, roomCode: roomCode.toUpperCase() })
      navigate('/simulator')
    }
  }

  const handleSkip = () => {
    updateUser({ isInRoom: true, roomCode: 'SOLO' })
    navigate('/simulator')
  }

  if (mode === 'choose') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          <Card variant="elevated">
            <CardHeader className="text-center">
              <motion.div
                className="text-6xl mb-4"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🏫
              </motion.div>
              <CardTitle className="text-3xl font-bold">
                Join a Classroom
              </CardTitle>
              <p className="text-muted-foreground mt-2">
                Connect with your teacher and classmates, or practice on your own!
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              <Button
                onClick={() => setMode('create')}
                variant="gradient"
                size="lg"
                className="w-full"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create New Room
              </Button>

              <Button
                onClick={() => setMode('join')}
                variant="outline"
                size="lg"
                className="w-full border-2 hover:border-primary"
              >
                <Hash className="w-5 h-5 mr-2" />
                Join Existing Room
              </Button>

              <button
                onClick={handleSkip}
                className="w-full text-muted-foreground hover:text-foreground py-2 transition-colors text-sm"
              >
                Skip for now - Practice alone
              </button>

              {/* Success Badge */}
              <Card variant="gradient" className="p-4 text-center">
                <Badge variant="celebration" className="mb-3">
                  🎉 Congratulations!
                </Badge>
                <h3 className="font-semibold text-white mb-2">Lesson Complete!</h3>
                <p className="text-white/90 text-sm">
                  You earned <span className="font-bold">$10,000</span> in virtual money to start trading!
                </p>
              </Card>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  if (mode === 'create') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          <Card variant="elevated">
            <CardHeader className="text-center">
              <motion.div
                className="text-6xl mb-4"
                animate={isCreating ? { rotate: 360 } : { scale: [1, 1.1, 1] }}
                transition={isCreating ? { duration: 1, repeat: Infinity, ease: "linear" } : { duration: 2, repeat: Infinity }}
              >
                {isCreating ? '⏳' : '🎯'}
              </motion.div>
              <CardTitle className="text-3xl font-bold">
                {isCreating ? 'Creating Room...' : 'Create Room'}
              </CardTitle>
              <p className="text-muted-foreground mt-2">
                {isCreating 
                  ? 'Setting up your classroom...' 
                  : 'You\'ll be the teacher! Students can join with your room code.'
                }
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              <AnimatePresence mode="wait">
                {isCreating ? (
                  <motion.div
                    key="creating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 text-center"
                  >
                    <div className="flex justify-center space-x-1">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-primary rounded-full"
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground">This will only take a moment...</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <Card className="p-4 space-y-3">
                      <h3 className="font-semibold text-primary flex items-center">
                        <School className="w-5 h-5 mr-2" />
                        As a teacher, you can:
                      </h3>
                      <div className="grid grid-cols-1 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-2 text-blue-500" />
                          See all student portfolios
                        </div>
                        <div className="flex items-center">
                          <Trophy className="w-4 h-4 mr-2 text-yellow-500" />
                          View the class leaderboard
                        </div>
                        <div className="flex items-center">
                          <Target className="w-4 h-4 mr-2 text-green-500" />
                          Track student progress
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-2 text-purple-500" />
                          Make learning fun and competitive
                        </div>
                      </div>
                    </Card>

                    <Button
                      onClick={handleCreateRoom}
                      variant="success"
                      size="xl"
                      className="w-full"
                    >
                      Create My Classroom! 🚀
                    </Button>

                    <button
                      onClick={() => setMode('choose')}
                      className="w-full text-muted-foreground hover:text-foreground py-2 transition-colors text-sm"
                    >
                      ← Back
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  if (mode === 'join') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          <Card variant="elevated">
            <CardHeader className="text-center">
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotateY: [0, 180, 360] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🔑
              </motion.div>
              <CardTitle className="text-3xl font-bold">
                Join Room
              </CardTitle>
              <p className="text-muted-foreground mt-2">
                Enter the 6-character room code from your teacher
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="roomCode" className="block text-sm font-semibold mb-2">
                    Room Code
                  </label>
                  <Input
                    id="roomCode"
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                    placeholder="ABC123"
                    maxLength={6}
                    className="text-center text-xl font-mono tracking-widest"
                    onKeyPress={(e) => e.key === 'Enter' && roomCode.length === 6 && handleJoinRoom()}
                  />
                  <p className="text-xs text-muted-foreground mt-1 text-center">
                    Enter any 6 characters for this demo
                  </p>
                </div>

                <Button
                  onClick={handleJoinRoom}
                  disabled={roomCode.length !== 6}
                  variant="gradient"
                  size="xl"
                  className="w-full"
                >
                  Join Room
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>

                <button
                  onClick={() => setMode('choose')}
                  className="w-full text-muted-foreground hover:text-foreground py-2 transition-colors text-sm"
                >
                  ← Back
                </button>
              </div>

              <Card className="p-4 border-l-4 border-l-yellow-500 bg-yellow-50">
                <h3 className="font-semibold text-yellow-800 flex items-center mb-2">
                  <Hash className="w-5 h-5 mr-2" />
                  Tip
                </h3>
                <p className="text-sm text-yellow-700">
                  Ask your teacher for the room code. It's usually displayed on the classroom screen!
                </p>
              </Card>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return null
}

export default RoomFlow
