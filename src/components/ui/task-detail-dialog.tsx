"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { 
  CalendarIcon,
  Clock,
  User,
  Flag,
  Tag,
  MessageSquare,
  Paperclip,
  CheckCircle2,
  Play,
  Pause,
  Edit,
  Share,
  Trash2,
  Timer,
  BarChart3,
  TrendingUp,
  Activity,
  Target,
  Eye,
  Heart,
  Star,
  Download,
  ArrowRight,
  AlertTriangle,
  Send
} from "lucide-react"

interface TaskDetailDialogProps {
  open: boolean
  onClose: () => void
  taskId?: string
}

export function TaskDetailDialog({ open, onClose, taskId }: TaskDetailDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [newComment, setNewComment] = useState("")
  const [isTimerRunning, setIsTimerRunning] = useState(false)

  // Sample task data - in real app, fetch by taskId
  const task = {
    id: taskId || "1",
    title: "Design new user interface for mobile app",
    description: "Create wireframes and mockups for the new mobile application interface with improved user experience. This involves conducting user research, creating user personas, designing user flows, and developing high-fidelity prototypes.",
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
    updatedDate: "2024-01-18",
    tags: ["design", "mobile", "ui/ux", "prototyping"],
    timeTracked: 12.5,
    estimatedTime: 20,
    completedSubtasks: 3,
    totalSubtasks: 8,
    isStarred: true,
    watchers: 5,
    subtasks: [
      { id: "1", title: "User research and analysis", completed: true },
      { id: "2", title: "Create user personas", completed: true },
      { id: "3", title: "Design user flow diagrams", completed: true },
      { id: "4", title: "Create wireframes", completed: false },
      { id: "5", title: "Design high-fidelity mockups", completed: false },
      { id: "6", title: "Create interactive prototype", completed: false },
      { id: "7", title: "Conduct usability testing", completed: false },
      { id: "8", title: "Iterate based on feedback", completed: false },
    ],
    comments: [
      {
        id: "1",
        author: "Mike Chen",
        avatar: "/mike-chen.jpg",
        initials: "MC",
        content: "Great progress on the user research! The personas look very detailed and realistic.",
        timestamp: "2 hours ago",
        reactions: { thumbsUp: 3, heart: 1 }
      },
      {
        id: "2",
        author: "Emily Davis",
        avatar: "/emily-davis.jpg", 
        initials: "ED",
        content: "I've reviewed the wireframes and they align well with our design system. Should we schedule a review meeting?",
        timestamp: "1 day ago",
        reactions: { thumbsUp: 2 }
      }
    ],
    attachments: [
      { id: "1", name: "user-personas.pdf", size: "2.4 MB", type: "pdf" },
      { id: "2", name: "wireframes-v1.sketch", size: "15.2 MB", type: "sketch" }
    ],
    timeEntries: [
      { date: "2024-01-18", hours: 4.5, description: "User research and persona creation" },
      { date: "2024-01-17", hours: 3.0, description: "Wireframe design" },
      { date: "2024-01-16", hours: 5.0, description: "Initial research and planning" }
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

  const handleAddComment = () => {
    if (newComment.trim()) {
      toast({
        title: t("language") === "vi" ? "Đã thêm bình luận" : "Comment added",
        description: t("language") === "vi" ? "Bình luận của bạn đã được thêm vào nhiệm vụ" : "Your comment has been added to the task"
      })
      setNewComment("")
    }
  }

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning)
    toast({
      title: isTimerRunning 
        ? (t("language") === "vi" ? "Đã dừng đếm thời gian" : "Timer stopped")
        : (t("language") === "vi" ? "Đã bắt đầu đếm thời gian" : "Timer started"),
      description: isTimerRunning
        ? (t("language") === "vi" ? "Thời gian làm việc đã được ghi lại" : "Work time has been logged")
        : (t("language") === "vi" ? "Bắt đầu theo dõi thời gian làm việc" : "Started tracking work time")
    })
  }

  const completionPercentage = (task.completedSubtasks / task.totalSubtasks) * 100

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-xl mb-2 pr-8">
                {task.title}
              </DialogTitle>
              <DialogDescription className="text-base">
                {task.description}
              </DialogDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Star className={`h-4 w-4 ${task.isStarred ? 'text-yellow-500 fill-current' : ''}`} />
              </Button>
              <Button variant="ghost" size="icon">
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">{t("language") === "vi" ? "Tổng quan" : "Overview"}</TabsTrigger>
            <TabsTrigger value="comments">{t("language") === "vi" ? "Bình luận" : "Comments"}</TabsTrigger>
            <TabsTrigger value="time">{t("language") === "vi" ? "Thời gian" : "Time"}</TabsTrigger>
            <TabsTrigger value="files">{t("language") === "vi" ? "Tệp đính kèm" : "Files"}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Task Header Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-sm">{t("language") === "vi" ? "Thông tin cơ bản" : "Basic Info"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("language") === "vi" ? "Trạng thái" : "Status"}</span>
                    <Badge variant="outline" className={getStatusColor(task.status)}>
                      <Play className="h-3 w-3 mr-1" />
                      {t("language") === "vi" ? "Đang làm" : "In Progress"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("language") === "vi" ? "Độ ưu tiên" : "Priority"}</span>
                    <Badge variant="outline" className={getPriorityColor(task.priority)}>
                      <Flag className="h-3 w-3 mr-1" />
                      {t("language") === "vi" ? "Cao" : "High"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("language") === "vi" ? "Dự án" : "Project"}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: task.project.color }} />
                      <span className="text-sm">{task.project.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("language") === "vi" ? "Hạn chót" : "Due Date"}</span>
                    <span className="text-sm">{new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-sm">{t("language") === "vi" ? "Người thực hiện" : "Assignee"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} />
                      <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{task.assignee.name}</p>
                      <p className="text-sm text-muted-foreground">{task.assignee.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    <span>{task.watchers} {t("language") === "vi" ? "người theo dõi" : "watchers"}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Progress and Time Tracking */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Target className="h-4 w-4" />
                    {t("language") === "vi" ? "Tiến độ" : "Progress"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{t("language") === "vi" ? "Hoàn thành" : "Completion"}</span>
                      <span className="font-medium">{Math.round(completionPercentage)}%</span>
                    </div>
                    <Progress value={completionPercentage} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      {task.completedSubtasks} {t("language") === "vi" ? "trong số" : "of"} {task.totalSubtasks} {t("language") === "vi" ? "nhiệm vụ con" : "subtasks"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Timer className="h-4 w-4" />
                    {t("language") === "vi" ? "Theo dõi thời gian" : "Time Tracking"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <p className="font-medium">{task.timeTracked}h / {task.estimatedTime}h</p>
                      <p className="text-muted-foreground">{t("language") === "vi" ? "Đã làm / Ước tính" : "Logged / Estimated"}</p>
                    </div>
                    <Button
                      variant={isTimerRunning ? "destructive" : "default"}
                      size="sm"
                      onClick={toggleTimer}
                    >
                      {isTimerRunning ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                      {isTimerRunning 
                        ? (t("language") === "vi" ? "Dừng" : "Stop")
                        : (t("language") === "vi" ? "Bắt đầu" : "Start")
                      }
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Subtasks */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4" />
                  {t("language") === "vi" ? "Nhiệm vụ con" : "Subtasks"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {task.subtasks.map((subtask) => (
                    <div key={subtask.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                      <CheckCircle2 className={`h-4 w-4 ${subtask.completed ? 'text-green-600' : 'text-muted-foreground'}`} />
                      <span className={`flex-1 text-sm ${subtask.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Tag className="h-4 w-4" />
                  {t("language") === "vi" ? "Thẻ" : "Tags"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {task.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="comments" className="space-y-4">
            <div className="space-y-4">
              {task.comments.map((comment) => (
                <Card key={comment.id} className="glass-card">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={comment.avatar} alt={comment.author} />
                        <AvatarFallback className="text-xs">{comment.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium text-sm">{comment.author}</span>
                          <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                        </div>
                        <p className="text-sm mb-3">{comment.content}</p>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                            👍 {comment.reactions.thumbsUp}
                          </Button>
                          {comment.reactions.heart && (
                            <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                              ❤️ {comment.reactions.heart}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Add Comment */}
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <Label>{t("language") === "vi" ? "Thêm bình luận" : "Add Comment"}</Label>
                  <Textarea
                    placeholder={t("language") === "vi" ? "Viết bình luận của bạn..." : "Write your comment..."}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-[80px]"
                  />
                  <div className="flex justify-end">
                    <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                      <Send className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Gửi" : "Send"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="time" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <BarChart3 className="h-4 w-4" />
                  {t("language") === "vi" ? "Nhật ký thời gian" : "Time Log"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {task.timeEntries.map((entry, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
                      <div>
                        <p className="font-medium text-sm">{entry.description}</p>
                        <p className="text-xs text-muted-foreground">{new Date(entry.date).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-sm">{entry.hours}h</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="files" className="space-y-4">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Paperclip className="h-4 w-4" />
                  {t("language") === "vi" ? "Tệp đính kèm" : "Attachments"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {task.attachments.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center">
                          <Paperclip className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{file.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Separator />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>
              {t("language") === "vi" ? "Cập nhật" : "Updated"}: {new Date(task.updatedDate).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Chỉnh sửa" : "Edit"}
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Chia sẻ" : "Share"}
            </Button>
            <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Xóa" : "Delete"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}