"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/providers/i18n-provider"
import { Clock, User, Calendar, ChevronLeft, ChevronRight, MapPin, PlayCircle, CheckCircle, AlertTriangle } from "lucide-react"

interface TimelineEvent {
  id: string
  title: string
  description: string
  date: string
  time: string
  type: "task" | "milestone" | "meeting" | "deadline"
  status: "pending" | "in-progress" | "completed" | "overdue"
  assignee?: string
  project?: string
  location?: string
  duration?: string
}

export function TimelineView() {
  const { t } = useI18n()
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null)

  const events: TimelineEvent[] = [
    {
      id: "1",
      title: "Project Kickoff Meeting",
      description: "Initial meeting to discuss project requirements and timeline with all stakeholders",
      date: "2024-12-10",
      time: "09:00",
      type: "meeting",
      status: "completed",
      assignee: "Team Lead",
      project: "WorkOS Platform",
      location: "Conference Room A",
      duration: "2h",
    },
    {
      id: "2",
      title: "Design Review",
      description: "Review UI/UX designs for the new dashboard and gather feedback from design team",
      date: "2024-12-11",
      time: "14:00",
      type: "milestone",
      status: "in-progress",
      assignee: "Design Team",
      project: "Dashboard Redesign",
      duration: "1.5h",
    },
    {
      id: "3",
      title: "API Development",
      description: "Complete user authentication API endpoints with proper security measures",
      date: "2024-12-12",
      time: "10:30",
      type: "task",
      status: "pending",
      assignee: "Backend Developer",
      project: "Authentication System",
      duration: "4h",
    },
    {
      id: "4",
      title: "Client Presentation",
      description: "Present current progress and demonstrate new features to client stakeholders",
      date: "2024-12-13",
      time: "16:00",
      type: "deadline",
      status: "pending",
      assignee: "Project Manager",
      project: "WorkOS Platform",
      location: "Client Office",
      duration: "1h",
    },
    {
      id: "5",
      title: "Database Migration",
      description: "Migrate user data to new database structure with zero downtime",
      date: "2024-12-14",
      time: "11:00",
      type: "task",
      status: "overdue",
      assignee: "DevOps Engineer",
      project: "Infrastructure",
      duration: "3h",
    },
    {
      id: "6",
      title: "Sprint Planning",
      description: "Plan tasks and estimate effort for the upcoming sprint",
      date: "2024-12-15",
      time: "09:30",
      type: "meeting",
      status: "pending",
      assignee: "Scrum Master",
      project: "WorkOS Platform",
      location: "Virtual Meeting",
      duration: "2h",
    },
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "task":
        return "bg-blue-500 border-blue-500"
      case "milestone":
        return "bg-green-500 border-green-500"
      case "meeting":
        return "bg-purple-500 border-purple-500"
      case "deadline":
        return "bg-red-500 border-red-500"
      default:
        return "bg-gray-500 border-gray-500"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-300"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "overdue":
        return "bg-red-100 text-red-800 border-red-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-3 w-3" />
      case "in-progress":
        return <PlayCircle className="h-3 w-3" />
      case "overdue":
        return <AlertTriangle className="h-3 w-3" />
      default:
        return <Clock className="h-3 w-3" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "task":
        return "📋"
      case "milestone":
        return "🎯"
      case "meeting":
        return "👥"
      case "deadline":
        return "⚠️"
      default:
        return "📌"
    }
  }

  const getWeekDates = (date: Date) => {
    const startOfWeek = new Date(date)
    const day = startOfWeek.getDay()
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1)
    startOfWeek.setDate(diff)

    const weekDates = []
    for (let i = 0; i < 7; i++) {
      const weekDate = new Date(startOfWeek)
      weekDate.setDate(startOfWeek.getDate() + i)
      weekDates.push(weekDate)
    }
    return weekDates
  }

  const previousWeek = () => {
    const newDate = new Date(currentWeek)
    newDate.setDate(currentWeek.getDate() - 7)
    setCurrentWeek(newDate)
  }

  const nextWeek = () => {
    const newDate = new Date(currentWeek)
    newDate.setDate(currentWeek.getDate() + 7)
    setCurrentWeek(newDate)
  }

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    return events.filter((event) => event.date === dateStr).sort((a, b) => a.time.localeCompare(b.time))
  }

  const weekDates = getWeekDates(currentWeek)
  const monthNames = t("language") === "vi" 
    ? ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"]
    : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  
  const dayNames = t("language") === "vi" 
    ? ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]
    : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            {t("language") === "vi" ? "Dòng thời gian" : "Timeline View"}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={previousWeek}
              className="transition-all duration-200 ease-in-out bg-transparent hover:scale-105"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-lg font-semibold min-w-[250px] text-center">
              {monthNames[weekDates[0].getMonth()]} {weekDates[0].getDate()} -{" "}
              {monthNames[weekDates[6].getMonth()]} {weekDates[6].getDate()}, {weekDates[6].getFullYear()}
            </span>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={nextWeek}
              className="transition-all duration-200 ease-in-out bg-transparent hover:scale-105"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-7 gap-4">
          {weekDates.map((date, index) => {
            const dayEvents = getEventsForDate(date)
            const isToday = date.toDateString() === new Date().toDateString()

            return (
              <div key={index} className="space-y-3">
                <div
                  className={`text-center p-3 rounded-lg transition-all duration-200 ease-in-out ${
                    isToday 
                      ? "bg-primary text-primary-foreground shadow-lg" 
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  <div className="text-xs font-medium">
                    {dayNames[index]}
                  </div>
                  <div className="text-xl font-bold">{date.getDate()}</div>
                  {dayEvents.length > 0 && (
                    <div className="text-xs mt-1">
                      {dayEvents.length} {t("language") === "vi" ? "sự kiện" : "events"}
                    </div>
                  )}
                </div>

                <div className="space-y-2 min-h-[500px]">
                  {dayEvents.map((event) => (
                    <Card
                      key={event.id}
                      className={`p-3 border-l-4 transition-all duration-200 hover:shadow-lg hover:scale-105 cursor-pointer ${
                        getTypeColor(event.type).replace("bg-", "border-l-")
                      } ${selectedEvent === event.id ? "ring-2 ring-primary" : ""}`}
                      onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{getTypeIcon(event.type)}</span>
                            <span className="text-xs font-medium text-muted-foreground">
                              {event.time}
                            </span>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getStatusColor(event.status)} flex items-center gap-1`}
                          >
                            {getStatusIcon(event.status)}
                            {t("language") === "vi" 
                              ? event.status === "completed" ? "Hoàn thành"
                                : event.status === "in-progress" ? "Đang thực hiện"
                                : event.status === "overdue" ? "Quá hạn"
                                : "Chưa bắt đầu"
                              : event.status === "completed" ? "Completed"
                                : event.status === "in-progress" ? "In Progress"
                                : event.status === "overdue" ? "Overdue"
                                : "Pending"
                            }
                          </Badge>
                        </div>
                        
                        <h4 className="text-sm font-semibold line-clamp-2 leading-tight">
                          {event.title}
                        </h4>
                        
                        {selectedEvent === event.id && (
                          <div className="space-y-2 animate-in fade-in duration-200">
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {event.description}
                            </p>
                            
                            <div className="grid grid-cols-1 gap-2 text-xs">
                              {event.assignee && (
                                <div className="flex items-center gap-2">
                                  <User className="h-3 w-3 text-muted-foreground" />
                                  <span className="font-medium">
                                    {t("language") === "vi" ? "Người thực hiện:" : "Assignee:"}
                                  </span>
                                  <span>{event.assignee}</span>
                                </div>
                              )}
                              
                              {event.project && (
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-3 w-3 text-muted-foreground" />
                                  <span className="font-medium">
                                    {t("language") === "vi" ? "Dự án:" : "Project:"}
                                  </span>
                                  <span className="truncate">{event.project}</span>
                                </div>
                              )}
                              
                              {event.location && (
                                <div className="flex items-center gap-2">
                                  <MapPin className="h-3 w-3 text-muted-foreground" />
                                  <span className="font-medium">
                                    {t("language") === "vi" ? "Địa điểm:" : "Location:"}
                                  </span>
                                  <span className="truncate">{event.location}</span>
                                </div>
                              )}
                              
                              {event.duration && (
                                <div className="flex items-center gap-2">
                                  <Clock className="h-3 w-3 text-muted-foreground" />
                                  <span className="font-medium">
                                    {t("language") === "vi" ? "Thời lượng:" : "Duration:"}
                                  </span>
                                  <span>{event.duration}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                        
                        {selectedEvent !== event.id && (
                          <div className="flex items-center justify-between text-xs">
                            {event.assignee && (
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                <span className="truncate">{event.assignee}</span>
                              </div>
                            )}
                            {event.duration && (
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{event.duration}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                  
                  {dayEvents.length === 0 && (
                    <div className="text-center text-muted-foreground text-xs py-8">
                      {t("language") === "vi" ? "Không có sự kiện" : "No events"}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-6 text-sm flex-wrap">
            <span className="font-medium">
              {t("language") === "vi" ? "Loại sự kiện:" : "Event Types:"}
            </span>
            <div className="flex items-center gap-2">
              <span>📋</span>
              <span>{t("language") === "vi" ? "Nhiệm vụ" : "Task"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🎯</span>
              <span>{t("language") === "vi" ? "Mốc quan trọng" : "Milestone"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>👥</span>
              <span>{t("language") === "vi" ? "Cuộc họp" : "Meeting"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>⚠️</span>
              <span>{t("language") === "vi" ? "Hạn chót" : "Deadline"}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm flex-wrap">
            <span className="font-medium">
              {t("language") === "vi" ? "Trạng thái:" : "Status:"}
            </span>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-3 w-3 text-green-600" />
              <span>{t("language") === "vi" ? "Hoàn thành" : "Completed"}</span>
            </div>
            <div className="flex items-center gap-2">
              <PlayCircle className="h-3 w-3 text-blue-600" />
              <span>{t("language") === "vi" ? "Đang thực hiện" : "In Progress"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3 text-yellow-600" />
              <span>{t("language") === "vi" ? "Chưa bắt đầu" : "Pending"}</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-3 w-3 text-red-600" />
              <span>{t("language") === "vi" ? "Quá hạn" : "Overdue"}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}