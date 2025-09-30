"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { useI18n } from "@/components/providers/i18n-provider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  UserCog, 
  Plus, 
  Edit, 
  Trash2, 
  Shield, 
  Crown, 
  Users, 
  Eye,
  FileText,
  Settings,
  Database,
  Calendar,
  BarChart3,
  MessageSquare
} from "lucide-react"

interface Role {
  id: string
  name: string
  description: string
  type: "system" | "custom"
  memberCount: number
  permissions: {
    [key: string]: boolean
  }
  color: string
}

interface Permission {
  id: string
  name: string
  description: string
  category: string
  icon: React.ReactNode
}

export function RoleManagement() {
  const { t } = useI18n()
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)

  const permissions: Permission[] = [
    {
      id: "view_tasks",
      name: t("language") === "vi" ? "Xem nhiệm vụ" : "View Tasks",
      description: t("language") === "vi" ? "Có thể xem tất cả nhiệm vụ" : "Can view all tasks",
      category: "Tasks",
      icon: <Eye className="h-4 w-4" />
    },
    {
      id: "create_tasks",
      name: t("language") === "vi" ? "Tạo nhiệm vụ" : "Create Tasks",
      description: t("language") === "vi" ? "Có thể tạo nhiệm vụ mới" : "Can create new tasks",
      category: "Tasks",
      icon: <Plus className="h-4 w-4" />
    },
    {
      id: "edit_tasks",
      name: t("language") === "vi" ? "Chỉnh sửa nhiệm vụ" : "Edit Tasks",
      description: t("language") === "vi" ? "Có thể chỉnh sửa nhiệm vụ" : "Can edit tasks",
      category: "Tasks",
      icon: <Edit className="h-4 w-4" />
    },
    {
      id: "delete_tasks",
      name: t("language") === "vi" ? "Xóa nhiệm vụ" : "Delete Tasks",
      description: t("language") === "vi" ? "Có thể xóa nhiệm vụ" : "Can delete tasks",
      category: "Tasks",
      icon: <Trash2 className="h-4 w-4" />
    },
    {
      id: "manage_projects",
      name: t("language") === "vi" ? "Quản lý dự án" : "Manage Projects",
      description: t("language") === "vi" ? "Có thể quản lý dự án" : "Can manage projects",
      category: "Projects",
      icon: <FileText className="h-4 w-4" />
    },
    {
      id: "view_reports",
      name: t("language") === "vi" ? "Xem báo cáo" : "View Reports",
      description: t("language") === "vi" ? "Có thể xem báo cáo" : "Can view reports",
      category: "Reports",
      icon: <BarChart3 className="h-4 w-4" />
    },
    {
      id: "manage_team",
      name: t("language") === "vi" ? "Quản lý nhóm" : "Manage Team",
      description: t("language") === "vi" ? "Có thể quản lý thành viên nhóm" : "Can manage team members",
      category: "Team",
      icon: <Users className="h-4 w-4" />
    },
    {
      id: "admin_settings",
      name: t("language") === "vi" ? "Cài đặt quản trị" : "Admin Settings",
      description: t("language") === "vi" ? "Có thể truy cập cài đặt quản trị" : "Can access admin settings",
      category: "Admin",
      icon: <Settings className="h-4 w-4" />
    },
    {
      id: "manage_calendar",
      name: t("language") === "vi" ? "Quản lý lịch" : "Manage Calendar",
      description: t("language") === "vi" ? "Có thể quản lý lịch nhóm" : "Can manage team calendar",
      category: "Calendar",
      icon: <Calendar className="h-4 w-4" />
    },
    {
      id: "access_database",
      name: t("language") === "vi" ? "Truy cập dữ liệu" : "Access Database",
      description: t("language") === "vi" ? "Có thể truy cập dữ liệu hệ thống" : "Can access system data",
      category: "Database",
      icon: <Database className="h-4 w-4" />
    }
  ]

  const roles: Role[] = [
    {
      id: "admin",
      name: t("language") === "vi" ? "Quản trị viên" : "Administrator",
      description: t("language") === "vi" ? "Quyền truy cập đầy đủ vào tất cả chức năng" : "Full access to all features",
      type: "system",
      memberCount: 2,
      color: "bg-red-500",
      permissions: {
        view_tasks: true,
        create_tasks: true,
        edit_tasks: true,
        delete_tasks: true,
        manage_projects: true,
        view_reports: true,
        manage_team: true,
        admin_settings: true,
        manage_calendar: true,
        access_database: true
      }
    },
    {
      id: "manager",
      name: t("language") === "vi" ? "Quản lý" : "Manager",
      description: t("language") === "vi" ? "Quản lý nhóm và dự án" : "Manage teams and projects",
      type: "system",
      memberCount: 5,
      color: "bg-blue-500",
      permissions: {
        view_tasks: true,
        create_tasks: true,
        edit_tasks: true,
        delete_tasks: false,
        manage_projects: true,
        view_reports: true,
        manage_team: true,
        admin_settings: false,
        manage_calendar: true,
        access_database: false
      }
    },
    {
      id: "member",
      name: t("language") === "vi" ? "Thành viên" : "Member",
      description: t("language") === "vi" ? "Truy cập cơ bản đến nhiệm vụ và dự án" : "Basic access to tasks and projects",
      type: "system",
      memberCount: 15,
      color: "bg-green-500",
      permissions: {
        view_tasks: true,
        create_tasks: true,
        edit_tasks: true,
        delete_tasks: false,
        manage_projects: false,
        view_reports: false,
        manage_team: false,
        admin_settings: false,
        manage_calendar: false,
        access_database: false
      }
    },
    {
      id: "viewer",
      name: t("language") === "vi" ? "Người xem" : "Viewer",
      description: t("language") === "vi" ? "Chỉ xem, không chỉnh sửa" : "View-only access",
      type: "system",
      memberCount: 8,
      color: "bg-gray-500",
      permissions: {
        view_tasks: true,
        create_tasks: false,
        edit_tasks: false,
        delete_tasks: false,
        manage_projects: false,
        view_reports: false,
        manage_team: false,
        admin_settings: false,
        manage_calendar: false,
        access_database: false
      }
    }
  ]

  const getRoleIcon = (role: Role) => {
    switch (role.id) {
      case "admin":
        return <Crown className="h-4 w-4" />
      case "manager":
        return <Shield className="h-4 w-4" />
      case "member":
        return <Users className="h-4 w-4" />
      default:
        return <UserCog className="h-4 w-4" />
    }
  }

  const groupedPermissions = permissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = []
    }
    acc[permission.category].push(permission)
    return acc
  }, {} as { [key: string]: Permission[] })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            {t("language") === "vi" ? "Quản lý vai trò" : "Role Management"}
          </h2>
          <p className="text-muted-foreground">
            {t("language") === "vi" 
              ? "Tạo và quản lý vai trò với các quyền hạn khác nhau"
              : "Create and manage roles with different permissions"}
          </p>
        </div>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Tạo vai trò" : "Create Role"}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {t("language") === "vi" ? "Tạo vai trò mới" : "Create New Role"}
              </DialogTitle>
              <DialogDescription>
                {t("language") === "vi" 
                  ? "Định nghĩa vai trò mới với các quyền hạn cụ thể"
                  : "Define a new role with specific permissions"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    {t("language") === "vi" ? "Tên vai trò" : "Role Name"}
                  </Label>
                  <Input id="name" placeholder={t("language") === "vi" ? "Nhập tên vai trò" : "Enter role name"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="color">
                    {t("language") === "vi" ? "Màu sắc" : "Color"}
                  </Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder={t("language") === "vi" ? "Chọn màu" : "Select color"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="red">🔴 Red</SelectItem>
                      <SelectItem value="blue">🔵 Blue</SelectItem>
                      <SelectItem value="green">🟢 Green</SelectItem>
                      <SelectItem value="purple">🟣 Purple</SelectItem>
                      <SelectItem value="orange">🟠 Orange</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">
                  {t("language") === "vi" ? "Mô tả" : "Description"}
                </Label>
                <Textarea 
                  id="description" 
                  placeholder={t("language") === "vi" ? "Mô tả vai trò này..." : "Describe this role..."} 
                />
              </div>

              {/* Permissions */}
              <div className="space-y-4">
                <h4 className="font-medium">
                  {t("language") === "vi" ? "Quyền hạn" : "Permissions"}
                </h4>
                {Object.entries(groupedPermissions).map(([category, perms]) => (
                  <div key={category} className="space-y-2">
                    <h5 className="text-sm font-medium text-muted-foreground">{category}</h5>
                    <div className="grid grid-cols-2 gap-2">
                      {perms.map((permission) => (
                        <div key={permission.id} className="flex items-center space-x-2">
                          <Switch id={permission.id} />
                          <div className="flex items-center gap-2">
                            {permission.icon}
                            <Label htmlFor={permission.id} className="text-sm">
                              {permission.name}
                            </Label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                {t("language") === "vi" ? "Hủy" : "Cancel"}
              </Button>
              <Button onClick={() => setIsCreateDialogOpen(false)}>
                {t("language") === "vi" ? "Tạo vai trò" : "Create Role"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <Card key={role.id} className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-lg ${role.color} flex items-center justify-center text-white`}>
                    {getRoleIcon(role)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{role.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={role.type === "system" ? "default" : "secondary"} className="text-xs">
                        {role.type === "system" 
                          ? (t("language") === "vi" ? "Hệ thống" : "System")
                          : (t("language") === "vi" ? "Tùy chỉnh" : "Custom")
                        }
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {role.memberCount} {t("language") === "vi" ? "thành viên" : "members"}
                      </span>
                    </div>
                  </div>
                </div>
                {role.type === "custom" && (
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{role.description}</p>
              
              {/* Permission Summary */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">
                  {t("language") === "vi" ? "Quyền hạn chính" : "Key Permissions"}
                </h4>
                <div className="flex flex-wrap gap-1">
                  {Object.entries(role.permissions)
                    .filter(([_, hasPermission]) => hasPermission)
                    .slice(0, 4)
                    .map(([permissionId]) => {
                      const permission = permissions.find(p => p.id === permissionId)
                      return permission ? (
                        <Badge key={permissionId} variant="outline" className="text-xs">
                          {permission.icon}
                          <span className="ml-1">{permission.name}</span>
                        </Badge>
                      ) : null
                    })}
                  {Object.values(role.permissions).filter(Boolean).length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{Object.values(role.permissions).filter(Boolean).length - 4}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Role Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <UserCog className="h-5 w-5 text-primary" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Tổng vai trò" : "Total Roles"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{roles.length}</div>
            <p className="text-xs text-muted-foreground">
              {roles.filter(r => r.type === "custom").length} {t("language") === "vi" ? "tùy chỉnh" : "custom"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Tổng thành viên" : "Total Members"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {roles.reduce((sum, role) => sum + role.memberCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              {t("language") === "vi" ? "Trong tất cả vai trò" : "Across all roles"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Quyền hạn" : "Permissions"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{permissions.length}</div>
            <p className="text-xs text-muted-foreground">
              {t("language") === "vi" ? "Quyền có sẵn" : "Available permissions"}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-primary" />
              <CardTitle className="text-sm">
                {t("language") === "vi" ? "Quản trị viên" : "Administrators"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {roles.find(r => r.id === "admin")?.memberCount || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              {t("language") === "vi" ? "Có quyền đầy đủ" : "With full access"}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}