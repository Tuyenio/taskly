"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/providers/i18n-provider"
import { CheckSquare, Clock, TrendingUp, Users, ArrowUpRight, ArrowDownRight } from "lucide-react"

export function OverviewCards() {
  const { t } = useI18n()

  const stats = [
    {
      title: t("language") === "vi" ? "Tổng công việc" : "Total Tasks",
      value: "142",
      change: "+12%",
      trend: "up",
      icon: CheckSquare,
      description: t("language") === "vi" ? "Từ tháng trước" : "from last month",
    },
    {
      title: t("language") === "vi" ? "Đang thực hiện" : "In Progress",
      value: "23",
      change: "+8%",
      trend: "up",
      icon: Clock,
      description: t("language") === "vi" ? "Công việc đang làm" : "active tasks",
    },
    {
      title: t("language") === "vi" ? "Hiệu suất" : "Productivity",
      value: "87%",
      change: "+5%",
      trend: "up",
      icon: TrendingUp,
      description: t("language") === "vi" ? "Tỷ lệ hoàn thành" : "completion rate",
    },
    {
      title: t("language") === "vi" ? "Thành viên" : "Team Members",
      value: "12",
      change: "+2",
      trend: "up",
      icon: Users,
      description: t("language") === "vi" ? "Thành viên mới" : "new members",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index} className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Badge
                variant={stat.trend === "up" ? "default" : "secondary"}
                className={`h-5 px-1 ${
                  stat.trend === "up"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                    : "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                }`}
              >
                {stat.trend === "up" ? (
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 mr-1" />
                )}
                {stat.change}
              </Badge>
              <span>{stat.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
