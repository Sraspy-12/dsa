"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  BookOpen,
  Code2,
  ClipboardCheck,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Progress } from "@/components/ui/progress"
import { useEffect, useState } from "react"

const navItems = [
  {
    title: "Visualize",
    href: "/visualize",
    icon: BarChart3,
    description: "Interactive algorithm visualizations",
  },
  {
    title: "Learn",
    href: "/learn",
    icon: BookOpen,
    description: "Deep dive into concepts",
  },
  {
    title: "Code",
    href: "/code",
    icon: Code2,
    description: "Practice with the editor",
  },
  {
    title: "Test",
    href: "/test",
    icon: ClipboardCheck,
    description: "MCQ quizzes & challenges",
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  const [progressPercent, setProgressPercent] = useState(0)
  const [completedTopics, setCompletedTopics] = useState(0)
  const [totalTopics, setTotalTopics] = useState(0)

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const res = await fetch("/api/progress")
        if (!res.ok) return
        const data = await res.json()
        setProgressPercent(data.progressPercent ?? 0)
        setCompletedTopics(data.completedTopics ?? 0)
        setTotalTopics(data.totalTopics ?? 0)
      } catch {
        // ignore
      }
    }

    loadProgress()
  }, [])

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-border bg-sidebar">
      <div className="flex items-center gap-2 px-6 py-5 border-b border-border">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
          <Zap className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-xl font-bold text-sidebar-foreground">DSAlytics</span>
      </div>

      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-primary font-medium"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <div>
                    <p className="text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="px-4 py-6 border-t border-border">
        <div className="px-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-sidebar-foreground">Your Progress</span>
            <span className="text-sm text-primary">
              {progressPercent}%
            </span>
          </div>
          <Progress value={progressPercent} className="h-2" />
          <p className="mt-2 text-xs text-muted-foreground">
            {completedTopics} of {totalTopics || 1} topics completed
          </p>
        </div>
      </div>
    </aside>
  )
}
