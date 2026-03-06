"use client"

import { useState } from "react"
import {
  Play,
  Send,
  Lightbulb,
  CheckCircle2,
  XCircle,
  MessageSquare,
  X,
  ChevronDown,
  RotateCcw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"

const problems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    starterCode: `function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }

  return -1;
}`,
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { input: [[3, 2, 4], 6], expected: [1, 2] },
      { input: [[3, 3], 6], expected: [0, 1] },
    ],
  },
]

const chatMessages = [
  {
    role: "assistant",
    content: "Hi! I'm your AI coding assistant. I can help you with hints, explain concepts, or guide you through the problem. What would you like help with?",
  },
]

export function CodeContent() {
  const [code, setCode] = useState(problems[0].starterCode)
  const [output, setOutput] = useState<string | null>(null)
  const [testResults, setTestResults] = useState<Array<{ passed: boolean; input: string; expected: string; got: string }> | null>(null)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [messages, setMessages] = useState(chatMessages)
  const [chatInput, setChatInput] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("javascript")
  const [isRunning, setIsRunning] = useState(false)

  const problem = problems[0]

  const runUserCode = (nums: number[], target: number) => {
    try {
      // eslint-disable-next-line no-new-func
      const fn = new Function(`${code}; return typeof twoSum === "function" ? twoSum : null;`)
      const twoSumFn = fn()
      if (typeof twoSumFn !== "function") {
        return { error: "twoSum function is not defined." }
      }
      const result = twoSumFn(nums, target)
      return { result }
    } catch (error: any) {
      return { error: error?.message ?? "Runtime error while executing your code." }
    }
  }

  const handleRun = () => {
    if (selectedLanguage !== "javascript") {
      setOutput(`Code execution is currently supported for JavaScript only. Selected: ${selectedLanguage}.`)
      setTestResults(null)
      return
    }

    setIsRunning(true)
    setTestResults(null)

    const sample = problem.testCases[0]
    const [nums, target] = sample.input
    const started = performance.now()
    const { result, error } = runUserCode(nums as number[], target as number)
    const elapsed = performance.now() - started

    if (error) {
      setOutput(`Error:\n${error}`)
    } else {
      setOutput(
        `Running code with nums = ${JSON.stringify(nums)}, target = ${target}\n\nOutput: ${JSON.stringify(
          result,
        )}\nExecution time: ${elapsed.toFixed(2)}ms`,
      )
    }

    setIsRunning(false)
  }

  const handleSubmit = () => {
    if (selectedLanguage !== "javascript") {
      setOutput(`Test execution is currently supported for JavaScript only. Selected: ${selectedLanguage}.`)
      setTestResults(null)
      return
    }

    setIsRunning(true)
    setOutput(null)

    const results = problem.testCases.map((test) => {
      const [nums, target] = test.input
      const { result, error } = runUserCode(nums as number[], target as number)
      const got = error ? error : JSON.stringify(result)
      const expectedStr = JSON.stringify(test.expected)
      const passed = !error && expectedStr === JSON.stringify(result)

      return {
        passed,
        input: `nums = ${JSON.stringify(nums)}, target = ${target}`,
        expected: expectedStr,
        got,
      }
    })

    setTestResults(results)
    setIsRunning(false)
  }

  const handleSendMessage = () => {
    if (!chatInput.trim()) return

    const userMessage = { role: "user" as const, content: chatInput }
    const aiResponse = {
      role: "assistant" as const,
      content: getAIResponse(chatInput),
    }

    setMessages([...messages, userMessage, aiResponse])
    setChatInput("")
  }

  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase()
    if (lowerInput.includes("hint") || lowerInput.includes("help")) {
      return "Here's a hint: Consider using a hash map to store the complement of each number. As you iterate through the array, check if the current number exists in the map. This gives you O(n) time complexity!"
    }
    if (lowerInput.includes("explain") || lowerInput.includes("how")) {
      return "The key insight is that for each number x, we need to find (target - x). Instead of searching the entire array each time, we can use a hash map to store numbers we've seen and check in O(1) time."
    }
    if (lowerInput.includes("time") || lowerInput.includes("complexity")) {
      return "The optimal solution has O(n) time complexity and O(n) space complexity. We iterate through the array once, and each hash map lookup is O(1)."
    }
    return "That's a great question! Try breaking down the problem: what information do you need to track as you iterate? How can you check if you've found a valid pair efficiently?"
  }

  const handleReset = () => {
    setCode(problem.starterCode)
    setOutput(null)
    setTestResults(null)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "Medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "Hard":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">{problem.title}</h1>
          <Badge variant="outline" className={getDifficultyColor(problem.difficulty)}>
            {problem.difficulty}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="javascript">JavaScript</SelectItem>
              <SelectItem value="python">Python</SelectItem>
              <SelectItem value="java">Java</SelectItem>
              <SelectItem value="cpp">C++</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon" onClick={handleReset}>
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setIsChatOpen(!isChatOpen)}
          >
            <Lightbulb className="w-4 h-4" />
            AI Hint
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Problem Description */}
        <div className="w-1/3 border-r border-border overflow-hidden flex flex-col">
          <Tabs defaultValue="description" className="flex-1 flex flex-col">
            <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent px-4">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="solutions">Solutions</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="flex-1 overflow-hidden m-0">
              <ScrollArea className="h-full p-4">
                <div className="space-y-4">
                  <p className="text-foreground leading-relaxed">{problem.description}</p>

                  <div className="space-y-3">
                    <h3 className="font-semibold">Examples:</h3>
                    {problem.examples.map((example, index) => (
                      <div key={index} className="bg-secondary rounded-lg p-3 space-y-2">
                        <div>
                          <span className="text-muted-foreground">Input: </span>
                          <code className="font-mono text-sm">{example.input}</code>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Output: </span>
                          <code className="font-mono text-sm">{example.output}</code>
                        </div>
                        {example.explanation && (
                          <div className="text-sm text-muted-foreground">
                            {example.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
            <TabsContent value="solutions" className="flex-1 overflow-hidden m-0">
              <ScrollArea className="h-full p-4">
                <p className="text-muted-foreground">Submit your solution to unlock community solutions.</p>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>

        {/* Code Editor and Output */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Code Editor */}
          <div className="flex-1 overflow-hidden">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-full p-4 bg-secondary font-mono text-sm resize-none focus:outline-none"
              spellCheck={false}
            />
          </div>

          {/* Output Panel */}
          <div className="h-1/3 border-t border-border flex flex-col">
            <div className="flex items-center justify-between px-4 py-2 border-b border-border">
              <h3 className="font-semibold text-sm">Output</h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2" onClick={handleRun} disabled={isRunning}>
                  <Play className="w-4 h-4" />
                  Run
                </Button>
                <Button size="sm" className="gap-2" onClick={handleSubmit} disabled={isRunning}>
                  <Send className="w-4 h-4" />
                  Submit
                </Button>
              </div>
            </div>
            <ScrollArea className="flex-1 p-4">
              {output && (
                <pre className="text-sm font-mono text-foreground whitespace-pre-wrap">
                  {output}
                </pre>
              )}
              {testResults && (
                <div className="space-y-2">
                  {testResults.map((result, index) => (
                    <Collapsible key={index}>
                      <CollapsibleTrigger className="flex items-center gap-2 w-full text-left p-2 rounded-lg hover:bg-secondary transition-colors">
                        {result.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                        <span className={cn("text-sm font-medium", result.passed ? "text-green-500" : "text-red-500")}>
                          Test Case {index + 1}
                        </span>
                        <ChevronDown className="w-4 h-4 ml-auto" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="px-8 py-2 text-sm space-y-1">
                        <p><span className="text-muted-foreground">Input:</span> {result.input}</p>
                        <p><span className="text-muted-foreground">Expected:</span> {result.expected}</p>
                        <p><span className="text-muted-foreground">Got:</span> {result.got}</p>
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </div>
              )}
              {!output && !testResults && (
                <p className="text-muted-foreground text-sm">Click Run to test your code or Submit to run all test cases.</p>
              )}
            </ScrollArea>
          </div>
        </div>

        {/* AI Chat Panel */}
        {isChatOpen && (
          <div className="w-80 border-l border-border flex flex-col bg-card">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">AI Assistant</h3>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsChatOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      "rounded-lg p-3 text-sm",
                      message.role === "assistant"
                        ? "bg-secondary"
                        : "bg-primary text-primary-foreground ml-8"
                    )}
                  >
                    {message.content}
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask for a hint..."
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button size="icon" onClick={handleSendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
