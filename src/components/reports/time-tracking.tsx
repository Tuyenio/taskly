"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Clock, Play, Pause, Square, Calendar, Timer, TrendingUp, Filter } from "lucide-react"
import { useI18n } from "@/components/providers/i18n-provider"

const timeTrackingData = [
  { date: "2024-01-08", development: 6.5, design: 2.5, meetings: 1.5, total: 10.5 },
  { date: "2024-01-09", development: 7.2, design: 1.8, meetings: 2.0, total: 11.0 },
  { date: "2024-01-10", development: 5.8, design: 3.2, meetings: 1.0, total: 10.0 },
  { date: "2024-01-11", development: 8.0, design: 1.5, meetings: 2.5, total: 12.0 },
  { date: "2024-01-12", development: 6.8, design: 2.8, meetings: 1.4, total: 11.0 },
]

const currentTasks = [
  {
    id: 1,
    title: "Website Redesign - Homepage",
    project: "Website Redesign",
    timeSpent: "2h 45m",
    isActive: true,
    category: "Design",
  },
  {
    id: 2,
    title: "API Integration Testing",
    project: "Mobile App",
    timeSpent: "1h 20m",
    isActive: false,
    category: "Development",
  },
  {
    id: 3,
    title: "Team Standup Meeting",
    project: "General",
    timeSpent: "25m",
    isActive: false,
    category: "Meeting",
  },
]

const weeklyGoals = [
  { category: "Development", target: 32, current: 28.5, color: "bg-blue-500" },
  { category: "Design", target: 16, current: 12.8, color: "bg-purple-500" },
  { category: "Meetings", target: 8, current: 8.4, color: "bg-orange-500" },
  { category: "Planning", target: 4, current: 2.3, color: "bg-green-500" },
]

export function TimeTracking() {
  const { t } = useI18n()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-balance">{t("reports.timeTracking")}</h2>
          <p className="text-muted-foreground">{t("reports.timeTrackingDesc")}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            {t("common.filter")}
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            {t("reports.thisWeek")}
          </Button>
        </div>
      </div>

      {/* Active Timer & Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-blue-500" />
              {t("reports.activeTimer")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-6 rounded-lg border-2 border-dashed border-blue-200 bg-blue-50/50 dark:bg-blue-950/20 dark:border-blue-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Website Redesign - Homepage</h3>
                  <p className="text-sm text-muted-foreground">Design • Website Redesign Project</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-mono">2:45:32</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                  <Pause className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Square className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t("reports.todayTotal")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500">7h 32m</div>
              <p className="text-sm text-muted-foreground mt-1">
                {t("reports.of")} 8h {t("reports.goal")}
              </p>
              <Progress value={94} className="mt-4" />
              <div className="flex items-center justify-center gap-1 mt-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500">+15min</span>
                <span className="text-muted-foreground">{t("reports.vsYesterday")}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Time Distribution Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="w-5 h-5 text-purple-500" />
            {t("reports.weeklyTimeDistribution")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timeTrackingData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis
                dataKey="date"
                tickFormatter={(value) => new Date(value).toLocaleDateString("en", { weekday: "short" })}
              />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--background))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
              />
              <Bar dataKey="development" stackId="a" fill="#3b82f6" name="Development" />
              <Bar dataKey="design" stackId="a" fill="#8b5cf6" name="Design" />
              <Bar dataKey="meetings" stackId="a" fill="#f59e0b" name="Meetings" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Current Tasks & Weekly Goals */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Time Entries */}
        <Card>
          <CardHeader>
            <CardTitle>{t("reports.recentEntries")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border bg-card/50">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-semibold ${
                        task.category === "Design"
                          ? "bg-purple-500"
                          : task.category === "Development"
                            ? "bg-blue-500"
                            : "bg-orange-500"
                      }`}
                    >
                      {task.category.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{task.title}</h4>
                      <p className="text-xs text-muted-foreground">{task.project}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono">{task.timeSpent}</span>
                    {task.isActive && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
                    <Button variant="ghost" size="sm">
                      <Play className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle>{t("reports.weeklyGoals")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyGoals.map((goal, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${goal.color}`} />
                      <span className="font-medium text-sm">{goal.category}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {goal.current}h / {goal.target}h
                    </span>
                  </div>
                  <Progress value={(goal.current / goal.target) * 100} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
