"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useI18n } from "@/components/providers/i18n-provider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from "recharts"
import {
  Folder,
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Target,
  Download,
  Filter,
  RefreshCw
} from "lucide-react"

interface Project {
  id: string
  name: string
  status: "active" | "completed" | "on-hold" | "cancelled"
  progress: number
  startDate: string
  endDate: string
  budget: number
  spent: number
  teamSize: number
  completedTasks: number
  totalTasks: number
  priority: "low" | "medium" | "high"
  manager: string
}

export function ProjectReports() {
  const { t } = useI18n()
  const [selectedPeriod, setSelectedPeriod] = useState("3months")
  const [selectedProject, setSelectedProject] = useState("all")

  const projects: Project[] = [
    {
      id: "1",
      name: "WorkOS Platform",
      status: "active",
      progress: 75,
      startDate: "2024-01-15",
      endDate: "2024-12-31",
      budget: 150000,
      spent: 112500,
      teamSize: 8,
      completedTasks: 45,
      totalTasks: 60,
      priority: "high",
      manager: "Alice Johnson"
    },
    {
      id: "2",
      name: "Mobile App Redesign",
      status: "active",
      progress: 60,
      startDate: "2024-03-01",
      endDate: "2024-09-30",
      budget: 80000,
      spent: 48000,
      teamSize: 5,
      completedTasks: 28,
      totalTasks: 42,
      priority: "medium",
      manager: "Bob Smith"
    },
    {
      id: "3",
      name: "API Integration",
      status: "completed",
      progress: 100,
      startDate: "2024-02-01",
      endDate: "2024-05-15",
      budget: 50000,
      spent: 47500,
      teamSize: 3,
      completedTasks: 35,
      totalTasks: 35,
      priority: "high",
      manager: "Carol Davis"
    },
    {
      id: "4",
      name: "Security Audit",
      status: "on-hold",
      progress: 25,
      startDate: "2024-06-01",
      endDate: "2024-08-31",
      budget: 30000,
      spent: 7500,
      teamSize: 2,
      completedTasks: 8,
      totalTasks: 32,
      priority: "medium",
      manager: "David Wilson"
    }
  ]

  const monthlyData = [
    { month: "Jan", completed: 4, started: 6, budget: 45000 },
    { month: "Feb", completed: 6, started: 8, budget: 52000 },
    { month: "Mar", completed: 8, started: 5, budget: 48000 },
    { month: "Apr", completed: 12, started: 7, budget: 65000 },
    { month: "May", completed: 10, started: 9, budget: 58000 },
    { month: "Jun", completed: 14, started: 6, budget: 72000 },
  ]

  const statusData = [
    { name: t("language") === "vi" ? "Đang thực hiện" : "Active", value: 2, color: "#3b82f6" },
    { name: t("language") === "vi" ? "Hoàn thành" : "Completed", value: 1, color: "#10b981" },
    { name: t("language") === "vi" ? "Tạm dừng" : "On Hold", value: 1, color: "#f59e0b" },
    { name: t("language") === "vi" ? "Đã hủy" : "Cancelled", value: 0, color: "#ef4444" },
  ]

  const budgetData = [
    { name: "Q1", budget: 120000, spent: 98000 },
    { name: "Q2", budget: 150000, spent: 135000 },
    { name: "Q3", budget: 130000, spent: 115000 },
    { name: "Q4", budget: 180000, spent: 95000 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "completed":
        return "bg-green-100 text-green-800 border-green-300"
      case "on-hold":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600"
      case "medium":
        return "text-yellow-600"
      case "low":
        return "text-green-600"
      default:
        return "text-gray-600"
    }
  }

  const totalBudget = projects.reduce((sum, project) => sum + project.budget, 0)
  const totalSpent = projects.reduce((sum, project) => sum + project.spent, 0)
  const completedProjects = projects.filter(p => p.status === "completed").length
  const activeProjects = projects.filter(p => p.status === "active").length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            {t("language") === "vi" ? "Báo cáo dự án" : "Project Reports"}
          </h2>
          <p className="text-muted-foreground">
            {t("language") === "vi" 
              ? "Phân tích chi tiết về hiệu suất và tiến độ dự án"
              : "Detailed analytics and insights for project performance"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">
                {t("language") === "vi" ? "1 tháng" : "1 Month"}
              </SelectItem>
              <SelectItem value="3months">
                {t("language") === "vi" ? "3 tháng" : "3 Months"}
              </SelectItem>
              <SelectItem value="6months">
                {t("language") === "vi" ? "6 tháng" : "6 Months"}
              </SelectItem>
              <SelectItem value="1year">
                {t("language") === "vi" ? "1 năm" : "1 Year"}
              </SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            {t("language") === "vi" ? "Làm mới" : "Refresh"}
          </Button>

          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            {t("language") === "vi" ? "Xuất báo cáo" : "Export"}
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Folder className="h-5 w-5 text-primary" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Tổng dự án" : "Total Projects"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">
              {activeProjects} {t("language") === "vi" ? "đang hoạt động" : "active"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Hoàn thành" : "Completed"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedProjects}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((completedProjects / projects.length) * 100)}% {t("language") === "vi" ? "tỉ lệ thành công" : "success rate"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Ngân sách" : "Budget"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBudget.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              ${totalSpent.toLocaleString()} {t("language") === "vi" ? "đã chi tiêu" : "spent"}
              ({Math.round((totalSpent / totalBudget) * 100)}%)
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Thành viên nhóm" : "Team Members"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {projects.reduce((sum, project) => sum + project.teamSize, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              {t("language") === "vi" ? "Trên tất cả dự án" : "Across all projects"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Status Distribution */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>
              {t("language") === "vi" ? "Phân bố trạng thái dự án" : "Project Status Distribution"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                active: { label: "Active", color: "#3b82f6" },
                completed: { label: "Completed", color: "#10b981" },
                onHold: { label: "On Hold", color: "#f59e0b" },
                cancelled: { label: "Cancelled", color: "#ef4444" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={(entry) => `${entry.name}: ${entry.value}`}
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Budget vs Spent */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>
              {t("language") === "vi" ? "Ngân sách vs Chi tiêu" : "Budget vs Spent"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                budget: { label: "Budget", color: "#3b82f6" },
                spent: { label: "Spent", color: "#ef4444" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis tickFormatter={(value) => `$${value / 1000}k`} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="budget" fill="#3b82f6" name="Budget" />
                  <Bar dataKey="spent" fill="#ef4444" name="Spent" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Project List */}
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              {t("language") === "vi" ? "Chi tiết dự án" : "Project Details"}
            </CardTitle>
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {t("language") === "vi" ? "Tất cả dự án" : "All Projects"}
                </SelectItem>
                <SelectItem value="active">
                  {t("language") === "vi" ? "Đang hoạt động" : "Active"}
                </SelectItem>
                <SelectItem value="completed">
                  {t("language") === "vi" ? "Hoàn thành" : "Completed"}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold">{project.name}</h3>
                    <Badge className={getStatusColor(project.status)}>
                      {project.status === "active" 
                        ? (t("language") === "vi" ? "Đang thực hiện" : "Active")
                        : project.status === "completed"
                        ? (t("language") === "vi" ? "Hoàn thành" : "Completed")
                        : project.status === "on-hold"
                        ? (t("language") === "vi" ? "Tạm dừng" : "On Hold")
                        : (t("language") === "vi" ? "Đã hủy" : "Cancelled")
                      }
                    </Badge>
                    <div className={`text-sm font-medium ${getPriorityColor(project.priority)}`}>
                      {project.priority === "high" 
                        ? (t("language") === "vi" ? "Cao" : "High")
                        : project.priority === "medium"
                        ? (t("language") === "vi" ? "Trung bình" : "Medium")
                        : (t("language") === "vi" ? "Thấp" : "Low")
                      } {t("language") === "vi" ? "độ ưu tiên" : "Priority"}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {t("language") === "vi" ? "Quản lý bởi" : "Managed by"} {project.manager}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t("language") === "vi" ? "Tiến độ" : "Progress"}
                    </div>
                    <Progress value={project.progress} className="mt-1" />
                    <div className="text-xs text-muted-foreground mt-1">{project.progress}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t("language") === "vi" ? "Nhiệm vụ" : "Tasks"}
                    </div>
                    <div className="text-sm font-medium">
                      {project.completedTasks}/{project.totalTasks}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t("language") === "vi" ? "Ngân sách" : "Budget"}
                    </div>
                    <div className="text-sm font-medium">
                      ${project.spent.toLocaleString()}/${project.budget.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t("language") === "vi" ? "Nhóm" : "Team"}
                    </div>
                    <div className="text-sm font-medium">
                      {project.teamSize} {t("language") === "vi" ? "thành viên" : "members"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(project.startDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {new Date(project.endDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}