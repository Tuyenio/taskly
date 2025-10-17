"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Flag, User, Tag, Clock, Target, Plus, X } from "lucide-react"

interface KanbanTaskDialogProps {
  open: boolean
  onClose: () => void
  mode: "create" | "edit"
  columnId?: string
  taskId?: string
  task?: {
    id: string
    title: string
    description: string
    priority: "low" | "medium" | "high" | "urgent"
    assignee: { name: string; avatar: string; initials: string }
    dueDate: string
    project: string
    tags: string[]
    comments: number
    attachments: number
  }
}

export function KanbanTaskDialog({ 
  open, 
  onClose, 
  mode, 
  columnId, 
  taskId, 
  task 
}: KanbanTaskDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [tags, setTags] = useState<string[]>(task?.tags || [])
  const [newTag, setNewTag] = useState("")
  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || "medium",
    assigneeId: "1",
    dueDate: task?.dueDate || "",
    projectId: "1",
    estimatedHours: "",
    status: columnId || "todo"
  })

  // Sample data
  const projects = [
    { id: "1", name: "Mobile App", color: "#3B82F6" },
    { id: "2", name: "Website Redesign", color: "#10B981" },
    { id: "3", name: "API Integration", color: "#F59E0B" },
    { id: "4", name: "User Research", color: "#8B5CF6" },
  ]

  const teamMembers = [
    { id: "1", name: "Sarah Wilson", avatar: "/sarah-wilson-portrait.png", initials: "SW" },
    { id: "2", name: "Mike Chen", avatar: "/mike-chen.jpg", initials: "MC" },
    { id: "3", name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED" },
    { id: "4", name: "John Doe", avatar: "/generic-person.png", initials: "JD" },
  ]

  const statusOptions = [
    { value: "todo", label: t("language") === "vi" ? "Cần làm" : "To Do" },
    { value: "in-progress", label: t("language") === "vi" ? "Đang làm" : "In Progress" },
    { value: "review", label: t("language") === "vi" ? "Đang xem xét" : "In Review" },
    { value: "done", label: t("language") === "vi" ? "Hoàn thành" : "Done" },
  ]

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim().toLowerCase()])
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi" : "Error",
        description: t("language") === "vi" ? "Vui lòng nhập tiêu đề" : "Please enter a title"
      })
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const selectedProject = projects.find(p => p.id === formData.projectId)
    const selectedAssignee = teamMembers.find(m => m.id === formData.assigneeId)
    
    toast({
      title: mode === "create" 
        ? (t("language") === "vi" ? "Nhiệm vụ đã được tạo" : "Task Created")
        : (t("language") === "vi" ? "Nhiệm vụ đã được cập nhật" : "Task Updated"),
      description: mode === "create" 
        ? (t("language") === "vi" 
          ? `Nhiệm vụ "${formData.title}" đã được tạo trong dự án ${selectedProject?.name}`
          : `Task "${formData.title}" has been created in ${selectedProject?.name}`)
        : (t("language") === "vi" 
          ? `Nhiệm vụ "${formData.title}" đã được cập nhật`
          : `Task "${formData.title}" has been updated`)
    })
    
    if (mode === "create") {
      setFormData({
        title: "",
        description: "",
        priority: "medium",
        assigneeId: "1",
        dueDate: "",
        projectId: "1",
        estimatedHours: "",
        status: columnId || "todo"
      })
      setTags([])
    }
    
    setIsLoading(false)
    onClose()
  }

  const selectedProject = projects.find(p => p.id === formData.projectId)
  const selectedAssignee = teamMembers.find(m => m.id === formData.assigneeId)

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            {mode === "create" 
              ? (t("language") === "vi" ? "Tạo nhiệm vụ mới" : "Create New Task")
              : (t("language") === "vi" ? "Chỉnh sửa nhiệm vụ" : "Edit Task")}
          </DialogTitle>
          <DialogDescription>
            {mode === "create" 
              ? (t("language") === "vi" 
                ? "Tạo một nhiệm vụ mới và thêm vào bảng Kanban"
                : "Create a new task and add it to the Kanban board")
              : (t("language") === "vi" 
                ? "Cập nhật thông tin chi tiết của nhiệm vụ"
                : "Update the task details and information")}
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
                placeholder={t("language") === "vi" 
                  ? "Nhập tiêu đề nhiệm vụ..."
                  : "Enter task title..."}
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
                placeholder={t("language") === "vi" 
                  ? "Mô tả chi tiết về nhiệm vụ..."
                  : "Detailed description of the task..."}
                rows={3}
              />
            </div>

            {/* Project and Assignee */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  <Target className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Dự án" : "Project"} *
                </Label>
                <Select value={formData.projectId} onValueChange={(value) => setFormData({...formData, projectId: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((project) => (
                      <SelectItem key={project.id} value={project.id}>
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full" style={{ backgroundColor: project.color }} />
                          {project.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>
                  <User className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Người thực hiện" : "Assignee"} *
                </Label>
                <Select value={formData.assigneeId} onValueChange={(value) => setFormData({...formData, assigneeId: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {teamMembers.map((member) => (
                      <SelectItem key={member.id} value={member.id}>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback className="text-xs">{member.initials}</AvatarFallback>
                          </Avatar>
                          {member.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Priority and Status */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  <Flag className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Độ ưu tiên" : "Priority"}
                </Label>
                <Select value={formData.priority} onValueChange={(value: any) => setFormData({...formData, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">
                      <div className="flex items-center gap-2">
                        <Flag className="h-4 w-4 text-green-500" />
                        {t("language") === "vi" ? "Thấp" : "Low"}
                      </div>
                    </SelectItem>
                    <SelectItem value="medium">
                      <div className="flex items-center gap-2">
                        <Flag className="h-4 w-4 text-yellow-500" />
                        {t("language") === "vi" ? "Trung bình" : "Medium"}
                      </div>
                    </SelectItem>
                    <SelectItem value="high">
                      <div className="flex items-center gap-2">
                        <Flag className="h-4 w-4 text-orange-500" />
                        {t("language") === "vi" ? "Cao" : "High"}
                      </div>
                    </SelectItem>
                    <SelectItem value="urgent">
                      <div className="flex items-center gap-2">
                        <Flag className="h-4 w-4 text-red-500" />
                        {t("language") === "vi" ? "Khẩn cấp" : "Urgent"}
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>
                  {t("language") === "vi" ? "Trạng thái" : "Status"}
                </Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Due Date and Estimated Hours */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dueDate">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Hạn chót" : "Due Date"}
                </Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimatedHours">
                  <Clock className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Ước tính giờ" : "Estimated Hours"}
                </Label>
                <Input
                  id="estimatedHours"
                  type="number"
                  min="0"
                  step="0.5"
                  value={formData.estimatedHours}
                  onChange={(e) => setFormData({...formData, estimatedHours: e.target.value})}
                  placeholder="8"
                />
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-3">
              <Label>
                <Tag className="h-4 w-4 inline mr-1" />
                {t("language") === "vi" ? "Nhãn" : "Tags"}
              </Label>
              <div className="flex gap-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder={t("language") === "vi" 
                    ? "Nhập nhãn mới..."
                    : "Enter new tag..."}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <Button type="button" onClick={addTag} variant="outline" size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                      {tag}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 hover:bg-transparent"
                        onClick={() => removeTag(tag)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Preview Card */}
            {(selectedProject || selectedAssignee) && (
              <div className="space-y-2">
                <Label>{t("language") === "vi" ? "Xem trước" : "Preview"}</Label>
                <Card className="border-l-4" style={{ borderLeftColor: selectedProject?.color }}>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm">{formData.title || "Task Title"}</h4>
                        <Badge variant="outline" className={
                          formData.priority === "urgent" ? "border-red-500 text-red-600" :
                          formData.priority === "high" ? "border-orange-500 text-orange-600" :
                          formData.priority === "medium" ? "border-yellow-500 text-yellow-600" :
                          "border-green-500 text-green-600"
                        }>
                          <Flag className="h-3 w-3 mr-1" />
                          {formData.priority}
                        </Badge>
                      </div>
                      
                      {formData.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">{formData.description}</p>
                      )}
                      
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs px-2 py-0">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">
                          {selectedProject?.name}
                        </div>
                        {selectedAssignee && (
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={selectedAssignee.avatar} alt={selectedAssignee.name} />
                            <AvatarFallback className="text-xs">{selectedAssignee.initials}</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              {t("language") === "vi" ? "Hủy" : "Cancel"}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  {mode === "create" 
                    ? (t("language") === "vi" ? "Đang tạo..." : "Creating...")
                    : (t("language") === "vi" ? "Đang cập nhật..." : "Updating...")}
                </>
              ) : (
                <>
                  <Target className="h-4 w-4 mr-2" />
                  {mode === "create" 
                    ? (t("language") === "vi" ? "Tạo nhiệm vụ" : "Create Task")
                    : (t("language") === "vi" ? "Cập nhật nhiệm vụ" : "Update Task")}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}