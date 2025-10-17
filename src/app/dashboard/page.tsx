"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { OverviewCards } from "@/components/dashboard/overview-cards"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickStats } from "@/components/dashboard/quick-stats"
import { AISuggestions } from "@/components/ai/ai-suggestions"
import { AIChatPanel } from "@/components/ai/ai-chat-panel"
import { ExportReportDialog } from "@/components/ui/export-report-dialog"
import { NotificationCenter } from "@/components/ui/notification-center"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Users, 
  Calendar,
  Activity,
  Target,
  Zap,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Plus,
  Bell,
  Star,
  Filter,
  Download,
  Settings,
  RefreshCw
} from "lucide-react"
import { useI18n } from "@/components/providers/i18n-provider"

export default function DashboardPage() {
  const [isChatMinimized, setIsChatMinimized] = useState(true)
  const [selectedTimeframe, setSelectedTimeframe] = useState("week")
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false)
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState(false)
  const { t } = useI18n()

  // Enhanced mock data with more realistic information
  const mockTasks = [
    { 
      id: 1, 
      title: "Review project proposal for Q1 initiatives", 
      priority: "high", 
      dueDate: "2024-01-15",
      assignee: "John Doe",
      project: "Website Redesign",
      status: "in-progress"
    },
    { 
      id: 2, 
      title: "Update team documentation and processes", 
      priority: "medium", 
      dueDate: "2024-01-18",
      assignee: "Sarah Wilson",
      project: "Mobile App",
      status: "pending"
    },
    { 
      id: 3, 
      title: "Conduct user research interviews", 
      priority: "high", 
      dueDate: "2024-01-20",
      assignee: "Mike Chen",
      project: "User Research",
      status: "completed"
    },
  ]

  const mockProjects = [
    { 
      id: 1, 
      name: "Website Redesign", 
      progress: 75, 
      team: 5,
      budget: 50000,
      spent: 37500,
      status: "on-track",
      dueDate: "2024-02-15",
      priority: "high"
    },
    { 
      id: 2, 
      name: "Mobile App Development", 
      progress: 45, 
      team: 3,
      budget: 80000,
      spent: 32000,
      status: "delayed",
      dueDate: "2024-03-30",
      priority: "high"
    },
    { 
      id: 3, 
      name: "Marketing Campaign", 
      progress: 90, 
      team: 4,
      budget: 25000,
      spent: 22500,
      status: "ahead",
      dueDate: "2024-01-25",
      priority: "medium"
    },
  ]

  // Performance metrics
  const performanceMetrics = {
    tasksCompleted: 28,
    tasksCompletedChange: 12,
    projectsOnTrack: 3,
    projectsOnTrackChange: -1,
    teamProductivity: 87,
    teamProductivityChange: 5,
    budgetUtilization: 78,
    budgetUtilizationChange: -3,
  }

  // Recent achievements
  const achievements = [
    {
      id: 1,
      title: "Project Milestone Achieved",
      description: "Website Redesign reached 75% completion",
      date: "2024-01-12",
      type: "milestone",
      icon: Target
    },
    {
      id: 2,
      title: "Team Performance",
      description: "Development team exceeded velocity targets",
      date: "2024-01-11",
      type: "performance",
      icon: Award
    },
    {
      id: 3,
      title: "Budget Efficiency",
      description: "Marketing campaign under budget by 10%",
      date: "2024-01-10",
      type: "budget",
      icon: TrendingUp
    },
  ]

  // Quick actions
  const quickActions = [
    { 
      label: t("language") === "vi" ? "Tạo nhiệm vụ" : "Create Task", 
      icon: Plus, 
      action: () => window.location.href = "/dashboard/tasks?action=create"
    },
    { 
      label: t("language") === "vi" ? "Dự án mới" : "New Project", 
      icon: Target, 
      action: () => window.location.href = "/dashboard/projects?action=create"
    },
    { 
      label: t("language") === "vi" ? "Mời thành viên" : "Invite Member", 
      icon: Users, 
      action: () => window.location.href = "/dashboard/teams?action=invite"
    },
    { 
      label: t("language") === "vi" ? "Lịch họp" : "Schedule Meeting", 
      icon: Calendar, 
      action: () => window.location.href = "/dashboard/calendar?action=create"
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-track":
      case "ahead":
        return "text-green-600 dark:text-green-400"
      case "delayed":
        return "text-red-600 dark:text-red-400"
      case "at-risk":
        return "text-yellow-600 dark:text-yellow-400"
      default:
        return "text-blue-600 dark:text-blue-400"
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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              {t("language") === "vi" ? "Chào mừng trở lại, John" : "Welcome back, John"}
            </h1>
            <p className="text-muted-foreground mt-1">
              {t("language") === "vi" 
                ? "Đây là những gì đang diễn ra với các dự án của bạn hôm nay." 
                : "Here's what's happening with your projects today."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Làm mới" : "Refresh"}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsExportDialogOpen(true)}>
              <Download className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Xuất báo cáo" : "Export Report"}
            </Button>
            <Button size="sm" onClick={() => setIsNotificationCenterOpen(true)}>
              <Bell className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Thông báo" : "Notifications"}
            </Button>
          </div>
        </div>

        {/* Performance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="glass-card hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  {t("language") === "vi" ? "Nhiệm vụ hoàn thành" : "Tasks Completed"}
                </CardTitle>
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{performanceMetrics.tasksCompleted}</span>
                <Badge variant="outline" className="text-green-600 border-green-300">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +{performanceMetrics.tasksCompletedChange}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {t("language") === "vi" ? "Tuần này" : "This week"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  {t("language") === "vi" ? "Dự án đúng tiến độ" : "Projects On Track"}
                </CardTitle>
                <Target className="h-5 w-5 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{performanceMetrics.projectsOnTrack}</span>
                <Badge variant="outline" className="text-red-600 border-red-300">
                  <ArrowDownRight className="h-3 w-3 mr-1" />
                  {performanceMetrics.projectsOnTrackChange}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {t("language") === "vi" ? "Tổng cộng 5 dự án" : "Out of 5 projects"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  {t("language") === "vi" ? "Hiệu suất nhóm" : "Team Productivity"}
                </CardTitle>
                <Activity className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{performanceMetrics.teamProductivity}%</span>
                <Badge variant="outline" className="text-green-600 border-green-300">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +{performanceMetrics.teamProductivityChange}%
                </Badge>
              </div>
              <Progress value={performanceMetrics.teamProductivity} className="mt-2 h-2" />
            </CardContent>
          </Card>

          <Card className="glass-card hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  {t("language") === "vi" ? "Sử dụng ngân sách" : "Budget Utilization"}
                </CardTitle>
                <TrendingUp className="h-5 w-5 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{performanceMetrics.budgetUtilization}%</span>
                <Badge variant="outline" className="text-red-600 border-red-300">
                  <ArrowDownRight className="h-3 w-3 mr-1" />
                  {performanceMetrics.budgetUtilizationChange}%
                </Badge>
              </div>
              <Progress value={performanceMetrics.budgetUtilization} className="mt-2 h-2" />
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  {t("language") === "vi" ? "Hành động nhanh" : "Quick Actions"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" 
                    ? "Các tác vụ thường dùng để tăng hiệu suất làm việc"
                    : "Frequently used actions to boost your productivity"}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-primary/5 transition-colors"
                  onClick={action.action}
                >
                  <action.icon className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium">{action.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-fit">
            <TabsTrigger value="overview">
              {t("language") === "vi" ? "Tổng quan" : "Overview"}
            </TabsTrigger>
            <TabsTrigger value="projects">
              {t("language") === "vi" ? "Dự án" : "Projects"}
            </TabsTrigger>
            <TabsTrigger value="tasks">
              {t("language") === "vi" ? "Nhiệm vụ" : "Tasks"}
            </TabsTrigger>
            <TabsTrigger value="achievements">
              {t("language") === "vi" ? "Thành tích" : "Achievements"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RecentActivity />
              </div>
              <div className="space-y-6">
                <QuickStats />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {mockProjects.map((project) => (
                <Card key={project.id} className="glass-card hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {project.name}
                          <Badge variant="outline" className={getPriorityColor(project.priority)}>
                            {project.priority === "high" 
                              ? (t("language") === "vi" ? "Cao" : "High")
                              : project.priority === "medium"
                              ? (t("language") === "vi" ? "Trung bình" : "Medium")
                              : (t("language") === "vi" ? "Thấp" : "Low")
                            }
                          </Badge>
                        </CardTitle>
                        <CardDescription className={getStatusColor(project.status)}>
                          {project.status === "on-track" 
                            ? (t("language") === "vi" ? "Đúng tiến độ" : "On Track")
                            : project.status === "ahead"
                            ? (t("language") === "vi" ? "Vượt tiến độ" : "Ahead")
                            : (t("language") === "vi" ? "Trễ tiến độ" : "Delayed")
                          }
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>{t("language") === "vi" ? "Tiến độ" : "Progress"}</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>{t("language") === "vi" ? "Ngân sách" : "Budget"}</span>
                        <span className="font-medium">
                          ${project.spent.toLocaleString()}/${project.budget.toLocaleString()}
                        </span>
                      </div>
                      <Progress value={(project.spent / project.budget) * 100} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{project.team} {t("language") === "vi" ? "thành viên" : "members"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{new Date(project.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tasks" className="space-y-6">
            <div className="space-y-4">
              {mockTasks.map((task) => (
                <Card key={task.id} className="glass-card hover:shadow-md transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{task.title}</h4>
                          <Badge variant="outline" className={getPriorityColor(task.priority)}>
                            {task.priority === "high" 
                              ? (t("language") === "vi" ? "Cao" : "High")
                              : (t("language") === "vi" ? "Trung bình" : "Medium")
                            }
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(task.dueDate).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {task.assignee}
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {task.project}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {task.status === "completed" ? (
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        ) : task.status === "in-progress" ? (
                          <Clock className="h-5 w-5 text-blue-600" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-yellow-600" />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className="glass-card hover:shadow-md transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <achievement.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {achievement.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(achievement.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* AI Suggestions */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {/* Additional space for future enhancements */}
          </div>
          <div>
            <AISuggestions
              userContext="Enhanced dashboard overview - user managing multiple projects with detailed analytics"
              tasks={mockTasks}
              projects={mockProjects}
            />
          </div>
        </div>
      </div>

      <AIChatPanel
        isMinimized={isChatMinimized}
        onToggleMinimize={() => setIsChatMinimized(!isChatMinimized)}
        context="Enhanced Dashboard - helping with advanced task and project management with analytics"
      />

      {/* Dialog Components */}
      <ExportReportDialog
        open={isExportDialogOpen}
        onClose={() => setIsExportDialogOpen(false)}
      />
      
      <NotificationCenter
        open={isNotificationCenterOpen}
        onClose={() => setIsNotificationCenterOpen(false)}
      />
    </DashboardLayout>
  )
}
