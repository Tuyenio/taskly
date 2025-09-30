"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useI18n } from "@/components/providers/i18n-provider"
import { Shield, Plus, Save, RotateCcw, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface Permission {
  module: string
  actions: {
    view: boolean
    create: boolean
    edit: boolean
    delete: boolean
    share: boolean
  }
}

interface Role {
  id: string
  name: string
  description: string
  permissions: Permission[]
  isCustom: boolean
}

export function PermissionMatrix() {
  const { t } = useI18n()
  const [selectedRole, setSelectedRole] = useState("manager")

  const modules = [
    {
      id: "tasks",
      name: t("nav.tasks"),
      description: t("language") === "vi" ? "Quản lý công việc và nhiệm vụ" : "Manage tasks and assignments",
    },
    {
      id: "projects",
      name: t("nav.projects"),
      description: t("language") === "vi" ? "Quản lý dự án và milestone" : "Manage projects and milestones",
    },
    {
      id: "teams",
      name: t("nav.teams"),
      description: t("language") === "vi" ? "Quản lý nhóm và thành viên" : "Manage teams and members",
    },
    {
      id: "reports",
      name: t("nav.reports"),
      description: t("language") === "vi" ? "Xem báo cáo và phân tích" : "View reports and analytics",
    },
    {
      id: "settings",
      name: t("nav.settings"),
      description: t("language") === "vi" ? "Cài đặt hệ thống" : "System settings",
    },
  ]

  const actions = [
    {
      id: "view",
      name: t("language") === "vi" ? "Xem" : "View",
      description: t("language") === "vi" ? "Có thể xem nội dung" : "Can view content",
    },
    {
      id: "create",
      name: t("language") === "vi" ? "Tạo" : "Create",
      description: t("language") === "vi" ? "Có thể tạo mới" : "Can create new items",
    },
    {
      id: "edit",
      name: t("language") === "vi" ? "Sửa" : "Edit",
      description: t("language") === "vi" ? "Có thể chỉnh sửa" : "Can edit existing items",
    },
    {
      id: "delete",
      name: t("language") === "vi" ? "Xóa" : "Delete",
      description: t("language") === "vi" ? "Có thể xóa" : "Can delete items",
    },
    {
      id: "share",
      name: t("language") === "vi" ? "Chia sẻ" : "Share",
      description: t("language") === "vi" ? "Có thể chia sẻ với người khác" : "Can share with others",
    },
  ]

  const [roles, setRoles] = useState<Role[]>([
    {
      id: "owner",
      name: t("language") === "vi" ? "Chủ sở hữu" : "Owner",
      description: t("language") === "vi" ? "Quyền truy cập đầy đủ" : "Full access to everything",
      isCustom: false,
      permissions: modules.map((module) => ({
        module: module.id,
        actions: { view: true, create: true, edit: true, delete: true, share: true },
      })),
    },
    {
      id: "admin",
      name: t("language") === "vi" ? "Quản trị viên" : "Admin",
      description: t("language") === "vi" ? "Quyền quản trị hệ thống" : "System administration rights",
      isCustom: false,
      permissions: modules.map((module) => ({
        module: module.id,
        actions: {
          view: true,
          create: true,
          edit: true,
          delete: module.id !== "settings",
          share: true,
        },
      })),
    },
    {
      id: "manager",
      name: t("language") === "vi" ? "Quản lý" : "Manager",
      description: t("language") === "vi" ? "Quản lý nhóm và dự án" : "Manage teams and projects",
      isCustom: false,
      permissions: modules.map((module) => ({
        module: module.id,
        actions: {
          view: true,
          create: module.id !== "settings",
          edit: module.id !== "settings",
          delete: module.id === "tasks" || module.id === "projects",
          share: module.id !== "settings",
        },
      })),
    },
    {
      id: "member",
      name: t("language") === "vi" ? "Thành viên" : "Member",
      description: t("language") === "vi" ? "Thành viên cơ bản" : "Basic team member",
      isCustom: false,
      permissions: modules.map((module) => ({
        module: module.id,
        actions: {
          view: module.id !== "settings",
          create: module.id === "tasks",
          edit: module.id === "tasks",
          delete: false,
          share: module.id === "tasks" || module.id === "projects",
        },
      })),
    },
    {
      id: "viewer",
      name: t("language") === "vi" ? "Người xem" : "Viewer",
      description: t("language") === "vi" ? "Chỉ có thể xem" : "View-only access",
      isCustom: false,
      permissions: modules.map((module) => ({
        module: module.id,
        actions: {
          view: module.id !== "settings",
          create: false,
          edit: false,
          delete: false,
          share: false,
        },
      })),
    },
  ])

  const currentRole = roles.find((role) => role.id === selectedRole)

  const updatePermission = (moduleId: string, actionId: string, value: boolean) => {
    setRoles((prevRoles) =>
      prevRoles.map((role) =>
        role.id === selectedRole
          ? {
              ...role,
              permissions: role.permissions.map((permission) =>
                permission.module === moduleId
                  ? {
                      ...permission,
                      actions: {
                        ...permission.actions,
                        [actionId]: value,
                      },
                    }
                  : permission,
              ),
            }
          : role,
      ),
    )
  }

  const toggleColumnPermission = (actionId: string) => {
    const allEnabled = currentRole?.permissions.every(
      (permission) => permission.actions[actionId as keyof typeof permission.actions],
    )

    modules.forEach((module) => {
      updatePermission(module.id, actionId, !allEnabled)
    })
  }

  const resetToDefault = () => {
    // Reset logic would go here
    console.log("Reset to default permissions")
  }

  return (
    <TooltipProvider>
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>{t("language") === "vi" ? "Ma trận phân quyền" : "Permission Matrix"}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {t("language") === "vi"
                    ? "Quản lý quyền truy cập cho từng vai trò"
                    : "Manage access permissions for each role"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={resetToDefault}>
                <RotateCcw className="h-4 w-4 mr-2" />
                {t("language") === "vi" ? "Đặt lại" : "Reset"}
              </Button>
              <Button size="sm">
                <Save className="h-4 w-4 mr-2" />
                {t("common.save")}
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Role Selection */}
          <div className="flex items-end gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("language") === "vi" ? "Chọn vai trò" : "Select Role"}</label>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.id} value={role.id}>
                      <div className="flex items-center gap-2">
                        {role.name}
                        {role.isCustom && <Badge variant="secondary">Custom</Badge>}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="sm" className="h-10">
              <Plus className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Vai trò tùy chỉnh" : "Custom Role"}
            </Button>
          </div>

          {/* Role Description */}
          {currentRole && (
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-medium mb-1">{currentRole.name}</h4>
              <p className="text-sm text-muted-foreground">{currentRole.description}</p>
            </div>
          )}

          {/* Permission Matrix */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted/50">
              {/* Header Row */}
              <div className="grid grid-cols-6 gap-4 p-4 font-medium text-sm">
                <div>{t("language") === "vi" ? "Mô-đun" : "Module"}</div>
                {actions.map((action) => (
                  <div key={action.id} className="text-center">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          className="flex items-center gap-1 hover:text-primary transition-colors"
                          onClick={() => toggleColumnPermission(action.id)}
                        >
                          {action.name}
                          <Info className="h-3 w-3" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{action.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                ))}
              </div>
            </div>

            {/* Permission Rows */}
            <div className="divide-y">
              {modules.map((module) => {
                const modulePermission = currentRole?.permissions.find((p) => p.module === module.id)
                return (
                  <div key={module.id} className="grid grid-cols-6 gap-4 p-4 hover:bg-muted/25 transition-colors">
                    <div>
                      <div className="font-medium text-sm">{module.name}</div>
                      <div className="text-xs text-muted-foreground">{module.description}</div>
                    </div>
                    {actions.map((action) => (
                      <div key={action.id} className="flex justify-center">
                        <Checkbox
                          checked={
                            modulePermission?.actions[action.id as keyof typeof modulePermission.actions] || false
                          }
                          onCheckedChange={(checked) => updatePermission(module.id, action.id, checked as boolean)}
                          className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Permission Summary */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {actions.map((action) => {
              const enabledCount =
                currentRole?.permissions.filter((p) => p.actions[action.id as keyof typeof p.actions]).length || 0
              const percentage = Math.round((enabledCount / modules.length) * 100)

              return (
                <div key={action.id} className="text-center p-3 border rounded-lg">
                  <div className="text-2xl font-bold text-primary">{enabledCount}</div>
                  <div className="text-xs text-muted-foreground">{action.name}</div>
                  <div className="text-xs text-muted-foreground">{percentage}%</div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}
