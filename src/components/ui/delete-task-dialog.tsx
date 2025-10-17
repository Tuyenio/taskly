"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { 
  Trash2,
  AlertTriangle,
  Clock,
  User,
  Calendar,
  Tag,
  MessageSquare,
  Paperclip,
  Target,
  Archive,
  RotateCcw,
  Shield,
  Info,
  CheckCircle2,
  XCircle,
  Timer,
  Flag
} from "lucide-react"

interface DeleteTaskDialogProps {
  open: boolean
  onClose: () => void
  taskId?: string
}

export function DeleteTaskDialog({ open, onClose, taskId }: DeleteTaskDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  
  const [deleteType, setDeleteType] = useState<"soft" | "hard">("soft")
  const [notifyAssignee, setNotifyAssignee] = useState(true)
  const [notifyWatchers, setNotifyWatchers] = useState(true)
  const [deleteReason, setDeleteReason] = useState("")
  const [confirmDeletion, setConfirmDeletion] = useState(false)
  const [archiveFirst, setArchiveFirst] = useState(false)

  // Sample task data
  const task = {
    id: taskId || "1",
    title: "Design new user interface for mobile app",
    description: "Create wireframes and mockups for the new mobile application interface with improved user experience",
    status: "in-progress",
    priority: "high",
    assignee: {
      id: "1",
      name: "Sarah Wilson",
      email: "sarah@company.com",
      avatar: "/sarah-wilson-portrait.png",
      initials: "SW"
    },
    project: {
      id: "1",
      name: "Mobile App Redesign",
      color: "#3B82F6"
    },
    dueDate: "2024-01-25",
    createdDate: "2024-01-10",
    tags: ["design", "mobile", "ui/ux"],
    timeTracked: 12.5,
    estimatedTime: 20,
    completedSubtasks: 3,
    totalSubtasks: 8,
    comments: 5,
    attachments: 2,
    watchers: [
      { id: "1", name: "Sarah Wilson", initials: "SW" },
      { id: "2", name: "Mike Chen", initials: "MC" },
      { id: "3", name: "Emily Davis", initials: "ED" }
    ],
    dependencies: [
      { id: "2", title: "User research completion" },
      { id: "3", title: "Design system finalization" }
    ],
    linkedTasks: [
      { id: "4", title: "Mobile app development" },
      { id: "5", title: "User testing preparation" }
    ]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/20 dark:text-green-400"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/20 dark:text-blue-400"
      case "review":
        return "bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/20 dark:text-purple-400"
      case "todo":
        return "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-400"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/20 dark:text-red-400"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "low":
        return "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/20 dark:text-blue-400"
    }
  }

  const handleDelete = () => {
    if (!confirmDeletion) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Xác nhận bắt buộc" : "Confirmation Required",
        description: t("language") === "vi" ? "Bạn phải xác nhận việc xóa nhiệm vụ" : "You must confirm the task deletion"
      })
      return
    }

    const action = deleteType === "soft" 
      ? (t("language") === "vi" ? "đã được chuyển vào thùng rác" : "has been moved to trash")
      : (t("language") === "vi" ? "đã được xóa vĩnh viễn" : "has been permanently deleted")

    toast({
      title: deleteType === "soft" 
        ? (t("language") === "vi" ? "Đã chuyển vào thùng rác" : "Moved to Trash")
        : (t("language") === "vi" ? "Đã xóa vĩnh viễn" : "Permanently Deleted"),
      description: `${task.title} ${action}`,
      variant: deleteType === "hard" ? "destructive" : "default"
    })
    
    onClose()
  }

  const handleArchive = () => {
    toast({
      title: t("language") === "vi" ? "Đã lưu trữ" : "Archived",
      description: t("language") === "vi" ? "Nhiệm vụ đã được lưu trữ thay vì xóa" : "Task has been archived instead of deleted"
    })
    onClose()
  }

  const completionPercentage = (task.completedSubtasks / task.totalSubtasks) * 100

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <Trash2 className="h-5 w-5" />
            {t("language") === "vi" ? "Xóa nhiệm vụ" : "Delete Task"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Hành động này sẽ xóa nhiệm vụ. Vui lòng xem lại thông tin trước khi tiếp tục."
              : "This action will delete the task. Please review the information before proceeding."}
          </DialogDescription>
        </DialogHeader>

        {/* Task Preview */}
        <Card className="glass-card border-red-200 dark:border-red-800">
          <CardHeader>
            <CardTitle className="text-sm text-red-600">
              <Target className="h-4 w-4 inline mr-1" />
              {t("language") === "vi" ? "Nhiệm vụ sẽ bị xóa" : "Task to be deleted"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">{task.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={getStatusColor(task.status)}>
                  {task.status === "in-progress" ? (t("language") === "vi" ? "Đang làm" : "In Progress") : task.status}
                </Badge>
                <Badge variant="outline" className={getPriorityColor(task.priority)}>
                  <Flag className="h-3 w-3 mr-1" />
                  {task.priority === "high" ? (t("language") === "vi" ? "Cao" : "High") : task.priority}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{task.assignee.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-muted-foreground" />
                <span>{task.timeTracked}h / {task.estimatedTime}h</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                <span>{Math.round(completionPercentage)}% {t("language") === "vi" ? "hoàn thành" : "complete"}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MessageSquare className="h-4 w-4" />
                <span>{task.comments} {t("language") === "vi" ? "bình luận" : "comments"}</span>
              </div>
              <div className="flex items-center gap-1">
                <Paperclip className="h-4 w-4" />
                <span>{task.attachments} {t("language") === "vi" ? "tệp đính kèm" : "attachments"}</span>
              </div>
              <div className="flex items-center gap-1">
                <Tag className="h-4 w-4" />
                <span>{task.project.name}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {task.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Impact Warning */}
        <Alert className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950/20">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800 dark:text-orange-400">
            <strong>{t("language") === "vi" ? "Tác động khi xóa:" : "Deletion Impact:"}</strong>
            <ul className="mt-2 space-y-1 text-sm">
              <li>• {task.watchers.length} {t("language") === "vi" ? "người theo dõi sẽ mất quyền truy cập" : "watchers will lose access"}</li>
              <li>• {task.comments} {t("language") === "vi" ? "bình luận sẽ bị xóa" : "comments will be deleted"}</li>
              <li>• {task.attachments} {t("language") === "vi" ? "tệp đính kèm sẽ bị xóa" : "attachments will be deleted"}</li>
              <li>• {task.dependencies.length} {t("language") === "vi" ? "phụ thuộc sẽ bị ảnh hưởng" : "dependencies will be affected"}</li>
              <li>• {task.linkedTasks.length} {t("language") === "vi" ? "nhiệm vụ liên kết sẽ bị ảnh hưởng" : "linked tasks will be affected"}</li>
            </ul>
          </AlertDescription>
        </Alert>

        {/* Affected Items */}
        <div className="space-y-4">
          {/* Watchers */}
          {task.watchers.length > 0 && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  {t("language") === "vi" ? "Người theo dõi bị ảnh hưởng" : "Affected Watchers"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {task.watchers.map((watcher) => (
                    <div key={watcher.id} className="flex items-center gap-2 bg-muted/50 rounded-lg p-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">{watcher.initials}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{watcher.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Dependencies & Linked Tasks */}
          {(task.dependencies.length > 0 || task.linkedTasks.length > 0) && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-sm">
                  {t("language") === "vi" ? "Nhiệm vụ liên quan" : "Related Tasks"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {task.dependencies.length > 0 && (
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">
                      {t("language") === "vi" ? "Phụ thuộc" : "Dependencies"}
                    </Label>
                    <div className="space-y-1 mt-1">
                      {task.dependencies.map((dep) => (
                        <div key={dep.id} className="text-sm p-2 bg-muted/30 rounded">
                          {dep.title}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {task.linkedTasks.length > 0 && (
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">
                      {t("language") === "vi" ? "Nhiệm vụ liên kết" : "Linked Tasks"}
                    </Label>
                    <div className="space-y-1 mt-1">
                      {task.linkedTasks.map((linked) => (
                        <div key={linked.id} className="text-sm p-2 bg-muted/30 rounded">
                          {linked.title}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Delete Options */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-sm">
              {t("language") === "vi" ? "Tùy chọn xóa" : "Deletion Options"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="soft-delete"
                  name="deleteType"
                  value="soft"
                  checked={deleteType === "soft"}
                  onChange={(e) => setDeleteType(e.target.value as "soft")}
                  className="h-4 w-4"
                />
                <Label htmlFor="soft-delete" className="flex items-center gap-2 cursor-pointer">
                  <Trash2 className="h-4 w-4 text-orange-600" />
                  <div>
                    <div className="font-medium">{t("language") === "vi" ? "Chuyển vào thùng rác" : "Move to Trash"}</div>
                    <div className="text-xs text-muted-foreground">
                      {t("language") === "vi" ? "Có thể khôi phục trong 30 ngày" : "Can be restored within 30 days"}
                    </div>
                  </div>
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="hard-delete"
                  name="deleteType"
                  value="hard"
                  checked={deleteType === "hard"}
                  onChange={(e) => setDeleteType(e.target.value as "hard")}
                  className="h-4 w-4"
                />
                <Label htmlFor="hard-delete" className="flex items-center gap-2 cursor-pointer">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <div>
                    <div className="font-medium text-red-600">{t("language") === "vi" ? "Xóa vĩnh viễn" : "Permanently Delete"}</div>
                    <div className="text-xs text-muted-foreground">
                      {t("language") === "vi" ? "Không thể khôi phục" : "Cannot be recovered"}
                    </div>
                  </div>
                </Label>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">
                    {t("language") === "vi" ? "Thông báo cho người thực hiện" : "Notify Assignee"}
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    {t("language") === "vi" ? "Gửi email thông báo cho người được giao" : "Send email notification to assignee"}
                  </p>
                </div>
                <Checkbox checked={notifyAssignee} onCheckedChange={(checked) => setNotifyAssignee(checked === true)} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">
                    {t("language") === "vi" ? "Thông báo cho người theo dõi" : "Notify Watchers"}
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    {t("language") === "vi" ? "Thông báo cho tất cả người theo dõi" : "Notify all watchers"}
                  </p>
                </div>
                <Checkbox checked={notifyWatchers} onCheckedChange={(checked) => setNotifyWatchers(checked === true)} />
              </div>

              {deleteType === "soft" && (
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">
                      {t("language") === "vi" ? "Lưu trữ trước khi xóa" : "Archive Before Deleting"}
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      {t("language") === "vi" ? "Tạo bản sao lưu trữ" : "Create archived copy"}
                    </p>
                  </div>
                  <Checkbox checked={archiveFirst} onCheckedChange={(checked) => setArchiveFirst(checked === true)} />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="deleteReason">
                {t("language") === "vi" ? "Lý do xóa (tùy chọn)" : "Reason for Deletion (Optional)"}
              </Label>
              <Textarea
                id="deleteReason"
                placeholder={t("language") === "vi" 
                  ? "Giải thích lý do xóa nhiệm vụ này..."
                  : "Explain why this task is being deleted..."}
                value={deleteReason}
                onChange={(e) => setDeleteReason(e.target.value)}
                className="min-h-[80px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Confirmation */}
        <Card className="glass-card border-red-200 dark:border-red-800">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="confirmDeletion" 
                checked={confirmDeletion} 
                onCheckedChange={(checked) => setConfirmDeletion(checked === true)}
              />
              <Label htmlFor="confirmDeletion" className="text-sm cursor-pointer">
                {deleteType === "soft"
                  ? (t("language") === "vi" 
                      ? "Tôi hiểu rằng nhiệm vụ này sẽ được chuyển vào thùng rác"
                      : "I understand that this task will be moved to trash")
                  : (t("language") === "vi"
                      ? "Tôi hiểu rằng nhiệm vụ này sẽ bị xóa vĩnh viễn và không thể khôi phục"
                      : "I understand that this task will be permanently deleted and cannot be recovered")
                }
              </Label>
            </div>
          </CardContent>
        </Card>

        <DialogFooter className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              onClick={handleArchive}
              className="text-blue-600 border-blue-300 hover:bg-blue-50"
            >
              <Archive className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Lưu trữ thay thế" : "Archive Instead"}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              {t("language") === "vi" ? "Hủy" : "Cancel"}
            </Button>
            <Button 
              onClick={handleDelete}
              variant="destructive"
              disabled={!confirmDeletion}
            >
              {deleteType === "soft" ? (
                <>
                  <Trash2 className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Chuyển vào thùng rác" : "Move to Trash"}
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Xóa vĩnh viễn" : "Delete Permanently"}
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}