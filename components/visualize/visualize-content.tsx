"use client"

import { useState } from "react"
import {
  ArrowDownUp,
  Binary,
  GitBranch,
  Layers,
  Network,
  Play,
  RotateCcw,
  Pause,
  SkipForward,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

const algorithms = [
  {
    id: "sorting",
    title: "Sorting",
    description: "Bubble, Quick, Merge, Heap Sort",
    icon: ArrowDownUp,
    color: "bg-chart-1/10 text-chart-1 border-chart-1/20",
    topics: 8,
    completed: 5,
  },
  {
    id: "trees",
    title: "Trees",
    description: "BST, AVL, Red-Black Trees",
    icon: GitBranch,
    color: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    topics: 6,
    completed: 3,
  },
  {
    id: "graphs",
    title: "Graphs",
    description: "BFS, DFS, Dijkstra, A*",
    icon: Network,
    color: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    topics: 7,
    completed: 2,
  },
  {
    id: "stack",
    title: "Stack",
    description: "LIFO operations & applications",
    icon: Layers,
    color: "bg-chart-4/10 text-chart-4 border-chart-4/20",
    topics: 4,
    completed: 4,
  },
  {
    id: "queue",
    title: "Queue",
    description: "FIFO, Priority Queue, Deque",
    icon: Binary,
    color: "bg-chart-5/10 text-chart-5 border-chart-5/20",
    topics: 5,
    completed: 1,
  },
]

const initialArray = [64, 34, 25, 12, 22, 11, 90]

type Step = {
  array: number[]
  highlighted: number[]
}

function generateBubbleSortSteps(arr: number[]): Step[] {
  const steps: Step[] = []
  const a = [...arr]

  steps.push({ array: [...a], highlighted: [] })

  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      steps.push({ array: [...a], highlighted: [j, j + 1] })
      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        steps.push({ array: [...a], highlighted: [j, j + 1] })
      }
    }
  }

  steps.push({ array: [...a], highlighted: [] })
  return steps
}

const bubbleSortSteps = generateBubbleSortSteps(initialArray)

export function VisualizeContent() {
  const [selectedAlgo, setSelectedAlgo] = useState<string | null>("sorting")
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [speed, setSpeed] = useState([50])

  const currentArray = bubbleSortSteps[currentStep]?.array ?? bubbleSortSteps[0].array
  const highlighted = bubbleSortSteps[currentStep]?.highlighted ?? []
  const maxValue = Math.max(...currentArray)

  const handlePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const handleReset = () => {
    setCurrentStep(0)
    setIsPlaying(false)
  }

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, bubbleSortSteps.length - 1))
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Visualize Algorithms</h1>
        <p className="text-muted-foreground mt-1">
          Watch algorithms come to life with interactive visualizations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {algorithms.map((algo) => (
          <Card
            key={algo.id}
            className={cn(
              "cursor-pointer transition-all hover:shadow-lg border-2",
              selectedAlgo === algo.id
                ? "border-primary shadow-lg"
                : "border-transparent hover:border-primary/50"
            )}
            onClick={() => setSelectedAlgo(algo.id)}
          >
            <CardHeader className="pb-2">
              <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center border", algo.color)}>
                <algo.icon className="w-6 h-6" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-lg">{algo.title}</CardTitle>
              <CardDescription className="mt-1">{algo.description}</CardDescription>
              <div className="flex items-center gap-2 mt-3">
                <Badge variant="secondary" className="text-xs">
                  {algo.completed}/{algo.topics} completed
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedAlgo === "sorting" && (
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Bubble Sort Visualization</CardTitle>
                <CardDescription>
                  Step {currentStep + 1} of {bubbleSortSteps.length}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handleReset}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handlePlay}>
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <Button variant="outline" size="icon" onClick={handleNext}>
                  <SkipForward className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-center gap-2 h-64 mb-6">
              {currentArray.map((value, index) => (
                <div key={index} className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      "w-12 rounded-t-lg transition-all duration-300",
                      highlighted.includes(index) ? "bg-primary" : "bg-chart-1/60",
                    )}
                    style={{ height: `${(value / maxValue) * 200}px` }}
                  />
                  <span className="text-sm font-mono text-muted-foreground">{value}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Speed</span>
              <Slider
                value={speed}
                onValueChange={setSpeed}
                max={100}
                step={1}
                className="w-32"
              />
              <span className="text-sm text-muted-foreground">{speed}%</span>
            </div>
          </CardContent>
        </Card>
      )}

      {selectedAlgo && selectedAlgo !== "sorting" && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="capitalize">{selectedAlgo} Overview</CardTitle>
            <CardDescription>
              High-level intuition, complexity, and where this category of algorithms is used.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Time Complexity</CardTitle>
                  <CardDescription>Typical scenarios</CardDescription>
                </CardHeader>
                <CardContent className="space-y-1 text-sm">
                  <p className="flex justify-between">
                    <span>Best case</span>
                    <span className="font-mono">
                      {selectedAlgo === "trees" ? "O(log n)" : selectedAlgo === "graphs" ? "O(V + E)" : "O(1)"}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span>Average</span>
                    <span className="font-mono">
                      {selectedAlgo === "graphs" ? "O(V + E)" : "O(log n)"}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span>Worst</span>
                    <span className="font-mono">
                      {selectedAlgo === "graphs" ? "O(V + E)" : "O(n)"}
                    </span>
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Common Use Cases</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-1">
                  {selectedAlgo === "trees" && (
                    <>
                      <p>• Implementing ordered maps and sets</p>
                      <p>• Range queries and segment trees</p>
                      <p>• Indexes in databases</p>
                    </>
                  )}
                  {selectedAlgo === "graphs" && (
                    <>
                      <p>• Shortest path in road networks</p>
                      <p>• Social network analysis</p>
                      <p>• Dependency resolution</p>
                    </>
                  )}
                  {selectedAlgo === "stack" && (
                    <>
                      <p>• Expression evaluation and parsing</p>
                      <p>• Browser history, undo/redo</p>
                      <p>• Depth-first traversals</p>
                    </>
                  )}
                  {selectedAlgo === "queue" && (
                    <>
                      <p>• Scheduling and task queues</p>
                      <p>• BFS traversals</p>
                      <p>• Rate limiting and buffering</p>
                    </>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Key Intuition</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {selectedAlgo === "trees" &&
                    "Tree algorithms organize data hierarchically so that each comparison discards half (or more) of the remaining search space."}
                  {selectedAlgo === "graphs" &&
                    "Graph algorithms reason about relationships between entities, exploring vertices and edges to find connectivity, paths, and structure."}
                  {selectedAlgo === "stack" &&
                    "Stack-based algorithms always operate on the most recent element first, mirroring how nested function calls and backtracking work."}
                  {selectedAlgo === "queue" &&
                    "Queue algorithms process items in the order they arrive, making them ideal for fair scheduling and breadth-first exploration."}
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
