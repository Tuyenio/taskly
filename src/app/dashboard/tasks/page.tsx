"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TaskListView } from "@/components/tasks/task-list-view"
import { KanbanBoard } from "@/components/tasks/kanban-board"
import { CalendarView } from "@/components/tasks/calendar-view"
import { TimelineView } from "@/components/tasks/timeline-view"
import { TaskDetailPanel } from "@/components/tasks/task-detail-panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/components/providers/i18n-provider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { 
  List, 
  Kanban, 
  Calendar, 
  BarChart3, 
  Plus, 
  Search, 
  Filter, 
  SortAsc, 
  MoreHorizontal,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Star,
  Users,
  Target,
  Zap,
  TrendingUp,
  Activity,
  Download,
  Settings,
  Eye,
  Edit,
  Trash2,
  Share,
  Tag,
  Calendar as CalendarIcon,
  User,
  Flag,
  MessageSquare,
  Paperclip,
  Timer,
  Play,
  Pause,
  RefreshCw
} from "lucide-react"

export default function TasksPage() {
  const { t } = useI18n()
  const [activeView, setActiveView] = useState("list")
  const [isDetailPanelOpen, setIsDetailPanelOpen] = useState(false)
  const [selectedTaskId, setSelectedTaskId] = useState<string>()
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [assigneeFilter, setAssigneeFilter] = useState("all")

  // Enhanced task data
  const tasks = [
    {
      id: "1",
      title: "Design new user interface for mobile app",
      description: "Create wireframes and mockups for the new mobile application interface with improved user experience",
      status: "in-progress",
      priority: "high",
      assignee: {
        id: "1",
        name: "Sarah Wilson",
        email: "sarah@company.com",
        avatar: "/sarah-wilson-portrait.png",
        initials: "SW"
      },
      project: {
        id: "1",
        name: "Mobile App Redesign",
        color: "#3B82F6"
      },
      dueDate: "2024-01-20",
      createdDate: "2024-01-10",
      tags: ["design", "mobile", "ui/ux"],
      timeTracked: 12.5,
      estimatedTime: 20,
      completedSubtasks: 3,
      totalSubtasks: 8,
      comments: 5,
      attachments: 2,
      isStarred: true
    },
    {
      id: "2",
      title: "Implement user authentication system",
      description: "Build secure login, registration, and password recovery functionality with JWT tokens",
      status: "todo",
      priority: "high",
      assignee: {
        id: "2",
        name: "Mike Chen",
        email: "mike@company.com",
        avatar: "/mike-chen.jpg",
        initials: "MC"
      },
      project: {
        id: "2",
        name: "Backend API",
        color: "#10B981"
      },
      dueDate: "2024-01-25",
      createdDate: "2024-01-12",
      tags: ["backend", "security", "api"],
      timeTracked: 0,
      estimatedTime: 16,
      completedSubtasks: 0,
      totalSubtasks: 5,
      comments: 2,
      attachments: 1,
      isStarred: false
    },
    {
      id: "3",
      title: "Update project documentation",
      description: "Review and update all project documentation including API specs and user guides",
      status: "completed",
      priority: "medium",
      assignee: {
        id: "3",
        name: "Emily Davis",
        email: "emily@company.com",
        avatar: "/emily-davis.jpg",
        initials: "ED"
      },
      project: {
        id: "3",
        name: "Documentation",
        color: "#F59E0B"
      },
      dueDate: "2024-01-15",
      createdDate: "2024-01-08",
      tags: ["documentation", "api", "guides"],
      timeTracked: 8,
      estimatedTime: 8,
      completedSubtasks: 4,
      totalSubtasks: 4,
      comments: 3,
      attachments: 0,
      isStarred: false
    },
    {
      id: "4",
      title: "Performance optimization review",
      description: "Analyze application performance and identify bottlenecks for optimization",
      status: "review",
      priority: "medium",
      assignee: {
        id: "1",
        name: "Sarah Wilson",
        email: "sarah@company.com",
        avatar: "/sarah-wilson-portrait.png",
        initials: "SW"
      },
      project: {
        id: "4",
        name: "Performance",
        color: "#8B5CF6"
      },
      dueDate: "2024-01-30",
      createdDate: "2024-01-14",
      tags: ["performance", "optimization", "analysis"],
      timeTracked: 6,
      estimatedTime: 12,
      completedSubtasks: 2,
      totalSubtasks: 6,
      comments: 7,
      attachments: 3,
      isStarred: true
    },
  ]

  // Task statistics
  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === "completed").length,
    inProgress: tasks.filter(t => t.status === "in-progress").length,
    todo: tasks.filter(t => t.status === "todo").length,
    review: tasks.filter(t => t.status === "review").length,
    overdue: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== "completed").length,
    highPriority: tasks.filter(t => t.priority === "high").length,
    totalTimeTracked: tasks.reduce((sum, t) => sum + t.timeTracked, 0),
    avgCompletionRate: Math.round((tasks.reduce((sum, t) => sum + (t.completedSubtasks / t.totalSubtasks), 0) / tasks.length) * 100)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/20 dark:text-green-400"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/20 dark:text-blue-400"
      case "review":
        return "bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/20 dark:text-purple-400"
      case "todo":
        return "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-400"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/20 dark:text-red-400"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "low":
        return "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/20 dark:text-blue-400"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4" />
      case "in-progress":
        return <Play className="h-4 w-4" />
      case "review":
        return <Eye className="h-4 w-4" />
      case "todo":
        return <Clock className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesStatus = statusFilter === "all" || task.status === statusFilter
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter
    const matchesAssignee = assigneeFilter === "all" || task.assignee.id === assigneeFilter
    return matchesSearch && matchesStatus && matchesPriority && matchesAssignee
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              {t("nav.tasks")}
            </h1>
            <p className="text-muted-foreground mt-1">
              {t("language") === "vi"
                ? "Quản lý và theo dõi tất cả công việc của bạn với các công cụ nâng cao"
                : "Manage and track all your tasks with advanced tools"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Xuất" : "Export"}
            </Button>
            <Button variant="outline" size="sm">
              <Timer className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Theo dõi thời gian" : "Time Tracker"}
            </Button>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Nhiệm vụ mới" : "New Task"}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>
                    {t("language") === "vi" ? "Tạo nhiệm vụ mới" : "Create New Task"}
                  </DialogTitle>
                  <DialogDescription>
                    {t("language") === "vi" 
                      ? "Tạo một nhiệm vụ mới và gán cho thành viên trong nhóm"
                      : "Create a new task and assign it to team members"}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <Input placeholder={t("language") === "vi" ? "Tiêu đề nhiệm vụ" : "Task title"} />
                  <Input placeholder={t("language") === "vi" ? "Mô tả" : "Description"} />
                  <div className="grid grid-cols-2 gap-4">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder={t("language") === "vi" ? "Độ ưu tiên" : "Priority"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">{t("language") === "vi" ? "Cao" : "High"}</SelectItem>
                        <SelectItem value="medium">{t("language") === "vi" ? "Trung bình" : "Medium"}</SelectItem>
                        <SelectItem value="low">{t("language") === "vi" ? "Thấp" : "Low"}</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder={t("language") === "vi" ? "Người thực hiện" : "Assignee"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Sarah Wilson</SelectItem>
                        <SelectItem value="2">Mike Chen</SelectItem>
                        <SelectItem value="3">Emily Davis</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Input type="date" placeholder={t("language") === "vi" ? "Hạn chót" : "Due date"} />
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    {t("language") === "vi" ? "Hủy" : "Cancel"}
                  </Button>
                  <Button onClick={() => setIsCreateDialogOpen(false)}>
                    {t("language") === "vi" ? "Tạo nhiệm vụ" : "Create Task"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Task Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Tổng" : "Total"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{taskStats.total}</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Hoàn thành" : "Completed"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{taskStats.completed}</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Play className="h-4 w-4 text-blue-600" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Đang làm" : "In Progress"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{taskStats.inProgress}</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-600" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Chờ làm" : "To Do"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-600">{taskStats.todo}</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Quá hạn" : "Overdue"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{taskStats.overdue}</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-purple-600" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Giờ làm" : "Hours"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{taskStats.totalTimeTracked}h</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("language") === "vi" ? "Tìm kiếm nhiệm vụ..." : "Search tasks..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("language") === "vi" ? "Tất cả" : "All Status"}</SelectItem>
              <SelectItem value="todo">{t("language") === "vi" ? "Chờ làm" : "To Do"}</SelectItem>
              <SelectItem value="in-progress">{t("language") === "vi" ? "Đang làm" : "In Progress"}</SelectItem>
              <SelectItem value="review">{t("language") === "vi" ? "Đánh giá" : "Review"}</SelectItem>
              <SelectItem value="completed">{t("language") === "vi" ? "Hoàn thành" : "Completed"}</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("language") === "vi" ? "Tất cả ưu tiên" : "All Priority"}</SelectItem>
              <SelectItem value="high">{t("language") === "vi" ? "Cao" : "High"}</SelectItem>
              <SelectItem value="medium">{t("language") === "vi" ? "Trung bình" : "Medium"}</SelectItem>
              <SelectItem value="low">{t("language") === "vi" ? "Thấp" : "Low"}</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm">
            <SortAsc className="h-4 w-4 mr-2" />
            {t("language") === "vi" ? "Sắp xếp" : "Sort"}
          </Button>

          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            {t("language") === "vi" ? "Làm mới" : "Refresh"}
          </Button>
        </div>

        {/* View Tabs */}
        <Tabs value={activeView} onValueChange={setActiveView} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="list" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              {t("language") === "vi" ? "Danh sách" : "List"}
            </TabsTrigger>
            <TabsTrigger value="kanban" className="flex items-center gap-2">
              <Kanban className="h-4 w-4" />
              Kanban
            </TabsTrigger>
            <TabsTrigger value="calendar" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {t("nav.calendar")}
            </TabsTrigger>
            <TabsTrigger value="timeline" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Timeline
            </TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="mt-6">
            <div className="space-y-4">
              {filteredTasks.map((task) => (
                <Card key={task.id} className="glass-card hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="flex items-center gap-3">
                            {task.isStarred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: task.project.color }} />
                          </div>
                          
                          <div className="flex-1 space-y-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                                {task.title}
                              </h3>
                              <Badge variant="outline" className={getStatusColor(task.status)}>
                                {getStatusIcon(task.status)}
                                <span className="ml-1">
                                  {task.status === "completed" 
                                    ? (t("language") === "vi" ? "Hoàn thành" : "Completed")
                                    : task.status === "in-progress"
                                    ? (t("language") === "vi" ? "Đang làm" : "In Progress")
                                    : task.status === "review"
                                    ? (t("language") === "vi" ? "Đánh giá" : "Review")
                                    : (t("language") === "vi" ? "Chờ làm" : "To Do")
                                  }
                                </span>
                              </Badge>
                              <Badge variant="outline" className={getPriorityColor(task.priority)}>
                                <Flag className="h-3 w-3 mr-1" />
                                {task.priority === "high" 
                                  ? (t("language") === "vi" ? "Cao" : "High")
                                  : task.priority === "medium"
                                  ? (t("language") === "vi" ? "Trung bình" : "Medium")
                                  : (t("language") === "vi" ? "Thấp" : "Low")
                                }
                              </Badge>
                            </div>

                            <p className="text-muted-foreground text-sm line-clamp-2 max-w-2xl">
                              {task.description}
                            </p>

                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} />
                                  <AvatarFallback className="text-xs">{task.assignee.initials}</AvatarFallback>
                                </Avatar>
                                <span>{task.assignee.name}</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <CalendarIcon className="h-4 w-4" />
                                <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <Tag className="h-4 w-4" />
                                <span>{task.project.name}</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <Timer className="h-4 w-4" />
                                <span>{task.timeTracked}h / {task.estimatedTime}h</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">
                                    {task.completedSubtasks}/{task.totalSubtasks} {t("language") === "vi" ? "nhiệm vụ con" : "subtasks"}
                                  </span>
                                  <Progress value={(task.completedSubtasks / task.totalSubtasks) * 100} className="w-16 h-2" />
                                </div>
                                
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                  {task.comments > 0 && (
                                    <div className="flex items-center gap-1">
                                      <MessageSquare className="h-4 w-4" />
                                      <span>{task.comments}</span>
                                    </div>
                                  )}
                                  {task.attachments > 0 && (
                                    <div className="flex items-center gap-1">
                                      <Paperclip className="h-4 w-4" />
                                      <span>{task.attachments}</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                {task.tags.slice(0, 3).map((tag, index) => (
                                  <Badge key={index} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>{t("language") === "vi" ? "Hành động" : "Actions"}</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => {
                            setSelectedTaskId(task.id)
                            setIsDetailPanelOpen(true)
                          }}>
                            <Eye className="h-4 w-4 mr-2" />
                            {t("language") === "vi" ? "Xem chi tiết" : "View Details"}
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            {t("language") === "vi" ? "Chỉnh sửa" : "Edit"}
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Share className="h-4 w-4 mr-2" />
                            {t("language") === "vi" ? "Chia sẻ" : "Share"}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="h-4 w-4 mr-2" />
                            {t("language") === "vi" ? "Xóa" : "Delete"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="kanban" className="mt-6">
            <KanbanBoard />
          </TabsContent>

          <TabsContent value="calendar" className="mt-6">
            <CalendarView />
          </TabsContent>

          <TabsContent value="timeline" className="mt-6">
            <TimelineView />
          </TabsContent>
        </Tabs>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">
              {t("language") === "vi" ? "Không tìm thấy nhiệm vụ" : "No tasks found"}
            </h3>
            <p className="text-muted-foreground">
              {t("language") === "vi" 
                ? "Thử thay đổi bộ lọc hoặc tạo nhiệm vụ mới"
                : "Try adjusting your filters or create a new task"}
            </p>
          </div>
        )}

        {/* Task Detail Panel */}
        <TaskDetailPanel
          isOpen={isDetailPanelOpen}
          onClose={() => setIsDetailPanelOpen(false)}
          taskId={selectedTaskId}
        />
      </div>
    </DashboardLayout>
  )
}
