import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { FolderKanban, Plus, Calendar, Users, TrendingUp } from "lucide-react"

export default function ProjectsPage() {
  const projects = [
    {
      id: "1",
      name: "Website Redesign",
      description: "Complete overhaul of the company website with modern design and improved UX",
      progress: 75,
      status: "on-track",
      dueDate: "2024-12-15",
      team: [
        { name: "Sarah Wilson", avatar: "/sarah-wilson-portrait.png", initials: "SW" },
        { name: "Mike Chen", avatar: "/mike-chen.jpg", initials: "MC" },
        { name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED" },
      ],
      tasks: { total: 24, completed: 18 },
    },
    {
      id: "2",
      name: "Mobile App Development",
      description: "Native mobile application for iOS and Android platforms",
      progress: 45,
      status: "on-track",
      dueDate: "2024-01-30",
      team: [
        { name: "Mike Chen", avatar: "/mike-chen.jpg", initials: "MC" },
        { name: "John Doe", avatar: "/generic-person.png", initials: "JD" },
      ],
      tasks: { total: 32, completed: 14 },
    },
    {
      id: "3",
      name: "Marketing Campaign Q4",
      description: "End-of-year marketing campaign across all channels",
      progress: 90,
      status: "ahead",
      dueDate: "2024-12-01",
      team: [
        { name: "Emily Davis", avatar: "/emily-davis.jpg", initials: "ED" },
        { name: "Sarah Wilson", avatar: "/sarah-wilson-portrait.png", initials: "SW" },
      ],
      tasks: { total: 16, completed: 14 },
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ahead":
        return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
      case "behind":
        return "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
      default:
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Projects</h1>
            <p className="text-muted-foreground">Manage and track your project progress</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="glass-card hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FolderKanban className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      <Badge className={getStatusColor(project.status)}>
                        {project.status === "ahead" ? "Ahead" : project.status === "behind" ? "Behind" : "On Track"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{new Date(project.dueDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {project.tasks.completed}/{project.tasks.total} tasks
                    </span>
                  </div>
                </div>

                {/* Team */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Team</span>
                  </div>
                  <div className="flex -space-x-2">
                    {project.team.map((member, index) => (
                      <Avatar key={index} className="h-6 w-6 border-2 border-background">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                        <AvatarFallback className="text-xs">{member.initials}</AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
