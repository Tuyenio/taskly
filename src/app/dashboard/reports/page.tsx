import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AnalyticsOverview } from "@/components/reports/analytics-overview"
import { TimeTracking } from "@/components/reports/time-tracking"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Reports & Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into your team&apos;s productivity and project performance.
          </p>
        </div>

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="time">Time Tracking</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>

          <TabsContent value="analytics" className="space-y-6">
            <AnalyticsOverview />
          </TabsContent>

          <TabsContent value="time" className="space-y-6">
            <TimeTracking />
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold mb-2">Project Reports</h3>
              <p className="text-muted-foreground">Coming soon - Detailed project analytics and insights</p>
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold mb-2">Team Reports</h3>
              <p className="text-muted-foreground">Coming soon - Team performance and collaboration metrics</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
