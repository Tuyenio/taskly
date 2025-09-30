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
import { useI18n } from "@/components/providers/i18n-provider"
import { User, Bell, Shield, Palette, Globe, Mail, Lock, Trash2, Upload } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { t } = useI18n()
  const { toast } = useToast()
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [taskReminders, setTaskReminders] = useState(true)

  const handleSaveProfile = () => {
    toast({
      title: t("language") === "vi" ? "Đã lưu" : "Saved",
      description: t("language") === "vi" ? "Hồ sơ của bạn đã được cập nhật" : "Your profile has been updated",
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">{t("language") === "vi" ? "Cài đặt" : "Settings"}</h1>
          <p className="text-muted-foreground">
            {t("language") === "vi"
              ? "Quản lý tài khoản và tùy chọn của bạn"
              : "Manage your account settings and preferences"}
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="glass">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              {t("language") === "vi" ? "Hồ sơ" : "Profile"}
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
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>{t("language") === "vi" ? "Thông tin cá nhân" : "Personal Information"}</CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Cập nhật thông tin hồ sơ của bạn" : "Update your personal information"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src="/generic-person.png" alt="User" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Upload className="h-4 w-4" />
                      {t("language") === "vi" ? "Tải ảnh lên" : "Upload Photo"}
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      {t("language") === "vi" ? "JPG, PNG hoặc GIF. Tối đa 2MB" : "JPG, PNG or GIF. Max 2MB"}
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Form Fields */}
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

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="john.doe@example.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">{t("language") === "vi" ? "Vai trò" : "Role"}</Label>
                  <Input id="role" defaultValue="Product Manager" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">{t("language") === "vi" ? "Tiểu sử" : "Bio"}</Label>
                  <textarea
                    id="bio"
                    className="w-full min-h-[100px] px-3 py-2 text-sm rounded-md border border-input bg-background"
                    defaultValue="Passionate about building great products and leading teams."
                  />
                </div>

                <Button onClick={handleSaveProfile}>{t("language") === "vi" ? "Lưu thay đổi" : "Save Changes"}</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>{t("language") === "vi" ? "Tùy chọn thông báo" : "Notification Preferences"}</CardTitle>
                <CardDescription>
                  {t("language") === "vi"
                    ? "Chọn cách bạn muốn nhận thông báo"
                    : "Choose how you want to receive notifications"}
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
                      {t("language") === "vi" ? "Nhận thông báo qua email" : "Receive notifications via email"}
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
                      {t("language") === "vi"
                        ? "Nhận thông báo đẩy trên trình duyệt"
                        : "Receive push notifications in browser"}
                    </p>
                  </div>
                  <Switch id="push-notifications" checked={pushNotifications} onCheckedChange={setPushNotifications} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="task-reminders">
                      {t("language") === "vi" ? "Nhắc nhở công việc" : "Task Reminders"}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {t("language") === "vi"
                        ? "Nhận nhắc nhở về công việc sắp đến hạn"
                        : "Get reminders for upcoming tasks"}
                    </p>
                  </div>
                  <Switch id="task-reminders" checked={taskReminders} onCheckedChange={setTaskReminders} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>{t("language") === "vi" ? "Bảo mật" : "Security"}</CardTitle>
                <CardDescription>
                  {t("language") === "vi"
                    ? "Quản lý mật khẩu và cài đặt bảo mật"
                    : "Manage your password and security settings"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">
                      {t("language") === "vi" ? "Mật khẩu hiện tại" : "Current Password"}
                    </Label>
                    <Input id="current-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">{t("language") === "vi" ? "Mật khẩu mới" : "New Password"}</Label>
                    <Input id="new-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">
                      {t("language") === "vi" ? "Xác nhận mật khẩu" : "Confirm Password"}
                    </Label>
                    <Input id="confirm-password" type="password" />
                  </div>
                  <Button>
                    <Lock className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Đổi mật khẩu" : "Change Password"}
                  </Button>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">{t("language") === "vi" ? "Phiên đăng nhập" : "Active Sessions"}</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Chrome on MacOS</p>
                        <p className="text-xs text-muted-foreground">San Francisco, CA • Current session</p>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-destructive/50">
              <CardHeader>
                <CardTitle className="text-destructive">
                  {t("language") === "vi" ? "Vùng nguy hiểm" : "Danger Zone"}
                </CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Hành động không thể hoàn tác" : "Irreversible actions"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="destructive" className="gap-2">
                  <Trash2 className="h-4 w-4" />
                  {t("language") === "vi" ? "Xóa tài khoản" : "Delete Account"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>{t("language") === "vi" ? "Giao diện" : "Appearance"}</CardTitle>
                <CardDescription>
                  {t("language") === "vi" ? "Tùy chỉnh giao diện ứng dụng" : "Customize how the app looks"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4 text-muted-foreground" />
                    <Label>{t("language") === "vi" ? "Chủ đề" : "Theme"}</Label>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <Card className="cursor-pointer hover:border-primary transition-all duration-200 ease-in-out">
                      <CardContent className="p-4 text-center">
                        <div className="h-20 rounded-lg bg-background border mb-2" />
                        <p className="text-sm font-medium">Light</p>
                      </CardContent>
                    </Card>
                    <Card className="cursor-pointer hover:border-primary transition-all duration-200 ease-in-out border-primary">
                      <CardContent className="p-4 text-center">
                        <div className="h-20 rounded-lg bg-gray-900 mb-2" />
                        <p className="text-sm font-medium">Dark</p>
                      </CardContent>
                    </Card>
                    <Card className="cursor-pointer hover:border-primary transition-all duration-200 ease-in-out">
                      <CardContent className="p-4 text-center">
                        <div className="h-20 rounded-lg bg-gradient-to-br from-background to-gray-900 mb-2" />
                        <p className="text-sm font-medium">System</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <Label>{t("language") === "vi" ? "Ngôn ngữ" : "Language"}</Label>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="cursor-pointer hover:border-primary transition-all duration-200 ease-in-out">
                      <CardContent className="p-4 text-center">
                        <p className="text-sm font-medium">English</p>
                      </CardContent>
                    </Card>
                    <Card className="cursor-pointer hover:border-primary transition-all duration-200 ease-in-out border-primary">
                      <CardContent className="p-4 text-center">
                        <p className="text-sm font-medium">Tiếng Việt</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
