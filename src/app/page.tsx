"use client"

import { useI18n } from "@/components/providers/i18n-provider"
import { ClientOnly } from "@/components/ui/client-only"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, CheckSquare, Users, Zap, ArrowRight, Sparkles, Target, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const { t } = useI18n()

  return (
    <ClientOnly fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    }>
      <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass border-b sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-gradient">WorkOS</h1>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LanguageToggle />
              <Button asChild variant="ghost" className="ml-4">
                <Link href="/auth/login">
                  {t("language") === "vi" ? "Đăng nhập" : "Sign in"}
                </Link>
              </Button>
              <Button asChild>
                <Link href="/auth/register">
                  {t("language") === "vi" ? "Bắt đầu" : "Get Started"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-6 px-4 py-2">
            <Sparkles className="h-4 w-4 mr-2" />
            {t("language") === "vi" ? "Được hỗ trợ bởi AI" : "Powered by AI"}
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            {t("language") === "vi" ? (
              <>Nền tảng hoàn chỉnh để <span className="text-gradient">quản lý công việc</span></>
            ) : (
              <>The complete platform to <span className="text-gradient">manage work</span></>
            )}
          </h1>

          <p className="text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto leading-relaxed">
            {t("language") === "vi" 
              ? "Bộ công cụ của nhóm bạn để ngừng cấu hình và bắt đầu đổi mới. Xây dựng, triển khai và mở rộng các trải nghiệm làm việc tốt nhất một cách an toàn với AI."
              : "Your team's toolkit to stop configuring and start innovating. Securely build, deploy, and scale the best work experiences with AI."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link href="/auth/register">
                {t("language") === "vi" ? "Bắt đầu" : "Get started"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              {t("language") === "vi" ? "Xem demo" : "Watch demo"}
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-24">
          {[
            { 
              metric: "20 days", 
              description: t("language") === "vi" ? "tiết kiệm trong build hàng ngày" : "saved on daily builds", 
              company: "NETFLIX" 
            },
            { 
              metric: "98%", 
              description: t("language") === "vi" ? "nhanh hơn ra thị trường" : "faster time to market", 
              company: "TRIPADVISOR" 
            },
            { 
              metric: "300%", 
              description: t("language") === "vi" ? "tăng năng suất" : "increase in productivity", 
              company: "BOX" 
            },
            { 
              metric: "6x", 
              description: t("language") === "vi" ? "nhanh hơn để build + deploy" : "faster to build + deploy", 
              company: "EBAY" 
            },
          ].map((stat, index) => (
            <Card key={index} className="glass-card text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-gradient mb-2">{stat.metric}</div>
                <div className="text-sm text-muted-foreground mb-4">{stat.description}</div>
                <div className="text-xs font-mono text-muted-foreground">{stat.company}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <Badge variant="outline" className="mb-4">
              <Target className="h-4 w-4 mr-2" />
              {t("language") === "vi" ? "Cộng tác" : "Collaboration"}
            </Badge>
            <h2 className="text-4xl font-bold mb-6">
              {t("language") === "vi" ? "Lặp lại nhanh hơn. Đổi mới nhiều hơn." : "Faster iteration. More innovation."}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {t("language") === "vi" 
                ? "Nền tảng cho tiến bộ nhanh chóng. Hãy để nhóm của bạn tập trung vào việc phát triển tính năng thay vì quản lý cơ sở hạ tầng với CI/CD tự động, kiểm thử tích hợp và cộng tác tích hợp."
                : "The platform for rapid progress. Let your team focus on shipping features instead of managing infrastructure with automated CI/CD, built-in testing, and integrated collaboration."}
            </p>
          </div>

          <div className="space-y-4">
            <Card className="glass-card p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <CheckSquare className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">
                    {t("language") === "vi" ? "Quản lý nhiệm vụ thông minh" : "Smart Task Management"}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t("language") === "vi" ? "Ưu tiên và lập lịch nhiệm vụ được hỗ trợ bởi AI" : "AI-powered task prioritization and scheduling"}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">
                    {t("language") === "vi" ? "Cộng tác nhóm" : "Team Collaboration"}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t("language") === "vi" ? "Cộng tác thời gian thực với quyền hạn nâng cao" : "Real-time collaboration with advanced permissions"}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">
                    {t("language") === "vi" ? "Phân tích nâng cao" : "Advanced Analytics"}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t("language") === "vi" ? "Thông tin chi tiết và báo cáo để tối ưu hóa năng suất" : "Insights and reports to optimize productivity"}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            {t("language") === "vi" ? (
              <>Làm cho làm việc nhóm trở nên liền mạch.{" "}
              <span className="text-muted-foreground">
                Công cụ cho nhóm và các bên liên quan chia sẻ phản hồi và lặp lại nhanh hơn.
              </span></>
            ) : (
              <>Make teamwork seamless.{" "}
              <span className="text-muted-foreground">
                Tools for your team and stakeholders to share feedback and iterate faster.
              </span></>
            )}
          </h2>

          <Card className="glass-card max-w-2xl mx-auto mt-12 p-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold">
                  {t("language") === "vi" ? "Sẵn sàng bắt đầu?" : "Ready to get started?"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t("language") === "vi" ? "Tham gia hàng nghìn nhóm đã sử dụng WorkOS" : "Join thousands of teams already using WorkOS"}
                </p>
              </div>
            </div>

            <Button asChild size="lg" className="w-full">
              <Link href="/dashboard">
                {t("language") === "vi" ? "Bắt đầu dùng thử miễn phí" : "Start your free trial"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </Card>
        </div>
      </section>
      </div>
    </ClientOnly>
  )
}
