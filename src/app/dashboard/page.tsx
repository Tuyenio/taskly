"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { OverviewCards } from "@/components/dashboard/overview-cards"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickStats } from "@/components/dashboard/quick-stats"
import { AISuggestions } from "@/components/ai/ai-suggestions"
import { AIChatPanel } from "@/components/ai/ai-chat-panel"
import { useState } from "react"

export default function DashboardPage() {
  const [isChatMinimized, setIsChatMinimized] = useState(true)

  // Mock data for AI suggestions
  const mockTasks = [
    { id: 1, title: "Review project proposal", priority: "high", dueDate: "2024-01-15" },
    { id: 2, title: "Update team documentation", priority: "medium", dueDate: "2024-01-18" },
  ]

  const mockProjects = [
    { id: 1, name: "Website Redesign", progress: 75, team: 5 },
    { id: 2, name: "Mobile App", progress: 45, team: 3 },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">Welcome back, John</h1>
          <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your projects today.</p>
        </div>

        {/* Overview Cards */}
        <OverviewCards />

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>
          <div className="space-y-6">
            <QuickStats />
            <AISuggestions
              userContext="Dashboard overview - user managing multiple projects"
              tasks={mockTasks}
              projects={mockProjects}
            />
          </div>
        </div>
      </div>

      <AIChatPanel
        isMinimized={isChatMinimized}
        onToggleMinimize={() => setIsChatMinimized(!isChatMinimized)}
        context="Dashboard - helping with task and project management"
      />
    </DashboardLayout>
  )
}
