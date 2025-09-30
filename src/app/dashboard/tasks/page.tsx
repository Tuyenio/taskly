"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TaskListView } from "@/components/tasks/task-list-view"
import { KanbanBoard } from "@/components/tasks/kanban-board"
import { TaskDetailPanel } from "@/components/tasks/task-detail-panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/components/providers/i18n-provider"
import { List, Kanban, Calendar, BarChart3 } from "lucide-react"

export default function TasksPage() {
  const { t } = useI18n()
  const [activeView, setActiveView] = useState("list")
  const [isDetailPanelOpen, setIsDetailPanelOpen] = useState(false)
  const [selectedTaskId, setSelectedTaskId] = useState<string>()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t("nav.tasks")}</h1>
            <p className="text-muted-foreground">
              {t("language") === "vi"
                ? "Quản lý và theo dõi tất cả công việc của bạn"
                : "Manage and track all your tasks"}
            </p>
          </div>
        </div>

        {/* View Tabs */}
        <Tabs value={activeView} onValueChange={setActiveView} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="list" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              {t("language") === "vi" ? "Danh sách" : "List"}
            </TabsTrigger>
            <TabsTrigger value="kanban" className="flex items-center gap-2">
              <Kanban className="h-4 w-4" />
              Kanban
            </TabsTrigger>
            <TabsTrigger value="calendar" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {t("nav.calendar")}
            </TabsTrigger>
            <TabsTrigger value="timeline" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Timeline
            </TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="mt-6">
            <TaskListView />
          </TabsContent>

          <TabsContent value="kanban" className="mt-6">
            <KanbanBoard />
          </TabsContent>

          <TabsContent value="calendar" className="mt-6">
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                {t("language") === "vi" ? "Chế độ xem lịch" : "Calendar View"}
              </h3>
              <p className="text-muted-foreground">
                {t("language") === "vi"
                  ? "Tính năng này sẽ được triển khai sớm"
                  : "This feature will be implemented soon"}
              </p>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="mt-6">
            <div className="text-center py-12">
              <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                {t("language") === "vi" ? "Chế độ xem timeline" : "Timeline View"}
              </h3>
              <p className="text-muted-foreground">
                {t("language") === "vi"
                  ? "Tính năng này sẽ được triển khai sớm"
                  : "This feature will be implemented soon"}
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Task Detail Panel */}
        <TaskDetailPanel
          isOpen={isDetailPanelOpen}
          onClose={() => setIsDetailPanelOpen(false)}
          taskId={selectedTaskId}
        />
      </div>
    </DashboardLayout>
  )
}
