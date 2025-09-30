"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { useI18n } from "@/components/providers/i18n-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react"
import Link from "next/link"

export function LoginForm() {
  const { t } = useI18n()
  const { login } = useAuth()
  const { toast } = useToast()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.email || !formData.password) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Thông tin thiếu" : "Missing information",
        description: t("language") === "vi" ? "Vui lòng điền email và mật khẩu." : "Please enter email and password.",
      })
      return
    }

    setIsLoading(true)

    try {
      const success = await login(formData.email, formData.password)
      
      if (success) {
        toast({
          title: t("language") === "vi" ? "Đăng nhập thành công!" : "Login successful!",
          description: t("language") === "vi" ? "Đang chuyển hướng đến dashboard..." : "Redirecting to dashboard...",
        })
        // Redirect to dashboard on successful login
        router.push("/dashboard")
      } else {
        toast({
          variant: "destructive",
          title: t("language") === "vi" ? "Đăng nhập thất bại" : "Login failed",
          description: t("language") === "vi" ? "Email hoặc mật khẩu không đúng." : "Invalid credentials. Please try again.",
        })
      }
    } catch (error) {
      console.error("Login error:", error)
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi hệ thống" : "System error",
        description: t("language") === "vi" ? "Đã xảy ra lỗi. Vui lòng thử lại." : "An error occurred. Please try again.",
      })
    }

    setIsLoading(false)
  }

  return (
    <Card className="w-full max-w-md glass-card">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">{t("auth.login")}</CardTitle>
        <CardDescription>
          {t("language") === "vi" ? "Đăng nhập vào tài khoản WorkOS của bạn" : "Sign in to your WorkOS account"}
        </CardDescription>
      </CardHeader>
      <CardContent>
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
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t("auth.password")}</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                className="pl-10 pr-10"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={formData.rememberMe}
                onCheckedChange={(checked) => setFormData({ ...formData, rememberMe: checked as boolean })}
              />
              <Label htmlFor="remember" className="text-sm">
                {t("language") === "vi" ? "Ghi nhớ đăng nhập" : "Remember me"}
              </Label>
            </div>
            <Link href="/auth/forgot-password" className="text-sm text-primary hover:underline">
              {t("auth.forgot_password")}
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("auth.login")}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            {t("language") === "vi" ? "Chưa có tài khoản?" : "Don't have an account?"}{" "}
            <Link href="/auth/register" className="text-primary hover:underline">
              {t("auth.register")}
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
