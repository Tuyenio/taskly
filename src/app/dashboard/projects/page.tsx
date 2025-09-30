"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { useI18n } from "@/components/providers/i18n-provider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  FolderKanban,
  Plus,
  Calendar,
  Users,
  TrendingUp,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Star,
  Clock,
  Target,
  Activity,
  PieChart,
  BarChart3,
  Settings,
  Share,
  Download,
  AlertTriangle,
  CheckCircle2,
  Pause,
  Play
} from "lucide-react"

export default function ProjectsPage() {
  const { t } = useI18n()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  interface Project {
    id: string
    name: string
    description: string
    progress: number
    status: "active" | "completed" | "paused" | "delayed"
    priority: "low" | "medium" | "high"
    dueDate: string
    startDate: string
    budget: number
    spent: number
    team: {
      name: string
      avatar: string
      initials: string
      role: string
    }[]
    tasks: {
      total: number
      completed: number
      inProgress: number
      blocked: number
    }
    category: string
    client?: string
    isFavorite: boolean
  }

  const projects: Project[] = [
    {
      id: "1",
      name: "WorkOS Platform v2.0",
      description: "Complete platform overhaul with new features, improved performance, and modern design system",
      progress: 75,
      status: "active",
      priority: "high",
      dueDate: "2024-12-15",
      startDate: "2024-06-01",
      budget: 150000,
      spent: 112500,
      team: [
        { name: "Sarah Wilson", avatar: "/sarah-wilson-portrait.png", initials: "SW", role: "Lead Developer" },
        { name: "Mike Chen", avatar: "/mike-chen.jpg", initials: "MC", role: "Backend Developer" },
        { name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED", role: "UI/UX Designer" },
        { name: "Alex Johnson", avatar: "/placeholder-user.jpg", initials: "AJ", role: "DevOps" },
      ],
      tasks: { total: 45, completed: 34, inProgress: 8, blocked: 3 },
      category: "Development",
      client: "Internal",
      isFavorite: true
    },
    {
      id: "2",
      name: "Mobile App Development",
      description: "Cross-platform mobile application with React Native for iOS and Android",
      progress: 45,
      status: "active",
      priority: "medium",
      dueDate: "2025-01-30",
      startDate: "2024-09-01",
      budget: 80000,
      spent: 36000,
      team: [
        { name: "Mike Chen", avatar: "/mike-chen.jpg", initials: "MC", role: "Mobile Developer" },
        { name: "John Doe", avatar: "/generic-person.png", initials: "JD", role: "QA Engineer" },
        { name: "Lisa Park", avatar: "/placeholder-user.jpg", initials: "LP", role: "Product Manager" },
      ],
      tasks: { total: 32, completed: 14, inProgress: 12, blocked: 6 },
      category: "Development",
      client: "TechCorp Inc.",
      isFavorite: false
    },
    {
      id: "3",
      name: "Marketing Campaign Q4",
      description: "Comprehensive end-of-year marketing campaign across digital and traditional channels",
      progress: 90,
      status: "active",
      priority: "high",
      dueDate: "2024-12-01",
      startDate: "2024-10-01",
      budget: 45000,
      spent: 40500,
      team: [
        { name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED", role: "Marketing Lead" },
        { name: "Sarah Wilson", avatar: "/sarah-wilson-portrait.png", initials: "SW", role: "Content Creator" },
        { name: "Tom Brown", avatar: "/placeholder-user.jpg", initials: "TB", role: "Graphic Designer" },
      ],
      tasks: { total: 20, completed: 18, inProgress: 2, blocked: 0 },
      category: "Marketing",
      client: "Various",
      isFavorite: true
    },
    {
      id: "4",
      name: "Data Migration Project",
      description: "Migrate legacy database to new cloud infrastructure with zero downtime",
      progress: 30,
      status: "delayed",
      priority: "high",
      dueDate: "2024-11-30",
      startDate: "2024-08-15",
      budget: 60000,
      spent: 18000,
      team: [
        { name: "Alex Johnson", avatar: "/placeholder-user.jpg", initials: "AJ", role: "Data Engineer" },
        { name: "Mike Chen", avatar: "/mike-chen.jpg", initials: "MC", role: "Backend Developer" },
      ],
      tasks: { total: 25, completed: 7, inProgress: 5, blocked: 13 },
      category: "Infrastructure",
      client: "Internal",
      isFavorite: false
    },
    {
      id: "5",
      name: "Security Audit & Compliance",
      description: "Comprehensive security review and compliance certification for enterprise clients",
      progress: 100,
      status: "completed",
      priority: "medium",
      dueDate: "2024-10-15",
      startDate: "2024-08-01",
      budget: 25000,
      spent: 24000,
      team: [
        { name: "Security Expert", avatar: "/placeholder-user.jpg", initials: "SE", role: "Security Consultant" },
        { name: "Compliance Officer", avatar: "/placeholder-user.jpg", initials: "CO", role: "Compliance" },
      ],
      tasks: { total: 15, completed: 15, inProgress: 0, blocked: 0 },
      category: "Security",
      client: "Enterprise Corp",
      isFavorite: false
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/20 dark:text-green-400"
      case "delayed":
        return "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/20 dark:text-red-400"
      case "paused":
        return "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/20 dark:text-yellow-400"
      default:
        return "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/20 dark:text-blue-400"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 dark:text-red-400"
      case "medium":
        return "text-yellow-600 dark:text-yellow-400"
      case "low":
        return "text-green-600 dark:text-green-400"
      default:
        return "text-gray-600 dark:text-gray-400"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4" />
      case "delayed":
        return <AlertTriangle className="h-4 w-4" />
      case "paused":
        return <Pause className="h-4 w-4" />
      default:
        return <Play className="h-4 w-4" />
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || project.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const projectStats = {
    total: projects.length,
    active: projects.filter(p => p.status === "active").length,
    completed: projects.filter(p => p.status === "completed").length,
    delayed: projects.filter(p => p.status === "delayed").length,
    paused: projects.filter(p => p.status === "paused").length,
    totalBudget: projects.reduce((sum, p) => sum + p.budget, 0),
    totalSpent: projects.reduce((sum, p) => sum + p.spent, 0),
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t("nav.projects")}</h1>
            <p className="text-muted-foreground">
              {t("language") === "vi" 
                ? "Quản lý và theo dõi tiến độ dự án của bạn"
                : "Manage and track your project progress"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Xuất" : "Export"}
            </Button>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Dự án mới" : "New Project"}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>
                    {t("language") === "vi" ? "Tạo dự án mới" : "Create New Project"}
                  </DialogTitle>
                  <DialogDescription>
                    {t("language") === "vi" 
                      ? "Tạo một dự án mới để bắt đầu theo dõi tiến độ"
                      : "Create a new project to start tracking progress"}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <Input placeholder={t("language") === "vi" ? "Tên dự án" : "Project name"} />
                  <Input placeholder={t("language") === "vi" ? "Mô tả" : "Description"} />
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder={t("language") === "vi" ? "Danh mục" : "Category"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="infrastructure">Infrastructure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    {t("common.cancel")}
                  </Button>
                  <Button onClick={() => setIsCreateDialogOpen(false)}>
                    {t("common.create")}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <FolderKanban className="h-5 w-5 text-primary" />
                <CardTitle className="text-sm">
                  {t("language") === "vi" ? "Tổng dự án" : "Total Projects"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{projectStats.total}</div>
              <p className="text-xs text-muted-foreground">
                {projectStats.active} {t("language") === "vi" ? "đang hoạt động" : "active"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm">
                  {t("language") === "vi" ? "Hoàn thành" : "Completed"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{projectStats.completed}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((projectStats.completed / projectStats.total) * 100)}% {t("language") === "vi" ? "tỉ lệ thành công" : "success rate"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-sm">
                  {t("language") === "vi" ? "Tổng ngân sách" : "Total Budget"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${projectStats.totalBudget.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                ${projectStats.totalSpent.toLocaleString()} {t("language") === "vi" ? "đã chi tiêu" : "spent"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <CardTitle className="text-sm">
                  {t("language") === "vi" ? "Cần chú ý" : "Needs Attention"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{projectStats.delayed + projectStats.paused}</div>
              <p className="text-xs text-muted-foreground">
                {projectStats.delayed} {t("language") === "vi" ? "trễ hạn" : "delayed"}, {projectStats.paused} {t("language") === "vi" ? "tạm dừng" : "paused"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("language") === "vi" ? "Tìm kiếm dự án..." : "Search projects..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                {t("language") === "vi" ? "Tất cả trạng thái" : "All Status"}
              </SelectItem>
              <SelectItem value="active">
                {t("language") === "vi" ? "Đang hoạt động" : "Active"}
              </SelectItem>
              <SelectItem value="completed">
                {t("language") === "vi" ? "Hoàn thành" : "Completed"}
              </SelectItem>
              <SelectItem value="paused">
                {t("language") === "vi" ? "Tạm dừng" : "Paused"}
              </SelectItem>
              <SelectItem value="delayed">
                {t("language") === "vi" ? "Trễ hạn" : "Delayed"}
              </SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-1 border rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <PieChart className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <BarChart3 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="glass-card hover:shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg">
                      <FolderKanban className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {project.name}
                        </CardTitle>
                        {project.isFavorite && (
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className={getStatusColor(project.status)}>
                          {getStatusIcon(project.status)}
                          <span className="ml-1">
                            {project.status === "active" 
                              ? (t("language") === "vi" ? "Đang hoạt động" : "Active")
                              : project.status === "completed"
                              ? (t("language") === "vi" ? "Hoàn thành" : "Completed")
                              : project.status === "paused"
                              ? (t("language") === "vi" ? "Tạm dừng" : "Paused")
                              : (t("language") === "vi" ? "Trễ hạn" : "Delayed")
                            }
                          </span>
                        </Badge>
                        <span className={`text-xs font-medium ${getPriorityColor(project.priority)}`}>
                          {project.priority === "high" 
                            ? (t("language") === "vi" ? "Cao" : "High")
                            : project.priority === "medium"
                            ? (t("language") === "vi" ? "Trung bình" : "Medium")
                            : (t("language") === "vi" ? "Thấp" : "Low")
                          } {t("language") === "vi" ? "độ ưu tiên" : "Priority"}
                        </span>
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
                      <DropdownMenuLabel>
                        {t("language") === "vi" ? "Hành động" : "Actions"}
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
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
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">
                      {t("language") === "vi" ? "Tiến độ" : "Progress"}
                    </span>
                    <span className="font-bold text-primary">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-3 bg-muted" />
                </div>

                {/* Budget Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">
                      {t("language") === "vi" ? "Ngân sách" : "Budget"}
                    </span>
                    <span className="font-bold">
                      ${project.spent.toLocaleString()}/${project.budget.toLocaleString()}
                    </span>
                  </div>
                  <Progress 
                    value={(project.spent / project.budget) * 100} 
                    className="h-2" 
                  />
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">
                        {new Date(project.dueDate).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Hạn chót" : "Due date"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">
                        {project.tasks.completed}/{project.tasks.total}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Nhiệm vụ" : "Tasks"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Team */}
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">
                      {t("language") === "vi" ? "Nhóm" : "Team"} ({project.team.length})
                    </span>
                  </div>
                  <div className="flex -space-x-2">
                    {project.team.slice(0, 4).map((member, index) => (
                      <Avatar key={index} className="h-8 w-8 border-2 border-background ring-2 ring-background">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                        <AvatarFallback className="text-xs font-medium">{member.initials}</AvatarFallback>
                      </Avatar>
                    ))}
                    {project.team.length > 4 && (
                      <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                        <span className="text-xs font-medium">+{project.team.length - 4}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Category & Client */}
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                  {project.client && (
                    <span>{t("language") === "vi" ? "Khách hàng:" : "Client:"} {project.client}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <FolderKanban className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">
              {t("language") === "vi" ? "Không tìm thấy dự án" : "No projects found"}
            </h3>
            <p className="text-muted-foreground">
              {t("language") === "vi" 
                ? "Thử thay đổi bộ lọc hoặc tạo dự án mới"
                : "Try adjusting your filters or create a new project"}
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
