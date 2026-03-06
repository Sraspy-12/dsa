"use client"

import { useEffect, useState } from "react"
import {
  CheckCircle2,
  XCircle,
  Clock,
  Trophy,
  ChevronRight,
  RotateCcw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const questions = {
  easy: [
    {
      id: 1,
      question: "What is the time complexity of accessing an element in an array by index?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      correct: 0,
      explanation: "Array access by index is constant time O(1) because arrays use contiguous memory allocation.",
    },
    {
      id: 2,
      question: "Which data structure follows LIFO (Last In, First Out) principle?",
      options: ["Queue", "Stack", "Linked List", "Tree"],
      correct: 1,
      explanation: "Stack follows LIFO - the last element added is the first one to be removed.",
    },
    {
      id: 3,
      question: "What is the space complexity of storing n elements in a hash map?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correct: 2,
      explanation: "A hash map requires O(n) space to store n key-value pairs.",
    },
  ],
  medium: [
    {
      id: 4,
      question: "What is the average time complexity of QuickSort?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
      correct: 1,
      explanation: "QuickSort has an average time complexity of O(n log n) due to its divide-and-conquer approach.",
    },
    {
      id: 5,
      question: "In a binary search tree, what is the time complexity of searching for an element in the worst case?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      correct: 2,
      explanation: "In the worst case (skewed tree), BST search becomes O(n), similar to a linked list.",
    },
    {
      id: 6,
      question: "Which traversal of a BST gives elements in sorted order?",
      options: ["Pre-order", "Post-order", "In-order", "Level-order"],
      correct: 2,
      explanation: "In-order traversal (left-root-right) visits nodes in ascending sorted order.",
    },
  ],
  hard: [
    {
      id: 7,
      question: "What is the time complexity of building a heap from an unsorted array?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
      correct: 0,
      explanation: "Building a heap using the bottom-up approach is O(n), not O(n log n) as commonly thought.",
    },
    {
      id: 8,
      question: "In Dijkstra's algorithm using a min-heap, what is the time complexity?",
      options: ["O(V²)", "O(E log V)", "O(V + E)", "O(V log V)"],
      correct: 1,
      explanation: "With a min-heap, Dijkstra's runs in O(E log V) where E is edges and V is vertices.",
    },
    {
      id: 9,
      question: "What is the amortized time complexity of inserting n elements into a dynamic array?",
      options: ["O(1) per insertion", "O(n) per insertion", "O(log n) per insertion", "O(n²) total"],
      correct: 0,
      explanation: "Due to doubling strategy, dynamic array insertion is amortized O(1) per element.",
    },
  ],
}

type Difficulty = "easy" | "medium" | "hard"

export function TestContent() {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResult, setShowResult] = useState(false)
  const [quizComplete, setQuizComplete] = useState(false)
  const [hasSavedProgress, setHasSavedProgress] = useState(false)

  const currentQuestions = difficulty ? questions[difficulty] : []
  const question = currentQuestions[currentQuestion]

  const handleSelectDifficulty = (level: Difficulty) => {
    setDifficulty(level)
    setCurrentQuestion(0)
    setAnswers({})
    setShowResult(false)
    setQuizComplete(false)
    setHasSavedProgress(false)
    setSelectedAnswer(null)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    setAnswers({ ...answers, [question.id]: selectedAnswer })
    setShowResult(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestion < currentQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizComplete(true)
    }
  }

  const handleRestart = () => {
    setDifficulty(null)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setAnswers({})
    setShowResult(false)
    setQuizComplete(false)
    setHasSavedProgress(false)
  }

  const calculateScore = () => {
    let correct = 0
    currentQuestions.forEach((q) => {
      if (answers[q.id] === q.correct) {
        correct++
      }
    })
    return correct
  }

  useEffect(() => {
    const saveProgress = async () => {
      if (!quizComplete || !difficulty || hasSavedProgress) return
      const score = calculateScore()
      const total = currentQuestions.length
      const percent = total > 0 ? Math.round((score / total) * 100) : 0

      try {
        await fetch("/api/progress", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            progressPercent: percent,
            completedTopics: score,
            totalTopics: total,
          }),
        })
        setHasSavedProgress(true)
      } catch {
        // ignore errors
      }
    }

    saveProgress()
  }, [quizComplete, difficulty, currentQuestions.length, hasSavedProgress])

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case "easy":
        return "bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 hover:bg-yellow-500/20"
      case "hard":
        return "bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  if (!difficulty) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Test Your Knowledge</h1>
          <p className="text-muted-foreground mt-1">
            Challenge yourself with MCQ quizzes on data structures and algorithms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card
            className="cursor-pointer transition-all hover:shadow-lg border-2 border-transparent hover:border-green-500/50"
            onClick={() => handleSelectDifficulty("easy")}
          >
            <CardHeader>
              <Badge className="w-fit bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20">
                Easy
              </Badge>
              <CardTitle className="mt-3">Beginner Level</CardTitle>
              <CardDescription>
                Test your understanding of basic concepts and fundamentals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>~5 minutes</span>
                </div>
                <span>{questions.easy.length} questions</span>
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer transition-all hover:shadow-lg border-2 border-transparent hover:border-yellow-500/50"
            onClick={() => handleSelectDifficulty("medium")}
          >
            <CardHeader>
              <Badge className="w-fit bg-yellow-500/10 text-yellow-500 border-yellow-500/20 hover:bg-yellow-500/20">
                Medium
              </Badge>
              <CardTitle className="mt-3">Intermediate Level</CardTitle>
              <CardDescription>
                Challenge yourself with more complex algorithmic questions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>~8 minutes</span>
                </div>
                <span>{questions.medium.length} questions</span>
              </div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer transition-all hover:shadow-lg border-2 border-transparent hover:border-red-500/50"
            onClick={() => handleSelectDifficulty("hard")}
          >
            <CardHeader>
              <Badge className="w-fit bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20">
                Hard
              </Badge>
              <CardTitle className="mt-3">Advanced Level</CardTitle>
              <CardDescription>
                Expert-level questions on advanced algorithms and data structures
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>~10 minutes</span>
                </div>
                <span>{questions.hard.length} questions</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Your Latest Result</CardTitle>
            <CardDescription>Based on your most recently completed quiz</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-secondary rounded-lg">
                <Trophy className="w-8 h-8 mx-auto text-primary" />
                <p className="text-2xl font-bold mt-2">
                  {/* This card intentionally mirrors sidebar data via /api/progress */}
                  {/* Values are populated whenever you complete a quiz */}
                  Latest score is shown in the sidebar
                </p>
                <p className="text-sm text-muted-foreground">Complete a quiz to update</p>
              </div>
              <div className="text-center p-4 bg-secondary rounded-lg">
                <Clock className="w-8 h-8 mx-auto text-chart-2" />
                <p className="text-2xl font-bold mt-2">Adaptive</p>
                <p className="text-sm text-muted-foreground">Difficulty based on your choice</p>
              </div>
              <div className="text-center p-4 bg-secondary rounded-lg">
                <ChevronRight className="w-8 h-8 mx-auto text-chart-3" />
                <p className="text-2xl font-bold mt-2">Next</p>
                <p className="text-sm text-muted-foreground">Pick a level to get started</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (quizComplete) {
    const score = calculateScore()
    const percentage = Math.round((score / currentQuestions.length) * 100)

    return (
      <div className="p-6 space-y-6">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
            <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
            <CardDescription>
              You completed the {difficulty} quiz
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <p className="text-5xl font-bold text-primary">{percentage}%</p>
              <p className="text-muted-foreground mt-2">
                You got {score} out of {currentQuestions.length} questions correct
              </p>
            </div>

            <div className="space-y-3">
              {currentQuestions.map((q, index) => {
                const isCorrect = answers[q.id] === q.correct
                return (
                  <div
                    key={q.id}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg",
                      isCorrect ? "bg-green-500/10" : "bg-red-500/10"
                    )}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    )}
                    <span className="text-sm">Question {index + 1}</span>
                  </div>
                )
              })}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={handleRestart}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
              <Button className="flex-1" onClick={() => handleSelectDifficulty(difficulty)}>
                Retry Same Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Badge className={getDifficultyColor(difficulty)} variant="outline">
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </Badge>
            <span className="text-muted-foreground">
              Question {currentQuestion + 1} of {currentQuestions.length}
            </span>
          </div>
          <Progress
            value={((currentQuestion + 1) / currentQuestions.length) * 100}
            className="h-2 mt-3 w-64"
          />
        </div>
        <Button variant="outline" onClick={handleRestart}>
          Exit Quiz
        </Button>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">{question.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup
            value={selectedAnswer?.toString()}
            onValueChange={(value) => setSelectedAnswer(parseInt(value))}
            disabled={showResult}
          >
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = question.correct === index
              const showCorrectness = showResult

              return (
                <div
                  key={index}
                  className={cn(
                    "flex items-center space-x-3 p-4 rounded-lg border transition-colors",
                    showCorrectness && isCorrect && "border-green-500 bg-green-500/10",
                    showCorrectness && isSelected && !isCorrect && "border-red-500 bg-red-500/10",
                    !showCorrectness && isSelected && "border-primary bg-primary/5",
                    !showCorrectness && !isSelected && "border-border hover:border-primary/50 hover:bg-muted/50"
                  )}
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label
                    htmlFor={`option-${index}`}
                    className="flex-1 cursor-pointer text-base"
                  >
                    {option}
                  </Label>
                  {showCorrectness && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  )}
                  {showCorrectness && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>
              )
            })}
          </RadioGroup>

          {showResult && (
            <div className="p-4 bg-secondary rounded-lg">
              <p className="font-medium mb-2">Explanation:</p>
              <p className="text-muted-foreground">{question.explanation}</p>
            </div>
          )}

          <div className="flex justify-end gap-3">
            {!showResult ? (
              <Button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
              >
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextQuestion}>
                {currentQuestion < currentQuestions.length - 1 ? (
                  <>
                    Next Question
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  "View Results"
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
