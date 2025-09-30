"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Area,
  AreaChart
} from "recharts"
import {
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  Target,
  Award,
  MessageSquare,
  GitBranch,
  Download,
  RefreshCw,
  Star,
  Activity,
  Calendar
} from "lucide-react"

interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  completedTasks: number
  hoursWorked: number
  productivity: number
  collaboration: number
  codeQuality: number
  availability: number
  tasksThisWeek: number
  commitsThisWeek: number
  reviewsGiven: number
  reviewsReceived: number
  status: "active" | "away" | "busy"
}

interface TeamMetric {
  period: string
  productivity: number
  collaboration: number
  codeReviews: number
  deployments: number
  bugs: number
  satisfaction: number
}

export function TeamReports() {
  const { t } = useI18n()
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedTeam, setSelectedTeam] = useState("all")

  const teamMembers: TeamMember[] = [
    {
      id: "1",
      name: "Alice Johnson",
      role: "Senior Developer",
      avatar: "/placeholder-user.jpg",
      completedTasks: 28,
      hoursWorked: 160,
      productivity: 95,
      collaboration: 88,
      codeQuality: 92,
      availability: 85,
      tasksThisWeek: 6,
      commitsThisWeek: 24,
      reviewsGiven: 8,
      reviewsReceived: 5,
      status: "active"
    },
    {
      id: "2",
      name: "Bob Smith",
      role: "Frontend Developer",
      avatar: "/placeholder-user.jpg",
      completedTasks: 24,
      hoursWorked: 155,
      productivity: 87,
      collaboration: 92,
      codeQuality: 85,
      availability: 90,
      tasksThisWeek: 5,
      commitsThisWeek: 18,
      reviewsGiven: 6,
      reviewsReceived: 7,
      status: "active"
    },
    {
      id: "3",
      name: "Carol Davis",
      role: "Backend Developer",
      avatar: "/placeholder-user.jpg",
      completedTasks: 22,
      hoursWorked: 145,
      productivity: 90,
      collaboration: 85,
      codeQuality: 94,
      availability: 88,
      tasksThisWeek: 4,
      commitsThisWeek: 21,
      reviewsGiven: 9,
      reviewsReceived: 6,
      status: "busy"
    },
    {
      id: "4",
      name: "David Wilson",
      role: "DevOps Engineer",
      avatar: "/placeholder-user.jpg",
      completedTasks: 20,
      hoursWorked: 152,
      productivity: 88,
      collaboration: 78,
      codeQuality: 87,
      availability: 82,
      tasksThisWeek: 7,
      commitsThisWeek: 15,
      reviewsGiven: 4,
      reviewsReceived: 8,
      status: "active"
    },
    {
      id: "5",
      name: "Eva Martinez",
      role: "UX Designer",
      avatar: "/placeholder-user.jpg",
      completedTasks: 18,
      hoursWorked: 140,
      productivity: 85,
      collaboration: 95,
      codeQuality: 0, // N/A for designer
      availability: 92,
      tasksThisWeek: 3,
      commitsThisWeek: 0,
      reviewsGiven: 12,
      reviewsReceived: 3,
      status: "active"
    }
  ]

  const monthlyMetrics: TeamMetric[] = [
    { period: "Jan", productivity: 85, collaboration: 88, codeReviews: 120, deployments: 15, bugs: 8, satisfaction: 4.2 },
    { period: "Feb", productivity: 88, collaboration: 90, codeReviews: 135, deployments: 18, bugs: 6, satisfaction: 4.3 },
    { period: "Mar", productivity: 92, collaboration: 87, codeReviews: 142, deployments: 22, bugs: 4, satisfaction: 4.5 },
    { period: "Apr", productivity: 89, collaboration: 93, codeReviews: 158, deployments: 20, bugs: 7, satisfaction: 4.4 },
    { period: "May", productivity: 94, collaboration: 91, codeReviews: 164, deployments: 25, bugs: 3, satisfaction: 4.6 },
    { period: "Jun", productivity: 91, collaboration: 89, codeReviews: 148, deployments: 19, bugs: 5, satisfaction: 4.4 },
  ]

  const skillsData = [
    { skill: t("language") === "vi" ? "Năng suất" : "Productivity", value: 90 },
    { skill: t("language") === "vi" ? "Hợp tác" : "Collaboration", value: 88 },
    { skill: t("language") === "vi" ? "Chất lượng code" : "Code Quality", value: 92 },
    { skill: t("language") === "vi" ? "Sẵn sàng" : "Availability", value: 87 },
    { skill: t("language") === "vi" ? "Đổi mới" : "Innovation", value: 85 },
    { skill: t("language") === "vi" ? "Học hỏi" : "Learning", value: 89 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-300"
      case "busy":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "away":
        return "bg-red-100 text-red-800 border-red-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return t("language") === "vi" ? "Hoạt động" : "Active"
      case "busy":
        return t("language") === "vi" ? "Bận" : "Busy"
      case "away":
        return t("language") === "vi" ? "Vắng mặt" : "Away"
      default:
        return status
    }
  }

  const averageProductivity = Math.round(teamMembers.reduce((sum, member) => sum + member.productivity, 0) / teamMembers.length)
  const totalTasks = teamMembers.reduce((sum, member) => sum + member.completedTasks, 0)
  const totalHours = teamMembers.reduce((sum, member) => sum + member.hoursWorked, 0)
  const totalCommits = teamMembers.reduce((sum, member) => sum + member.commitsThisWeek, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            {t("language") === "vi" ? "Báo cáo nhóm" : "Team Reports"}
          </h2>
          <p className="text-muted-foreground">
            {t("language") === "vi" 
              ? "Hiệu suất nhóm và số liệu hợp tác"
              : "Team performance and collaboration metrics"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">
                {t("language") === "vi" ? "Tuần này" : "This Week"}
              </SelectItem>
              <SelectItem value="month">
                {t("language") === "vi" ? "Tháng này" : "This Month"}
              </SelectItem>
              <SelectItem value="quarter">
                {t("language") === "vi" ? "Quý này" : "This Quarter"}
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
              <Users className="h-5 w-5 text-primary" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Thành viên nhóm" : "Team Members"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teamMembers.length}</div>
            <p className="text-xs text-muted-foreground">
              {teamMembers.filter(m => m.status === "active").length} {t("language") === "vi" ? "đang hoạt động" : "active"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-green-600" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Năng suất TB" : "Avg Productivity"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{averageProductivity}%</div>
            <p className="text-xs text-muted-foreground">
              +5% {t("language") === "vi" ? "so với tháng trước" : "from last month"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Nhiệm vụ hoàn thành" : "Tasks Completed"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTasks}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round(totalTasks / teamMembers.length)} {t("language") === "vi" ? "trung bình/người" : "avg per person"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Tổng giờ làm" : "Total Hours"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHours}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round(totalHours / teamMembers.length)} {t("language") === "vi" ? "giờ/người" : "hrs per person"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Performance Trends */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>
              {t("language") === "vi" ? "Xu hướng hiệu suất nhóm" : "Team Performance Trends"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                productivity: { label: "Productivity", color: "#3b82f6" },
                collaboration: { label: "Collaboration", color: "#10b981" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyMetrics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis domain={[0, 100]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line 
                    type="monotone" 
                    dataKey="productivity" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name={t("language") === "vi" ? "Năng suất" : "Productivity"}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="collaboration" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name={t("language") === "vi" ? "Hợp tác" : "Collaboration"}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Team Skills Overview */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>
              {t("language") === "vi" ? "Tổng quan kỹ năng nhóm" : "Team Skills Overview"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Value", color: "#8b5cf6" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillsData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="skill" />
                  <PolarRadiusAxis domain={[0, 100]} />
                  <Radar
                    name={t("language") === "vi" ? "Kỹ năng" : "Skills"}
                    dataKey="value"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Team Members Details */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>
            {t("language") === "vi" ? "Chi tiết thành viên nhóm" : "Team Member Details"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{member.name}</h3>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                    <Badge className={getStatusColor(member.status)}>
                      {getStatusText(member.status)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <div className="text-center">
                      <div className="font-bold text-green-600">{member.productivity}%</div>
                      <div className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Năng suất" : "Productivity"}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-blue-600">{member.completedTasks}</div>
                      <div className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Nhiệm vụ" : "Tasks"}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-purple-600">{member.hoursWorked}h</div>
                      <div className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Giờ làm" : "Hours"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t("language") === "vi" ? "Hợp tác" : "Collaboration"}
                    </div>
                    <Progress value={member.collaboration} className="mt-1" />
                    <div className="text-xs text-muted-foreground mt-1">{member.collaboration}%</div>
                  </div>
                  {member.codeQuality > 0 && (
                    <div>
                      <div className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Chất lượng code" : "Code Quality"}
                      </div>
                      <Progress value={member.codeQuality} className="mt-1" />
                      <div className="text-xs text-muted-foreground mt-1">{member.codeQuality}%</div>
                    </div>
                  )}
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t("language") === "vi" ? "Sẵn sàng" : "Availability"}
                    </div>
                    <Progress value={member.availability} className="mt-1" />
                    <div className="text-xs text-muted-foreground mt-1">{member.availability}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t("language") === "vi" ? "Tuần này" : "This Week"}
                    </div>
                    <div className="text-sm font-medium mt-1">
                      {member.tasksThisWeek} {t("language") === "vi" ? "nhiệm vụ" : "tasks"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <GitBranch className="h-3 w-3" />
                    {member.commitsThisWeek} {t("language") === "vi" ? "commits" : "commits"}
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-3 w-3" />
                    {member.reviewsGiven} {t("language") === "vi" ? "đánh giá đã cho" : "reviews given"}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {member.reviewsReceived} {t("language") === "vi" ? "đánh giá nhận được" : "reviews received"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-primary" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Code Reviews" : "Code Reviews"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyMetrics[monthlyMetrics.length - 1].codeReviews}</div>
            <p className="text-xs text-muted-foreground">
              {t("language") === "vi" ? "Tháng này" : "This month"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Triển khai" : "Deployments"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyMetrics[monthlyMetrics.length - 1].deployments}</div>
            <p className="text-xs text-muted-foreground">
              {t("language") === "vi" ? "Tháng này" : "This month"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-yellow-500" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Hài lòng" : "Satisfaction"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">
              {monthlyMetrics[monthlyMetrics.length - 1].satisfaction}/5
            </div>
            <p className="text-xs text-muted-foreground">
              {t("language") === "vi" ? "Điểm trung bình" : "Average rating"}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}