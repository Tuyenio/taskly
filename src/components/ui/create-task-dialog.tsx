"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { Calendar, User, Flag, FolderOpen } from "lucide-react"

interface CreateTaskDialogProps {
  open: boolean
  onClose: () => void
}

export function CreateTaskDialog({ open, onClose }: CreateTaskDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignee: "",
    project: "",
    dueDate: "",
    tags: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi" : "Error",
        description: t("language") === "vi" ? "Vui lòng nhập tiêu đề nhiệm vụ" : "Please enter task title"
      })
      return
    }

    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast({
      title: t("language") === "vi" ? "Thành công" : "Success",
      description: t("language") === "vi" ? "Nhiệm vụ đã được tạo" : "Task created successfully"
    })
    
    setFormData({
      title: "",
      description: "",
      priority: "medium",
      assignee: "",
      project: "",
      dueDate: "",
      tags: ""
    })
    setIsLoading(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Flag className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Tạo nhiệm vụ mới" : "Create New Task"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Tạo một nhiệm vụ mới và gán cho thành viên trong nhóm"
              : "Create a new task and assign it to team members"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                {t("language") === "vi" ? "Tiêu đề nhiệm vụ" : "Task Title"} *
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder={t("language") === "vi" ? "Nhập tiêu đề nhiệm vụ..." : "Enter task title..."}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                {t("language") === "vi" ? "Mô tả" : "Description"}
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder={t("language") === "vi" ? "Mô tả chi tiết nhiệm vụ..." : "Describe the task in detail..."}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="priority">
                  {t("language") === "vi" ? "Độ ưu tiên" : "Priority"}
                </Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">{t("language") === "vi" ? "Thấp" : "Low"}</SelectItem>
                    <SelectItem value="medium">{t("language") === "vi" ? "Trung bình" : "Medium"}</SelectItem>
                    <SelectItem value="high">{t("language") === "vi" ? "Cao" : "High"}</SelectItem>
                    <SelectItem value="urgent">{t("language") === "vi" ? "Khẩn cấp" : "Urgent"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignee">
                  {t("language") === "vi" ? "Người thực hiện" : "Assignee"}
                </Label>
                <Select value={formData.assignee} onValueChange={(value) => setFormData({...formData, assignee: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("language") === "vi" ? "Chọn người thực hiện" : "Select assignee"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sarah">Sarah Wilson</SelectItem>
                    <SelectItem value="mike">Mike Chen</SelectItem>
                    <SelectItem value="emily">Emily Davis</SelectItem>
                    <SelectItem value="john">John Doe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="project">
                  {t("language") === "vi" ? "Dự án" : "Project"}
                </Label>
                <Select value={formData.project} onValueChange={(value) => setFormData({...formData, project: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("language") === "vi" ? "Chọn dự án" : "Select project"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="website">Website Redesign</SelectItem>
                    <SelectItem value="mobile">Mobile App</SelectItem>
                    <SelectItem value="api">API Integration</SelectItem>
                    <SelectItem value="marketing">Marketing Campaign</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate">
                  {t("language") === "vi" ? "Hạn chót" : "Due Date"}
                </Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">
                {t("language") === "vi" ? "Nhãn (phân cách bằng dấu phẩy)" : "Tags (comma separated)"}
              </Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => setFormData({...formData, tags: e.target.value})}
                placeholder={t("language") === "vi" ? "design, urgent, frontend..." : "design, urgent, frontend..."}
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
                  {t("language") === "vi" ? "Đang tạo..." : "Creating..."}
                </>
              ) : (
                <>
                  <Flag className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Tạo nhiệm vụ" : "Create Task"}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}