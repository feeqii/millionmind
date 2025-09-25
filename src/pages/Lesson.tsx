import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useUser } from '@/context/UserContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, ArrowRight, Lightbulb, BookOpen, DollarSign, TrendingUp } from 'lucide-react'
import { confetti } from '@/lib/utils'

const lessonContent = [
  {
    id: 1,
    title: "What is a Stock?",
    icon: <BookOpen className="w-8 h-8" />,
    content: "A stock is like owning a tiny piece of a company! When you buy Apple stock, you own a small part of Apple. If Apple does well, your stock value goes up! 📈",
    question: "What happens when a company does well?",
    options: [
      "Stock price goes down",
      "Stock price goes up", 
      "Nothing happens",
      "The company disappears"
    ],
    correct: 1,
    explanation: "Correct! When a company does well and makes money, more people want to buy their stock, which makes the price go up!"
  },
  {
    id: 2,
    title: "Why Do Stock Prices Change?",
    icon: <TrendingUp className="w-8 h-8" />,
    content: "Stock prices change because of supply and demand! If lots of people want to buy a stock (high demand), the price goes up. If people want to sell (high supply), the price goes down. It's like trading cards! ⚖️",
    question: "If everyone wants to buy Tesla stock, what happens to its price?",
    options: [
      "Price stays the same",
      "Price goes down", 
      "Price goes up",
      "Tesla stops making cars"
    ],
    correct: 2,
    explanation: "Exactly! High demand (everyone wanting to buy) pushes the price up!"
  },
  {
    id: 3,
    title: "Smart Investing Tips",
    icon: <Lightbulb className="w-8 h-8" />,
    content: "The best investors follow these rules: 1) Don't put all your money in one stock (diversify!) 2) Think long-term 3) Only invest money you can afford to lose 4) Do your research! 🧠",
    question: "What does 'diversify' mean?",
    options: [
      "Buy only one stock",
      "Sell all your stocks",
      "Buy different types of stocks", 
      "Never buy stocks"
    ],
    correct: 2,
    explanation: "Perfect! Diversifying means spreading your money across different stocks so if one goes down, you don't lose everything!"
  }
]

const Lesson = () => {
  const navigate = useNavigate()
  const { user, updateUser, unlockAchievement } = useUser()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)

  const currentLesson = lessonContent[currentSlide]
  const isLastSlide = currentSlide === lessonContent.length - 1
  const progress = ((currentSlide + 1) / lessonContent.length) * 100

  const handleAnswerSelect = (optionIndex: number) => {
    if (showExplanation) return
    
    setSelectedAnswer(optionIndex)
    setShowExplanation(true)
    
    if (optionIndex === currentLesson.correct) {
      setScore(prev => prev + 1)
    }
  }

  const handleNext = () => {
    if (isLastSlide) {
      // Complete lesson
      updateUser({ 
        hasCompletedLesson: true,
        portfolio: { 
          ...user.portfolio, 
          balance: 10000,
          totalValue: 10000 
        }
      })
      unlockAchievement('first-lesson')
      confetti()
      navigate('/room')
    } else {
      setCurrentSlide(prev => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl"
      >
        <Card variant="elevated" className="overflow-hidden">
          {/* Progress Header */}
          <div className="p-6 pb-2">
            <div className="flex items-center justify-between mb-4">
              <Badge variant="outline" className="text-sm">
                Lesson {currentSlide + 1} of {lessonContent.length}
              </Badge>
              <Badge variant="success" className="text-sm">
                Score: {score}/{lessonContent.length}
              </Badge>
            </div>
            <Progress value={progress} variant="gradient" className="h-2" />
          </div>

          <CardHeader className="text-center pb-6">
            <motion.div
              key={currentSlide}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex justify-center mb-4 text-primary"
            >
              {currentLesson.icon}
            </motion.div>
            <CardTitle className="text-2xl font-bold">
              {currentLesson.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <Card variant="glass" className="p-6">
                  <p className="text-lg text-white leading-relaxed">
                    {currentLesson.content}
                  </p>
                </Card>

                {/* Question */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold flex items-center">
                    <span className="text-2xl mr-2">🤔</span>
                    {currentLesson.question}
                  </h3>
                  
                  <div className="grid gap-3">
                    {currentLesson.options.map((option, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={showExplanation}
                        className={`p-4 text-left rounded-xl border-2 transition-all duration-200 ${
                          selectedAnswer === null
                            ? 'border-border hover:border-primary/50 hover:bg-accent/50'
                            : selectedAnswer === index
                              ? index === currentLesson.correct
                                ? 'border-green-500 bg-green-50 text-green-800'
                                : 'border-red-500 bg-red-50 text-red-800'
                              : index === currentLesson.correct && showExplanation
                                ? 'border-green-500 bg-green-50 text-green-800'
                                : 'border-border bg-muted/50'
                        }`}
                      >
                        <div className="flex items-center">
                          <span className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center mr-3 text-sm font-semibold">
                            {String.fromCharCode(65 + index)}
                          </span>
                          {option}
                          {showExplanation && index === currentLesson.correct && (
                            <CheckCircle className="w-5 h-5 ml-auto text-green-600" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Explanation */}
                  <AnimatePresence>
                    {showExplanation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <Card className="p-4 border-l-4 border-l-yellow-500 bg-yellow-50">
                          <p className="text-yellow-800 flex items-start">
                            <Lightbulb className="w-5 h-5 mr-2 mt-0.5 text-yellow-600" />
                            <span>
                              <span className="font-semibold">Explanation: </span>
                              {currentLesson.explanation}
                            </span>
                          </p>
                        </Card>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Next Button */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center pt-4"
                >
                  <Button
                    onClick={handleNext}
                    variant={isLastSlide ? "success" : "gradient"}
                    size="lg"
                    className="min-w-[200px]"
                  >
                    {isLastSlide ? (
                      <>
                        Complete & Get $10,000!
                        <DollarSign className="w-5 h-5 ml-2" />
                      </>
                    ) : (
                      <>
                        Next Question
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Lesson
