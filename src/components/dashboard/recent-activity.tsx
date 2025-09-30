"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/providers/i18n-provider"
import { CheckSquare, MessageSquare, UserPlus, FileText } from "lucide-react"

export function RecentActivity() {
  const { t } = useI18n()

  const activities = [
    {
      id: 1,
      type: "task_completed",
      user: "John Doe",
      avatar: "/generic-person.png",
      action: t("language") === "vi" ? "đã hoàn thành" : "completed",
      target: "Website redesign mockups",
      time: "2 minutes ago",
      icon: CheckSquare,
      color: "text-green-600",
    },
    {
      id: 2,
      type: "comment",
      user: "Sarah Wilson",
      avatar: "/sarah-wilson-portrait.png",
      action: t("language") === "vi" ? "đã bình luận trong" : "commented on",
      target: "Q4 Marketing Strategy",
      time: "15 minutes ago",
      icon: MessageSquare,
      color: "text-blue-600",
    },
    {
      id: 3,
      type: "member_added",
      user: "Mike Chen",
      avatar: "/mike-chen.jpg",
      action: t("language") === "vi" ? "đã tham gia" : "joined",
      target: "Development Team",
      time: "1 hour ago",
      icon: UserPlus,
      color: "text-purple-600",
    },
    {
      id: 4,
      type: "document_created",
      user: "Emily Davis",
      avatar: "/emily-davis.jpg",
      action: t("language") === "vi" ? "đã tạo" : "created",
      target: "Project Requirements Doc",
      time: "2 hours ago",
      icon: FileText,
      color: "text-orange-600",
    },
  ]

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {t("language") === "vi" ? "Hoạt động gần đây" : "Recent Activity"}
          <Badge variant="secondary" className="text-xs">
            {activities.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={activity.avatar || "/placeholder.svg"} alt={activity.user} />
              <AvatarFallback>
                {activity.user
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
                <span className="text-sm">
                  <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                  <span className="font-medium">{activity.target}</span>
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
