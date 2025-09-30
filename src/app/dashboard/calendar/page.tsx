"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/providers/i18n-provider"
import { CalendarView } from "@/components/tasks/calendar-view"
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Filter,
  View,
  Settings,
  Download,
  Share,
  Clock,
  Users,
  MapPin,
  Bell
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface CalendarEvent {
  id: string
  title: string
  description: string
  start: Date
  end: Date
  type: "meeting" | "deadline" | "task" | "event"
  priority: "low" | "medium" | "high"
  attendees?: string[]
  location?: string
  status: "confirmed" | "tentative" | "cancelled"
}

export default function CalendarPage() {
  const { t } = useI18n()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month")
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["all"])

  const sampleEvents: CalendarEvent[] = [
    {
      id: "1",
      title: "Team Standup",
      description: "Daily team synchronization meeting",
      start: new Date(2024, 11, 10, 9, 0),
      end: new Date(2024, 11, 10, 9, 30),
      type: "meeting",
      priority: "medium",
      attendees: ["Alice", "Bob", "Charlie"],
      location: "Conference Room A",
      status: "confirmed"
    },
    {
      id: "2",
      title: "Project Deadline",
      description: "Q4 Dashboard Release",
      start: new Date(2024, 11, 15, 17, 0),
      end: new Date(2024, 11, 15, 17, 0),
      type: "deadline",
      priority: "high",
      status: "confirmed"
    },
    {
      id: "3",
      title: "Client Presentation",
      description: "Present new features to stakeholders",
      start: new Date(2024, 11, 12, 14, 0),
      end: new Date(2024, 11, 12, 15, 30),
      type: "meeting",
      priority: "high",
      attendees: ["CEO", "CTO", "Product Manager"],
      location: "Boardroom",
      status: "confirmed"
    },
    {
      id: "4",
      title: "Code Review",
      description: "Review authentication system implementation",
      start: new Date(2024, 11, 11, 10, 0),
      end: new Date(2024, 11, 11, 11, 0),
      type: "task",
      priority: "medium",
      status: "confirmed"
    },
    {
      id: "5",
      title: "Team Building Event",
      description: "Monthly team building activity",
      start: new Date(2024, 11, 20, 18, 0),
      end: new Date(2024, 11, 20, 21, 0),
      type: "event",
      priority: "low",
      attendees: ["All Team"],
      location: "Restaurant",
      status: "tentative"
    }
  ]

  const upcomingEvents = sampleEvents
    .filter(event => event.start >= new Date())
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .slice(0, 5)

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "meeting":
        return "bg-blue-500"
      case "deadline":
        return "bg-red-500"
      case "task":
        return "bg-green-500"
      case "event":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-100 border-red-200"
      case "medium":
        return "text-yellow-600 bg-yellow-100 border-yellow-200"
      case "low":
        return "text-green-600 bg-green-100 border-green-200"
      default:
        return "text-gray-600 bg-gray-100 border-gray-200"
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString(t("language") === "vi" ? "vi-VN" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString(t("language") === "vi" ? "vi-VN" : "en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t("nav.calendar")}</h1>
            <p className="text-muted-foreground">
              {t("language") === "vi"
                ? "Quản lý lịch trình và sự kiện của bạn"
                : "Manage your schedule and events"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Lọc" : "Filter"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {t("language") === "vi" ? "Loại sự kiện" : "Event Types"}
                </DropdownMenuLabel>
                <DropdownMenuItem>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                    {t("language") === "vi" ? "Cuộc họp" : "Meetings"}
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    {t("language") === "vi" ? "Hạn chót" : "Deadlines"}
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    {t("language") === "vi" ? "Nhiệm vụ" : "Tasks"}
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-purple-500"></div>
                    {t("language") === "vi" ? "Sự kiện" : "Events"}
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <View className="h-4 w-4 mr-2" />
                  {viewMode === "month" 
                    ? (t("language") === "vi" ? "Tháng" : "Month")
                    : viewMode === "week"
                    ? (t("language") === "vi" ? "Tuần" : "Week")
                    : (t("language") === "vi" ? "Ngày" : "Day")
                  }
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setViewMode("month")}>
                  {t("language") === "vi" ? "Xem theo tháng" : "Month View"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setViewMode("week")}>
                  {t("language") === "vi" ? "Xem theo tuần" : "Week View"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setViewMode("day")}>
                  {t("language") === "vi" ? "Xem theo ngày" : "Day View"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Tạo sự kiện" : "Create Event"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Calendar */}
          <div className="lg:col-span-3">
            <CalendarView />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4 text-primary" />
                    <div>
                      <div className="text-2xl font-bold">{sampleEvents.length}</div>
                      <div className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Sự kiện" : "Events"}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <div>
                      <div className="text-2xl font-bold">
                        {sampleEvents.filter(e => e.type === "meeting").length}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Cuộc họp" : "Meetings"}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Events */}
            <Card className="glass-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  {t("language") === "vi" ? "Sự kiện sắp tới" : "Upcoming Events"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className={`h-3 w-3 rounded-full ${getEventTypeColor(event.type)} mt-1.5`}></div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">{event.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {formatDate(event.start)} • {formatTime(event.start)}
                        </div>
                        {event.location && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <MapPin className="h-3 w-3" />
                            {event.location}
                          </div>
                        )}
                        {event.attendees && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <Users className="h-3 w-3" />
                            {event.attendees.length} {t("language") === "vi" ? "người tham gia" : "attendees"}
                          </div>
                        )}
                        <Badge 
                          variant="outline" 
                          className={`text-xs mt-2 ${getPriorityColor(event.priority)}`}
                        >
                          {event.priority === "high" 
                            ? (t("language") === "vi" ? "Cao" : "High")
                            : event.priority === "medium"
                            ? (t("language") === "vi" ? "Trung bình" : "Medium")
                            : (t("language") === "vi" ? "Thấp" : "Low")
                          }
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
                
                {upcomingEvents.length === 0 && (
                  <div className="text-center py-6">
                    <CalendarIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      {t("language") === "vi" ? "Không có sự kiện sắp tới" : "No upcoming events"}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="glass-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">
                  {t("language") === "vi" ? "Thao tác nhanh" : "Quick Actions"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Plus className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Tạo cuộc họp" : "Create Meeting"}
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Download className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Xuất lịch" : "Export Calendar"}
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Share className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Chia sẻ lịch" : "Share Calendar"}
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Cài đặt lịch" : "Calendar Settings"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}