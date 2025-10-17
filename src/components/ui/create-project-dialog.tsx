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
import { FolderKanban, Users, DollarSign, Calendar } from "lucide-react"

interface CreateProjectDialogProps {
  open: boolean
  onClose: () => void
}

export function CreateProjectDialog({ open, onClose }: CreateProjectDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    priority: "medium",
    budget: "",
    startDate: "",
    endDate: "",
    teamSize: "",
    client: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi" : "Error",
        description: t("language") === "vi" ? "Vui lòng nhập tên dự án" : "Please enter project name"
      })
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast({
      title: t("language") === "vi" ? "Thành công" : "Success",
      description: t("language") === "vi" ? "Dự án đã được tạo" : "Project created successfully"
    })
    
    setFormData({
      name: "",
      description: "",
      category: "",
      priority: "medium",
      budget: "",
      startDate: "",
      endDate: "",
      teamSize: "",
      client: ""
    })
    setIsLoading(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FolderKanban className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Tạo dự án mới" : "Create New Project"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Tạo một dự án mới để quản lý công việc và nhóm"
              : "Create a new project to manage tasks and teams"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                {t("language") === "vi" ? "Tên dự án" : "Project Name"} *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder={t("language") === "vi" ? "Nhập tên dự án..." : "Enter project name..."}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                {t("language") === "vi" ? "Mô tả dự án" : "Project Description"}
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder={t("language") === "vi" ? "Mô tả chi tiết về dự án..." : "Describe the project in detail..."}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">
                  {t("language") === "vi" ? "Danh mục" : "Category"}
                </Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("language") === "vi" ? "Chọn danh mục" : "Select category"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="development">Development</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="research">Research</SelectItem>
                    <SelectItem value="infrastructure">Infrastructure</SelectItem>
                  </SelectContent>
                </Select>
              </div>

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
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budget">
                  {t("language") === "vi" ? "Ngân sách ($)" : "Budget ($)"}
                </Label>
                <Input
                  id="budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  placeholder="50000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="teamSize">
                  {t("language") === "vi" ? "Số lượng nhóm" : "Team Size"}
                </Label>
                <Input
                  id="teamSize"
                  type="number"
                  value={formData.teamSize}
                  onChange={(e) => setFormData({...formData, teamSize: e.target.value})}
                  placeholder="5"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">
                  {t("language") === "vi" ? "Ngày bắt đầu" : "Start Date"}
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">
                  {t("language") === "vi" ? "Ngày kết thúc" : "End Date"}
                </Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="client">
                {t("language") === "vi" ? "Khách hàng" : "Client"}
              </Label>
              <Input
                id="client"
                value={formData.client}
                onChange={(e) => setFormData({...formData, client: e.target.value})}
                placeholder={t("language") === "vi" ? "Tên khách hàng hoặc công ty..." : "Client name or company..."}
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
                  <FolderKanban className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Tạo dự án" : "Create Project"}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}