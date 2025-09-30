"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { useI18n } from "@/components/providers/i18n-provider"
import { Users, Plus, TrendingUp, Clock, CheckSquare, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function TeamOverview() {
  const { t } = useI18n()

  const teams = [
    {
      id: "1",
      name: "Development Team",
      description: "Frontend and backend developers working on core products",
      members: [
        { name: "Mike Chen", avatar: "/mike-chen.jpg", initials: "MC", role: "Lead Developer" },
        { name: "Sarah Wilson", avatar: "/sarah-wilson-portrait.png", initials: "SW", role: "Frontend Developer" },
        { name: "John Doe", avatar: "/generic-person.png", initials: "JD", role: "Backend Developer" },
        { name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED", role: "Full Stack Developer" },
      ],
      projects: 3,
      activeTasks: 24,
      completedTasks: 156,
      productivity: 87,
      department: "Engineering",
    },
    {
      id: "2",
      name: "Design Team",
      description: "UI/UX designers and product designers",
      members: [
        { name: "Sarah Wilson", avatar: "/sarah-wilson-portrait.png", initials: "SW", role: "Lead Designer" },
        { name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED", role: "UX Designer" },
      ],
      projects: 2,
      activeTasks: 12,
      completedTasks: 89,
      productivity: 92,
      department: "Design",
    },
    {
      id: "3",
      name: "Marketing Team",
      description: "Digital marketing and content creation specialists",
      members: [
        { name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED", role: "Marketing Manager" },
        { name: "John Doe", avatar: "/generic-person.png", initials: "JD", role: "Content Specialist" },
      ],
      projects: 4,
      activeTasks: 18,
      completedTasks: 67,
      productivity: 78,
      department: "Marketing",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{t("nav.teams")}</h2>
          <p className="text-muted-foreground">
            {t("language") === "vi" ? "Quản lý nhóm và thành viên" : "Manage teams and members"}
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          {t("language") === "vi" ? "Tạo nhóm" : "Create Team"}
        </Button>
      </div>

      {/* Teams Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => (
          <Card key={team.id} className="glass-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{team.name}</CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      {team.department}
                    </Badge>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="glass">
                    <DropdownMenuItem>{t("common.edit")}</DropdownMenuItem>
                    <DropdownMenuItem>
                      {t("language") === "vi" ? "Quản lý thành viên" : "Manage Members"}
                    </DropdownMenuItem>
                    <DropdownMenuItem>{t("language") === "vi" ? "Xem báo cáo" : "View Reports"}</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">{t("common.delete")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">{team.description}</p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckSquare className="h-4 w-4 text-green-600" />
                    <span>{team.completedTasks}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {t("language") === "vi" ? "Đã hoàn thành" : "Completed"}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span>{team.activeTasks}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {t("language") === "vi" ? "Đang thực hiện" : "Active"}
                  </p>
                </div>
              </div>

              {/* Productivity */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span>{t("language") === "vi" ? "Hiệu suất" : "Productivity"}</span>
                  </div>
                  <span className="font-medium">{team.productivity}%</span>
                </div>
                <Progress value={team.productivity} className="h-2" />
              </div>

              {/* Team Members */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {t("language") === "vi" ? "Thành viên" : "Members"} ({team.members.length})
                  </span>
                  <Button variant="ghost" size="sm" className="h-6 text-xs">
                    {t("language") === "vi" ? "Xem tất cả" : "View all"}
                  </Button>
                </div>
                <div className="flex -space-x-2">
                  {team.members.slice(0, 4).map((member, index) => (
                    <Avatar key={index} className="h-8 w-8 border-2 border-background">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback className="text-xs">{member.initials}</AvatarFallback>
                    </Avatar>
                  ))}
                  {team.members.length > 4 && (
                    <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                      <span className="text-xs font-medium">+{team.members.length - 4}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
