"use client"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TeamOverview } from "@/components/teams/team-overview"
import { PermissionMatrix } from "@/components/teams/permission-matrix"
import { MemberManagement } from "@/components/teams/member-management"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/components/providers/i18n-provider"
import { Users, Shield, UserCog, Building } from "lucide-react"

export default function TeamsPage() {
  const { t } = useI18n()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">{t("nav.teams")}</h1>
          <p className="text-muted-foreground">
            {t("language") === "vi"
              ? "Quản lý nhóm, thành viên và phân quyền trong tổ chức"
              : "Manage teams, members, and permissions across your organization"}
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              {t("language") === "vi" ? "Tổng quan" : "Overview"}
            </TabsTrigger>
            <TabsTrigger value="members" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              {t("language") === "vi" ? "Thành viên" : "Members"}
            </TabsTrigger>
            <TabsTrigger value="permissions" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              {t("language") === "vi" ? "Phân quyền" : "Permissions"}
            </TabsTrigger>
            <TabsTrigger value="roles" className="flex items-center gap-2">
              <UserCog className="h-4 w-4" />
              {t("language") === "vi" ? "Vai trò" : "Roles"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <TeamOverview />
          </TabsContent>

          <TabsContent value="members" className="mt-6">
            <MemberManagement />
          </TabsContent>

          <TabsContent value="permissions" className="mt-6">
            <PermissionMatrix />
          </TabsContent>

          <TabsContent value="roles" className="mt-6">
            <div className="text-center py-12">
              <UserCog className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                {t("language") === "vi" ? "Quản lý vai trò" : "Role Management"}
              </h3>
              <p className="text-muted-foreground">
                {t("language") === "vi"
                  ? "Tính năng này sẽ được triển khai sớm"
                  : "This feature will be implemented soon"}
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
