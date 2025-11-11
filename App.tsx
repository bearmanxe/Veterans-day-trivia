import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Medal, Star, Flag, Award, ArrowRight, RotateCcw } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Progress } from './components/ui/progress';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Question, getRandomQuestions, questionBank } from './data/questions';

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'results'>('start');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFact, setShowFact] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>([]);

  // Initialize questions on component mount
  useEffect(() => {
    setQuestions(getRandomQuestions(25));
  }, []);

  const handleStart = () => {
    const newQuestions = getRandomQuestions(25);
    setQuestions(newQuestions);
    setGameState('playing');
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowFact(false);
    setAnsweredQuestions(Array(25).fill(false));
  };

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    setShowFact(true);
    
    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestion] = true;
    setAnsweredQuestions(newAnswered);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFact(false);
    } else {
      setGameState('results');
    }
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) return "Outstanding! You're a true Veterans Day expert!";
    if (percentage >= 75) return "Excellent! You know your Veterans Day history!";
    if (percentage >= 50) return "Good job! You're learning about our veterans!";
    return "Keep learning about those who served!";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-red-900 to-blue-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255,255,255,.05) 50px, rgba(255,255,255,.05) 51px)',
        }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl w-full"
            >
              <Card className="bg-white/95 backdrop-blur-sm p-8 md:p-12 shadow-2xl border-4 border-blue-800">
                <div className="text-center space-y-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="flex justify-center"
                  >
                    <div className="bg-gradient-to-br from-blue-600 to-red-600 p-6 rounded-full">
                      <Flag className="w-16 h-16 text-white" />
                    </div>
                  </motion.div>
                  
                  <div className="space-y-2">
                    <h1 className="text-blue-900">Veterans Day Quiz</h1>
                    <p className="text-red-800">Honoring All Who Served</p>
                  </div>

                  <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-xl">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1618349556979-38d8fb5cb787?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWVyaWNhbiUyMGZsYWclMjB2ZXRlcmFuc3xlbnwxfHx8fDE3NjI3ODkzOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="American flag honoring veterans"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="italic">"A hero is someone who has given his or her life to something bigger than oneself." - Joseph Campbell</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                    <p className="text-gray-700">
                      Test your knowledge about Veterans Day and honor the brave men and women who have served in the United States Armed Forces. Learn fascinating facts about this important day of remembrance!
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Star className="w-5 h-5" />
                      <span>25 Questions per Game</span>
                    </div>
                    <div className="flex items-center gap-2 text-red-800">
                      <Medal className="w-5 h-5" />
                      <span>Over {questionBank.length} Questions Total</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleStart}
                    size="lg"
                    className="bg-gradient-to-r from-blue-700 to-red-700 hover:from-blue-800 hover:to-red-800 text-white px-12 py-6"
                  >
                    Begin Quiz
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {gameState === 'playing' && questions.length > 0 && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-3xl w-full"
            >
              <Card className="bg-white/95 backdrop-blur-sm p-6 md:p-8 shadow-2xl border-4 border-blue-800">
                <div className="space-y-6">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-blue-800">Question {currentQuestion + 1} of {questions.length}</span>
                      <span className="text-red-800">Score: {score}/{answeredQuestions.filter(Boolean).length}</span>
                    </div>
                    <Progress value={(currentQuestion / questions.length) * 100} className="h-3" />
                  </div>

                  {/* Question */}
                  <motion.div
                    key={currentQuestion}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div className="bg-gradient-to-r from-blue-600 to-red-600 p-6 rounded-lg shadow-lg">
                      <h2 className="text-white">{questions[currentQuestion].question}</h2>
                      <p className="text-white/60 text-sm mt-2">Category: {questions[currentQuestion].category}</p>
                    </div>

                    {/* Options */}
                    <div className="grid gap-3">
                      {questions[currentQuestion].options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === questions[currentQuestion].correctAnswer;
                        const showResult = selectedAnswer !== null;

                        let buttonClass = "w-full justify-start text-left h-auto py-4 px-6 border-2 transition-all";
                        
                        if (showResult) {
                          if (isCorrect) {
                            buttonClass += " bg-green-100 border-green-500 text-green-900 hover:bg-green-100";
                          } else if (isSelected && !isCorrect) {
                            buttonClass += " bg-red-100 border-red-500 text-red-900 hover:bg-red-100";
                          } else {
                            buttonClass += " opacity-50 border-gray-300";
                          }
                        } else {
                          buttonClass += " bg-white border-blue-300 hover:bg-blue-50 hover:border-blue-500";
                        }

                        return (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <Button
                              onClick={() => handleAnswer(index)}
                              disabled={selectedAnswer !== null}
                              className={buttonClass}
                              variant="outline"
                            >
                              <span className="flex items-center gap-3 w-full">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                                  {String.fromCharCode(65 + index)}
                                </span>
                                <span className="flex-1">{option}</span>
                                {showResult && isCorrect && (
                                  <Star className="w-5 h-5 text-green-600 fill-green-600 flex-shrink-0" />
                                )}
                              </span>
                            </Button>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Fact */}
                    <AnimatePresence>
                      {showFact && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                            <p className="text-blue-900">
                              <Award className="w-5 h-5 inline mr-2" />
                              <strong>Did you know?</strong> {questions[currentQuestion].fact}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Next Button */}
                    {selectedAnswer !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-end"
                      >
                        <Button
                          onClick={handleNext}
                          size="lg"
                          className="bg-gradient-to-r from-blue-700 to-red-700 hover:from-blue-800 hover:to-red-800 text-white"
                        >
                          {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
                          <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                      </motion.div>
                    )}
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          )}

          {gameState === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-3xl w-full"
            >
              <Card className="bg-white/95 backdrop-blur-sm p-8 md:p-12 shadow-2xl border-4 border-blue-800">
                <div className="text-center space-y-6">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    className="flex justify-center"
                  >
                    <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-6 rounded-full shadow-2xl">
                      <Medal className="w-20 h-20 text-white" />
                    </div>
                  </motion.div>

                  <div>
                    <h2 className="text-blue-900 mb-2">Quiz Complete!</h2>
                    <p className="text-red-800">{getScoreMessage()}</p>
                  </div>

                  <div className="bg-gradient-to-r from-blue-600 to-red-600 p-8 rounded-lg shadow-xl">
                    <div className="text-white space-y-2">
                      <p className="text-white/80">Your Score</p>
                      <motion.p
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: 'spring' }}
                        className="text-white"
                        style={{ fontSize: '4rem', fontWeight: 'bold' }}
                      >
                        {score}/{questions.length}
                      </motion.p>
                      <p className="text-white/80">{Math.round((score / questions.length) * 100)}% Correct</p>
                    </div>
                  </div>

                  <div className="relative h-64 rounded-lg overflow-hidden shadow-xl">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1621255243199-6696f1883bdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMG1lbW9yaWFsJTIwaG9ub3J8ZW58MXx8fHwxNzYyODE3MDgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Military memorial"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                      <p className="text-white text-center italic">"The willingness of America's veterans to sacrifice for our country has earned them our lasting gratitude." - Jeff Miller</p>
                    </div>
                  </div>

                  <div className="bg-red-50 border-2 border-red-200 p-6 rounded-lg">
                    <p className="text-gray-800">
                      Thank you for taking the time to learn about Veterans Day and honor those who have served our nation with courage and dedication.
                    </p>
                  </div>

                  <Button
                    onClick={handleStart}
                    size="lg"
                    className="bg-gradient-to-r from-blue-700 to-red-700 hover:from-blue-800 hover:to-red-800 text-white px-12 py-6"
                  >
                    <RotateCcw className="mr-2 w-5 h-5" />
                    Play Again
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Star className="w-4 h-4 fill-current" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
