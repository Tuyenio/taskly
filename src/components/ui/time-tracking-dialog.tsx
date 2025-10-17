"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { 
  Timer, 
  Play, 
  Pause, 
  Square, 
  RotateCcw,
  Calendar,
  Clock,
  Target,
  BarChart3,
  TrendingUp,
  Award,
  User,
  CheckCircle2,
  AlertTriangle,
  Zap
} from "lucide-react"

interface TimeTrackingDialogProps {
  open: boolean
  onClose: () => void
}

export function TimeTrackingDialog({ open, onClose }: TimeTrackingDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  
  // Timer state
  const [isRunning, setIsRunning] = useState(false)
  const [time, setTime] = useState(0) // seconds
  const [selectedTask, setSelectedTask] = useState("")
  const [selectedProject, setSelectedProject] = useState("")
  
  // Sample data
  const tasks = [
    { id: "1", name: "Design mobile app interface", project: "Mobile App", estimate: 8 },
    { id: "2", name: "Implement user authentication", project: "Backend API", estimate: 6 },
    { id: "3", name: "Write API documentation", project: "Documentation", estimate: 4 },
    { id: "4", name: "Code review and testing", project: "Quality Assurance", estimate: 3 },
  ]

  const projects = [
    { id: "1", name: "Mobile App", color: "#3B82F6" },
    { id: "2", name: "Backend API", color: "#10B981" },
    { id: "3", name: "Documentation", color: "#F59E0B" },
    { id: "4", name: "Quality Assurance", color: "#8B5CF6" },
  ]

  const timeEntries = [
    {
      id: "1",
      task: "Design mobile app interface",
      project: "Mobile App",
      duration: 2.5,
      date: "2024-01-20",
      status: "completed"
    },
    {
      id: "2",
      task: "Implement user authentication",
      project: "Backend API", 
      duration: 4.0,
      date: "2024-01-20",
      status: "in-progress"
    },
    {
      id: "3",
      task: "Write API documentation",
      project: "Documentation",
      duration: 1.5,
      date: "2024-01-19",
      status: "completed"
    }
  ]

  const stats = {
    todayTotal: 6.5,
    weeklyTotal: 32.5,
    weeklyGoal: 40,
    efficiency: 85,
    tasksCompleted: 12,
    avgSessionTime: 2.3
  }

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning && time >= 0) {
      interval = setInterval(() => {
        setTime(time => time + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning, time])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const formatDuration = (hours: number) => {
    const wholeHours = Math.floor(hours)
    const minutes = Math.round((hours - wholeHours) * 60)
    return `${wholeHours}h ${minutes}m`
  }

  const startTimer = () => {
    if (!selectedTask) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Chưa chọn nhiệm vụ" : "No task selected",
        description: t("language") === "vi" ? "Vui lòng chọn nhiệm vụ trước khi bắt đầu" : "Please select a task before starting the timer"
      })
      return
    }
    setIsRunning(true)
    toast({
      title: t("language") === "vi" ? "Đã bắt đầu theo dõi thời gian" : "Time tracking started",
      description: t("language") === "vi" ? "Bộ đếm thời gian đang chạy" : "Timer is now running"
    })
  }

  const pauseTimer = () => {
    setIsRunning(false)
    toast({
      title: t("language") === "vi" ? "Đã tạm dừng" : "Timer paused",
      description: t("language") === "vi" ? "Bộ đếm thời gian đã được tạm dừng" : "Timer has been paused"
    })
  }

  const stopTimer = () => {
    setIsRunning(false)
    if (time > 0) {
      const hours = (time / 3600).toFixed(2)
      toast({
        title: t("language") === "vi" ? "Đã dừng và lưu thời gian" : "Timer stopped and logged",
        description: t("language") === "vi" 
          ? `Đã ghi lại ${hours} giờ cho nhiệm vụ được chọn`
          : `Logged ${hours} hours for the selected task`
      })
    }
    setTime(0)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTime(0)
    toast({
      title: t("language") === "vi" ? "Đã đặt lại bộ đếm" : "Timer reset",
      description: t("language") === "vi" ? "Bộ đếm thời gian đã được đặt lại" : "Timer has been reset"
    })
  }

  const selectedTaskData = tasks.find(task => task.id === selectedTask)
  const selectedProjectData = projects.find(project => project.id === selectedProject)

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Timer className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Theo dõi thời gian" : "Time Tracking"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Theo dõi thời gian làm việc của bạn và phân tích năng suất"
              : "Track your work time and analyze productivity"}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="timer" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="timer">{t("language") === "vi" ? "Bộ đếm" : "Timer"}</TabsTrigger>
            <TabsTrigger value="entries">{t("language") === "vi" ? "Mục nhập" : "Entries"}</TabsTrigger>
            <TabsTrigger value="analytics">{t("language") === "vi" ? "Phân tích" : "Analytics"}</TabsTrigger>
          </TabsList>

          <TabsContent value="timer" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Timer Interface */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {t("language") === "vi" ? "Bộ đếm thời gian" : "Active Timer"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Timer Display */}
                  <div className="text-center">
                    <div className="text-6xl font-mono font-bold text-primary mb-4">
                      {formatTime(time)}
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <Button
                        onClick={isRunning ? pauseTimer : startTimer}
                        size="lg"
                        className={isRunning ? "bg-orange-500 hover:bg-orange-600" : ""}
                      >
                        {isRunning ? <Pause className="h-5 w-5 mr-2" /> : <Play className="h-5 w-5 mr-2" />}
                        {isRunning ? (t("language") === "vi" ? "Tạm dừng" : "Pause") : (t("language") === "vi" ? "Bắt đầu" : "Start")}
                      </Button>
                      <Button onClick={stopTimer} variant="outline" size="lg">
                        <Square className="h-5 w-5 mr-2" />
                        {t("language") === "vi" ? "Dừng" : "Stop"}
                      </Button>
                      <Button onClick={resetTimer} variant="ghost" size="lg">
                        <RotateCcw className="h-5 w-5 mr-2" />
                        {t("language") === "vi" ? "Đặt lại" : "Reset"}
                      </Button>
                    </div>
                  </div>

                  {/* Task & Project Selection */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>
                        <Target className="h-4 w-4 inline mr-1" />
                        {t("language") === "vi" ? "Nhiệm vụ" : "Task"}
                      </Label>
                      <Select value={selectedTask} onValueChange={setSelectedTask}>
                        <SelectTrigger>
                          <SelectValue placeholder={t("language") === "vi" ? "Chọn nhiệm vụ..." : "Select a task..."} />
                        </SelectTrigger>
                        <SelectContent>
                          {tasks.map((task) => (
                            <SelectItem key={task.id} value={task.id}>
                              <div className="flex items-center justify-between w-full">
                                <span>{task.name}</span>
                                <Badge variant="outline" className="ml-2">
                                  {task.estimate}h
                                </Badge>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>
                        <User className="h-4 w-4 inline mr-1" />
                        {t("language") === "vi" ? "Dự án" : "Project"}
                      </Label>
                      <Select value={selectedProject} onValueChange={setSelectedProject}>
                        <SelectTrigger>
                          <SelectValue placeholder={t("language") === "vi" ? "Chọn dự án..." : "Select a project..."} />
                        </SelectTrigger>
                        <SelectContent>
                          {projects.map((project) => (
                            <SelectItem key={project.id} value={project.id}>
                              <div className="flex items-center gap-2">
                                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: project.color }} />
                                {project.name}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedTaskData && (
                      <Card className="bg-primary/5 border-primary/20">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium text-sm">{selectedTaskData.name}</h4>
                              <p className="text-xs text-muted-foreground">{selectedTaskData.project}</p>
                            </div>
                            <Badge variant="secondary">
                              {t("language") === "vi" ? "Ước tính" : "Est"}: {selectedTaskData.estimate}h
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Today's Stats */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    {t("language") === "vi" ? "Thống kê hôm nay" : "Today's Stats"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{stats.todayTotal}h</div>
                      <p className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Tổng thời gian" : "Total Time"}
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{stats.tasksCompleted}</div>
                      <p className="text-xs text-muted-foreground">
                        {t("language") === "vi" ? "Nhiệm vụ hoàn thành" : "Tasks Completed"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span>{t("language") === "vi" ? "Mục tiêu tuần" : "Weekly Goal"}</span>
                        <span>{stats.weeklyTotal}h / {stats.weeklyGoal}h</span>
                      </div>
                      <Progress value={(stats.weeklyTotal / stats.weeklyGoal) * 100} className="h-2" />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span>{t("language") === "vi" ? "Hiệu quả" : "Efficiency"}</span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3 text-green-500" />
                          {stats.efficiency}%
                        </span>
                      </div>
                      <Progress value={stats.efficiency} className="h-2" />
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between text-sm">
                      <span>{t("language") === "vi" ? "Thời gian phiên trung bình" : "Avg Session Time"}</span>
                      <span className="font-medium">{stats.avgSessionTime}h</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="entries" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {t("language") === "vi" ? "Mục nhập thời gian gần đây" : "Recent Time Entries"}
              </h3>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                {t("language") === "vi" ? "Lọc theo ngày" : "Filter by Date"}
              </Button>
            </div>

            <div className="space-y-3">
              {timeEntries.map((entry) => (
                <Card key={entry.id} className="glass-card">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-sm">{entry.task}</h4>
                          <Badge variant="outline" className={
                            entry.status === "completed" ? "border-green-500 text-green-600" : 
                            entry.status === "in-progress" ? "border-blue-500 text-blue-600" :
                            "border-gray-500 text-gray-600"
                          }>
                            {entry.status === "completed" ? <CheckCircle2 className="h-3 w-3 mr-1" /> : 
                             entry.status === "in-progress" ? <Clock className="h-3 w-3 mr-1" /> :
                             <AlertTriangle className="h-3 w-3 mr-1" />}
                            {entry.status === "completed" ? (t("language") === "vi" ? "Hoàn thành" : "Completed") :
                             entry.status === "in-progress" ? (t("language") === "vi" ? "Đang làm" : "In Progress") :
                             (t("language") === "vi" ? "Chưa bắt đầu" : "Not Started")}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{entry.project}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatDuration(entry.duration)}</div>
                        <p className="text-xs text-muted-foreground">{new Date(entry.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="glass-card">
                <CardContent className="p-4 text-center">
                  <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-600">{stats.weeklyTotal}h</div>
                  <p className="text-sm text-muted-foreground">
                    {t("language") === "vi" ? "Tuần này" : "This Week"}
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardContent className="p-4 text-center">
                  <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-600">{stats.efficiency}%</div>
                  <p className="text-sm text-muted-foreground">
                    {t("language") === "vi" ? "Hiệu quả" : "Efficiency"}
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardContent className="p-4 text-center">
                  <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-600">{stats.tasksCompleted}</div>
                  <p className="text-sm text-muted-foreground">
                    {t("language") === "vi" ? "Nhiệm vụ hoàn thành" : "Tasks Completed"}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  {t("language") === "vi" ? "Xu hướng năng suất" : "Productivity Trends"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("language") === "vi" ? "Thứ Hai" : "Monday"}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={85} className="w-24 h-2" />
                      <span className="text-sm font-medium">6.8h</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("language") === "vi" ? "Thứ Ba" : "Tuesday"}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={92} className="w-24 h-2" />
                      <span className="text-sm font-medium">7.4h</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("language") === "vi" ? "Thứ Tư" : "Wednesday"}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={78} className="w-24 h-2" />
                      <span className="text-sm font-medium">6.2h</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("language") === "vi" ? "Thứ Năm" : "Thursday"}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={95} className="w-24 h-2" />
                      <span className="text-sm font-medium">7.6h</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{t("language") === "vi" ? "Thứ Sáu" : "Friday"}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={70} className="w-24 h-2" />
                      <span className="text-sm font-medium">5.6h</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}