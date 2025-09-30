"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useI18n } from "@/components/providers/i18n-provider"
import {
  Search,
  Filter,
  MoreHorizontal,
  Calendar,
  User,
  Flag,
  CheckSquare,
  Clock,
  AlertCircle,
  Plus,
} from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "review" | "done"
  priority: "low" | "medium" | "high" | "urgent"
  assignee: {
    name: string
    avatar: string
    initials: string
  }
  dueDate: string
  project: string
  tags: string[]
}

export function TaskListView() {
  const { t } = useI18n()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTasks, setSelectedTasks] = useState<string[]>([])

  const tasks: Task[] = [
    {
      id: "1",
      title: "Design new landing page",
      description: "Create wireframes and mockups for the new marketing landing page",
      status: "in-progress",
      priority: "high",
      assignee: {
        name: "Sarah Wilson",
        avatar: "/sarah-wilson-portrait.png",
        initials: "SW",
      },
      dueDate: "2024-12-15",
      project: "Website Redesign",
      tags: ["design", "marketing"],
    },
    {
      id: "2",
      title: "Implement user authentication",
      description: "Set up OAuth integration and user session management",
      status: "todo",
      priority: "urgent",
      assignee: {
        name: "Mike Chen",
        avatar: "/mike-chen.jpg",
        initials: "MC",
      },
      dueDate: "2024-12-10",
      project: "Mobile App",
      tags: ["development", "security"],
    },
    {
      id: "3",
      title: "Write API documentation",
      description: "Document all REST endpoints with examples and response schemas",
      status: "review",
      priority: "medium",
      assignee: {
        name: "Emily Davis",
        avatar: "/emily-davis.jpg",
        initials: "ED",
      },
      dueDate: "2024-12-20",
      project: "API Integration",
      tags: ["documentation", "api"],
    },
    {
      id: "4",
      title: "Conduct user interviews",
      description: "Interview 10 users about their experience with the current product",
      status: "done",
      priority: "low",
      assignee: {
        name: "John Doe",
        avatar: "/generic-person.png",
        initials: "JD",
      },
      dueDate: "2024-12-05",
      project: "User Research",
      tags: ["research", "ux"],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "todo":
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
      case "in-progress":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
      case "review":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "done":
        return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "text-green-600 dark:text-green-400"
      case "medium":
        return "text-yellow-600 dark:text-yellow-400"
      case "high":
        return "text-orange-600 dark:text-orange-400"
      case "urgent":
        return "text-red-600 dark:text-red-400"
      default:
        return "text-gray-600 dark:text-gray-400"
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "urgent":
        return AlertCircle
      case "high":
        return Flag
      default:
        return Flag
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "todo":
        return CheckSquare
      case "in-progress":
        return Clock
      case "review":
        return AlertCircle
      case "done":
        return CheckSquare
      default:
        return CheckSquare
    }
  }

  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.project.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleTaskSelect = (taskId: string) => {
    setSelectedTasks((prev) => (prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]))
  }

  const handleSelectAll = () => {
    if (selectedTasks.length === filteredTasks.length) {
      setSelectedTasks([])
    } else {
      setSelectedTasks(filteredTasks.map((task) => task.id))
    }
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CheckSquare className="h-5 w-5" />
            {t("nav.tasks")}
          </CardTitle>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            {t("tasks.new_task")}
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("common.search")}
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            {t("language") === "vi" ? "Lọc" : "Filter"}
          </Button>
        </div>

        {/* Bulk Actions */}
        {selectedTasks.length > 0 && (
          <div className="flex items-center gap-4 p-3 bg-muted rounded-lg">
            <span className="text-sm font-medium">
              {selectedTasks.length} {t("language") === "vi" ? "đã chọn" : "selected"}
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                {t("language") === "vi" ? "Gán người" : "Assign"}
              </Button>
              <Button variant="outline" size="sm">
                {t("language") === "vi" ? "Thay đổi trạng thái" : "Change Status"}
              </Button>
              <Button variant="outline" size="sm">
                {t("common.delete")}
              </Button>
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {/* Header Row */}
          <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
            <div className="col-span-1">
              <Checkbox
                checked={selectedTasks.length === filteredTasks.length && filteredTasks.length > 0}
                onCheckedChange={handleSelectAll}
              />
            </div>
            <div className="col-span-4">{t("tasks.title")}</div>
            <div className="col-span-2">{t("tasks.assignee")}</div>
            <div className="col-span-1">{t("tasks.priority")}</div>
            <div className="col-span-2">{t("tasks.status")}</div>
            <div className="col-span-1">{t("tasks.due_date")}</div>
            <div className="col-span-1"></div>
          </div>

          {/* Task Rows */}
          {filteredTasks.map((task) => {
            const StatusIcon = getStatusIcon(task.status)
            const PriorityIcon = getPriorityIcon(task.priority)

            return (
              <div
                key={task.id}
                className="grid grid-cols-12 gap-4 items-center py-3 border-b border-border/50 hover:bg-muted/50 rounded-lg px-2 transition-colors"
              >
                <div className="col-span-1">
                  <Checkbox
                    checked={selectedTasks.includes(task.id)}
                    onCheckedChange={() => handleTaskSelect(task.id)}
                  />
                </div>

                <div className="col-span-4">
                  <div className="space-y-1">
                    <h4 className="font-medium text-sm">{task.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-1">{task.description}</p>
                    <div className="flex gap-1">
                      {task.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs px-2 py-0">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-span-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                      <AvatarFallback className="text-xs">{task.assignee.initials}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{task.assignee.name}</span>
                  </div>
                </div>

                <div className="col-span-1">
                  <div className="flex items-center gap-1">
                    <PriorityIcon className={`h-4 w-4 ${getPriorityColor(task.priority)}`} />
                    <span className={`text-xs capitalize ${getPriorityColor(task.priority)}`}>{task.priority}</span>
                  </div>
                </div>

                <div className="col-span-2">
                  <Badge className={`${getStatusColor(task.status)} border-0`}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {task.status.replace("-", " ")}
                  </Badge>
                </div>

                <div className="col-span-1">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {new Date(task.dueDate).toLocaleDateString()}
                  </div>
                </div>

                <div className="col-span-1">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="glass">
                      <DropdownMenuItem>
                        <User className="mr-2 h-4 w-4" />
                        {t("language") === "vi" ? "Gán người" : "Assign"}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Flag className="mr-2 h-4 w-4" />
                        {t("language") === "vi" ? "Thay đổi độ ưu tiên" : "Change Priority"}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Calendar className="mr-2 h-4 w-4" />
                        {t("language") === "vi" ? "Đặt hạn chót" : "Set Due Date"}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">{t("common.delete")}</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            )
          })}
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <CheckSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">
              {t("language") === "vi" ? "Không tìm thấy công việc" : "No tasks found"}
            </h3>
            <p className="text-muted-foreground">
              {t("language") === "vi"
                ? "Thử thay đổi bộ lọc hoặc tạo công việc mới"
                : "Try adjusting your filters or create a new task"}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
