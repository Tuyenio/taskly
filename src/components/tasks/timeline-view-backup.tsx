"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useI18n } from "@/components/providers/i18n-provider"
import { ChevronLeft, ChevronRight, Calendar, Flag } from "lucide-react"

interface Task {
  id: string
  title: string
  project: string
  assignee: {
    name: string
    avatar: string
    initials: string
  }
  startDate: string
  endDate: string
  progress: number
  priority: "low" | "medium" | "high" | "urgent"
  dependencies?: string[]
}

export function TimelineView() {
  const { t } = useI18n()
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const tasks: Task[] = [
    {
      id: "1",
      title: "User Authentication System",
      project: "Mobile App",
      assignee: { name: "Mike Chen", avatar: "/mike-chen.jpg", initials: "MC" },
      startDate: "2024-12-01",
      endDate: "2024-12-15",
      progress: 65,
      priority: "urgent",
    },
    {
      id: "2",
      title: "Landing Page Redesign",
      project: "Website Redesign",
      assignee: { name: "Sarah Wilson", avatar: "/sarah-wilson-portrait.png", initials: "SW" },
      startDate: "2024-12-05",
      endDate: "2024-12-20",
      progress: 40,
      priority: "high",
    },
    {
      id: "3",
      title: "API Documentation",
      project: "API Integration",
      assignee: { name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED" },
      startDate: "2024-12-10",
      endDate: "2024-12-25",
      progress: 20,
      priority: "medium",
    },
    {
      id: "4",
      title: "User Research Interviews",
      project: "User Research",
      assignee: { name: "John Doe", avatar: "/generic-person.png", initials: "JD" },
      startDate: "2024-12-01",
      endDate: "2024-12-08",
      progress: 100,
      priority: "low",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-500"
      case "high":
        return "bg-orange-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getTaskPosition = (startDate: string, endDate: string) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const monthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1)
    const daysInMonth = getDaysInMonth(currentMonth)

    const startDay = Math.max(1, start.getDate())
    const endDay = Math.min(daysInMonth, end.getDate())
    const duration = endDay - startDay + 1

    return {
      left: `${((startDay - 1) / daysInMonth) * 100}%`,
      width: `${(duration / daysInMonth) * 100}%`,
    }
  }

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t("language") === "vi" ? "Dòng thời gian" : "Timeline View"}</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={previousMonth}
            className="transition-all duration-200 ease-in-out bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-sm font-medium min-w-[120px] text-center">
            {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={nextMonth}
            className="transition-all duration-200 ease-in-out bg-transparent"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Calendar className="h-4 w-4" />
            {t("language") === "vi" ? "Biểu đồ Gantt" : "Gantt Chart"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Timeline Grid */}
          <div className="space-y-4">
            {/* Days Header */}
            <div className="grid grid-cols-[200px_1fr] gap-4">
              <div className="text-xs font-medium text-muted-foreground">
                {t("language") === "vi" ? "Công việc" : "Task"}
              </div>
              <div className="relative h-8 border-b border-border">
                <div className="flex justify-between text-xs text-muted-foreground px-2">
                  {Array.from({ length: getDaysInMonth(currentMonth) }, (_, i) => i + 1)
                    .filter((day) => day % 5 === 1 || day === getDaysInMonth(currentMonth))
                    .map((day) => (
                      <span key={day}>{day}</span>
                    ))}
                </div>
              </div>
            </div>

            {/* Task Rows */}
            {tasks.map((task) => {
              const position = getTaskPosition(task.startDate, task.endDate)
              return (
                <div key={task.id} className="grid grid-cols-[200px_1fr] gap-4 items-center">
                  {/* Task Info */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Flag className={`h-3 w-3 ${getPriorityColor(task.priority).replace("bg-", "text-")}`} />
                      <h4 className="text-sm font-medium line-clamp-1">{task.title}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-5 w-5">
                        <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                        <AvatarFallback className="text-xs">{task.assignee.initials}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-muted-foreground">{task.project}</span>
                    </div>
                  </div>

                  {/* Timeline Bar */}
                  <div className="relative h-12 border-b border-border/30">
                    <div
                      className={`absolute top-2 h-8 rounded-lg ${getPriorityColor(
                        task.priority,
                      )} transition-all duration-200 ease-in-out hover:scale-105 cursor-pointer group`}
                      style={position}
                    >
                      <div className="h-full flex items-center justify-between px-3 text-white text-xs font-medium">
                        <span className="truncate">{task.progress}%</span>
                        <Badge variant="secondary" className="bg-white/20 text-white border-0 text-xs">
                          {Math.ceil(
                            (new Date(task.endDate).getTime() - new Date(task.startDate).getTime()) /
                              (1000 * 60 * 60 * 24),
                          )}
                          d
                        </Badge>
                      </div>
                      {/* Progress Bar */}
                      <div className="absolute bottom-0 left-0 h-1 bg-white/30 rounded-full overflow-hidden w-full">
                        <div
                          className="h-full bg-white transition-all duration-300 ease-in-out"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
