"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useI18n } from "@/components/providers/i18n-provider"
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Mail, 
  Lock, 
  Trash2, 
  Upload, 
  Settings,
  Key,
  Smartphone,
  Monitor,
  Download,
  Cloud,
  Database,
  Activity,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Info,
  HelpCircle,
  LogOut,
  Zap,
  CreditCard,
  Users,
  FileText,
  Eye,
  EyeOff,
  Copy,
  RefreshCw,
  Save,
  X,
  BarChart,
  Calendar,
  Layout,
  MoreHorizontal,
  Plus,
  Star,
  TrendingUp
} from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { t } = useI18n()
  const { toast } = useToast()
  
  // Enhanced state management
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [taskReminders, setTaskReminders] = useState(true)
  const [weeklyReports, setWeeklyReports] = useState(false)
  const [securityAlerts, setSecurityAlerts] = useState(true)
  const [projectUpdates, setProjectUpdates] = useState(true)
  const [teamMentions, setTeamMentions] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [selectedTheme, setSelectedTheme] = useState("dark")
  const [selectedLanguage, setSelectedLanguage] = useState("vi")
  
  // Theme and appearance states
  const [theme, setTheme] = useState("dark")
  const [autoTheme, setAutoTheme] = useState(false)
  const [compactSidebar, setCompactSidebar] = useState(false)
  const [animations, setAnimations] = useState(true)
  const [blurEffects, setBlurEffects] = useState(true)
  const [autoDarkMode, setAutoDarkMode] = useState(false)
  const [interfaceDensity, setInterfaceDensity] = useState("comfortable")
  
  // Billing states
  const [autoRenewal, setAutoRenewal] = useState(true)
  const [emailInvoices, setEmailInvoices] = useState(true)
  const [paymentReminders, setPaymentReminders] = useState(true)
  const [autoPay, setAutoPay] = useState(true)

  // Account data
  const accountInfo = {
    plan: "Professional",
    planExpiry: "2024-12-31",
    storageUsed: 45,
    storageLimit: 100,
    apiCallsUsed: 8420,
    apiCallsLimit: 10000,
    teamMembers: 12,
    teamLimit: 25,
    projectsCount: 8,
    lastLogin: new Date().toLocaleString(),
    loginStreak: 15
  }

  // Security log
  const securityLog = [
    {
      id: 1,
      action: "Login",
      device: "Chrome on Windows",
      location: "Ho Chi Minh City, Vietnam",
      time: "2 hours ago",
      status: "success"
    },
    {
      id: 2,
      action: "Password change",
      device: "Mobile App",
      location: "Ho Chi Minh City, Vietnam", 
      time: "1 day ago",
      status: "success"
    },
    {
      id: 3,
      action: "Failed login attempt",
      device: "Unknown browser",
      location: "Unknown location",
      time: "3 days ago",
      status: "failed"
    }
  ]

  // Billing history
  const billingHistory = [
    {
      id: 1,
      description: "Premium Plan - January 2025",
      date: "Jan 1, 2025",
      amount: "$29.00",
      status: "paid"
    },
    {
      id: 2,
      description: "Premium Plan - December 2024",
      date: "Dec 1, 2024",
      amount: "$29.00",
      status: "paid"
    },
    {
      id: 3,
      description: "Premium Plan - November 2024",
      date: "Nov 1, 2024",
      amount: "$29.00",
      status: "paid"
    },
    {
      id: 4,
      description: "Premium Plan - October 2024",
      date: "Oct 1, 2024",
      amount: "$29.00",
      status: "pending"
    }
  ]

  const handleSaveProfile = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    toast({
      title: t("language") === "vi" ? "Đã lưu" : "Saved",
      description: t("language") === "vi" ? "Hồ sơ của bạn đã được cập nhật" : "Your profile has been updated",
    })
  }

  const handleExportData = () => {
    toast({
      title: t("language") === "vi" ? "Đang xuất dữ liệu" : "Exporting Data",
      description: t("language") === "vi" ? "Dữ liệu sẽ được gửi qua email trong vài phút" : "Data will be sent to your email in a few minutes",
    })
  }

  const copyApiKey = () => {
    navigator.clipboard.writeText("sk-1234567890abcdef")
    toast({
      title: t("language") === "vi" ? "Đã sao chép" : "Copied",
      description: t("language") === "vi" ? "API key đã được sao chép" : "API key copied to clipboard",
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              {t("language") === "vi" ? "Cài đặt" : "Settings"}
            </h1>
            <p className="text-muted-foreground mt-1">
              {t("language") === "vi"
                ? "Quản lý tài khoản và tùy chọn của bạn với các công cụ nâng cao"
                : "Manage your account settings and preferences with advanced tools"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportData}>
              <Download className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Xuất dữ liệu" : "Export Data"}
            </Button>
            <Button variant="outline" size="sm">
              <HelpCircle className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Trợ giúp" : "Help"}
            </Button>
          </div>
        </div>

        {/* Account Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Gói dịch vụ" : "Plan"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">{accountInfo.plan}</div>
              <p className="text-xs text-muted-foreground">
                {t("language") === "vi" ? "Hết hạn" : "Expires"}: {new Date(accountInfo.planExpiry).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Dung lượng" : "Storage"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">{accountInfo.storageUsed}GB</div>
              <Progress value={(accountInfo.storageUsed / accountInfo.storageLimit) * 100} className="h-1 mt-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {accountInfo.storageUsed}/{accountInfo.storageLimit}GB {t("language") === "vi" ? "đã sử dụng" : "used"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">API {t("language") === "vi" ? "Cuộc gọi" : "Calls"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">{accountInfo.apiCallsUsed.toLocaleString()}</div>
              <Progress value={(accountInfo.apiCallsUsed / accountInfo.apiCallsLimit) * 100} className="h-1 mt-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {accountInfo.apiCallsUsed.toLocaleString()}/{accountInfo.apiCallsLimit.toLocaleString()} {t("language") === "vi" ? "tháng này" : "this month"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <CardTitle className="text-sm">{t("language") === "vi" ? "Nhóm" : "Team"}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold">{accountInfo.teamMembers}</div>
              <p className="text-xs text-muted-foreground">
                {t("language") === "vi" ? "Tối đa" : "Max"} {accountInfo.teamLimit} {t("language") === "vi" ? "thành viên" : "members"}
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-fit">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              {t("language") === "vi" ? "Hồ sơ" : "Profile"}
            </TabsTrigger>
            <TabsTrigger value="account" className="gap-2">
              <Settings className="h-4 w-4" />
              {t("language") === "vi" ? "Tài khoản" : "Account"}
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              {t("language") === "vi" ? "Thông báo" : "Notifications"}
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              {t("language") === "vi" ? "Bảo mật" : "Security"}
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-2">
              <Palette className="h-4 w-4" />
              {t("language") === "vi" ? "Giao diện" : "Appearance"}
            </TabsTrigger>
            <TabsTrigger value="billing" className="gap-2">
              <CreditCard className="h-4 w-4" />
              {t("language") === "vi" ? "Thanh toán" : "Billing"}
            </TabsTrigger>
          </TabsList>

          {/* Enhanced Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>{t("language") === "vi" ? "Thông tin cá nhân" : "Personal Information"}</CardTitle>
                    <CardDescription>
                      {t("language") === "vi" ? "Cập nhật thông tin hồ sơ và thiết lập tài khoản" : "Update your profile information and account settings"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Enhanced Avatar Section */}
                    <div className="flex items-start gap-6">
                      <div className="relative">
                        <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                          <AvatarImage src="/generic-person.png" alt="User" />
                          <AvatarFallback className="text-lg font-bold">JD</AvatarFallback>
                        </Avatar>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                        >
                          <Upload className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="space-y-3 flex-1">
                        <div>
                          <h3 className="font-semibold">John Doe</h3>
                          <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                          <Badge variant="outline" className="mt-2">
                            {accountInfo.plan} {t("language") === "vi" ? "Thành viên" : "Member"}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">{t("language") === "vi" ? "Tham gia" : "Joined"}:</span>
                            <p className="font-medium">January 2024</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">{t("language") === "vi" ? "Đăng nhập lần cuối" : "Last login"}:</span>
                            <p className="font-medium">{t("language") === "vi" ? "Vừa xong" : "Just now"}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Enhanced Form Fields */}
                    <div className="grid gap-6">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">{t("language") === "vi" ? "Tên" : "First Name"}</Label>
                          <Input id="firstName" defaultValue="John" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">{t("language") === "vi" ? "Họ" : "Last Name"}</Label>
                          <Input id="lastName" defaultValue="Doe" />
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" defaultValue="john.doe@example.com" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">{t("language") === "vi" ? "Số điện thoại" : "Phone Number"}</Label>
                          <Input id="phone" type="tel" defaultValue="+84 123 456 789" />
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="role">{t("language") === "vi" ? "Vai trò" : "Job Title"}</Label>
                          <Input id="role" defaultValue="Product Manager" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="company">{t("language") === "vi" ? "Công ty" : "Company"}</Label>
                          <Input id="company" defaultValue="Tech Corp" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="bio">{t("language") === "vi" ? "Tiểu sử" : "Bio"}</Label>
                        <Textarea
                          id="bio"
                          className="min-h-[120px] resize-none"
                          defaultValue="Passionate about building great products and leading teams. Experienced in agile development and user-centered design."
                          placeholder={t("language") === "vi" ? "Kể về bản thân bạn..." : "Tell us about yourself..."}
                        />
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="timezone">{t("language") === "vi" ? "Múi giờ" : "Timezone"}</Label>
                          <Select defaultValue="asia/ho_chi_minh">
                            <SelectTrigger id="timezone">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="asia/ho_chi_minh">Asia/Ho Chi Minh</SelectItem>
                              <SelectItem value="utc">UTC</SelectItem>
                              <SelectItem value="america/new_york">America/New York</SelectItem>
                              <SelectItem value="europe/london">Europe/London</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dateFormat">{t("language") === "vi" ? "Định dạng ngày" : "Date Format"}</Label>
                          <Select defaultValue="dd/mm/yyyy">
                            <SelectTrigger id="dateFormat">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                              <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                              <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button onClick={handleSaveProfile} disabled={isLoading}>
                        {isLoading ? (
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-2" />
                        )}
                        {t("language") === "vi" ? "Lưu thay đổi" : "Save Changes"}
                      </Button>
                      <Button variant="outline">
                        <X className="h-4 w-4 mr-2" />
                        {t("language") === "vi" ? "Hủy" : "Cancel"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Profile Stats Sidebar */}
              <div className="space-y-6">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">{t("language") === "vi" ? "Thống kê hoạt động" : "Activity Stats"}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{t("language") === "vi" ? "Dự án" : "Projects"}</span>
                      <span className="font-bold">{accountInfo.projectsCount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{t("language") === "vi" ? "Chuỗi đăng nhập" : "Login streak"}</span>
                      <span className="font-bold">{accountInfo.loginStreak} {t("language") === "vi" ? "ngày" : "days"}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{t("language") === "vi" ? "Nhóm" : "Teams"}</span>
                      <span className="font-bold">3</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{t("language") === "vi" ? "Thành tích" : "Achievements"}</span>
                      <span className="font-bold">12</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">{t("language") === "vi" ? "Hành động nhanh" : "Quick Actions"}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Xuất hồ sơ" : "Export Profile"}
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Đồng bộ dữ liệu" : "Sync Data"}
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <LogOut className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Đăng xuất tất cả" : "Logout All Devices"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* New Account Tab */}
          <TabsContent value="account" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>{t("language") === "vi" ? "Thông tin tài khoản" : "Account Information"}</CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Xem và quản lý chi tiết tài khoản của bạn" : "View and manage your account details"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">{t("language") === "vi" ? "ID tài khoản" : "Account ID"}</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-sm bg-muted px-2 py-1 rounded">acc_1234567890</code>
                        <Button size="sm" variant="ghost" onClick={copyApiKey}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">API Key</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-sm bg-muted px-2 py-1 rounded flex-1 truncate">
                          {showPassword ? "sk-1234567890abcdef" : "sk-••••••••••••••••"}
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button size="sm" variant="ghost" onClick={copyApiKey}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">{t("language") === "vi" ? "Ngày tạo" : "Created"}</Label>
                      <p className="text-sm text-muted-foreground mt-1">January 15, 2024</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">{t("language") === "vi" ? "Tình trạng" : "Status"}</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className="bg-green-100 text-green-800 border-green-300">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          {t("language") === "vi" ? "Hoạt động" : "Active"}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">{t("language") === "vi" ? "Xác minh" : "Verification"}</Label>
                      <div className="space-y-2 mt-1">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <span>{t("language") === "vi" ? "Email đã xác minh" : "Email verified"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <span>{t("language") === "vi" ? "Số điện thoại đã xác minh" : "Phone verified"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <AlertTriangle className="h-4 w-4 text-yellow-600" />
                          <span>{t("language") === "vi" ? "2FA chưa thiết lập" : "2FA not set up"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">{t("language") === "vi" ? "Tùy chọn tài khoản" : "Account Preferences"}</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("language") === "vi" ? "Chế độ nhà phát triển" : "Developer Mode"}</Label>
                        <p className="text-sm text-muted-foreground">
                          {t("language") === "vi" ? "Bật các tính năng dành cho nhà phát triển" : "Enable developer features and advanced settings"}
                        </p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("language") === "vi" ? "Chế độ bảo trì" : "Maintenance Mode"}</Label>
                        <p className="text-sm text-muted-foreground">
                          {t("language") === "vi" ? "Tạm dừng tất cả hoạt động tự động" : "Pause all automated activities"}
                        </p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("language") === "vi" ? "Chia sẻ dữ liệu phân tích" : "Analytics Data Sharing"}</Label>
                        <p className="text-sm text-muted-foreground">
                          {t("language") === "vi" ? "Giúp cải thiện sản phẩm" : "Help improve our product"}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>{t("language") === "vi" ? "Thông báo chung" : "General Notifications"}</CardTitle>
                  <CardDescription>
                    {t("language") === "vi" ? "Cài đặt thông báo cơ bản" : "Basic notification settings"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="email-notifications">
                          {t("language") === "vi" ? "Thông báo Email" : "Email Notifications"}
                        </Label>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Nhận thông báo quan trọng qua email" : "Receive important notifications via email"}
                      </p>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Bell className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="push-notifications">
                          {t("language") === "vi" ? "Thông báo đẩy" : "Push Notifications"}
                        </Label>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Thông báo tức thì trên trình duyệt" : "Instant notifications in browser"}
                      </p>
                    </div>
                    <Switch id="push-notifications" checked={pushNotifications} onCheckedChange={setPushNotifications} />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="mobile-notifications">
                          {t("language") === "vi" ? "Thông báo di động" : "Mobile Notifications"}
                        </Label>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Thông báo trên ứng dụng di động" : "Notifications on mobile app"}
                      </p>
                    </div>
                    <Switch id="mobile-notifications" defaultChecked />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>{t("language") === "vi" ? "Thông báo chuyên biệt" : "Specialized Notifications"}</CardTitle>
                  <CardDescription>
                    {t("language") === "vi" ? "Thông báo cho các hoạt động cụ thể" : "Notifications for specific activities"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="task-reminders">
                          {t("language") === "vi" ? "Nhắc nhở nhiệm vụ" : "Task Reminders"}
                        </Label>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Nhắc nhở nhiệm vụ sắp đến hạn" : "Reminders for upcoming deadlines"}
                      </p>
                    </div>
                    <Switch id="task-reminders" checked={taskReminders} onCheckedChange={setTaskReminders} />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="team-mentions">
                          {t("language") === "vi" ? "Nhắc đến trong nhóm" : "Team Mentions"}
                        </Label>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Khi được nhắc đến trong bình luận" : "When mentioned in comments"}
                      </p>
                    </div>
                    <Switch id="team-mentions" checked={teamMentions} onCheckedChange={setTeamMentions} />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="project-updates">
                          {t("language") === "vi" ? "Cập nhật dự án" : "Project Updates"}
                        </Label>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Thay đổi trạng thái dự án" : "Project status changes"}
                      </p>
                    </div>
                    <Switch id="project-updates" checked={projectUpdates} onCheckedChange={setProjectUpdates} />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>{t("language") === "vi" ? "Tần suất thông báo" : "Notification Frequency"}</CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Kiểm soát tần suất nhận thông báo" : "Control how often you receive notifications"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("language") === "vi" ? "Báo cáo hàng tuần" : "Weekly Reports"}</Label>
                        <p className="text-sm text-muted-foreground">
                          {t("language") === "vi" ? "Tóm tắt hoạt động hàng tuần" : "Weekly activity summary"}
                        </p>
                      </div>
                      <Switch checked={weeklyReports} onCheckedChange={setWeeklyReports} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("language") === "vi" ? "Cảnh báo bảo mật" : "Security Alerts"}</Label>
                        <p className="text-sm text-muted-foreground">
                          {t("language") === "vi" ? "Hoạt động đăng nhập bất thường" : "Unusual login activity"}
                        </p>
                      </div>
                      <Switch checked={securityAlerts} onCheckedChange={setSecurityAlerts} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>{t("language") === "vi" ? "Thời gian yên lặng" : "Quiet Hours"}</Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Select defaultValue="22:00">
                          <SelectTrigger>
                            <SelectValue placeholder={t("language") === "vi" ? "Từ" : "From"} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="20:00">20:00</SelectItem>
                            <SelectItem value="21:00">21:00</SelectItem>
                            <SelectItem value="22:00">22:00</SelectItem>
                            <SelectItem value="23:00">23:00</SelectItem>
                          </SelectContent>
                        </Select>
                        <Select defaultValue="08:00">
                          <SelectTrigger>
                            <SelectValue placeholder={t("language") === "vi" ? "Đến" : "To"} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="06:00">06:00</SelectItem>
                            <SelectItem value="07:00">07:00</SelectItem>
                            <SelectItem value="08:00">08:00</SelectItem>
                            <SelectItem value="09:00">09:00</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Không gửi thông báo trong khoảng thời gian này" : "No notifications during these hours"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Alert className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20">
              <Shield className="h-4 w-4 text-yellow-600" />
              <AlertTitle>{t("language") === "vi" ? "Cải thiện bảo mật" : "Improve Security"}</AlertTitle>
              <AlertDescription>
                {t("language") === "vi" 
                  ? "Bật xác thực 2 yếu tố để bảo vệ tài khoản tốt hơn"
                  : "Enable two-factor authentication for better account protection"}
              </AlertDescription>
            </Alert>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>{t("language") === "vi" ? "Đổi mật khẩu" : "Change Password"}</CardTitle>
                  <CardDescription>
                    {t("language") === "vi" ? "Cập nhật mật khẩu để bảo mật tài khoản" : "Update your password to secure your account"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">
                      {t("language") === "vi" ? "Mật khẩu hiện tại" : "Current Password"}
                    </Label>
                    <div className="relative">
                      <Input
                        id="current-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">{t("language") === "vi" ? "Mật khẩu mới" : "New Password"}</Label>
                    <Input id="new-password" type="password" placeholder="••••••••" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">
                      {t("language") === "vi" ? "Xác nhận mật khẩu" : "Confirm Password"}
                    </Label>
                    <Input id="confirm-password" type="password" placeholder="••••••••" />
                  </div>
                  
                  {/* Password Strength Indicator */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{t("language") === "vi" ? "Độ mạnh mật khẩu" : "Password strength"}</span>
                      <span className="text-green-600">{t("language") === "vi" ? "Mạnh" : "Strong"}</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>

                  <Button className="w-full">
                    <Lock className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Cập nhật mật khẩu" : "Update Password"}
                  </Button>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Key className="h-5 w-5" />
                    {t("language") === "vi" ? "Xác thực 2 yếu tố" : "Two-Factor Authentication"}
                  </CardTitle>
                  <CardDescription>
                    {t("language") === "vi" ? "Thêm lớp bảo mật bổ sung cho tài khoản" : "Add an extra layer of security to your account"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">
                          {t("language") === "vi" ? "Ứng dụng xác thực" : "Authenticator App"}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Sử dụng Google Authenticator hoặc tương tự" : "Use Google Authenticator or similar"}
                      </p>
                    </div>
                    <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
                  </div>

                  {!twoFactorEnabled && (
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        {t("language") === "vi" 
                          ? "Kích hoạt 2FA để tăng cường bảo mật cho tài khoản của bạn"
                          : "Enable 2FA to enhance your account security"}
                      </AlertDescription>
                    </Alert>
                  )}

                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Tải mã dự phòng" : "Download Backup Codes"}
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>{t("language") === "vi" ? "Phiên đăng nhập hoạt động" : "Active Sessions"}</CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Quản lý thiết bị đã đăng nhập" : "Manage devices that are currently logged in"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border rounded-lg bg-card/50">
                    <div className="flex items-center gap-3">
                      <Monitor className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Chrome on Windows</p>
                        <p className="text-sm text-muted-foreground">Ho Chi Minh City, Vietnam • {t("language") === "vi" ? "Phiên hiện tại" : "Current session"}</p>
                        <p className="text-xs text-muted-foreground">{accountInfo.lastLogin}</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-300">
                      {t("language") === "vi" ? "Hiện tại" : "Current"}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Smartphone className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Mobile App</p>
                        <p className="text-sm text-muted-foreground">Ho Chi Minh City, Vietnam • 2 days ago</p>
                        <p className="text-xs text-muted-foreground">iPhone 15 Pro</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {t("language") === "vi" ? "Đăng xuất" : "Sign Out"}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Monitor className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Safari on macOS</p>
                        <p className="text-sm text-muted-foreground">Da Nang, Vietnam • 1 week ago</p>
                        <p className="text-xs text-muted-foreground">MacBook Pro</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      {t("language") === "vi" ? "Đăng xuất" : "Sign Out"}
                    </Button>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <LogOut className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Đăng xuất tất cả thiết bị khác" : "Sign Out All Other Devices"}
                </Button>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>{t("language") === "vi" ? "Nhật ký bảo mật" : "Security Log"}</CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Theo dõi hoạt động bảo mật gần đây" : "Track recent security activities"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {securityLog.map((log) => (
                    <div key={log.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className={`h-2 w-2 rounded-full ${
                        log.status === "success" ? "bg-green-500" : "bg-red-500"
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{log.action}</p>
                        <p className="text-xs text-muted-foreground">
                          {log.device} • {log.location} • {log.time}
                        </p>
                      </div>
                      {log.status === "failed" && (
                        <Badge variant="destructive" className="text-xs">
                          {t("language") === "vi" ? "Thất bại" : "Failed"}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="glass-card border-destructive/50 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-destructive flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  {t("language") === "vi" ? "Vùng nguy hiểm" : "Danger Zone"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Các hành động này không thể hoàn tác" : "These actions cannot be undone"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start text-destructive border-destructive/50 hover:bg-destructive/10">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Đặt lại tất cả cài đặt" : "Reset All Settings"}
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-destructive border-destructive/50 hover:bg-destructive/10">
                    <Download className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Xuất dữ liệu trước khi xóa" : "Export Data Before Deletion"}
                  </Button>
                  <Button variant="destructive" className="w-full">
                    <Trash2 className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Xóa tài khoản vĩnh viễn" : "Permanently Delete Account"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Appearance Tab */}
          <TabsContent value="appearance" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    {t("language") === "vi" ? "Chủ đề giao diện" : "Theme"}
                  </CardTitle>
                  <CardDescription>
                    {t("language") === "vi" ? "Chọn giao diện sáng, tối hoặc theo hệ thống" : "Choose light, dark, or system theme"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div
                      className={`cursor-pointer rounded-lg border-2 p-3 ${
                        theme === "light" ? "border-primary" : "border-muted"
                      }`}
                      onClick={() => setTheme("light")}
                    >
                      <div className="space-y-2">
                        <div className="h-16 rounded bg-white border shadow-sm">
                          <div className="h-3 bg-gray-100 rounded-t" />
                          <div className="p-2 space-y-1">
                            <div className="h-2 bg-gray-300 rounded w-3/4" />
                            <div className="h-2 bg-gray-200 rounded w-1/2" />
                          </div>
                        </div>
                        <p className="text-xs text-center font-medium">
                          {t("language") === "vi" ? "Sáng" : "Light"}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`cursor-pointer rounded-lg border-2 p-3 ${
                        theme === "dark" ? "border-primary" : "border-muted"
                      }`}
                      onClick={() => setTheme("dark")}
                    >
                      <div className="space-y-2">
                        <div className="h-16 rounded bg-gray-900 border">
                          <div className="h-3 bg-gray-800 rounded-t" />
                          <div className="p-2 space-y-1">
                            <div className="h-2 bg-gray-600 rounded w-3/4" />
                            <div className="h-2 bg-gray-700 rounded w-1/2" />
                          </div>
                        </div>
                        <p className="text-xs text-center font-medium">
                          {t("language") === "vi" ? "Tối" : "Dark"}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`cursor-pointer rounded-lg border-2 p-3 ${
                        theme === "system" ? "border-primary" : "border-muted"
                      }`}
                      onClick={() => setTheme("system")}
                    >
                      <div className="space-y-2">
                        <div className="h-16 rounded border overflow-hidden">
                          <div className="h-8 bg-white border-b">
                            <div className="h-3 bg-gray-100" />
                            <div className="p-1">
                              <div className="h-1 bg-gray-300 rounded w-2/3" />
                            </div>
                          </div>
                          <div className="h-8 bg-gray-900">
                            <div className="p-1">
                              <div className="h-1 bg-gray-600 rounded w-2/3" />
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-center font-medium">
                          {t("language") === "vi" ? "Hệ thống" : "System"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>{t("language") === "vi" ? "Chế độ tự động" : "Auto Theme"}</Label>
                        <p className="text-sm text-muted-foreground">
                          {t("language") === "vi" ? "Chuyển đổi theo giờ trong ngày" : "Switch based on time of day"}
                        </p>
                      </div>
                      <Switch checked={autoTheme} onCheckedChange={setAutoTheme} />
                    </div>

                    {autoTheme && (
                      <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                        <div className="space-y-2">
                          <Label className="text-sm">{t("language") === "vi" ? "Chuyển sang sáng" : "Switch to Light"}</Label>
                          <Select defaultValue="06:00">
                            <SelectTrigger className="h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="05:00">05:00</SelectItem>
                              <SelectItem value="06:00">06:00</SelectItem>
                              <SelectItem value="07:00">07:00</SelectItem>
                              <SelectItem value="08:00">08:00</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm">{t("language") === "vi" ? "Chuyển sang tối" : "Switch to Dark"}</Label>
                          <Select defaultValue="18:00">
                            <SelectTrigger className="h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="17:00">17:00</SelectItem>
                              <SelectItem value="18:00">18:00</SelectItem>
                              <SelectItem value="19:00">19:00</SelectItem>
                              <SelectItem value="20:00">20:00</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    {t("language") === "vi" ? "Ngôn ngữ & Khu vực" : "Language & Region"}
                  </CardTitle>
                  <CardDescription>
                    {t("language") === "vi" ? "Cài đặt ngôn ngữ và định dạng" : "Language and format settings"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Ngôn ngữ giao diện" : "Interface Language"}</Label>
                    <Select defaultValue="vi">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en" className="flex items-center gap-2">
                          🇺🇸 English
                        </SelectItem>
                        <SelectItem value="vi" className="flex items-center gap-2">
                          🇻🇳 Tiếng Việt
                        </SelectItem>
                        <SelectItem value="ja" className="flex items-center gap-2">
                          🇯🇵 日本語
                        </SelectItem>
                        <SelectItem value="ko" className="flex items-center gap-2">
                          🇰🇷 한국어
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Múi giờ" : "Timezone"}</Label>
                    <Select defaultValue="asia/ho_chi_minh">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asia/ho_chi_minh">
                          (GMT+7) Ho Chi Minh City
                        </SelectItem>
                        <SelectItem value="asia/tokyo">
                          (GMT+9) Tokyo
                        </SelectItem>
                        <SelectItem value="america/new_york">
                          (GMT-5) New York
                        </SelectItem>
                        <SelectItem value="europe/london">
                          (GMT+0) London
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Định dạng ngày" : "Date Format"}</Label>
                    <Select defaultValue="dd/mm/yyyy">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dd/mm/yyyy">DD/MM/YYYY (25/12/2024)</SelectItem>
                        <SelectItem value="mm/dd/yyyy">MM/DD/YYYY (12/25/2024)</SelectItem>
                        <SelectItem value="yyyy-mm-dd">YYYY-MM-DD (2024-12-25)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Định dạng thời gian" : "Time Format"}</Label>
                    <Select defaultValue="24h">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12h">12-hour (2:30 PM)</SelectItem>
                        <SelectItem value="24h">24-hour (14:30)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layout className="h-5 w-5" />
                  {t("language") === "vi" ? "Tùy chỉnh giao diện" : "Interface Customization"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Điều chỉnh giao diện theo sở thích" : "Adjust interface to your preferences"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>{t("language") === "vi" ? "Sidebar thu gọn" : "Compact Sidebar"}</Label>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Hiển thị sidebar ở chế độ thu gọn" : "Show sidebar in compact mode"}
                      </p>
                    </div>
                    <Switch checked={compactSidebar} onCheckedChange={setCompactSidebar} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>{t("language") === "vi" ? "Hiệu ứng động" : "Animations"}</Label>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Bật hiệu ứng chuyển động" : "Enable motion effects"}
                      </p>
                    </div>
                    <Switch checked={animations} onCheckedChange={setAnimations} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>{t("language") === "vi" ? "Hiệu ứng blur" : "Blur Effects"}</Label>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Hiệu ứng làm mờ nền" : "Background blur effects"}
                      </p>
                    </div>
                    <Switch checked={blurEffects} onCheckedChange={setBlurEffects} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>{t("language") === "vi" ? "Chế độ tối tự động" : "Auto Dark Mode"}</Label>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Chuyển sang chế độ tối khi pin yếu" : "Switch to dark mode on low battery"}
                      </p>
                    </div>
                    <Switch checked={autoDarkMode} onCheckedChange={setAutoDarkMode} />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">{t("language") === "vi" ? "Mật độ giao diện" : "Interface Density"}</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {["compact", "comfortable", "spacious"].map((density) => (
                      <div
                        key={density}
                        className={`cursor-pointer rounded-lg border-2 p-3 text-center ${
                          interfaceDensity === density ? "border-primary" : "border-muted"
                        }`}
                        onClick={() => setInterfaceDensity(density)}
                      >
                        <div className="space-y-2">
                          <div className="h-12 bg-muted rounded flex flex-col justify-center">
                            {density === "compact" && (
                              <div className="space-y-0.5 px-2">
                                <div className="h-1 bg-muted-foreground/50 rounded" />
                                <div className="h-1 bg-muted-foreground/50 rounded" />
                                <div className="h-1 bg-muted-foreground/50 rounded" />
                                <div className="h-1 bg-muted-foreground/50 rounded" />
                              </div>
                            )}
                            {density === "comfortable" && (
                              <div className="space-y-1 px-2">
                                <div className="h-1.5 bg-muted-foreground/50 rounded" />
                                <div className="h-1.5 bg-muted-foreground/50 rounded" />
                                <div className="h-1.5 bg-muted-foreground/50 rounded" />
                              </div>
                            )}
                            {density === "spacious" && (
                              <div className="space-y-2 px-2">
                                <div className="h-2 bg-muted-foreground/50 rounded" />
                                <div className="h-2 bg-muted-foreground/50 rounded" />
                              </div>
                            )}
                          </div>
                          <p className="text-xs font-medium capitalize">
                            {density === "compact" && (t("language") === "vi" ? "Thu gọn" : "Compact")}
                            {density === "comfortable" && (t("language") === "vi" ? "Thoải mái" : "Comfortable")}
                            {density === "spacious" && (t("language") === "vi" ? "Rộng rãi" : "Spacious")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Billing Tab */}
          <TabsContent value="billing" className="space-y-6">
            <Alert className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20">
              <CreditCard className="h-4 w-4 text-blue-600" />
              <AlertTitle>{t("language") === "vi" ? "Gói Premium" : "Premium Plan"}</AlertTitle>
              <AlertDescription>
                {t("language") === "vi" 
                  ? "Bạn đang sử dụng gói Premium với đầy đủ tính năng"
                  : "You're currently on the Premium plan with full features"}
              </AlertDescription>
            </Alert>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    {t("language") === "vi" ? "Gói hiện tại" : "Current Plan"}
                  </CardTitle>
                  <CardDescription>
                    {t("language") === "vi" ? "Thông tin gói đăng ký của bạn" : "Your subscription details"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <div>
                      <h3 className="font-semibold text-lg">Premium Plan</h3>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Tất cả tính năng cao cấp" : "All premium features"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">$29</p>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "/tháng" : "/month"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{t("language") === "vi" ? "Ngày gia hạn" : "Next billing"}</span>
                      <span className="text-sm font-medium">January 25, 2025</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{t("language") === "vi" ? "Trạng thái" : "Status"}</span>
                      <Badge className="bg-green-100 text-green-800 border-green-300">
                        {t("language") === "vi" ? "Hoạt động" : "Active"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{t("language") === "vi" ? "Tự động gia hạn" : "Auto-renewal"}</span>
                      <Switch checked={autoRenewal} onCheckedChange={setAutoRenewal} />
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Xem hóa đơn" : "View Invoice"}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Tải xuống" : "Download"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart className="h-5 w-5" />
                    {t("language") === "vi" ? "Sử dụng tháng này" : "This Month's Usage"}
                  </CardTitle>
                  <CardDescription>
                    {t("language") === "vi" ? "Theo dõi mức sử dụng các tính năng" : "Track your feature usage"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t("language") === "vi" ? "Projects" : "Projects"}</span>
                        <span>24 / 100</span>
                      </div>
                      <Progress value={24} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t("language") === "vi" ? "Team Members" : "Team Members"}</span>
                        <span>8 / 25</span>
                      </div>
                      <Progress value={32} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t("language") === "vi" ? "Storage" : "Storage"}</span>
                        <span>45GB / 500GB</span>
                      </div>
                      <Progress value={9} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t("language") === "vi" ? "API Calls" : "API Calls"}</span>
                        <span>8.5k / 50k</span>
                      </div>
                      <Progress value={17} className="h-2" />
                    </div>
                  </div>

                  <Alert className="bg-green-50 border-green-200 dark:bg-green-900/20">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800 dark:text-green-200">
                      {t("language") === "vi" 
                        ? "Bạn đang sử dụng hiệu quả các tính năng Premium"
                        : "You're efficiently using your Premium features"}
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  {t("language") === "vi" ? "Phương thức thanh toán" : "Payment Methods"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Quản lý thẻ và phương thức thanh toán" : "Manage your cards and payment methods"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border rounded-lg bg-card/50">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
                        <CreditCard className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">•••• •••• •••• 4242</p>
                        <p className="text-sm text-muted-foreground">Visa • {t("language") === "vi" ? "Hết hạn" : "Expires"} 12/26</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800 border-green-300">
                        {t("language") === "vi" ? "Mặc định" : "Default"}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-8 bg-gradient-to-r from-red-600 to-red-800 rounded flex items-center justify-center">
                        <CreditCard className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">•••• •••• •••• 8888</p>
                        <p className="text-sm text-muted-foreground">Mastercard • {t("language") === "vi" ? "Hết hạn" : "Expires"} 08/27</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Thêm phương thức thanh toán" : "Add Payment Method"}
                </Button>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {t("language") === "vi" ? "Lịch sử thanh toán" : "Billing History"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Xem các giao dịch trước đây" : "View your past transactions"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {billingHistory.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          invoice.status === "paid" ? "bg-green-500" : 
                          invoice.status === "pending" ? "bg-yellow-500" : "bg-red-500"
                        }`} />
                        <div>
                          <p className="font-medium">{invoice.description}</p>
                          <p className="text-sm text-muted-foreground">{invoice.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{invoice.amount}</p>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant={invoice.status === "paid" ? "default" : invoice.status === "pending" ? "secondary" : "destructive"}
                            className="text-xs"
                          >
                            {invoice.status === "paid" && (t("language") === "vi" ? "Đã thanh toán" : "Paid")}
                            {invoice.status === "pending" && (t("language") === "vi" ? "Đang xử lý" : "Pending")}
                            {invoice.status === "failed" && (t("language") === "vi" ? "Thất bại" : "Failed")}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-center">
                  <Button variant="outline">
                    {t("language") === "vi" ? "Xem thêm" : "Load More"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  {t("language") === "vi" ? "Cài đặt thanh toán" : "Billing Preferences"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Tùy chỉnh cài đặt thanh toán" : "Customize your billing settings"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>{t("language") === "vi" ? "Nhận hóa đơn qua email" : "Email Invoices"}</Label>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Gửi hóa đơn đến email của bạn" : "Send invoices to your email"}
                      </p>
                    </div>
                    <Switch checked={emailInvoices} onCheckedChange={setEmailInvoices} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>{t("language") === "vi" ? "Nhắc nhở thanh toán" : "Payment Reminders"}</Label>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Nhận thông báo trước khi đến hạn" : "Get notified before due dates"}
                      </p>
                    </div>
                    <Switch checked={paymentReminders} onCheckedChange={setPaymentReminders} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>{t("language") === "vi" ? "Tự động thanh toán" : "Auto-Pay"}</Label>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Tự động trừ tiền khi đến hạn" : "Automatically charge when due"}
                      </p>
                    </div>
                    <Switch checked={autoPay} onCheckedChange={setAutoPay} />
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-medium">{t("language") === "vi" ? "Thông tin hóa đơn" : "Invoice Information"}</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="company-name">{t("language") === "vi" ? "Tên công ty" : "Company Name"}</Label>
                      <Input id="company-name" defaultValue="Taskly Inc." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tax-id">{t("language") === "vi" ? "Mã số thuế" : "Tax ID"}</Label>
                      <Input id="tax-id" defaultValue="123-456-789" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billing-address">{t("language") === "vi" ? "Địa chỉ thanh toán" : "Billing Address"}</Label>
                    <Textarea 
                      id="billing-address" 
                      defaultValue="123 Business Street, District 1, Ho Chi Minh City, Vietnam"
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Plan Management */}
            <Card className="glass-card border-orange-200 bg-orange-50/50 dark:border-orange-800 dark:bg-orange-900/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-orange-600" />
                  {t("language") === "vi" ? "Quản lý gói" : "Plan Management"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Nâng cấp, hạ cấp hoặc hủy gói" : "Upgrade, downgrade, or cancel your plan"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button variant="outline" className="justify-start">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Nâng cấp gói" : "Upgrade Plan"}
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Đổi chu kỳ" : "Change Cycle"}
                  </Button>
                  <Button variant="outline" className="justify-start text-destructive border-destructive/50 hover:bg-destructive/10">
                    <X className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Hủy gói" : "Cancel Plan"}
                  </Button>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    {t("language") === "vi" 
                      ? "Bạn có thể hủy gói bất kỳ lúc nào. Gói sẽ hết hạn vào cuối chu kỳ hiện tại."
                      : "You can cancel your plan anytime. Your plan will expire at the end of the current billing cycle."}
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
