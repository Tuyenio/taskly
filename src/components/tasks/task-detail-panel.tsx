"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useI18n } from "@/components/providers/i18n-provider"
import { X, Calendar, Paperclip, CheckSquare, Plus, Send, Download, Trash2 } from "lucide-react"

interface TaskDetailPanelProps {
  isOpen: boolean
  onClose: () => void
  taskId?: string
}

export function TaskDetailPanel({ isOpen, onClose, taskId }: TaskDetailPanelProps) {
  const { t } = useI18n()
  const [newComment, setNewComment] = useState("")

  if (!isOpen) return null

  const task = {
    id: "1",
    title: "Design new landing page",
    description:
      "Create wireframes and mockups for the new marketing landing page with focus on conversion optimization",
    status: "in-progress",
    priority: "high",
    assignee: {
      name: "Sarah Wilson",
      avatar: "/sarah-wilson-portrait.png",
      initials: "SW",
    },
    dueDate: "2024-12-15",
    project: "Website Redesign",
    tags: ["design", "marketing", "ui/ux"],
    createdAt: "2024-12-01",
    updatedAt: "2024-12-08",
  }

  const comments = [
    {
      id: "1",
      user: {
        name: "John Doe",
        avatar: "/generic-person.png",
        initials: "JD",
      },
      content:
        "I've reviewed the initial wireframes. The layout looks good, but we might want to consider adding a testimonials section.",
      timestamp: "2 hours ago",
    },
    {
      id: "2",
      user: {
        name: "Mike Chen",
        avatar: "/mike-chen.jpg",
        initials: "MC",
      },
      content: "Agreed with John. Also, let's make sure the CTA buttons are prominent enough.",
      timestamp: "1 hour ago",
    },
  ]

  const attachments = [
    {
      id: "1",
      name: "landing-page-wireframe.fig",
      size: "2.4 MB",
      type: "figma",
      uploadedBy: "Sarah Wilson",
      uploadedAt: "2 days ago",
    },
    {
      id: "2",
      name: "brand-guidelines.pdf",
      size: "1.8 MB",
      type: "pdf",
      uploadedBy: "Emily Davis",
      uploadedAt: "3 days ago",
    },
  ]

  const subtasks = [
    {
      id: "1",
      title: "Create wireframes",
      completed: true,
    },
    {
      id: "2",
      title: "Design mockups",
      completed: false,
    },
    {
      id: "3",
      title: "Get stakeholder approval",
      completed: false,
    },
  ]

  const activity = [
    {
      id: "1",
      user: "Sarah Wilson",
      action: "updated the status to In Progress",
      timestamp: "3 hours ago",
    },
    {
      id: "2",
      user: "John Doe",
      action: "added a comment",
      timestamp: "2 hours ago",
    },
    {
      id: "3",
      user: "Sarah Wilson",
      action: "uploaded landing-page-wireframe.fig",
      timestamp: "2 days ago",
    },
  ]

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed right-0 top-0 h-full w-full max-w-2xl bg-background border-l shadow-lg overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center gap-3">
              <CheckSquare className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">
                {t("language") === "vi" ? "Chi tiết công việc" : "Task Details"}
              </h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            <div className="p-6 space-y-6">
              {/* Title and Description */}
              <div className="space-y-4">
                <Input
                  value={task.title}
                  className="text-lg font-semibold border-0 px-0 focus-visible:ring-0"
                  placeholder={t("tasks.title")}
                />
                <Textarea
                  value={task.description}
                  className="min-h-20 border-0 px-0 focus-visible:ring-0 resize-none"
                  placeholder={t("tasks.description")}
                />
              </div>

              {/* Properties */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("tasks.status")}</label>
                  <Select value={task.status}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="review">In Review</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("tasks.priority")}</label>
                  <Select value={task.priority}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("tasks.assignee")}</label>
                  <div className="flex items-center gap-2 p-2 border rounded-md">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                      <AvatarFallback className="text-xs">{task.assignee.initials}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{task.assignee.name}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("tasks.due_date")}</label>
                  <div className="flex items-center gap-2 p-2 border rounded-md">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("language") === "vi" ? "Nhãn" : "Tags"}</label>
                <div className="flex flex-wrap gap-2">
                  {task.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="px-3 py-1">
                      {tag}
                      <X className="h-3 w-3 ml-2 cursor-pointer" />
                    </Badge>
                  ))}
                  <Button variant="outline" size="sm" className="h-7 bg-transparent">
                    <Plus className="h-3 w-3 mr-1" />
                    {t("language") === "vi" ? "Thêm nhãn" : "Add tag"}
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Tabs */}
              <Tabs defaultValue="subtasks" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="subtasks">{t("language") === "vi" ? "Công việc con" : "Subtasks"}</TabsTrigger>
                  <TabsTrigger value="comments">{t("language") === "vi" ? "Bình luận" : "Comments"}</TabsTrigger>
                  <TabsTrigger value="attachments">{t("language") === "vi" ? "Tệp đính kèm" : "Files"}</TabsTrigger>
                  <TabsTrigger value="activity">{t("language") === "vi" ? "Hoạt động" : "Activity"}</TabsTrigger>
                </TabsList>

                <TabsContent value="subtasks" className="space-y-4">
                  <div className="space-y-3">
                    {subtasks.map((subtask) => (
                      <div key={subtask.id} className="flex items-center gap-3 p-3 border rounded-lg">
                        <input type="checkbox" checked={subtask.completed} className="rounded" />
                        <span className={`flex-1 ${subtask.completed ? "line-through text-muted-foreground" : ""}`}>
                          {subtask.title}
                        </span>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full bg-transparent">
                      <Plus className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Thêm công việc con" : "Add subtask"}
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="comments" className="space-y-4">
                  <div className="space-y-4">
                    {comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={comment.user.avatar || "/placeholder.svg"} alt={comment.user.name} />
                          <AvatarFallback className="text-xs">{comment.user.initials}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{comment.user.name}</span>
                            <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                          </div>
                          <p className="text-sm">{comment.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <Textarea
                        placeholder={t("language") === "vi" ? "Viết bình luận..." : "Write a comment..."}
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="min-h-20"
                      />
                      <Button size="sm">
                        <Send className="h-4 w-4 mr-2" />
                        {t("language") === "vi" ? "Gửi" : "Send"}
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="attachments" className="space-y-4">
                  <div className="space-y-3">
                    {attachments.map((attachment) => (
                      <div key={attachment.id} className="flex items-center gap-3 p-3 border rounded-lg">
                        <Paperclip className="h-4 w-4 text-muted-foreground" />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{attachment.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {attachment.size} • {t("language") === "vi" ? "Tải lên bởi" : "Uploaded by"}{" "}
                            {attachment.uploadedBy} • {attachment.uploadedAt}
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full bg-transparent">
                      <Plus className="h-4 w-4 mr-2" />
                      {t("language") === "vi" ? "Thêm tệp" : "Add file"}
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="space-y-4">
                  <div className="space-y-4">
                    {activity.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{item.user}</span> {item.action}
                          </p>
                          <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
