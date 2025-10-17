"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Users, 
  Calendar, 
  Target,
  MessageSquare,
  Gift,
  Zap,
  Clock,
  X,
  MoreHorizontal,
  Settings
} from "lucide-react"

interface NotificationCenterProps {
  open: boolean
  onClose: () => void
}

export function NotificationCenter({ open, onClose }: NotificationCenterProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      type: "task",
      title: t("language") === "vi" ? "Nhiệm vụ mới được gán" : "New task assigned",
      message: t("language") === "vi" ? "Bạn đã được gán nhiệm vụ 'Thiết kế UI cho trang đăng nhập'" : "You've been assigned the task 'Design UI for login page'",
      time: "2 minutes ago",
      read: false,
      priority: "high",
      sender: {
        name: "Sarah Wilson",
        avatar: "/sarah-wilson-portrait.png",
        initials: "SW"
      },
      action: "view_task"
    },
    {
      id: "2",
      type: "project",
      title: t("language") === "vi" ? "Dự án sắp đến hạn" : "Project deadline approaching",
      message: t("language") === "vi" ? "Dự án 'Website Redesign' sẽ đến hạn vào ngày mai" : "Project 'Website Redesign' is due tomorrow",
      time: "1 hour ago",
      read: false,
      priority: "urgent",
      sender: {
        name: "System",
        avatar: "",
        initials: "SY"
      },
      action: "view_project"
    },
    {
      id: "3",
      type: "meeting",
      title: t("language") === "vi" ? "Nhắc nhở cuộc họp" : "Meeting reminder",
      message: t("language") === "vi" ? "Cuộc họp hàng ngày sẽ bắt đầu trong 30 phút" : "Daily standup meeting starts in 30 minutes",
      time: "2 hours ago",
      read: true,
      priority: "medium",
      sender: {
        name: "Calendar",
        avatar: "",
        initials: "CA"
      },
      action: "join_meeting"
    },
    {
      id: "4",
      type: "comment",
      title: t("language") === "vi" ? "Bình luận mới" : "New comment",
      message: t("language") === "vi" ? "Mike Chen đã bình luận về nhiệm vụ 'API Integration'" : "Mike Chen commented on task 'API Integration'",
      time: "4 hours ago",
      read: true,
      priority: "low",
      sender: {
        name: "Mike Chen",
        avatar: "/mike-chen.jpg",
        initials: "MC"
      },
      action: "view_comment"
    },
    {
      id: "5",
      type: "achievement",
      title: t("language") === "vi" ? "Thành tích mới!" : "New achievement!",
      message: t("language") === "vi" ? "Bạn đã hoàn thành 100 nhiệm vụ - Chúc mừng!" : "You've completed 100 tasks - Congratulations!",
      time: "1 day ago",
      read: true,
      priority: "low",
      sender: {
        name: "WorkOS",
        avatar: "",
        initials: "WO"
      },
      action: "view_achievement"
    }
  ])

  const getNotificationIcon = (type: string, priority: string) => {
    const iconClass = priority === "urgent" ? "text-red-500" : 
                     priority === "high" ? "text-orange-500" : 
                     priority === "medium" ? "text-blue-500" : "text-gray-500"
    
    switch (type) {
      case "task":
        return <CheckCircle2 className={`h-4 w-4 ${iconClass}`} />
      case "project":
        return <Target className={`h-4 w-4 ${iconClass}`} />
      case "meeting":
        return <Calendar className={`h-4 w-4 ${iconClass}`} />
      case "comment":
        return <MessageSquare className={`h-4 w-4 ${iconClass}`} />
      case "achievement":
        return <Gift className={`h-4 w-4 ${iconClass}`} />
      default:
        return <Info className={`h-4 w-4 ${iconClass}`} />
    }
  }

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    )
  }

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId))
    toast({
      title: t("language") === "vi" ? "Đã xóa thông báo" : "Notification deleted",
      description: t("language") === "vi" ? "Thông báo đã được xóa thành công" : "Notification has been deleted successfully"
    })
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })))
    toast({
      title: t("language") === "vi" ? "Đã đánh dấu tất cả là đã đọc" : "Marked all as read",
      description: t("language") === "vi" ? "Tất cả thông báo đã được đánh dấu là đã đọc" : "All notifications have been marked as read"
    })
  }

  const unreadCount = notifications.filter(n => !n.read).length
  const todayNotifications = notifications.filter(n => 
    n.time.includes('minutes') || n.time.includes('hour') || n.time.includes('phút') || n.time.includes('giờ')
  )
  const olderNotifications = notifications.filter(n => 
    n.time.includes('day') || n.time.includes('week') || n.time.includes('ngày') || n.time.includes('tuần')
  )

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              {t("language") === "vi" ? "Trung tâm thông báo" : "Notification Center"}
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                <CheckCircle2 className="h-4 w-4 mr-1" />
                {t("language") === "vi" ? "Đánh dấu tất cả đã đọc" : "Mark all read"}
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Quản lý tất cả thông báo và cập nhật của bạn"
              : "Manage all your notifications and updates"}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">
              {t("language") === "vi" ? "Tất cả" : "All"} ({notifications.length})
            </TabsTrigger>
            <TabsTrigger value="unread">
              {t("language") === "vi" ? "Chưa đọc" : "Unread"} ({unreadCount})
            </TabsTrigger>
            <TabsTrigger value="tasks">
              {t("language") === "vi" ? "Nhiệm vụ" : "Tasks"}
            </TabsTrigger>
            <TabsTrigger value="projects">
              {t("language") === "vi" ? "Dự án" : "Projects"}
            </TabsTrigger>
          </TabsList>

          <div className="mt-4 max-h-[50vh] overflow-y-auto">
            <TabsContent value="all" className="space-y-4">
              {/* Today */}
              {todayNotifications.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-3">
                    {t("language") === "vi" ? "Hôm nay" : "Today"}
                  </h4>
                  <div className="space-y-2">
                    {todayNotifications.map((notification) => (
                      <Card 
                        key={notification.id}
                        className={`transition-all duration-200 hover:shadow-md cursor-pointer ${
                          !notification.read ? "bg-primary/5 border-primary/20" : ""
                        }`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                              {getNotificationIcon(notification.type, notification.priority)}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h5 className="font-medium text-sm">{notification.title}</h5>
                                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                    {notification.message}
                                  </p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <Clock className="h-3 w-3 text-muted-foreground" />
                                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                                    {notification.sender.name !== "System" && notification.sender.name !== "Calendar" && (
                                      <>
                                        <span className="text-xs text-muted-foreground">•</span>
                                        <div className="flex items-center gap-1">
                                          <Avatar className="h-4 w-4">
                                            <AvatarImage src={notification.sender.avatar} alt={notification.sender.name} />
                                            <AvatarFallback className="text-xs">{notification.sender.initials}</AvatarFallback>
                                          </Avatar>
                                          <span className="text-xs text-muted-foreground">{notification.sender.name}</span>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </div>
                                
                                <div className="flex items-center gap-1">
                                  {!notification.read && (
                                    <div className="h-2 w-2 bg-primary rounded-full" />
                                  )}
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      deleteNotification(notification.id)
                                    }}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Older */}
              {olderNotifications.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-3">
                    {t("language") === "vi" ? "Cũ hơn" : "Older"}
                  </h4>
                  <div className="space-y-2">
                    {olderNotifications.map((notification) => (
                      <Card 
                        key={notification.id}
                        className={`transition-all duration-200 hover:shadow-md cursor-pointer ${
                          !notification.read ? "bg-primary/5 border-primary/20" : ""
                        }`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                              {getNotificationIcon(notification.type, notification.priority)}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h5 className="font-medium text-sm">{notification.title}</h5>
                                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                    {notification.message}
                                  </p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <Clock className="h-3 w-3 text-muted-foreground" />
                                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                                    {notification.sender.name !== "System" && notification.sender.name !== "Calendar" && (
                                      <>
                                        <span className="text-xs text-muted-foreground">•</span>
                                        <div className="flex items-center gap-1">
                                          <Avatar className="h-4 w-4">
                                            <AvatarImage src={notification.sender.avatar} alt={notification.sender.name} />
                                            <AvatarFallback className="text-xs">{notification.sender.initials}</AvatarFallback>
                                          </Avatar>
                                          <span className="text-xs text-muted-foreground">{notification.sender.name}</span>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </div>
                                
                                <div className="flex items-center gap-1">
                                  {!notification.read && (
                                    <div className="h-2 w-2 bg-primary rounded-full" />
                                  )}
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      deleteNotification(notification.id)
                                    }}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="unread" className="space-y-2">
              {notifications.filter(n => !n.read).map((notification) => (
                <Card 
                  key={notification.id}
                  className="bg-primary/5 border-primary/20 transition-all duration-200 hover:shadow-md cursor-pointer"
                  onClick={() => markAsRead(notification.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {getNotificationIcon(notification.type, notification.priority)}
                      </div>
                      <div className="flex-1">
                        <h5 className="font-medium text-sm">{notification.title}</h5>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <span className="text-xs text-muted-foreground mt-2 block">{notification.time}</span>
                      </div>
                      <div className="h-2 w-2 bg-primary rounded-full mt-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="tasks" className="space-y-2">
              {notifications.filter(n => n.type === "task").map((notification) => (
                <Card key={notification.id} className="transition-all duration-200 hover:shadow-md cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-blue-500 mt-1" />
                      <div className="flex-1">
                        <h5 className="font-medium text-sm">{notification.title}</h5>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <span className="text-xs text-muted-foreground mt-2 block">{notification.time}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="projects" className="space-y-2">
              {notifications.filter(n => n.type === "project").map((notification) => (
                <Card key={notification.id} className="transition-all duration-200 hover:shadow-md cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Target className="h-4 w-4 text-orange-500 mt-1" />
                      <div className="flex-1">
                        <h5 className="font-medium text-sm">{notification.title}</h5>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <span className="text-xs text-muted-foreground mt-2 block">{notification.time}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}