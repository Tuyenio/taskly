"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { UserPlus, Mail, Shield, Building } from "lucide-react"

interface InviteMemberDialogProps {
  open: boolean
  onClose: () => void
}

export function InviteMemberDialog({ open, onClose }: InviteMemberDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    emails: "",
    role: "member",
    department: "",
    message: "",
    permissions: {
      viewProjects: true,
      createTasks: false,
      manageTeam: false,
      viewReports: true,
      manageBilling: false
    }
  })

  const handlePermissionChange = (permission: string, checked: boolean) => {
    setFormData({
      ...formData,
      permissions: {
        ...formData.permissions,
        [permission]: checked
      }
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.emails.trim()) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi" : "Error",
        description: t("language") === "vi" ? "Vui lòng nhập email" : "Please enter email addresses"
      })
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const emailCount = formData.emails.split(',').filter(email => email.trim()).length
    
    toast({
      title: t("language") === "vi" ? "Lời mời đã được gửi" : "Invitation Sent",
      description: t("language") === "vi" 
        ? `Đã gửi lời mời đến ${emailCount} người`
        : `Invitation sent to ${emailCount} people`
    })
    
    setFormData({
      emails: "",
      role: "member",
      department: "",
      message: "",
      permissions: {
        viewProjects: true,
        createTasks: false,
        manageTeam: false,
        viewReports: true,
        manageBilling: false
      }
    })
    setIsLoading(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Mời thành viên mới" : "Invite New Members"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Mời thành viên mới tham gia workspace và thiết lập quyền truy cập"
              : "Invite new members to join your workspace and set up their permissions"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="emails">
                {t("language") === "vi" ? "Địa chỉ email" : "Email Addresses"} *
              </Label>
              <Textarea
                id="emails"
                value={formData.emails}
                onChange={(e) => setFormData({...formData, emails: e.target.value})}
                placeholder={t("language") === "vi" 
                  ? "john@example.com, sarah@example.com, mike@example.com..."
                  : "john@example.com, sarah@example.com, mike@example.com..."}
                rows={3}
                required
              />
              <p className="text-xs text-muted-foreground">
                {t("language") === "vi" 
                  ? "Nhập nhiều email, phân cách bằng dấu phẩy"
                  : "Enter multiple emails separated by commas"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="role">
                  {t("language") === "vi" ? "Vai trò" : "Role"}
                </Label>
                <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">{t("language") === "vi" ? "Quản trị viên" : "Admin"}</SelectItem>
                    <SelectItem value="manager">{t("language") === "vi" ? "Quản lý" : "Manager"}</SelectItem>
                    <SelectItem value="member">{t("language") === "vi" ? "Thành viên" : "Member"}</SelectItem>
                    <SelectItem value="guest">{t("language") === "vi" ? "Khách" : "Guest"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">
                  {t("language") === "vi" ? "Phòng ban" : "Department"}
                </Label>
                <Select value={formData.department} onValueChange={(value) => setFormData({...formData, department: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("language") === "vi" ? "Chọn phòng ban" : "Select department"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="development">Development</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Label>{t("language") === "vi" ? "Quyền truy cập" : "Permissions"}</Label>
              <div className="space-y-3 border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="viewProjects"
                    checked={formData.permissions.viewProjects}
                    onCheckedChange={(checked) => handlePermissionChange('viewProjects', checked as boolean)}
                  />
                  <Label htmlFor="viewProjects" className="text-sm">
                    {t("language") === "vi" ? "Xem dự án" : "View Projects"}
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="createTasks"
                    checked={formData.permissions.createTasks}
                    onCheckedChange={(checked) => handlePermissionChange('createTasks', checked as boolean)}
                  />
                  <Label htmlFor="createTasks" className="text-sm">
                    {t("language") === "vi" ? "Tạo nhiệm vụ" : "Create Tasks"}
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="manageTeam"
                    checked={formData.permissions.manageTeam}
                    onCheckedChange={(checked) => handlePermissionChange('manageTeam', checked as boolean)}
                  />
                  <Label htmlFor="manageTeam" className="text-sm">
                    {t("language") === "vi" ? "Quản lý nhóm" : "Manage Team"}
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="viewReports"
                    checked={formData.permissions.viewReports}
                    onCheckedChange={(checked) => handlePermissionChange('viewReports', checked as boolean)}
                  />
                  <Label htmlFor="viewReports" className="text-sm">
                    {t("language") === "vi" ? "Xem báo cáo" : "View Reports"}
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="manageBilling"
                    checked={formData.permissions.manageBilling}
                    onCheckedChange={(checked) => handlePermissionChange('manageBilling', checked as boolean)}
                  />
                  <Label htmlFor="manageBilling" className="text-sm">
                    {t("language") === "vi" ? "Quản lý thanh toán" : "Manage Billing"}
                  </Label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">
                {t("language") === "vi" ? "Tin nhắn mời" : "Invitation Message"}
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder={t("language") === "vi" 
                  ? "Viết tin nhắn mời tùy chỉnh..."
                  : "Write a custom invitation message..."}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              {t("language") === "vi" ? "Hủy" : "Cancel"}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  {t("language") === "vi" ? "Đang gửi..." : "Sending..."}
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Gửi lời mời" : "Send Invitation"}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}