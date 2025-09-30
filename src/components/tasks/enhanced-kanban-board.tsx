"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useI18n } from "@/components/providers/i18n-provider"
import { MoreHorizontal, Plus, Calendar, Flag, MessageSquare, Paperclip, CheckSquare, Clock, Eye } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high" | "urgent"
  assignee: {
    name: string
    avatar: string
    initials: string
  }
  dueDate: string
  project: string
  tags: string[]
  comments: number
  attachments: number
}

interface Column {
  id: string
  title: string
  tasks: Task[]
  color: string
  icon: React.ComponentType<{ className?: string }>
}

export function EnhancedKanbanBoard() {
  const { t } = useI18n()
  const [draggedTask, setDraggedTask] = useState<string | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)

  const [columns, setColumns] = useState<Column[]>([
    {
      id: "todo",
      title: t("language") === "vi" ? "Cần làm" : "To Do",
      color: "bg-gray-100 dark:bg-gray-800",
      icon: CheckSquare,
      tasks: [
        {
          id: "1",
          title: "Implement user authentication",
          description: "Set up OAuth integration and user session management",
          priority: "urgent",
          assignee: {
            name: "Mike Chen",
            avatar: "/mike-chen.jpg",
            initials: "MC",
          },
          dueDate: "2024-12-10",
          project: "Mobile App",
          tags: ["development", "security"],
          comments: 3,
          attachments: 1,
        },
        {
          id: "2",
          title: "Create user onboarding flow",
          description: "Design and implement the new user experience",
          priority: "high",
          assignee: {
            name: "Sarah Wilson",
            avatar: "/sarah-wilson-portrait.png",
            initials: "SW",
          },
          dueDate: "2024-12-12",
          project: "Website Redesign",
          tags: ["design", "ux"],
          comments: 1,
          attachments: 0,
        },
      ],
    },
    {
      id: "in-progress",
      title: t("language") === "vi" ? "Đang làm" : "In Progress",
      color: "bg-blue-100 dark:bg-blue-900/20",
      icon: Clock,
      tasks: [
        {
          id: "3",
          title: "Design new landing page",
          description: "Create wireframes and mockups for the new marketing landing page",
          priority: "high",
          assignee: {
            name: "Sarah Wilson",
            avatar: "/sarah-wilson-portrait.png",
            initials: "SW",
          },
          dueDate: "2024-12-15",
          project: "Website Redesign",
          tags: ["design", "marketing"],
          comments: 5,
          attachments: 3,
        },
      ],
    },
    {
      id: "review",
      title: t("language") === "vi" ? "Đang xem xét" : "In Review",
      color: "bg-yellow-100 dark:bg-yellow-900/20",
      icon: Eye,
      tasks: [
        {
          id: "4",
          title: "Write API documentation",
          description: "Document all REST endpoints with examples and response schemas",
          priority: "medium",
          assignee: {
            name: "Emily Davis",
            avatar: "/emily-davis.jpg",
            initials: "ED",
          },
          dueDate: "2024-12-20",
          project: "API Integration",
          tags: ["documentation", "api"],
          comments: 2,
          attachments: 1,
        },
      ],
    },
    {
      id: "done",
      title: t("language") === "vi" ? "Hoàn thành" : "Done",
      color: "bg-green-100 dark:bg-green-900/20",
      icon: CheckSquare,
      tasks: [
        {
          id: "5",
          title: "Conduct user interviews",
          description: "Interview 10 users about their experience with the current product",
          priority: "low",
          assignee: {
            name: "John Doe",
            avatar: "/generic-person.png",
            initials: "JD",
          },
          dueDate: "2024-12-05",
          project: "User Research",
          tags: ["research", "ux"],
          comments: 8,
          attachments: 2,
        },
      ],
    },
  ])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "border-l-green-500"
      case "medium":
        return "border-l-yellow-500"
      case "high":
        return "border-l-orange-500"
      case "urgent":
        return "border-l-red-500"
      default:
        return "border-l-gray-500"
    }
  }

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTask(taskId)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/plain", taskId)

    // Add ghost image effect
    const target = e.currentTarget as HTMLElement
    target.style.opacity = "0.5"
  }

  const handleDragEnd = (e: React.DragEvent) => {
    const target = e.currentTarget as HTMLElement
    target.style.opacity = "1"
    setDraggedTask(null)
    setDragOverColumn(null)
  }

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
    setDragOverColumn(columnId)
  }

  const handleDragLeave = () => {
    setDragOverColumn(null)
  }

  const handleDrop = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData("text/plain")

    setColumns((prevColumns) => {
      const newColumns = [...prevColumns]
      let draggedTaskData: Task | null = null

      // Find and remove the task from its current column
      newColumns.forEach((column) => {
        const taskIndex = column.tasks.findIndex((task) => task.id === taskId)
        if (taskIndex !== -1) {
          draggedTaskData = column.tasks[taskIndex]
          column.tasks.splice(taskIndex, 1)
        }
      })

      // Add the task to the new column
      if (draggedTaskData) {
        const targetColumn = newColumns.find((column) => column.id === columnId)
        if (targetColumn) {
          targetColumn.tasks.push(draggedTaskData)
        }
      }

      return newColumns
    })

    setDraggedTask(null)
    setDragOverColumn(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t("language") === "vi" ? "Bảng Kanban" : "Kanban Board"}</h2>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          {t("tasks.new_task")}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((column) => {
          const ColumnIcon = column.icon
          const isDropTarget = dragOverColumn === column.id

          return (
            <Card
              key={column.id}
              className={`glass-card transition-all duration-200 ease-in-out ${
                isDropTarget ? "ring-2 ring-primary ring-offset-2 scale-[1.02]" : ""
              }`}
              onDragOver={(e) => handleDragOver(e, column.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <ColumnIcon className="h-4 w-4" />
                    {column.title}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {column.tasks.length}
                  </Badge>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3">
                {isDropTarget && column.tasks.length === 0 && (
                  <div className="h-24 border-2 border-dashed border-primary rounded-lg flex items-center justify-center text-sm text-muted-foreground animate-pulse">
                    Drop here
                  </div>
                )}

                {column.tasks.map((task) => (
                  <Card
                    key={task.id}
                    className={`cursor-move transition-all duration-200 ease-in-out border-l-4 ${getPriorityColor(
                      task.priority,
                    )} ${draggedTask === task.id ? "opacity-50 scale-95" : "hover:shadow-lg hover:scale-[1.02]"}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onDragEnd={handleDragEnd}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <h4 className="font-medium text-sm line-clamp-2">{task.title}</h4>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6">
                                <MoreHorizontal className="h-3 w-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="glass">
                              <DropdownMenuItem>{t("common.edit")}</DropdownMenuItem>
                              <DropdownMenuItem>{t("language") === "vi" ? "Sao chép" : "Duplicate"}</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">{t("common.delete")}</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1">
                          {task.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs px-2 py-0">
                              {tag}
                            </Badge>
                          ))}
                          {task.tags.length > 2 && (
                            <Badge variant="secondary" className="text-xs px-2 py-0">
                              +{task.tags.length - 2}
                            </Badge>
                          )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            {task.comments > 0 && (
                              <div className="flex items-center gap-1">
                                <MessageSquare className="h-3 w-3" />
                                {task.comments}
                              </div>
                            )}
                            {task.attachments > 0 && (
                              <div className="flex items-center gap-1">
                                <Paperclip className="h-3 w-3" />
                                {task.attachments}
                              </div>
                            )}
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </div>
                          </div>

                          <Avatar className="h-6 w-6 transition-all duration-200 ease-in-out hover:scale-110">
                            <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                            <AvatarFallback className="text-xs">{task.assignee.initials}</AvatarFallback>
                          </Avatar>
                        </div>

                        {/* Priority indicator */}
                        <div className="flex items-center gap-1">
                          <Flag
                            className={`h-3 w-3 ${
                              task.priority === "urgent"
                                ? "text-red-500"
                                : task.priority === "high"
                                  ? "text-orange-500"
                                  : task.priority === "medium"
                                    ? "text-yellow-500"
                                    : "text-green-500"
                            }`}
                          />
                          <span className="text-xs capitalize text-muted-foreground">{task.priority}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Add Task Button */}
                <Button
                  variant="ghost"
                  className="w-full h-12 border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-all duration-200 ease-in-out"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Thêm thẻ" : "Add card"}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
