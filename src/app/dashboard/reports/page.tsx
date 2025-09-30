"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AnalyticsOverview } from "@/components/reports/analytics-overview"
import { TimeTracking } from "@/components/reports/time-tracking"
import { ProjectReports } from "@/components/reports/project-reports"
import { TeamReports } from "@/components/reports/team-reports"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/components/providers/i18n-provider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  BarChart3, 
  Clock, 
  Target, 
  Users, 
  Download, 
  RefreshCw, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  FileText, 
  Calendar,
  Settings,
  Filter,
  Share,
  Eye,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  Award
} from "lucide-react"

export default function ReportsPage() {
  const { t } = useI18n()

  // Enhanced report summary data
  const reportSummary = {
    totalReports: 24,
    scheduledReports: 8,
    completedThisMonth: 18,
    pendingReviews: 3,
    avgGenerationTime: 2.3,
    totalDataPoints: 15420,
    lastUpdated: new Date().toLocaleString(),
    systemHealth: 98
  }

  const quickInsights = [
    {
      id: 1,
      title: t("language") === "vi" ? "Hiệu suất tăng 15%" : "Performance Up 15%",
      description: t("language") === "vi" ? "So với tháng trước" : "Compared to last month",
      trend: "up",
      value: "+15%",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      id: 2,
      title: t("language") === "vi" ? "Thời gian phản hồi giảm" : "Response Time Down",
      description: t("language") === "vi" ? "Cải thiện 8%" : "8% improvement",
      trend: "down",
      value: "-8%",
      icon: TrendingDown,
      color: "text-green-600"
    },
    {
      id: 3,
      title: t("language") === "vi" ? "Hoàn thành đúng hạn" : "On-Time Completion",
      description: t("language") === "vi" ? "94% dự án" : "94% of projects",
      trend: "up",
      value: "94%",
      icon: CheckCircle2,
      color: "text-blue-600"
    },
    {
      id: 4,
      title: t("language") === "vi" ? "Tiết kiệm ngân sách" : "Budget Savings",
      description: t("language") === "vi" ? "So với kế hoạch" : "Vs planned",
      trend: "up",
      value: "$12k",
      icon: DollarSign,
      color: "text-purple-600"
    }
  ]

  const reportCategories = [
    {
      id: "productivity",
      name: t("language") === "vi" ? "Báo cáo năng suất" : "Productivity Reports",
      description: t("language") === "vi" ? "Phân tích hiệu suất làm việc" : "Work performance analytics",
      count: 8,
      icon: Activity,
      color: "bg-blue-500"
    },
    {
      id: "financial",
      name: t("language") === "vi" ? "Báo cáo tài chính" : "Financial Reports",
      description: t("language") === "vi" ? "Ngân sách và chi phí" : "Budget and cost analysis",
      count: 5,
      icon: DollarSign,
      color: "bg-green-500"
    },
    {
      id: "quality",
      name: t("language") === "vi" ? "Báo cáo chất lượng" : "Quality Reports",
      description: t("language") === "vi" ? "Chất lượng sản phẩm" : "Product quality metrics",
      count: 6,
      icon: Award,
      color: "bg-purple-500"
    },
    {
      id: "compliance",
      name: t("language") === "vi" ? "Báo cáo tuân thủ" : "Compliance Reports",
      description: t("language") === "vi" ? "Quy định và tiêu chuẩn" : "Regulatory compliance",
      count: 3,
      icon: AlertTriangle,
      color: "bg-orange-500"
    }
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              {t("nav.reports")}
            </h1>
            <p className="text-muted-foreground mt-1">
              {t("language") === "vi" 
                ? "Thông tin chi tiết về năng suất nhóm và hiệu suất dự án với phân tích nâng cao" 
                : "Comprehensive insights into your team's productivity and project performance with advanced analytics"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select defaultValue="30days">
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">
                  {t("language") === "vi" ? "7 ngày" : "Last 7 days"}
                </SelectItem>
                <SelectItem value="30days">
                  {t("language") === "vi" ? "30 ngày" : "Last 30 days"}
                </SelectItem>
                <SelectItem value="90days">
                  {t("language") === "vi" ? "3 tháng" : "Last 3 months"}
                </SelectItem>
                <SelectItem value="1year">
                  {t("language") === "vi" ? "1 năm" : "Last year"}
                </SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Làm mới" : "Refresh"}
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Cài đặt" : "Settings"}
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Xuất tất cả" : "Export All"}
            </Button>
          </div>
        </div>

        {/* Report Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Tổng báo cáo" : "Total Reports"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportSummary.totalReports}</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Đã lên lịch" : "Scheduled"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportSummary.scheduledReports}</div>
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
              <div className="text-2xl font-bold text-green-600">{reportSummary.completedThisMonth}</div>
              <p className="text-xs text-muted-foreground">{t("language") === "vi" ? "tháng này" : "this month"}</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Chờ duyệt" : "Pending"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportSummary.pendingReviews}</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Thời gian TB" : "Avg Time"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportSummary.avgGenerationTime}s</div>
              <p className="text-xs text-muted-foreground">{t("language") === "vi" ? "tạo báo cáo" : "generation"}</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Điểm dữ liệu" : "Data Points"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportSummary.totalDataPoints.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Hệ thống" : "System Health"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{reportSummary.systemHealth}%</div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Cập nhật" : "Last Update"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm font-bold">{t("language") === "vi" ? "Vừa xong" : "Just now"}</div>
              <p className="text-xs text-muted-foreground">{reportSummary.lastUpdated.split(',')[1]}</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Insights */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  {t("language") === "vi" ? "Thông tin nhanh" : "Quick Insights"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" 
                    ? "Những điểm chính từ dữ liệu gần đây"
                    : "Key highlights from recent data"}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                {t("language") === "vi" ? "Chia sẻ" : "Share"}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickInsights.map((insight) => (
                <div key={insight.id} className="p-4 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`h-10 w-10 rounded-lg bg-muted flex items-center justify-center ${insight.color}`}>
                      <insight.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{insight.title}</h4>
                      <p className="text-xs text-muted-foreground">{insight.description}</p>
                    </div>
                  </div>
                  <div className={`text-2xl font-bold ${insight.color}`}>
                    {insight.value}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Categories */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              {t("language") === "vi" ? "Danh mục báo cáo" : "Report Categories"}
            </CardTitle>
            <CardDescription>
              {t("language") === "vi" 
                ? "Duyệt qua các loại báo cáo có sẵn"
                : "Browse through available report categories"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {reportCategories.map((category) => (
                <div key={category.id} className="p-4 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`h-10 w-10 rounded-lg ${category.color} flex items-center justify-center text-white`}>
                      <category.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium group-hover:text-primary transition-colors">{category.name}</h4>
                      <p className="text-xs text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {category.count} {t("language") === "vi" ? "báo cáo" : "reports"}
                    </Badge>
                    <Button variant="ghost" size="sm" className="h-8 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Reports Tabs */}
        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              {t("language") === "vi" ? "Phân tích" : "Analytics"}
            </TabsTrigger>
            <TabsTrigger value="time" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {t("language") === "vi" ? "Theo dõi thời gian" : "Time Tracking"}
            </TabsTrigger>
            <TabsTrigger value="projects" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              {t("nav.projects")}
            </TabsTrigger>
            <TabsTrigger value="team" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              {t("nav.teams")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analytics" className="space-y-6">
            <AnalyticsOverview />
          </TabsContent>

          <TabsContent value="time" className="space-y-6">
            <TimeTracking />
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <ProjectReports />
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <TeamReports />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
