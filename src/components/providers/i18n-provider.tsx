"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "vi"

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

const translations = {
  en: {
    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.tasks": "Tasks",
    "nav.projects": "Projects",
    "nav.teams": "Teams",
    "nav.calendar": "Calendar",
    "nav.reports": "Reports",
    "nav.settings": "Settings",

    // Common
    "common.loading": "Loading...",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.create": "Create",
    "common.search": "Search...",
    "common.dismiss": "Dismiss",
    "common.filter": "Filter",
    "common.refresh": "Refresh",

    // Auth
    "auth.login": "Login",
    "auth.register": "Register",
    "auth.logout": "Logout",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.forgot_password": "Forgot Password?",

    // Dashboard
    "dashboard.welcome": "Welcome back",
    "dashboard.overview": "Overview",
    "dashboard.recent_tasks": "Recent Tasks",
    "dashboard.upcoming": "Upcoming",

    // Tasks
    "tasks.new_task": "New Task",
    "tasks.title": "Task Title",
    "tasks.description": "Description",
    "tasks.priority": "Priority",
    "tasks.due_date": "Due Date",
    "tasks.assignee": "Assignee",
    "tasks.status": "Status",

    // AI
    "ai.assistant": "AI Assistant",
    "ai.ask_anything": "Ask me anything...",
    "ai.suggestions": "AI Suggestions",
    "ai.help_with_task": "Help with this task",
    "ai.online": "Online",
    "ai.welcome": "Hi! I'm your AI assistant. How can I help you today?",
    "ai.helpText": "Ask me about task management, productivity tips, or project planning.",
    "ai.placeholder": "Type your message...",
    "ai.noSuggestions": "No suggestions available right now.",
    "ai.refresh": "Refresh",
    "ai.poweredBy": "Powered by",
    "ai.taskHelp": "AI Task Help",
    "ai.projectHelp": "AI Project Help",
    "ai.optimizationTips": "Optimization Tips",
    "ai.reminders": "Smart Reminders",

    // Priority levels
    "priority.low": "Low",
    "priority.medium": "Medium",
    "priority.high": "High",

    // Reports & Analytics
    "reports.analytics": "Analytics",
    "reports.analyticsDesc": "Comprehensive insights into productivity and performance",
    "reports.timeTracking": "Time Tracking",
    "reports.timeTrackingDesc": "Monitor and analyze time spent on tasks and projects",
    "reports.export": "Export",
    "reports.totalTasks": "Total Tasks",
    "reports.completionRate": "Completion Rate",
    "reports.avgResponseTime": "Avg Response Time",
    "reports.activeUsers": "Active Users",
    "reports.fromLastMonth": "from last month",
    "reports.productivityTrend": "Productivity Trend",
    "reports.projectStatus": "Project Status",
    "reports.teamPerformance": "Team Performance",
    "reports.tasksCompleted": "tasks completed",
    "reports.efficiency": "Efficiency",
    "reports.excellent": "Excellent",
    "reports.good": "Good",
    "reports.activeTimer": "Active Timer",
    "reports.todayTotal": "Today's Total",
    "reports.of": "of",
    "reports.goal": "goal",
    "reports.vsYesterday": "vs yesterday",
    "reports.weeklyTimeDistribution": "Weekly Time Distribution",
    "reports.recentEntries": "Recent Entries",
    "reports.weeklyGoals": "Weekly Goals",
    "reports.thisWeek": "This Week",

    // Language identifier
    language: "en",
  },
  vi: {
    // Navigation
    "nav.dashboard": "Bảng điều khiển",
    "nav.tasks": "Công việc",
    "nav.projects": "Dự án",
    "nav.teams": "Nhóm",
    "nav.calendar": "Lịch",
    "nav.reports": "Báo cáo",
    "nav.settings": "Cài đặt",

    // Common
    "common.loading": "Đang tải...",
    "common.save": "Lưu",
    "common.cancel": "Hủy",
    "common.delete": "Xóa",
    "common.edit": "Sửa",
    "common.create": "Tạo",
    "common.search": "Tìm kiếm...",
    "common.dismiss": "Bỏ qua",
    "common.filter": "Lọc",
    "common.refresh": "Làm mới",

    // Auth
    "auth.login": "Đăng nhập",
    "auth.register": "Đăng ký",
    "auth.logout": "Đăng xuất",
    "auth.email": "Email",
    "auth.password": "Mật khẩu",
    "auth.forgot_password": "Quên mật khẩu?",

    // Dashboard
    "dashboard.welcome": "Chào mừng trở lại",
    "dashboard.overview": "Tổng quan",
    "dashboard.recent_tasks": "Công việc gần đây",
    "dashboard.upcoming": "Sắp tới",

    // Tasks
    "tasks.new_task": "Công việc mới",
    "tasks.title": "Tiêu đề công việc",
    "tasks.description": "Mô tả",
    "tasks.priority": "Độ ưu tiên",
    "tasks.due_date": "Hạn chót",
    "tasks.assignee": "Người thực hiện",
    "tasks.status": "Trạng thái",

    // AI
    "ai.assistant": "Trợ lý AI",
    "ai.ask_anything": "Hỏi tôi bất cứ điều gì...",
    "ai.suggestions": "Gợi ý từ AI",
    "ai.help_with_task": "Giúp với công việc này",
    "ai.online": "Trực tuyến",
    "ai.welcome": "Xin chào! Tôi là trợ lý AI của bạn. Tôi có thể giúp gì cho bạn hôm nay?",
    "ai.helpText": "Hỏi tôi về quản lý công việc, mẹo năng suất, hoặc lập kế hoạch dự án.",
    "ai.placeholder": "Nhập tin nhắn của bạn...",
    "ai.noSuggestions": "Hiện tại không có gợi ý nào.",
    "ai.refresh": "Làm mới",
    "ai.poweredBy": "Được hỗ trợ bởi",
    "ai.taskHelp": "AI Hỗ trợ Công việc",
    "ai.projectHelp": "AI Hỗ trợ Dự án",
    "ai.optimizationTips": "Mẹo Tối ưu hóa",
    "ai.reminders": "Nhắc nhở Thông minh",

    // Priority levels
    "priority.low": "Thấp",
    "priority.medium": "Trung bình",
    "priority.high": "Cao",

    // Reports & Analytics
    "reports.analytics": "Phân tích",
    "reports.analyticsDesc": "Thông tin chi tiết về năng suất và hiệu suất",
    "reports.timeTracking": "Theo dõi Thời gian",
    "reports.timeTrackingDesc": "Giám sát và phân tích thời gian dành cho các công việc và dự án",
    "reports.export": "Xuất",
    "reports.totalTasks": "Tổng Công việc",
    "reports.completionRate": "Tỷ lệ Hoàn thành",
    "reports.avgResponseTime": "Thời gian Phản hồi TB",
    "reports.activeUsers": "Người dùng Hoạt động",
    "reports.fromLastMonth": "so với tháng trước",
    "reports.productivityTrend": "Xu hướng Năng suất",
    "reports.projectStatus": "Trạng thái Dự án",
    "reports.teamPerformance": "Hiệu suất Nhóm",
    "reports.tasksCompleted": "công việc hoàn thành",
    "reports.efficiency": "Hiệu quả",
    "reports.excellent": "Xuất sắc",
    "reports.good": "Tốt",
    "reports.activeTimer": "Bộ đếm Đang chạy",
    "reports.todayTotal": "Tổng Hôm nay",
    "reports.of": "trên",
    "reports.goal": "mục tiêu",
    "reports.vsYesterday": "so với hôm qua",
    "reports.weeklyTimeDistribution": "Phân bố Thời gian Tuần",
    "reports.recentEntries": "Mục nhập Gần đây",
    "reports.weeklyGoals": "Mục tiêu Tuần",
    "reports.thisWeek": "Tuần này",

    // Language identifier
    language: "vi",
  },
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("vi")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedLang = localStorage.getItem("workos-language") as Language
    if (savedLang && (savedLang === "en" || savedLang === "vi")) {
      setLanguage(savedLang)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    if (mounted) {
      localStorage.setItem("workos-language", lang)
    }
  }

  const t = (key: string): string => {
    if (!mounted) return key
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return <I18nContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
