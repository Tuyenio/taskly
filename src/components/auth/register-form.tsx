"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useI18n } from "@/components/providers/i18n-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Mail, Lock, User, Building, Loader2, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export function RegisterForm() {
  const { t } = useI18n()
  const { login } = useAuth()
  const { toast } = useToast()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    workspaceType: "",
    companyName: "",
    teamSize: "",
  })

  const handleNext = () => {
    // Validate current step before proceeding
    if (currentStep === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
        toast({
          variant: "destructive",
          title: t("language") === "vi" ? "Thông tin thiếu" : "Missing information",
          description: t("language") === "vi" ? "Vui lòng điền đầy đủ thông tin." : "Please fill in all required fields.",
        })
        return
      }
      if (formData.password.length < 8) {
        toast({
          variant: "destructive",
          title: t("language") === "vi" ? "Mật khẩu yếu" : "Weak password",
          description: t("language") === "vi" ? "Mật khẩu phải có ít nhất 8 ký tự." : "Password must be at least 8 characters long.",
        })
        return
      }
    }
    
    if (currentStep === 2) {
      if (!formData.workspaceType) {
        toast({
          variant: "destructive",
          title: t("language") === "vi" ? "Chưa chọn loại workspace" : "Workspace type not selected",
          description: t("language") === "vi" ? "Vui lòng chọn loại workspace." : "Please select a workspace type.",
        })
        return
      }
      if (formData.workspaceType !== "personal" && !formData.companyName) {
        toast({
          variant: "destructive",
          title: t("language") === "vi" ? "Thiếu thông tin công ty" : "Missing company information",
          description: t("language") === "vi" ? "Vui lòng nhập tên công ty." : "Please enter company name.",
        })
        return
      }
    }
    
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate registration API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Auto-login after successful registration
      const success = await login(formData.email, formData.password)
      
      if (success) {
        // Show success step briefly then redirect
        setCurrentStep(4)
        toast({
          title: t("language") === "vi" ? "Đăng ký thành công!" : "Registration successful!",
          description: t("language") === "vi" ? "Đang chuyển hướng đến dashboard..." : "Redirecting to dashboard...",
        })
        setTimeout(() => {
          router.push("/dashboard")
        }, 2000)
      } else {
        setCurrentStep(4)
        toast({
          variant: "destructive",
          title: t("language") === "vi" ? "Lỗi đăng nhập" : "Login error",
          description: t("language") === "vi" ? "Đăng ký thành công nhưng đăng nhập thất bại. Vui lòng đăng nhập thủ công." : "Registration successful but login failed. Please log in manually.",
        })
      }
    } catch (error) {
      console.error("Registration error:", error)
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi đăng ký" : "Registration error",
        description: t("language") === "vi" ? "Đã xảy ra lỗi trong quá trình đăng ký. Vui lòng thử lại." : "An error occurred during registration. Please try again.",
      })
    }

    setIsLoading(false)
  }

  const getPasswordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return strength
  }

  const passwordStrength = getPasswordStrength(formData.password)

  return (
    <Card className="w-full max-w-md glass-card">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {step < currentStep ? <CheckCircle className="h-4 w-4" /> : step}
              </div>
              {step < 3 && <div className={`w-12 h-0.5 mx-2 ${step < currentStep ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>
        <CardTitle className="text-2xl font-bold">{t("auth.register")}</CardTitle>
        <CardDescription>
          {currentStep === 4
            ? t("language") === "vi"
              ? "Tài khoản đã được tạo thành công!"
              : "Account created successfully!"
            : t("language") === "vi"
              ? `Bước ${currentStep}/3: ${
                  currentStep === 1 ? "Thông tin cá nhân" : currentStep === 2 ? "Thông tin công ty" : "Xác nhận"
                }`
              : `Step ${currentStep}/3: ${
                  currentStep === 1 ? "Personal Info" : currentStep === 2 ? "Company Info" : "Confirmation"
                }`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {currentStep === 4 ? (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-muted-foreground">
              {t("language") === "vi"
                ? "Chúng tôi đã gửi email xác nhận đến địa chỉ của bạn."
                : "We've sent a confirmation email to your address."}
            </p>
            <Button asChild className="w-full">
              <Link href="/auth/login">{t("language") === "vi" ? "Đi đến đăng nhập" : "Go to Login"}</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {currentStep === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">{t("language") === "vi" ? "Tên" : "First Name"}</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="firstName"
                        className="pl-10"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">{t("language") === "vi" ? "Họ" : "Last Name"}</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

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
                  {formData.password && (
                    <div className="flex gap-1 mt-2">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded ${
                            level <= passwordStrength
                              ? level <= 2
                                ? "bg-red-500"
                                : level === 3
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                              : "bg-muted"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <div className="space-y-2">
                  <Label>{t("language") === "vi" ? "Loại workspace" : "Workspace Type"}</Label>
                  <Select
                    value={formData.workspaceType}
                    onValueChange={(value) => setFormData({ ...formData, workspaceType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={t("language") === "vi" ? "Chọn loại workspace" : "Select workspace type"}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="personal">{t("language") === "vi" ? "Cá nhân" : "Personal"}</SelectItem>
                      <SelectItem value="team">{t("language") === "vi" ? "Nhóm" : "Team"}</SelectItem>
                      <SelectItem value="company">{t("language") === "vi" ? "Công ty" : "Company"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.workspaceType !== "personal" && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="companyName">{t("language") === "vi" ? "Tên công ty" : "Company Name"}</Label>
                      <div className="relative">
                        <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="companyName"
                          className="pl-10"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>{t("language") === "vi" ? "Quy mô nhóm" : "Team Size"}</Label>
                      <Select
                        value={formData.teamSize}
                        onValueChange={(value) => setFormData({ ...formData, teamSize: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={t("language") === "vi" ? "Chọn quy mô" : "Select team size"} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-10">1-10</SelectItem>
                          <SelectItem value="11-50">11-50</SelectItem>
                          <SelectItem value="51-200">51-200</SelectItem>
                          <SelectItem value="200+">200+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}
              </>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <h3 className="font-medium">
                    {t("language") === "vi" ? "Xác nhận thông tin" : "Confirm Information"}
                  </h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>
                      <strong>{t("language") === "vi" ? "Tên:" : "Name:"}</strong> {formData.firstName}{" "}
                      {formData.lastName}
                    </p>
                    <p>
                      <strong>Email:</strong> {formData.email}
                    </p>
                    <p>
                      <strong>{t("language") === "vi" ? "Loại workspace:" : "Workspace:"}</strong>{" "}
                      {formData.workspaceType}
                    </p>
                    {formData.companyName && (
                      <p>
                        <strong>{t("language") === "vi" ? "Công ty:" : "Company:"}</strong> {formData.companyName}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              {currentStep > 1 && (
                <Button type="button" variant="outline" onClick={handleBack} className="flex-1 bg-transparent">
                  {t("language") === "vi" ? "Quay lại" : "Back"}
                </Button>
              )}

              {currentStep < 3 ? (
                <Button type="button" onClick={handleNext} className="flex-1">
                  {t("language") === "vi" ? "Tiếp tục" : "Next"}
                </Button>
              ) : (
                <Button type="submit" className="flex-1" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {t("language") === "vi" ? "Tạo tài khoản" : "Create Account"}
                </Button>
              )}
            </div>

            {currentStep === 1 && (
              <div className="text-center text-sm text-muted-foreground">
                {t("language") === "vi" ? "Đã có tài khoản?" : "Already have an account?"}{" "}
                <Link href="/auth/login" className="text-primary hover:underline">
                  {t("auth.login")}
                </Link>
              </div>
            )}
          </form>
        )}
      </CardContent>
    </Card>
  )
}
