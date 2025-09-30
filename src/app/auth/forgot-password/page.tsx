"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { Mail, ArrowLeft, CheckCircle, Loader2, Zap } from "lucide-react"
import Link from "next/link"

export default function ForgotPasswordPage() {
  const { t } = useI18n()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setIsSuccess(true)
      toast({
        title: t("language") === "vi" ? "Email đã được gửi!" : "Email sent!",
        description: t("language") === "vi" ? "Kiểm tra hộp thư để nhận hướng dẫn đặt lại mật khẩu." : "Check your inbox for password reset instructions.",
      })
    } catch (error) {
      console.error("Forgot password error:", error)
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi gửi email" : "Email send error",
        description: t("language") === "vi" ? "Không thể gửi email. Vui lòng thử lại." : "Failed to send email. Please try again.",
      })
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-12">
      <div className="flex justify-between items-center mb-8 max-w-md mx-auto w-full">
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
        <Card className="w-full max-w-md glass-card">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">
              {isSuccess
                ? t("language") === "vi"
                  ? "Kiểm tra email"
                  : "Check your email"
                : t("language") === "vi"
                  ? "Quên mật khẩu"
                  : "Forgot password"}
            </CardTitle>
            <CardDescription>
              {isSuccess
                ? t("language") === "vi"
                  ? "Chúng tôi đã gửi hướng dẫn đặt lại mật khẩu đến email của bạn"
                  : "We've sent password reset instructions to your email"
                : t("language") === "vi"
                  ? "Nhập email để nhận hướng dẫn đặt lại mật khẩu"
                  : "Enter your email to receive reset instructions"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isSuccess ? (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <p className="text-sm text-muted-foreground">
                  {t("language") === "vi"
                    ? "Nếu không thấy email, hãy kiểm tra thư mục spam"
                    : "If you don't see the email, check your spam folder"}
                </p>
                <Button asChild className="w-full">
                  <Link href="/auth/login">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    {t("language") === "vi" ? "Quay lại đăng nhập" : "Back to login"}
                  </Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t("auth.email")}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@company.com"
                      className="pl-10"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {t("language") === "vi" ? "Gửi hướng dẫn" : "Send instructions"}
                </Button>

                <Button asChild variant="ghost" className="w-full">
                  <Link href="/auth/login">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    {t("language") === "vi" ? "Quay lại đăng nhập" : "Back to login"}
                  </Link>
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
