"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Briefcase, 
  Globe,
  Camera,
  Edit,
  Save,
  Shield,
  Key,
  Bell,
  Smartphone,
  Clock,
  Award,
  TrendingUp,
  Target,
  Users
} from "lucide-react"

interface ProfileDialogProps {
  open: boolean
  onClose: () => void
}

export function ProfileDialog({ open, onClose }: ProfileDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("general")
  
  // Sample user data
  const [userProfile, setUserProfile] = useState({
    name: "John Doe",
    email: "john.doe@company.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Senior Product Manager with 8+ years of experience in tech. Passionate about building user-centric products and leading high-performing teams.",
    position: "Senior Product Manager",
    department: "Product",
    company: "TechCorp Inc.",
    joinDate: "2022-03-15",
    website: "https://johndoe.dev",
    avatar: "/diverse-user-avatars.png"
  })

  const [stats] = useState({
    projectsCompleted: 24,
    tasksCompleted: 187,
    teamMembers: 12,
    averageRating: 4.8,
    hoursWorked: 1240,
    achievements: 8
  })

  const handleSave = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    toast({
      title: t("language") === "vi" ? "Đã cập nhật hồ sơ" : "Profile Updated",
      description: t("language") === "vi" 
        ? "Thông tin hồ sơ của bạn đã được cập nhật thành công"
        : "Your profile information has been updated successfully"
    })
    
    setIsLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Hồ sơ cá nhân" : "User Profile"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Quản lý thông tin cá nhân và thiết lập tài khoản của bạn"
              : "Manage your personal information and account settings"}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">{t("language") === "vi" ? "Tổng quan" : "General"}</TabsTrigger>
            <TabsTrigger value="personal">{t("language") === "vi" ? "Cá nhân" : "Personal"}</TabsTrigger>
            <TabsTrigger value="security">{t("language") === "vi" ? "Bảo mật" : "Security"}</TabsTrigger>
            <TabsTrigger value="activity">{t("language") === "vi" ? "Hoạt động" : "Activity"}</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Card */}
              <Card className="glass-card lg:col-span-1">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="relative">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
                        <AvatarFallback className="text-2xl">{userProfile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <Button 
                        size="icon" 
                        variant="outline" 
                        className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full"
                      >
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-lg">{userProfile.name}</h3>
                      <p className="text-sm text-muted-foreground">{userProfile.position}</p>
                      <p className="text-xs text-muted-foreground">{userProfile.department}</p>
                    </div>

                    <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                      <div className="h-2 w-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                      {t("language") === "vi" ? "Trực tuyến" : "Online"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Stats Cards */}
              <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <Card className="glass-card">
                    <CardContent className="p-4 text-center">
                      <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-blue-600">{stats.projectsCompleted}</div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Dự án hoàn thành" : "Projects Completed"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="glass-card">
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-green-600">{stats.tasksCompleted}</div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Nhiệm vụ hoàn thành" : "Tasks Completed"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="glass-card">
                    <CardContent className="p-4 text-center">
                      <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-purple-600">{stats.teamMembers}</div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Thành viên nhóm" : "Team Members"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="glass-card">
                    <CardContent className="p-4 text-center">
                      <Award className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-orange-600">{stats.averageRating}</div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Đánh giá trung bình" : "Average Rating"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="glass-card">
                    <CardContent className="p-4 text-center">
                      <Clock className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-indigo-600">{stats.hoursWorked}h</div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Giờ làm việc" : "Hours Worked"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="glass-card">
                    <CardContent className="p-4 text-center">
                      <Award className="h-8 w-8 text-red-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-red-600">{stats.achievements}</div>
                      <p className="text-sm text-muted-foreground">
                        {t("language") === "vi" ? "Thành tích" : "Achievements"}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Bio Card */}
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Edit className="h-4 w-4" />
                      {t("language") === "vi" ? "Giới thiệu" : "Bio"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {userProfile.bio}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="personal" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    <User className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Họ và tên" : "Full Name"}
                  </Label>
                  <Input
                    id="name"
                    value={userProfile.name}
                    onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    <Mail className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Email" : "Email Address"}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={userProfile.email}
                    onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    <Phone className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Số điện thoại" : "Phone Number"}
                  </Label>
                  <Input
                    id="phone"
                    value={userProfile.phone}
                    onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Địa chỉ" : "Location"}
                  </Label>
                  <Input
                    id="location"
                    value={userProfile.location}
                    onChange={(e) => setUserProfile({...userProfile, location: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="position">
                    <Briefcase className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Chức vụ" : "Position"}
                  </Label>
                  <Input
                    id="position"
                    value={userProfile.position}
                    onChange={(e) => setUserProfile({...userProfile, position: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">
                    <Users className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Phòng ban" : "Department"}
                  </Label>
                  <Input
                    id="department"
                    value={userProfile.department}
                    onChange={(e) => setUserProfile({...userProfile, department: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">
                    <Briefcase className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Công ty" : "Company"}
                  </Label>
                  <Input
                    id="company"
                    value={userProfile.company}
                    onChange={(e) => setUserProfile({...userProfile, company: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">
                    <Globe className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Website" : "Website"}
                  </Label>
                  <Input
                    id="website"
                    value={userProfile.website}
                    onChange={(e) => setUserProfile({...userProfile, website: e.target.value})}
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="bio">
                  <Edit className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Giới thiệu bản thân" : "Bio"}
                </Label>
                <Textarea
                  id="bio"
                  value={userProfile.bio}
                  onChange={(e) => setUserProfile({...userProfile, bio: e.target.value})}
                  rows={4}
                  placeholder={t("language") === "vi" 
                    ? "Viết vài dòng giới thiệu về bản thân..."
                    : "Write a few lines about yourself..."}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Key className="h-4 w-4" />
                    {t("language") === "vi" ? "Đổi mật khẩu" : "Change Password"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Mật khẩu hiện tại" : "Current Password"}</Label>
                    <Input type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Mật khẩu mới" : "New Password"}</Label>
                    <Input type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Xác nhận mật khẩu mới" : "Confirm New Password"}</Label>
                    <Input type="password" />
                  </div>
                  <Button className="w-full">
                    {t("language") === "vi" ? "Cập nhật mật khẩu" : "Update Password"}
                  </Button>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    {t("language") === "vi" ? "Xác thực hai yếu tố" : "Two-Factor Authentication"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {t("language") === "vi" 
                      ? "Tăng cường bảo mật tài khoản với xác thực hai yếu tố"
                      : "Enhance your account security with two-factor authentication"}
                  </p>
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{t("language") === "vi" ? "Chưa kích hoạt" : "Not enabled"}</span>
                  </div>
                  <Button variant="outline" className="w-full">
                    {t("language") === "vi" ? "Kích hoạt 2FA" : "Enable 2FA"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <div className="space-y-4">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {t("language") === "vi" ? "Hoạt động gần đây" : "Recent Activity"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { action: "Completed task", target: "Update project documentation", time: "2 hours ago" },
                      { action: "Created project", target: "Mobile App Redesign", time: "1 day ago" },
                      { action: "Joined team", target: "Design Team", time: "3 days ago" },
                      { action: "Updated profile", target: "Personal information", time: "1 week ago" },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 pb-3 border-b border-border/50 last:border-b-0">
                        <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{activity.action}</span>
                            <span className="text-muted-foreground"> {activity.target}</span>
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            {t("language") === "vi" ? "Hủy" : "Cancel"}
          </Button>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                {t("language") === "vi" ? "Đang lưu..." : "Saving..."}
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                {t("language") === "vi" ? "Lưu thay đổi" : "Save Changes"}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}