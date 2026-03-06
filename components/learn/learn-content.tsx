"use client"

import { useState } from "react"
import { Search, Clock, BookOpen, Code2, ChevronRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

const topics = [
  {
    id: "binary-search",
    title: "Binary Search",
    category: "Searching",
    difficulty: "Easy",
    timeToRead: "8 min",
    description: "A fast algorithm for finding a target value in a sorted array by repeatedly dividing the search interval in half.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1;
}`,
    explanation: `Binary search works by maintaining a search interval and repeatedly halving it. 
    
**How it works:**
1. Start with the entire sorted array
2. Compare the target with the middle element
3. If they match, we're done
4. If target is smaller, search the left half
5. If target is larger, search the right half
6. Repeat until found or interval is empty

**When to use:**
- Searching in sorted arrays
- Finding boundaries in monotonic functions
- Optimization problems with binary answer

**Key insight:** Each comparison eliminates half of the remaining elements, giving us logarithmic time complexity.`,
  },
  {
    id: "quick-sort",
    title: "Quick Sort",
    category: "Sorting",
    difficulty: "Medium",
    timeToRead: "12 min",
    description: "An efficient divide-and-conquer sorting algorithm that picks a pivot and partitions the array around it.",
    timeComplexity: "O(n log n) avg",
    spaceComplexity: "O(log n)",
    code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
    explanation: `Quick Sort is one of the most efficient sorting algorithms in practice.

**How it works:**
1. Choose a pivot element
2. Partition: reorder so elements < pivot come before, > pivot come after
3. Recursively apply to sub-arrays

**Characteristics:**
- In-place sorting (minimal extra space)
- Not stable (equal elements may be reordered)
- Cache-friendly due to sequential access

**Pivot selection matters:**
- Bad pivot → O(n²) worst case
- Good pivot → O(n log n) average`,
  },
  {
    id: "dfs",
    title: "Depth-First Search",
    category: "Graphs",
    difficulty: "Medium",
    timeToRead: "10 min",
    description: "A graph traversal algorithm that explores as far as possible along each branch before backtracking.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    code: `function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  console.log(start);
  
  for (const neighbor of graph[start]) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited);
    }
  }
  
  return visited;
}

// Iterative version using stack
function dfsIterative(graph, start) {
  const visited = new Set();
  const stack = [start];
  
  while (stack.length > 0) {
    const node = stack.pop();
    
    if (!visited.has(node)) {
      visited.add(node);
      console.log(node);
      
      for (const neighbor of graph[node]) {
        stack.push(neighbor);
      }
    }
  }
  
  return visited;
}`,
    explanation: `DFS explores a graph by going deep into each branch before backtracking.

**Applications:**
- Detecting cycles in graphs
- Topological sorting
- Finding connected components
- Solving mazes and puzzles
- Path finding

**Recursive vs Iterative:**
- Recursive: cleaner code, limited by call stack
- Iterative: explicit stack, handles larger graphs

**Compared to BFS:**
- Uses less memory for wide graphs
- Better for deep exploration
- May not find shortest path`,
  },
  {
    id: "linked-list",
    title: "Linked List",
    category: "Data Structures",
    difficulty: "Easy",
    timeToRead: "15 min",
    description: "A linear data structure where elements are stored in nodes, each pointing to the next node in the sequence.",
    timeComplexity: "O(n) access, O(1) insert",
    spaceComplexity: "O(n)",
    code: `class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value) {
    const node = new Node(value);
    if (!this.head) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.length++;
  }

  prepend(value) {
    const node = new Node(value);
    node.next = this.head;
    this.head = node;
    if (!this.tail) this.tail = node;
    this.length++;
  }
}`,
    explanation: `Linked Lists store elements in nodes with pointers to the next element.

**Types:**
- Singly Linked: each node points to next
- Doubly Linked: nodes point to next and previous  
- Circular: tail points back to head

**Operations:**
- Access: O(n) - must traverse from head
- Insert at head: O(1)
- Insert at tail: O(1) with tail pointer
- Delete: O(n) to find, O(1) to remove

**Use cases:**
- Implementing stacks and queues
- Memory-efficient insertions
- When frequent insertions/deletions needed`,
  },
]

export function LearnContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTopic, setSelectedTopic] = useState(topics[0])

  const filteredTopics = topics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Learn DSA</h1>
        <p className="text-muted-foreground mt-1">
          Deep dive into data structures and algorithms with detailed explanations
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Topics</CardTitle>
              <CardDescription>{filteredTopics.length} topics available</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px]">
                <div className="space-y-1 p-2">
                  {filteredTopics.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic)}
                      className={`w-full text-left p-3 rounded-lg transition-colors flex items-center justify-between group ${
                        selectedTopic.id === topic.id
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted"
                      }`}
                    >
                      <div>
                        <p className="font-medium">{topic.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {topic.category}
                          </Badge>
                          <Badge variant="outline" className={`text-xs ${getDifficultyColor(topic.difficulty)}`}>
                            {topic.difficulty}
                          </Badge>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{selectedTopic.title}</CardTitle>
                  <CardDescription className="mt-2">{selectedTopic.description}</CardDescription>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {selectedTopic.timeToRead}
                </div>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <Badge variant="outline">{selectedTopic.category}</Badge>
                <Badge variant="outline" className={getDifficultyColor(selectedTopic.difficulty)}>
                  {selectedTopic.difficulty}
                </Badge>
                <Badge variant="secondary">Time: {selectedTopic.timeComplexity}</Badge>
                <Badge variant="secondary">Space: {selectedTopic.spaceComplexity}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="explanation" className="w-full">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="explanation" className="gap-2">
                    <BookOpen className="w-4 h-4" />
                    Explanation
                  </TabsTrigger>
                  <TabsTrigger value="code" className="gap-2">
                    <Code2 className="w-4 h-4" />
                    Code
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="explanation" className="mt-4">
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                      {selectedTopic.explanation}
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="code" className="mt-4">
                  <div className="bg-secondary rounded-lg p-4 overflow-x-auto">
                    <pre className="text-sm font-mono text-foreground">
                      <code>{selectedTopic.code}</code>
                    </pre>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
