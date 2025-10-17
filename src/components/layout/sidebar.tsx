"use client"
import { useI18n } from "@/components/providers/i18n-provider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Users,
  Calendar,
  BarChart3,
  Settings,
  Zap,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Bell,
  MessageSquare,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { t } = useI18n()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Return null during SSR to prevent hydration mismatch
  if (!mounted) {
    return null
  }

  const navigation = [
    {
      name: t("nav.dashboard"),
      href: "/dashboard",
      icon: LayoutDashboard,
      current: pathname === "/dashboard",
    },
    {
      name: t("nav.tasks"),
      href: "/dashboard/tasks",
      icon: CheckSquare,
      current: pathname.startsWith("/dashboard/tasks"),
      badge: "12",
    },
    {
      name: t("nav.projects"),
      href: "/dashboard/projects",
      icon: FolderKanban,
      current: pathname.startsWith("/dashboard/projects"),
      badge: "3",
    },
    {
      name: t("nav.teams"),
      href: "/dashboard/teams",
      icon: Users,
      current: pathname.startsWith("/dashboard/teams"),
    },
    {
      name: t("nav.calendar"),
      href: "/dashboard/calendar",
      icon: Calendar,
      current: pathname.startsWith("/dashboard/calendar"),
    },
    {
      name: t("nav.reports"),
      href: "/dashboard/reports",
      icon: BarChart3,
      current: pathname.startsWith("/dashboard/reports"),
    },
  ]

  const secondaryNavigation = [
    {
      name: t("nav.settings"),
      href: "/dashboard/settings",
      icon: Settings,
      current: pathname.startsWith("/dashboard/settings"),
    },
  ]

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-gradient">WorkOS</span>
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={onToggle} className="h-8 w-8">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Quick Actions */}
      {!collapsed && (
        <div className="p-4 space-y-2">
          <Button className="w-full justify-start" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            {t("tasks.new_task")}
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1 justify-start bg-transparent">
              <Search className="h-4 w-4 mr-2" />
              {t("common.search")}
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-4 py-2 space-y-1">
        {navigation.map((item) => (
          <Link key={item.name} href={item.href}>
            <Button
              variant={item.current ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start h-10 transition-all duration-200",
                collapsed ? "px-2" : "px-3",
                item.current && "bg-sidebar-accent text-sidebar-accent-foreground font-medium",
              )}
            >
              <item.icon className={cn("h-4 w-4", collapsed ? "" : "mr-3")} />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">{item.name}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="ml-auto h-5 px-2 text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </Button>
          </Link>
        ))}

        <Separator className="my-4" />

        {secondaryNavigation.map((item) => (
          <Link key={item.name} href={item.href}>
            <Button
              variant={item.current ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start h-10 transition-all duration-200",
                collapsed ? "px-2" : "px-3",
                item.current && "bg-sidebar-accent text-sidebar-accent-foreground font-medium",
              )}
            >
              <item.icon className={cn("h-4 w-4", collapsed ? "" : "mr-3")} />
              {!collapsed && <span className="flex-1 text-left">{item.name}</span>}
            </Button>
          </Link>
        ))}
      </nav>

      {/* AI Assistant Quick Access */}
      {!collapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <Button variant="outline" className="w-full justify-start bg-transparent">
            <MessageSquare className="h-4 w-4 mr-2" />
            {t("ai.assistant")}
            <Badge variant="secondary" className="ml-auto">
              AI
            </Badge>
          </Button>
        </div>
      )}
    </div>
  )
}
