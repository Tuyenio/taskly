"use client"

import { LoginForm } from "@/components/auth/login-form"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { ClientOnly } from "@/components/ui/client-only"
import { useI18n } from "@/components/providers/i18n-provider"
import { Zap } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const { t } = useI18n()
  return (
    <ClientOnly fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    }>
      <div className="min-h-screen flex">
      {/* Left side - Illustration */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-primary/10 via-primary/5 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="flex flex-col justify-center px-12 relative z-10">
          <div className="max-w-md">
            <h1 className="text-4xl font-bold mb-6 text-balance">
              {t("language") === "vi" ? (
                <>Chào mừng đến với tương lai của <span className="text-gradient">quản lý công việc</span></>
              ) : (
                <>Welcome to the future of <span className="text-gradient">work management</span></>
              )}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("language") === "vi" 
                ? "Tham gia hàng nghìn nhóm tin tưởng WorkOS để tối ưu hóa quy trình làm việc và tăng năng suất với thông tin chi tiết được hỗ trợ bởi AI."
                : "Join thousands of teams who trust WorkOS to streamline their workflow and boost productivity with AI-powered insights."}
            </p>

            <div className="mt-12 space-y-6">
              {[
                t("language") === "vi" ? "Ưu tiên nhiệm vụ được hỗ trợ bởi AI" : "AI-powered task prioritization",
                t("language") === "vi" ? "Cộng tác nhóm thời gian thực" : "Real-time team collaboration",
                t("language") === "vi" ? "Phân tích & báo cáo nâng cao" : "Advanced analytics & reporting",
                t("language") === "vi" ? "Bảo mật cấp doanh nghiệp" : "Enterprise-grade security",
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-12">
        <div className="flex justify-between items-center mb-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-gradient">WorkOS</span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>

        <div className="flex justify-center">
          <LoginForm />
        </div>
      </div>
      </div>
    </ClientOnly>
  )
}
