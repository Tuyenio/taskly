"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { 
  CalendarIcon,
  Clock,
  User,
  Flag,
  Tag,
  Target,
  Settings,
  Plus,
  X,
  Save,
  AlertTriangle,
  CheckCircle2,
  Play,
  Star,
  Paperclip,
  Link
} from "lucide-react"

interface EditTaskDialogProps {
  open: boolean
  onClose: () => void
  taskId?: string
}

export function EditTaskDialog({ open, onClose, taskId }: EditTaskDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  
  // Form state
  const [title, setTitle] = useState("Design new user interface for mobile app")
  const [description, setDescription] = useState("Create wireframes and mockups for the new mobile application interface with improved user experience")
  const [status, setStatus] = useState("in-progress")
  const [priority, setPriority] = useState("high")
  const [assigneeId, setAssigneeId] = useState("1")
  const [projectId, setProjectId] = useState("1")
  const [dueDate, setDueDate] = useState<Date | undefined>(new Date("2024-01-25"))
  const [estimatedTime, setEstimatedTime] = useState("20")
  const [tags, setTags] = useState(["design", "mobile", "ui/ux"])
  const [newTag, setNewTag] = useState("")
  const [isStarred, setIsStarred] = useState(true)
  const [watchers, setWatchers] = useState(["1", "2"])
  
  // Sample data
  const projects = [
    { id: "1", name: "Mobile App Redesign", color: "#3B82F6" },
    { id: "2", name: "Backend API", color: "#10B981" },
    { id: "3", name: "Documentation", color: "#F59E0B" },
    { id: "4", name: "Quality Assurance", color: "#8B5CF6" },
  ]

  const users = [
    { id: "1", name: "Sarah Wilson", email: "sarah@company.com", avatar: "/sarah-wilson-portrait.png", initials: "SW" },
    { id: "2", name: "Mike Chen", email: "mike@company.com", avatar: "/mike-chen.jpg", initials: "MC" },
    { id: "3", name: "Emily Davis", email: "emily@company.com", avatar: "/emily-davis.jpg", initials: "ED" },
    { id: "4", name: "John Smith", email: "john@company.com", avatar: "/john-smith.jpg", initials: "JS" },
  ]

  const subtasks = [
    { id: "1", title: "User research and analysis", completed: true },
    { id: "2", title: "Create user personas", completed: true },
    { id: "3", title: "Design user flow diagrams", completed: true },
    { id: "4", title: "Create wireframes", completed: false },
    { id: "5", title: "Design high-fidelity mockups", completed: false },
    { id: "6", title: "Create interactive prototype", completed: false },
    { id: "7", title: "Conduct usability testing", completed: false },
    { id: "8", title: "Iterate based on feedback", completed: false },
  ]

  const selectedProject = projects.find(p => p.id === projectId)
  const selectedAssignee = users.find(u => u.id === assigneeId)

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
  }

  const handleSubmit = () => {
    if (!title.trim()) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi xác thực" : "Validation Error",
        description: t("language") === "vi" ? "Tiêu đề nhiệm vụ không được để trống" : "Task title is required"
      })
      return
    }

    toast({
      title: t("language") === "vi" ? "Đã cập nhật nhiệm vụ" : "Task Updated",
      description: t("language") === "vi" ? "Nhiệm vụ đã được cập nhật thành công" : "Task has been updated successfully"
    })
    onClose()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600"
      case "in-progress":
        return "text-blue-600"
      case "review":
        return "text-purple-600"
      case "todo":
        return "text-gray-600"
      default:
        return "text-gray-600"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600"
      case "medium":
        return "text-yellow-600"
      case "low":
        return "text-green-600"
      default:
        return "text-blue-600"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Chỉnh sửa nhiệm vụ" : "Edit Task"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Cập nhật thông tin chi tiết của nhiệm vụ"
              : "Update task details and settings"}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">{t("language") === "vi" ? "Chung" : "General"}</TabsTrigger>
            <TabsTrigger value="details">{t("language") === "vi" ? "Chi tiết" : "Details"}</TabsTrigger>
            <TabsTrigger value="subtasks">{t("language") === "vi" ? "Nhiệm vụ con" : "Subtasks"}</TabsTrigger>
            <TabsTrigger value="settings">{t("language") === "vi" ? "Cài đặt" : "Settings"}</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-sm">{t("language") === "vi" ? "Thông tin cơ bản" : "Basic Information"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">
                      <Target className="h-4 w-4 inline mr-1" />
                      {t("language") === "vi" ? "Tiêu đề" : "Title"}
                    </Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={t("language") === "vi" ? "Nhập tiêu đề nhiệm vụ..." : "Enter task title..."}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">
                      {t("language") === "vi" ? "Mô tả" : "Description"}
                    </Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder={t("language") === "vi" ? "Mô tả chi tiết nhiệm vụ..." : "Detailed task description..."}
                      className="min-h-[100px]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>
                        <Flag className="h-4 w-4 inline mr-1" />
                        {t("language") === "vi" ? "Trạng thái" : "Status"}
                      </Label>
                      <Select value={status} onValueChange={setStatus}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="todo">
                            <div className="flex items-center gap-2">
                              <Clock className={`h-4 w-4 ${getStatusColor("todo")}`} />
                              {t("language") === "vi" ? "Chờ làm" : "To Do"}
                            </div>
                          </SelectItem>
                          <SelectItem value="in-progress">
                            <div className="flex items-center gap-2">
                              <Play className={`h-4 w-4 ${getStatusColor("in-progress")}`} />
                              {t("language") === "vi" ? "Đang làm" : "In Progress"}
                            </div>
                          </SelectItem>
                          <SelectItem value="review">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className={`h-4 w-4 ${getStatusColor("review")}`} />
                              {t("language") === "vi" ? "Đánh giá" : "Review"}
                            </div>
                          </SelectItem>
                          <SelectItem value="completed">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className={`h-4 w-4 ${getStatusColor("completed")}`} />
                              {t("language") === "vi" ? "Hoàn thành" : "Completed"}
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>
                        <AlertTriangle className="h-4 w-4 inline mr-1" />
                        {t("language") === "vi" ? "Độ ưu tiên" : "Priority"}
                      </Label>
                      <Select value={priority} onValueChange={setPriority}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">
                            <div className="flex items-center gap-2">
                              <Flag className={`h-4 w-4 ${getPriorityColor("low")}`} />
                              {t("language") === "vi" ? "Thấp" : "Low"}
                            </div>
                          </SelectItem>
                          <SelectItem value="medium">
                            <div className="flex items-center gap-2">
                              <Flag className={`h-4 w-4 ${getPriorityColor("medium")}`} />
                              {t("language") === "vi" ? "Trung bình" : "Medium"}
                            </div>
                          </SelectItem>
                          <SelectItem value="high">
                            <div className="flex items-center gap-2">
                              <Flag className={`h-4 w-4 ${getPriorityColor("high")}`} />
                              {t("language") === "vi" ? "Cao" : "High"}
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Assignment */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-sm">{t("language") === "vi" ? "Phân công" : "Assignment"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>
                      <User className="h-4 w-4 inline mr-1" />
                      {t("language") === "vi" ? "Người thực hiện" : "Assignee"}
                    </Label>
                    <Select value={assigneeId} onValueChange={setAssigneeId}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {users.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={user.avatar} alt={user.name} />
                                <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-sm">{user.name}</div>
                                <div className="text-xs text-muted-foreground">{user.email}</div>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>
                      <Tag className="h-4 w-4 inline mr-1" />
                      {t("language") === "vi" ? "Dự án" : "Project"}
                    </Label>
                    <Select value={projectId} onValueChange={setProjectId}>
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
                      <CalendarIcon className="h-4 w-4 inline mr-1" />
                      {t("language") === "vi" ? "Hạn chót" : "Due Date"}
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !dueDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dueDate ? dueDate.toLocaleDateString() : (t("language") === "vi" ? "Chọn ngày" : "Pick a date")}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={dueDate}
                          onSelect={setDueDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label>
                      <Clock className="h-4 w-4 inline mr-1" />
                      {t("language") === "vi" ? "Ước tính thời gian (giờ)" : "Estimated Time (hours)"}
                    </Label>
                    <Input
                      type="number"
                      value={estimatedTime}
                      onChange={(e) => setEstimatedTime(e.target.value)}
                      placeholder="0"
                      min="0"
                      step="0.5"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="details" className="space-y-6">
            {/* Tags */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  <Tag className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Thẻ" : "Tags"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="gap-1">
                      {tag}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => removeTag(tag)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder={t("language") === "vi" ? "Thêm thẻ mới..." : "Add new tag..."}
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    className="flex-1"
                  />
                  <Button onClick={addTag} variant="outline" size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Watchers */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  {t("language") === "vi" ? "Người theo dõi" : "Watchers"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`watcher-${user.id}`}
                        checked={watchers.includes(user.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setWatchers([...watchers, user.id])
                          } else {
                            setWatchers(watchers.filter(w => w !== user.id))
                          }
                        }}
                      />
                      <Label htmlFor={`watcher-${user.id}`} className="flex items-center gap-2 cursor-pointer">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{user.name}</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subtasks" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  <CheckCircle2 className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Nhiệm vụ con" : "Subtasks"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {subtasks.map((subtask) => (
                  <div key={subtask.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`subtask-${subtask.id}`}
                      checked={subtask.completed}
                      onCheckedChange={() => {
                        // Handle subtask completion toggle
                      }}
                    />
                    <Label
                      htmlFor={`subtask-${subtask.id}`}
                      className={`flex-1 cursor-pointer text-sm ${
                        subtask.completed ? 'line-through text-muted-foreground' : ''
                      }`}
                    >
                      {subtask.title}
                    </Label>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
                <div className="flex gap-2 pt-2">
                  <Input placeholder={t("language") === "vi" ? "Thêm nhiệm vụ con..." : "Add subtask..."} className="flex-1" />
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  <Settings className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Tùy chọn" : "Options"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">
                      <Star className="h-4 w-4 inline mr-1" />
                      {t("language") === "vi" ? "Đánh dấu quan trọng" : "Mark as Important"}
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      {t("language") === "vi" ? "Thêm vào danh sách nhiệm vụ quan trọng" : "Add to important tasks list"}
                    </p>
                  </div>
                  <Switch checked={isStarred} onCheckedChange={setIsStarred} />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label className="text-sm font-medium">
                    <Link className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Liên kết" : "Links"}
                  </Label>
                  <div className="space-y-2">
                    <Input placeholder={t("language") === "vi" ? "Thêm liên kết liên quan..." : "Add related links..."} />
                    <Button variant="outline" size="sm" className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Thêm liên kết" : "Add Link"}
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label className="text-sm font-medium">
                    <Paperclip className="h-4 w-4 inline mr-1" />
                    {t("language") === "vi" ? "Tệp đính kèm" : "Attachments"}
                  </Label>
                  <Button variant="outline" size="sm" className="w-full">
                    <Paperclip className="h-4 w-4 mr-2" />
                    {t("language") === "vi" ? "Thêm tệp" : "Add File"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {selectedProject && (
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: selectedProject.color }} />
                <span>{selectedProject.name}</span>
                {selectedAssignee && (
                  <>
                    <span>•</span>
                    <span>{selectedAssignee.name}</span>
                  </>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              {t("language") === "vi" ? "Hủy" : "Cancel"}
            </Button>
            <Button onClick={handleSubmit}>
              <Save className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Lưu thay đổi" : "Save Changes"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}