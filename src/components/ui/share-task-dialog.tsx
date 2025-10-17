"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { 
  Share,
  Mail,
  Link,
  Copy,
  Send,
  Users,
  Globe,
  Lock,
  Eye,
  Edit,
  MessageSquare,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  QrCode,
  Smartphone,
  Slack,
  MessageCircle,
  Twitter,
  Facebook,
  Linkedin,
  Plus,
  X,
  Check,
  Shield,
  Settings
} from "lucide-react"

interface ShareTaskDialogProps {
  open: boolean
  onClose: () => void
  taskId?: string
}

export function ShareTaskDialog({ open, onClose, taskId }: ShareTaskDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  
  const [shareMethod, setShareMethod] = useState("link")
  const [emailList, setEmailList] = useState("")
  const [message, setMessage] = useState("")
  const [permissions, setPermissions] = useState("view")
  const [allowComments, setAllowComments] = useState(true)
  const [expiresIn, setExpiresIn] = useState("never")
  const [requirePassword, setRequirePassword] = useState(false)
  const [password, setPassword] = useState("")
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])

  // Sample data
  const task = {
    id: taskId || "1",
    title: "Design new user interface for mobile app",
    description: "Create wireframes and mockups for the new mobile application interface",
    status: "in-progress",
    priority: "high",
    project: "Mobile App Redesign",
    assignee: "Sarah Wilson",
    dueDate: "2024-01-25"
  }

  const users = [
    { id: "1", name: "Sarah Wilson", email: "sarah@company.com", avatar: "/sarah-wilson-portrait.png", initials: "SW", role: "Designer" },
    { id: "2", name: "Mike Chen", email: "mike@company.com", avatar: "/mike-chen.jpg", initials: "MC", role: "Developer" },
    { id: "3", name: "Emily Davis", email: "emily@company.com", avatar: "/emily-davis.jpg", initials: "ED", role: "Product Manager" },
    { id: "4", name: "John Smith", email: "john@company.com", avatar: "/john-smith.jpg", initials: "JS", role: "QA Engineer" },
    { id: "5", name: "Lisa Johnson", email: "lisa@company.com", avatar: "/lisa-johnson.jpg", initials: "LJ", role: "Marketing" },
  ]

  const shareLink = "https://taskly.company.com/tasks/share/abc123xyz789"

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: t("language") === "vi" ? "Đã sao chép" : "Copied",
      description: t("language") === "vi" ? "Liên kết đã được sao chép vào clipboard" : "Link has been copied to clipboard"
    })
  }

  const handleShare = () => {
    if (shareMethod === "email" && !emailList.trim()) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi xác thực" : "Validation Error",
        description: t("language") === "vi" ? "Vui lòng nhập địa chỉ email" : "Please enter email addresses"
      })
      return
    }

    toast({
      title: t("language") === "vi" ? "Đã chia sẻ thành công" : "Shared Successfully",
      description: shareMethod === "email" 
        ? (t("language") === "vi" ? "Email chia sẻ đã được gửi" : "Share email has been sent")
        : (t("language") === "vi" ? "Liên kết chia sẻ đã được tạo" : "Share link has been created")
    })
    onClose()
  }

  const generateQRCode = () => {
    toast({
      title: t("language") === "vi" ? "Đã tạo mã QR" : "QR Code Generated",
      description: t("language") === "vi" ? "Mã QR cho liên kết chia sẻ đã được tạo" : "QR code for share link has been generated"
    })
  }

  const toggleUserSelection = (userId: string) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(selectedUsers.filter(id => id !== userId))
    } else {
      setSelectedUsers([...selectedUsers, userId])
    }
  }

  const shareToSocial = (platform: string) => {
    const url = shareLink
    const text = `Check out this task: ${task.title}`
    
    let shareUrl = ""
    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
        break
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
        break
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
        break
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Chia sẻ nhiệm vụ" : "Share Task"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Chia sẻ nhiệm vụ với đồng nghiệp hoặc khách hàng"
              : "Share this task with colleagues or clients"}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={shareMethod} onValueChange={setShareMethod} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="link" className="flex items-center gap-2">
              <Link className="h-4 w-4" />
              {t("language") === "vi" ? "Liên kết" : "Link"}
            </TabsTrigger>
            <TabsTrigger value="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email
            </TabsTrigger>
            <TabsTrigger value="team" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              {t("language") === "vi" ? "Nhóm" : "Team"}
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Social
            </TabsTrigger>
          </TabsList>

          <TabsContent value="link" className="space-y-6">
            {/* Task Preview */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">{t("language") === "vi" ? "Xem trước" : "Preview"}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{task.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>
                    </div>
                    <Badge variant="outline" className="bg-blue-100 text-blue-800">
                      {t("language") === "vi" ? "Đang làm" : "In Progress"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{task.project}</span>
                    <span>•</span>
                    <span>{task.assignee}</span>
                    <span>•</span>
                    <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Share Link */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  <Link className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Liên kết chia sẻ" : "Share Link"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input value={shareLink} readOnly className="flex-1" />
                  <Button onClick={() => copyToClipboard(shareLink)} variant="outline">
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button onClick={generateQRCode} variant="outline">
                    <QrCode className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Quyền truy cập" : "Permissions"}</Label>
                    <Select value={permissions} onValueChange={setPermissions}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="view">
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4" />
                            {t("language") === "vi" ? "Chỉ xem" : "View Only"}
                          </div>
                        </SelectItem>
                        <SelectItem value="comment">
                          <div className="flex items-center gap-2">
                            <MessageSquare className="h-4 w-4" />
                            {t("language") === "vi" ? "Xem và bình luận" : "View & Comment"}
                          </div>
                        </SelectItem>
                        <SelectItem value="edit">
                          <div className="flex items-center gap-2">
                            <Edit className="h-4 w-4" />
                            {t("language") === "vi" ? "Chỉnh sửa" : "Edit"}
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t("language") === "vi" ? "Hết hạn" : "Expires"}</Label>
                    <Select value={expiresIn} onValueChange={setExpiresIn}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">{t("language") === "vi" ? "Không bao giờ" : "Never"}</SelectItem>
                        <SelectItem value="1day">{t("language") === "vi" ? "1 ngày" : "1 Day"}</SelectItem>
                        <SelectItem value="1week">{t("language") === "vi" ? "1 tuần" : "1 Week"}</SelectItem>
                        <SelectItem value="1month">{t("language") === "vi" ? "1 tháng" : "1 Month"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">
                        {t("language") === "vi" ? "Yêu cầu mật khẩu" : "Require Password"}
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Bảo vệ liên kết bằng mật khẩu" : "Protect link with password"}
                      </p>
                    </div>
                    <Switch checked={requirePassword} onCheckedChange={setRequirePassword} />
                  </div>
                  
                  {requirePassword && (
                    <Input
                      type="password"
                      placeholder={t("language") === "vi" ? "Nhập mật khẩu..." : "Enter password..."}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">
                      {t("language") === "vi" ? "Cho phép bình luận" : "Allow Comments"}
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      {t("language") === "vi" ? "Người xem có thể thêm bình luận" : "Viewers can add comments"}
                    </p>
                  </div>
                  <Switch checked={allowComments} onCheckedChange={setAllowComments} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  <Mail className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Gửi qua Email" : "Send via Email"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>{t("language") === "vi" ? "Địa chỉ email" : "Email Addresses"}</Label>
                  <Textarea
                    placeholder={t("language") === "vi" 
                      ? "Nhập địa chỉ email, phân cách bằng dấu phẩy..."
                      : "Enter email addresses, separated by commas..."}
                    value={emailList}
                    onChange={(e) => setEmailList(e.target.value)}
                    className="min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t("language") === "vi" ? "Tin nhắn" : "Message"}</Label>
                  <Textarea
                    placeholder={t("language") === "vi" 
                      ? "Thêm tin nhắn cá nhân (tùy chọn)..."
                      : "Add a personal message (optional)..."}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t("language") === "vi" ? "Quyền truy cập" : "Access Level"}</Label>
                  <Select value={permissions} onValueChange={setPermissions}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="view">
                        <div className="flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          {t("language") === "vi" ? "Chỉ xem" : "View Only"}
                        </div>
                      </SelectItem>
                      <SelectItem value="comment">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          {t("language") === "vi" ? "Xem và bình luận" : "View & Comment"}
                        </div>
                      </SelectItem>
                      <SelectItem value="edit">
                        <div className="flex items-center gap-2">
                          <Edit className="h-4 w-4" />
                          {t("language") === "vi" ? "Chỉnh sửa" : "Edit"}
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  <Users className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Chia sẻ với nhóm" : "Share with Team"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={selectedUsers.includes(user.id)}
                          onCheckedChange={() => toggleUserSelection(user.id)}
                        />
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.role}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {user.email}
                      </Badge>
                    </div>
                  ))}
                </div>
                
                {selectedUsers.length > 0 && (
                  <div className="pt-4 border-t">
                    <div className="space-y-2">
                      <Label>{t("language") === "vi" ? "Tin nhắn cho nhóm" : "Team Message"}</Label>
                      <Textarea
                        placeholder={t("language") === "vi" 
                          ? "Thêm tin nhắn cho thành viên được chọn..."
                          : "Add a message for selected members..."}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="min-h-[80px]"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="social" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  <Globe className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Chia sẻ trên mạng xã hội" : "Share on Social Media"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-12 flex items-center gap-3"
                    onClick={() => shareToSocial("twitter")}
                  >
                    <Twitter className="h-5 w-5 text-blue-500" />
                    <span>Twitter</span>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="h-12 flex items-center gap-3"
                    onClick={() => shareToSocial("linkedin")}
                  >
                    <Linkedin className="h-5 w-5 text-blue-700" />
                    <span>LinkedIn</span>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="h-12 flex items-center gap-3"
                    onClick={() => shareToSocial("facebook")}
                  >
                    <Facebook className="h-5 w-5 text-blue-600" />
                    <span>Facebook</span>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="h-12 flex items-center gap-3"
                    onClick={() => copyToClipboard(shareLink)}
                  >
                    <Copy className="h-5 w-5" />
                    <span>{t("language") === "vi" ? "Sao chép" : "Copy Link"}</span>
                  </Button>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label className="text-sm font-medium">
                    {t("language") === "vi" ? "Chia sẻ qua ứng dụng" : "Share via Apps"}
                  </Label>
                  <div className="grid grid-cols-3 gap-3">
                    <Button variant="outline" size="sm">
                      <Slack className="h-4 w-4 mr-2" />
                      Slack
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Teams
                    </Button>
                    <Button variant="outline" size="sm">
                      <Smartphone className="h-4 w-4 mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Separator />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4" />
            <span>
              {t("language") === "vi" ? "Chia sẻ an toàn và có thể thu hồi" : "Secure and revocable sharing"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              {t("language") === "vi" ? "Hủy" : "Cancel"}
            </Button>
            <Button onClick={handleShare}>
              <Send className="h-4 w-4 mr-2" />
              {shareMethod === "email" 
                ? (t("language") === "vi" ? "Gửi Email" : "Send Email")
                : shareMethod === "team"
                ? (t("language") === "vi" ? "Chia sẻ với nhóm" : "Share with Team")  
                : (t("language") === "vi" ? "Tạo liên kết" : "Create Link")
              }
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}