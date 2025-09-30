"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useI18n } from "@/components/providers/i18n-provider"

export function QuickStats() {
  const { t } = useI18n()

  const projects = [
    {
      name: "Website Redesign",
      progress: 75,
      dueDate: "Dec 15",
      status: "on-track",
    },
    {
      name: "Mobile App",
      progress: 45,
      dueDate: "Jan 30",
      status: "on-track",
    },
    {
      name: "Marketing Campaign",
      progress: 90,
      dueDate: "Dec 1",
      status: "ahead",
    },
    {
      name: "API Integration",
      progress: 25,
      dueDate: "Dec 10",
      status: "behind",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ahead":
        return "text-green-600 dark:text-green-400"
      case "behind":
        return "text-red-600 dark:text-red-400"
      default:
        return "text-blue-600 dark:text-blue-400"
    }
  }

  const getProgressColor = (status: string) => {
    switch (status) {
      case "ahead":
        return "bg-green-600"
      case "behind":
        return "bg-red-600"
      default:
        return "bg-blue-600"
    }
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle>{t("language") === "vi" ? "Tiến độ dự án" : "Project Progress"}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {projects.map((project, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{project.name}</span>
              <div className="flex items-center gap-2">
                <span className={`text-xs ${getStatusColor(project.status)}`}>
                  {project.status === "ahead"
                    ? t("language") === "vi"
                      ? "Sớm"
                      : "Ahead"
                    : project.status === "behind"
                      ? t("language") === "vi"
                        ? "Trễ"
                        : "Behind"
                      : t("language") === "vi"
                        ? "Đúng hạn"
                        : "On Track"}
                </span>
                <span className="text-xs text-muted-foreground">{project.dueDate}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={project.progress} className="flex-1 h-2" />
              <span className="text-xs text-muted-foreground w-10 text-right">{project.progress}%</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
