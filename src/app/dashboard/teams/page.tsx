"use client"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TeamOverview } from "@/components/teams/team-overview"
import { PermissionMatrix } from "@/components/teams/permission-matrix"
import { MemberManagement } from "@/components/teams/member-management"
import { RoleManagement } from "@/components/teams/role-management"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/components/providers/i18n-provider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Users, 
  Shield, 
  UserCog, 
  Building, 
  Plus,
  Download,
  Settings,
  TrendingUp,
  Activity,
  Clock,
  Target,
  Award,
  MessageSquare,
  Calendar,
  Star,
  UserPlus,
  Mail,
  Phone,
  MapPin,
  Globe,
  Crown,
  Eye,
  Edit,
  MoreHorizontal,
  CheckCircle2,
  AlertTriangle
} from "lucide-react"

export default function TeamsPage() {
  const { t } = useI18n()

  // Enhanced team data
  const teamStats = {
    totalMembers: 32,
    activeMembers: 28,
    departments: 5,
    avgProductivity: 87,
    pendingInvites: 3,
    totalProjects: 12,
    completedTasks: 156,
    avgResponseTime: 2.4
  }

  const recentActivity = [
    {
      id: 1,
      type: "member_added",
      user: "Sarah Wilson",
      action: t("language") === "vi" ? "đã tham gia nhóm" : "joined the team",
      time: "2 hours ago",
      avatar: "/sarah-wilson-portrait.png"
    },
    {
      id: 2,
      type: "role_updated",
      user: "Mike Chen",
      action: t("language") === "vi" ? "được thăng chức Manager" : "was promoted to Manager",
      time: "5 hours ago",
      avatar: "/mike-chen.jpg"
    },
    {
      id: 3,
      type: "permission_changed",
      user: "Admin",
      action: t("language") === "vi" ? "cập nhật quyền cho Development team" : "updated permissions for Development team",
      time: "1 day ago",
      avatar: "/placeholder.svg"
    },
    {
      id: 4,
      type: "invite_sent",
      user: "Emily Davis",
      action: t("language") === "vi" ? "gửi lời mời cho 3 thành viên mới" : "sent invites to 3 new members",
      time: "2 days ago",
      avatar: "/emily-davis.jpg"
    }
  ]

  const topPerformers = [
    {
      id: 1,
      name: "Sarah Wilson",
      role: "Senior Developer",
      avatar: "/sarah-wilson-portrait.png",
      completedTasks: 24,
      productivity: 95,
      rating: 4.9
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Project Manager",
      avatar: "/mike-chen.jpg",
      completedTasks: 18,
      productivity: 91,
      rating: 4.8
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "UI/UX Designer",
      avatar: "/emily-davis.jpg",
      completedTasks: 22,
      productivity: 89,
      rating: 4.7
    }
  ]

  const departments = [
    {
      id: 1,
      name: "Development",
      members: 12,
      color: "bg-blue-500",
      growth: 8,
      productivity: 92
    },
    {
      id: 2,
      name: "Design",
      members: 6,
      color: "bg-purple-500",
      growth: 15,
      productivity: 88
    },
    {
      id: 3,
      name: "Marketing",
      members: 8,
      color: "bg-green-500",
      growth: -2,
      productivity: 85
    },
    {
      id: 4,
      name: "Sales",
      members: 4,
      color: "bg-orange-500",
      growth: 12,
      productivity: 90
    },
    {
      id: 5,
      name: "Support",
      members: 2,
      color: "bg-red-500",
      growth: 0,
      productivity: 94
    }
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              {t("nav.teams")}
            </h1>
            <p className="text-muted-foreground mt-1">
              {t("language") === "vi"
                ? "Quản lý nhóm, thành viên và phân quyền trong tổ chức với các công cụ nâng cao"
                : "Manage teams, members, and permissions across your organization with advanced tools"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Xuất báo cáo" : "Export Report"}
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Cài đặt" : "Settings"}
            </Button>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Mời thành viên" : "Invite Member"}
            </Button>
          </div>
        </div>

        {/* Team Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Thành viên" : "Members"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamStats.totalMembers}</div>
              <p className="text-xs text-muted-foreground">
                {teamStats.activeMembers} {t("language") === "vi" ? "hoạt động" : "active"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Phòng ban" : "Departments"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamStats.departments}</div>
              <p className="text-xs text-muted-foreground">
                {t("language") === "vi" ? "đang hoạt động" : "active"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Hiệu suất" : "Productivity"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamStats.avgProductivity}%</div>
              <Progress value={teamStats.avgProductivity} className="h-1 mt-1" />
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Lời mời" : "Invites"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamStats.pendingInvites}</div>
              <p className="text-xs text-muted-foreground">
                {t("language") === "vi" ? "chờ xử lý" : "pending"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Dự án" : "Projects"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamStats.totalProjects}</div>
              <p className="text-xs text-muted-foreground">
                {t("language") === "vi" ? "đang thực hiện" : "active"}
              </p>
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
              <div className="text-2xl font-bold text-green-600">{teamStats.completedTasks}</div>
              <p className="text-xs text-muted-foreground">
                {t("language") === "vi" ? "nhiệm vụ" : "tasks"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Phản hồi" : "Response"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamStats.avgResponseTime}h</div>
              <p className="text-xs text-muted-foreground">
                {t("language") === "vi" ? "trung bình" : "average"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Xếp hạng" : "Rating"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.8</div>
              <div className="flex text-yellow-400 text-xs">
                {"★".repeat(5)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Department Overview */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-primary" />
                  {t("language") === "vi" ? "Tổng quan phòng ban" : "Department Overview"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" 
                    ? "Hiệu suất và số lượng thành viên theo từng phòng ban"
                    : "Performance and member count by department"}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {departments.map((dept) => (
                <div key={dept.id} className="space-y-3 p-4 rounded-lg border bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${dept.color}`} />
                    <div>
                      <h4 className="font-medium">{dept.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {dept.members} {t("language") === "vi" ? "thành viên" : "members"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{t("language") === "vi" ? "Hiệu suất" : "Productivity"}</span>
                      <span className="font-medium">{dept.productivity}%</span>
                    </div>
                    <Progress value={dept.productivity} className="h-2" />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span>{t("language") === "vi" ? "Tăng trưởng" : "Growth"}</span>
                    <Badge variant={dept.growth > 0 ? "default" : dept.growth < 0 ? "destructive" : "secondary"} className="text-xs">
                      {dept.growth > 0 ? "+" : ""}{dept.growth}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              {t("language") === "vi" ? "Tổng quan" : "Overview"}
            </TabsTrigger>
            <TabsTrigger value="members" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              {t("language") === "vi" ? "Thành viên" : "Members"}
            </TabsTrigger>
            <TabsTrigger value="permissions" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              {t("language") === "vi" ? "Phân quyền" : "Permissions"}
            </TabsTrigger>
            <TabsTrigger value="roles" className="flex items-center gap-2">
              <UserCog className="h-4 w-4" />
              {t("language") === "vi" ? "Vai trò" : "Roles"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Recent Activity */}
              <div className="lg:col-span-2">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary" />
                      {t("language") === "vi" ? "Hoạt động gần đây" : "Recent Activity"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-4 p-3 rounded-lg bg-muted/50">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={activity.avatar} alt={activity.user} />
                            <AvatarFallback>{activity.user.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="text-sm">
                              <span className="font-medium">{activity.user}</span> {activity.action}
                            </p>
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Top Performers */}
              <div>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      {t("language") === "vi" ? "Xuất sắc nhất" : "Top Performers"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topPerformers.map((performer, index) => (
                        <div key={performer.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center gap-2">
                            <div className={`text-sm font-bold ${
                              index === 0 ? "text-yellow-600" : 
                              index === 1 ? "text-gray-600" : 
                              "text-orange-600"
                            }`}>
                              #{index + 1}
                            </div>
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={performer.avatar} alt={performer.name} />
                              <AvatarFallback>{performer.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{performer.name}</p>
                            <p className="text-xs text-muted-foreground">{performer.role}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {performer.completedTasks} {t("language") === "vi" ? "nhiệm vụ" : "tasks"}
                              </Badge>
                              <div className="flex text-yellow-400 text-xs">
                                {"★".repeat(Math.floor(performer.rating))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="members" className="mt-6">
            <MemberManagement />
          </TabsContent>

          <TabsContent value="permissions" className="mt-6">
            <PermissionMatrix />
          </TabsContent>

          <TabsContent value="roles" className="mt-6">
            <RoleManagement />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
