"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/components/providers/i18n-provider"
import { 
  Target, 
  Calendar, 
  Users, 
  Clock, 
  DollarSign, 
  BarChart3, 
  CheckCircle2, 
  AlertTriangle, 
  MessageSquare,
  FileText,
  Star,
  Paperclip,
  Activity,
  TrendingUp,
  Flag,
  User,
  Tag
} from "lucide-react"

interface ProjectDetailDialogProps {
  open: boolean
  onClose: () => void
  projectId: string
}

export function ProjectDetailDialog({ open, onClose, projectId }: ProjectDetailDialogProps) {
  const { t } = useI18n()

  // Sample project data - in real app, this would be fetched based on projectId
  const project = {
    id: "1",
    name: "E-commerce Platform Redesign",
    description: "Complete redesign of the e-commerce platform with modern UI/UX, improved performance, and mobile-first approach",
    status: "in-progress",
    priority: "high",
    progress: 65,
    budget: 85000,
    spent: 55000,
    startDate: "2024-01-01",
    endDate: "2024-03-15",
    manager: {
      id: "1",
      name: "Sarah Wilson",
      avatar: "/sarah-wilson-portrait.png",
      initials: "SW"
    },
    team: [
      { id: "1", name: "Sarah Wilson", role: "Project Manager", avatar: "/sarah-wilson-portrait.png", initials: "SW" },
      { id: "2", name: "Mike Chen", role: "Lead Developer", avatar: "/mike-chen.jpg", initials: "MC" },
      { id: "3", name: "Emily Davis", role: "UI/UX Designer", avatar: "/emily-davis.jpg", initials: "ED" },
      { id: "4", name: "John Doe", role: "Backend Developer", avatar: "/generic-person.png", initials: "JD" },
      { id: "5", name: "Alex Johnson", role: "Frontend Developer", avatar: "/alex-johnson.jpg", initials: "AJ" },
    ],
    tasks: {
      total: 24,
      completed: 15,
      inProgress: 6,
      todo: 3,
      overdue: 2
    },
    milestones: [
      { id: "1", name: "Design Phase", date: "2024-01-20", status: "completed", progress: 100 },
      { id: "2", name: "Development Phase 1", date: "2024-02-15", status: "in-progress", progress: 80 },
      { id: "3", name: "Testing & QA", date: "2024-02-28", status: "pending", progress: 0 },
      { id: "4", name: "Deployment", date: "2024-03-15", status: "pending", progress: 0 },
    ],
    recentActivities: [
      { id: "1", user: "Mike Chen", action: "completed task", target: "API Integration", time: "2h ago" },
      { id: "2", user: "Emily Davis", action: "uploaded design", target: "Mobile Mockups", time: "4h ago" },
      { id: "3", user: "Sarah Wilson", action: "updated milestone", target: "Development Phase 1", time: "6h ago" },
      { id: "4", user: "John Doe", action: "commented on", target: "Database Schema", time: "1d ago" },
    ],
    metrics: {
      efficiency: 85,
      quality: 92,
      timeOnTrack: 78,
      budgetOnTrack: 75
    },
    files: [
      { id: "1", name: "Project Requirements.pdf", size: "2.3 MB", type: "pdf", date: "2024-01-10" },
      { id: "2", name: "Design Mockups.fig", size: "15.7 MB", type: "figma", date: "2024-01-15" },
      { id: "3", name: "Technical Specification.docx", size: "1.8 MB", type: "word", date: "2024-01-12" },
    ]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/20 dark:text-green-400"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/20 dark:text-blue-400"
      case "pending":
        return "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-400"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            {project.name}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Chi tiết dự án và thông tin tiến độ"
              : "Project details and progress information"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Project Header */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium">{t("language") === "vi" ? "Tiến độ" : "Progress"}</span>
                </div>
                <div className="text-2xl font-bold text-blue-600">{project.progress}%</div>
                <Progress value={project.progress} className="mt-2" />
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium">{t("language") === "vi" ? "Ngân sách" : "Budget"}</span>
                </div>
                <div className="text-2xl font-bold text-green-600">
                  {Math.round((project.spent / project.budget) * 100)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatCurrency(project.spent)} / {formatCurrency(project.budget)}
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium">{t("language") === "vi" ? "Nhiệm vụ" : "Tasks"}</span>
                </div>
                <div className="text-2xl font-bold text-purple-600">
                  {project.tasks.completed}/{project.tasks.total}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {project.tasks.inProgress} {t("language") === "vi" ? "đang làm" : "in progress"}
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-4 w-4 text-orange-600" />
                  <span className="text-sm font-medium">{t("language") === "vi" ? "Nhóm" : "Team"}</span>
                </div>
                <div className="text-2xl font-bold text-orange-600">{project.team.length}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {t("language") === "vi" ? "thành viên" : "members"}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Project Details */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">{t("language") === "vi" ? "Tổng quan" : "Overview"}</TabsTrigger>
              <TabsTrigger value="tasks">{t("language") === "vi" ? "Nhiệm vụ" : "Tasks"}</TabsTrigger>
              <TabsTrigger value="team">{t("language") === "vi" ? "Nhóm" : "Team"}</TabsTrigger>
              <TabsTrigger value="timeline">{t("language") === "vi" ? "Tiến trình" : "Timeline"}</TabsTrigger>
              <TabsTrigger value="files">{t("language") === "vi" ? "Tệp tin" : "Files"}</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Project Info */}
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      {t("language") === "vi" ? "Thông tin dự án" : "Project Information"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        {t("language") === "vi" ? "Mô tả" : "Description"}
                      </Label>
                      <p className="text-sm mt-1">{project.description}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">
                          {t("language") === "vi" ? "Trạng thái" : "Status"}
                        </Label>
                        <Badge variant="outline" className={`${getStatusColor(project.status)} mt-1`}>
                          {project.status === "in-progress" 
                            ? (t("language") === "vi" ? "Đang thực hiện" : "In Progress")
                            : project.status}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">
                          {t("language") === "vi" ? "Độ ưu tiên" : "Priority"}
                        </Label>
                        <Badge variant="outline" className="border-red-300 text-red-600 mt-1">
                          <Flag className="h-3 w-3 mr-1" />
                          {project.priority === "high" ? (t("language") === "vi" ? "Cao" : "High") : project.priority}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">
                          {t("language") === "vi" ? "Ngày bắt đầu" : "Start Date"}
                        </Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{new Date(project.startDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">
                          {t("language") === "vi" ? "Ngày kết thúc" : "End Date"}
                        </Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{new Date(project.endDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        {t("language") === "vi" ? "Quản lý dự án" : "Project Manager"}
                      </Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={project.manager.avatar} alt={project.manager.name} />
                          <AvatarFallback className="text-xs">{project.manager.initials}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{project.manager.name}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      {t("language") === "vi" ? "Hoạt động gần đây" : "Recent Activity"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {project.recentActivities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 pb-3 border-b border-border/50 last:border-b-0">
                          <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                          <div className="flex-1">
                            <p className="text-sm">
                              <span className="font-medium">{activity.user}</span>
                              <span className="text-muted-foreground"> {activity.action} </span>
                              <span className="font-medium">{activity.target}</span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Metrics */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    {t("language") === "vi" ? "Chỉ số hiệu suất" : "Performance Metrics"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{project.metrics.efficiency}%</div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("language") === "vi" ? "Hiệu quả" : "Efficiency"}
                      </p>
                      <Progress value={project.metrics.efficiency} className="mt-2" />
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{project.metrics.quality}%</div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("language") === "vi" ? "Chất lượng" : "Quality"}
                      </p>
                      <Progress value={project.metrics.quality} className="mt-2" />
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{project.metrics.timeOnTrack}%</div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("language") === "vi" ? "Đúng tiến độ" : "On Schedule"}
                      </p>
                      <Progress value={project.metrics.timeOnTrack} className="mt-2" />
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">{project.metrics.budgetOnTrack}%</div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("language") === "vi" ? "Đúng ngân sách" : "On Budget"}
                      </p>
                      <Progress value={project.metrics.budgetOnTrack} className="mt-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tasks" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="glass-card">
                  <CardContent className="p-4 text-center">
                    <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600">{project.tasks.completed}</div>
                    <p className="text-sm text-muted-foreground">{t("language") === "vi" ? "Hoàn thành" : "Completed"}</p>
                  </CardContent>
                </Card>
                <Card className="glass-card">
                  <CardContent className="p-4 text-center">
                    <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-600">{project.tasks.inProgress}</div>
                    <p className="text-sm text-muted-foreground">{t("language") === "vi" ? "Đang làm" : "In Progress"}</p>
                  </CardContent>
                </Card>
                <Card className="glass-card">
                  <CardContent className="p-4 text-center">
                    <Target className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-600">{project.tasks.todo}</div>
                    <p className="text-sm text-muted-foreground">{t("language") === "vi" ? "Cần làm" : "To Do"}</p>
                  </CardContent>
                </Card>
                <Card className="glass-card">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-red-600">{project.tasks.overdue}</div>
                    <p className="text-sm text-muted-foreground">{t("language") === "vi" ? "Quá hạn" : "Overdue"}</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="team" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.team.map((member) => (
                  <Card key={member.id} className="glass-card">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback>{member.initials}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-semibold">{member.name}</h4>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="h-4 w-4 mr-1" />
                          {t("language") === "vi" ? "Nhắn tin" : "Message"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-4">
              <div className="space-y-4">
                {project.milestones.map((milestone, index) => (
                  <Card key={milestone.id} className="glass-card">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          milestone.status === "completed" ? "bg-green-100 text-green-600" :
                          milestone.status === "in-progress" ? "bg-blue-100 text-blue-600" :
                          "bg-gray-100 text-gray-600"
                        }`}>
                          {milestone.status === "completed" ? <CheckCircle2 className="h-5 w-5" /> :
                           milestone.status === "in-progress" ? <Clock className="h-5 w-5" /> :
                           <Target className="h-5 w-5" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">{milestone.name}</h4>
                            <Badge variant="outline" className={getStatusColor(milestone.status)}>
                              {milestone.status === "completed" ? (t("language") === "vi" ? "Hoàn thành" : "Completed") :
                               milestone.status === "in-progress" ? (t("language") === "vi" ? "Đang thực hiện" : "In Progress") :
                               (t("language") === "vi" ? "Đang chờ" : "Pending")}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              {new Date(milestone.date).toLocaleDateString()}
                            </div>
                            <div className="flex-1">
                              <Progress value={milestone.progress} className="h-2" />
                            </div>
                            <span className="text-sm font-medium">{milestone.progress}%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="files" className="space-y-4">
              <div className="space-y-3">
                {project.files.map((file) => (
                  <Card key={file.id} className="glass-card">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-muted-foreground" />
                        <div className="flex-1">
                          <h4 className="font-semibold">{file.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {file.size} • {new Date(file.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          {t("language") === "vi" ? "Tải xuống" : "Download"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            {t("language") === "vi" ? "Đóng" : "Close"}
          </Button>
          <Button>
            {t("language") === "vi" ? "Chỉnh sửa dự án" : "Edit Project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}