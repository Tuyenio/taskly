"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useI18n } from "@/components/providers/i18n-provider"
import { UserPlus, Search, Filter, MoreHorizontal, Mail, Calendar, Activity } from "lucide-react"

interface TeamMember {
  id: string
  name: string
  email: string
  avatar: string
  initials: string
  role: string
  department: string
  joinDate: string
  lastActive: string
  status: "active" | "inactive" | "pending"
  tasksCompleted: number
  currentTasks: number
}

export function MemberManagement() {
  const { t } = useI18n()
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")

  const members: TeamMember[] = [
    {
      id: "1",
      name: "Sarah Wilson",
      email: "sarah@company.com",
      avatar: "/sarah-wilson-portrait.png",
      initials: "SW",
      role: "Lead Designer",
      department: "Design",
      joinDate: "2024-01-15",
      lastActive: "2 minutes ago",
      status: "active",
      tasksCompleted: 45,
      currentTasks: 8,
    },
    {
      id: "2",
      name: "Mike Chen",
      email: "mike@company.com",
      avatar: "/mike-chen.jpg",
      initials: "MC",
      role: "Lead Developer",
      department: "Engineering",
      joinDate: "2023-11-20",
      lastActive: "1 hour ago",
      status: "active",
      tasksCompleted: 78,
      currentTasks: 12,
    },
    {
      id: "3",
      name: "Emily Davis",
      email: "emily@company.com",
      avatar: "/emily-davis.jpg",
      initials: "ED",
      role: "Marketing Manager",
      department: "Marketing",
      joinDate: "2024-02-10",
      lastActive: "5 hours ago",
      status: "active",
      tasksCompleted: 32,
      currentTasks: 6,
    },
    {
      id: "4",
      name: "John Doe",
      email: "john@company.com",
      avatar: "/generic-person.png",
      initials: "JD",
      role: "Backend Developer",
      department: "Engineering",
      joinDate: "2024-03-01",
      lastActive: "1 day ago",
      status: "inactive",
      tasksCompleted: 23,
      currentTasks: 4,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
      case "inactive":
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
    }
  }

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesRole = roleFilter === "all" || member.role.toLowerCase().includes(roleFilter.toLowerCase())
    const matchesDepartment = departmentFilter === "all" || member.department === departmentFilter

    return matchesSearch && matchesRole && matchesDepartment
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{t("language") === "vi" ? "Quản lý thành viên" : "Member Management"}</h2>
          <p className="text-muted-foreground">
            {t("language") === "vi" ? "Quản lý thành viên và vai trò trong tổ chức" : "Manage team members and roles"}
          </p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4 mr-2" />
          {t("language") === "vi" ? "Mời thành viên" : "Invite Member"}
        </Button>
      </div>

      {/* Filters */}
      <Card className="glass-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t("common.search")}
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder={t("language") === "vi" ? "Lọc theo vai trò" : "Filter by role"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("language") === "vi" ? "Tất cả vai trò" : "All roles"}</SelectItem>
                <SelectItem value="lead">Lead</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
                <SelectItem value="designer">Designer</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
              </SelectContent>
            </Select>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder={t("language") === "vi" ? "Lọc theo phòng ban" : "Filter by department"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("language") === "vi" ? "Tất cả phòng ban" : "All departments"}</SelectItem>
                <SelectItem value="Engineering">Engineering</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
                <SelectItem value="Sales">Sales</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Members List */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            {t("language") === "vi" ? "Thành viên nhóm" : "Team Members"} ({filteredMembers.length})
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Xuất danh sách" : "Export List"}
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                    <AvatarFallback>{member.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{member.name}</h4>
                      <Badge className={getStatusColor(member.status)}>
                        {member.status === "active"
                          ? t("language") === "vi"
                            ? "Hoạt động"
                            : "Active"
                          : member.status === "inactive"
                            ? t("language") === "vi"
                              ? "Không hoạt động"
                              : "Inactive"
                            : t("language") === "vi"
                              ? "Chờ xác nhận"
                              : "Pending"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {member.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {t("language") === "vi" ? "Tham gia" : "Joined"}{" "}
                        {new Date(member.joinDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Activity className="h-3 w-3" />
                        {member.lastActive}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm mt-1">
                      <span className="font-medium">{member.role}</span>
                      <Badge variant="secondary">{member.department}</Badge>
                      <span className="text-muted-foreground">
                        {member.tasksCompleted} {t("language") === "vi" ? "hoàn thành" : "completed"} •{" "}
                        {member.currentTasks} {t("language") === "vi" ? "đang làm" : "active"}
                      </span>
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="glass">
                    <DropdownMenuItem>{t("language") === "vi" ? "Xem hồ sơ" : "View Profile"}</DropdownMenuItem>
                    <DropdownMenuItem>{t("language") === "vi" ? "Chỉnh sửa vai trò" : "Edit Role"}</DropdownMenuItem>
                    <DropdownMenuItem>{t("language") === "vi" ? "Gán công việc" : "Assign Tasks"}</DropdownMenuItem>
                    <DropdownMenuItem>{t("language") === "vi" ? "Gửi tin nhắn" : "Send Message"}</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      {t("language") === "vi" ? "Xóa khỏi nhóm" : "Remove from Team"}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <UserPlus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                {t("language") === "vi" ? "Không tìm thấy thành viên" : "No members found"}
              </h3>
              <p className="text-muted-foreground">
                {t("language") === "vi"
                  ? "Thử thay đổi bộ lọc hoặc mời thành viên mới"
                  : "Try adjusting your filters or invite new members"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
