import { RegisterForm } from "@/components/auth/register-form"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LanguageToggle } from "@/components/ui/language-toggle"
import { Zap } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Illustration */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-primary/10 via-primary/5 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="flex flex-col justify-center px-12 relative z-10">
          <div className="max-w-md">
            <h1 className="text-4xl font-bold mb-6 text-balance">
              Start your journey with <span className="text-gradient">WorkOS</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Create your account in just a few steps and join the revolution in work management. No credit card
              required.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-6 text-center">
              {[
                { number: "50K+", label: "Active Users" },
                { number: "99.9%", label: "Uptime" },
                { number: "24/7", label: "Support" },
              ].map((stat, index) => (
                <div key={index}>
                  <div className="text-2xl font-bold text-gradient">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Register Form */}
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
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
