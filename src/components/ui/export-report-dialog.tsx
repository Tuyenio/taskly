"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { 
  Download, 
  FileText, 
  BarChart3, 
  Calendar, 
  Users, 
  Target,
  CheckCircle2,
  FileSpreadsheet,
  FileImage,
  Zap,
  Settings,
  Eye,
  Clock,
  Globe,
  Shield,
  Palette,
  Filter,
  Mail,
  Link,
  Printer,
  Archive,
  Cloud,
  HardDrive,
  Share,
  Lock,
  Unlock,
  Star,
  TrendingUp,
  Activity,
  PieChart
} from "lucide-react"

interface ExportReportDialogProps {
  open: boolean
  onClose: () => void
}

export function ExportReportDialog({ open, onClose }: ExportReportDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState("")

  // Reset states when dialog closes
  const handleClose = () => {
    setExportProgress(0)
    setCurrentStep("")
    setIsLoading(false)
    onClose()
  }
  const [exportConfig, setExportConfig] = useState({
    // Basic settings
    format: "pdf",
    dateRange: "last-30-days",
    customDateFrom: "",
    customDateTo: "",
    
    // Content sections
    sections: {
      overview: true,
      tasks: true,
      projects: true,
      team: true,
      analytics: true,
      timeTracking: false,
      financial: false,
      performance: true
    },
    
    // Advanced settings
    includeCharts: true,
    includeImages: true,
    includeTables: true,
    includeComments: false,
    
    // Customization
    title: "Dashboard Report",
    description: "",
    logo: true,
    watermark: false,
    theme: "light",
    template: "standard",
    
    // Output settings
    quality: "high",
    compression: false,
    password: "",
    permissions: {
      print: true,
      copy: true,
      edit: false
    },
    
    // Delivery
    delivery: "download",
    email: "",
    cloudStorage: "none",
    autoSchedule: false,
    scheduleFrequency: "weekly"
  })

  const handleSectionChange = (section: string, checked: boolean) => {
    setExportConfig({
      ...exportConfig,
      sections: {
        ...exportConfig.sections,
        [section]: checked
      }
    })
  }

  const handleExport = async () => {
    setIsLoading(true)
    setExportProgress(0)
    
    const steps = [
      t("language") === "vi" ? "Đang thu thập dữ liệu..." : "Collecting data...",
      t("language") === "vi" ? "Đang tạo biểu đồ..." : "Generating charts...",
      t("language") === "vi" ? "Đang định dạng nội dung..." : "Formatting content...",
      t("language") === "vi" ? "Đang tối ưu hóa..." : "Optimizing...",
      t("language") === "vi" ? "Đang hoàn thiện..." : "Finalizing..."
    ]
    
    // Simulate detailed export process
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(steps[i])
      setExportProgress((i + 1) * 20)
      await new Promise(resolve => setTimeout(resolve, 800))
    }
    
    const sectionsCount = Object.values(exportConfig.sections).filter(Boolean).length
    const formatName = exportConfig.format.toUpperCase()
    
    // Simulate final processing
    setCurrentStep(t("language") === "vi" ? "Đang lưu file..." : "Saving file...")
    setExportProgress(100)
    await new Promise(resolve => setTimeout(resolve, 500))
    
    if (exportConfig.delivery === "email" && exportConfig.email) {
      toast({
        title: t("language") === "vi" ? "Báo cáo đã được gửi" : "Report Sent",
        description: t("language") === "vi" 
          ? `Báo cáo ${formatName} đã được gửi đến ${exportConfig.email}`
          : `${formatName} report has been sent to ${exportConfig.email}`
      })
    } else {
      toast({
        title: t("language") === "vi" ? "Báo cáo đã được xuất" : "Report Exported",
        description: t("language") === "vi" 
          ? `Báo cáo ${formatName} với ${sectionsCount} phần đã được tạo thành công`
          : `${formatName} report with ${sectionsCount} sections has been generated successfully`
      })
    }
    
    setIsLoading(false)
    
    // Keep progress at 100% to show success state
    // Reset when dialog is closed
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "pdf":
        return <FileText className="h-4 w-4" />
      case "excel":
        return <FileSpreadsheet className="h-4 w-4" />
      case "image":
        return <FileImage className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Xuất báo cáo Dashboard" : "Export Dashboard Report"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Tùy chỉnh và xuất báo cáo chi tiết về hoạt động dashboard của bạn"
              : "Customize and export detailed reports about your dashboard activity"}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">{t("language") === "vi" ? "Cơ bản" : "Basic"}</TabsTrigger>
            <TabsTrigger value="content">{t("language") === "vi" ? "Nội dung" : "Content"}</TabsTrigger>
            <TabsTrigger value="design">{t("language") === "vi" ? "Thiết kế" : "Design"}</TabsTrigger>
            <TabsTrigger value="delivery">{t("language") === "vi" ? "Gửi đi" : "Delivery"}</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-6">
            {/* Format Selection */}
            <div className="space-y-3">
              <Label className="text-base font-medium">
                {t("language") === "vi" ? "Định dạng xuất" : "Export Format"}
              </Label>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { value: "pdf", label: "PDF", icon: FileText, description: t("language") === "vi" ? "Tài liệu PDF" : "PDF Document", color: "text-red-600" },
                  { value: "excel", label: "Excel", icon: FileSpreadsheet, description: t("language") === "vi" ? "Bảng tính Excel" : "Excel Spreadsheet", color: "text-green-600" },
                  { value: "word", label: "Word", icon: FileText, description: t("language") === "vi" ? "Tài liệu Word" : "Word Document", color: "text-blue-600" },
                  { value: "image", label: "PNG", icon: FileImage, description: t("language") === "vi" ? "Hình ảnh PNG" : "PNG Image", color: "text-purple-600" }
                ].map((format) => (
                  <Card 
                    key={format.value}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      exportConfig.format === format.value 
                        ? "ring-2 ring-primary bg-primary/5" 
                        : "hover:bg-accent/50"
                    }`}
                    onClick={() => setExportConfig({...exportConfig, format: format.value})}
                  >
                    <CardContent className="p-4 text-center">
                      <format.icon className={`h-8 w-8 mx-auto mb-2 ${format.color}`} />
                      <div className="font-medium text-sm">{format.label}</div>
                      <div className="text-xs text-muted-foreground">{format.description}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Date Range */}
            <div className="space-y-4">
              <Label className="text-base font-medium">
                <Calendar className="h-4 w-4 inline mr-1" />
                {t("language") === "vi" ? "Khoảng thời gian" : "Date Range"}
              </Label>
              <Select value={exportConfig.dateRange} onValueChange={(value) => setExportConfig({...exportConfig, dateRange: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">{t("language") === "vi" ? "Hôm nay" : "Today"}</SelectItem>
                  <SelectItem value="yesterday">{t("language") === "vi" ? "Hôm qua" : "Yesterday"}</SelectItem>
                  <SelectItem value="last-7-days">{t("language") === "vi" ? "7 ngày qua" : "Last 7 days"}</SelectItem>
                  <SelectItem value="last-30-days">{t("language") === "vi" ? "30 ngày qua" : "Last 30 days"}</SelectItem>
                  <SelectItem value="last-3-months">{t("language") === "vi" ? "3 tháng qua" : "Last 3 months"}</SelectItem>
                  <SelectItem value="last-6-months">{t("language") === "vi" ? "6 tháng qua" : "Last 6 months"}</SelectItem>
                  <SelectItem value="last-year">{t("language") === "vi" ? "Năm qua" : "Last year"}</SelectItem>
                  <SelectItem value="custom">{t("language") === "vi" ? "Tùy chỉnh" : "Custom Range"}</SelectItem>
                </SelectContent>
              </Select>
              
              {exportConfig.dateRange === "custom" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">{t("language") === "vi" ? "Từ ngày" : "From Date"}</Label>
                    <Input 
                      type="date" 
                      value={exportConfig.customDateFrom}
                      onChange={(e) => setExportConfig({...exportConfig, customDateFrom: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label className="text-sm">{t("language") === "vi" ? "Đến ngày" : "To Date"}</Label>
                    <Input 
                      type="date" 
                      value={exportConfig.customDateTo}
                      onChange={(e) => setExportConfig({...exportConfig, customDateTo: e.target.value})}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Quality Settings */}
            <div className="space-y-3">
              <Label className="text-base font-medium">
                <Settings className="h-4 w-4 inline mr-1" />
                {t("language") === "vi" ? "Chất lượng và nén" : "Quality & Compression"}
              </Label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm">{t("language") === "vi" ? "Chất lượng" : "Quality"}</Label>
                  <Select value={exportConfig.quality} onValueChange={(value) => setExportConfig({...exportConfig, quality: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">{t("language") === "vi" ? "Thấp (nhanh)" : "Low (Fast)"}</SelectItem>
                      <SelectItem value="medium">{t("language") === "vi" ? "Trung bình" : "Medium"}</SelectItem>
                      <SelectItem value="high">{t("language") === "vi" ? "Cao (chậm)" : "High (Slow)"}</SelectItem>
                      <SelectItem value="ultra">{t("language") === "vi" ? "Siêu cao" : "Ultra High"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{t("language") === "vi" ? "Nén file" : "Compress File"}</Label>
                  <Switch 
                    checked={exportConfig.compression} 
                    onCheckedChange={(checked) => setExportConfig({...exportConfig, compression: checked})}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            {/* Sections to Include */}
            <div className="space-y-4">
              <Label className="text-base font-medium">
                {t("language") === "vi" ? "Phần cần bao gồm" : "Sections to Include"}
              </Label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { 
                    key: "overview", 
                    label: t("language") === "vi" ? "Tổng quan" : "Overview",
                    icon: BarChart3,
                    description: t("language") === "vi" ? "Thống kê tổng quan" : "General statistics"
                  },
                  { 
                    key: "tasks", 
                    label: t("language") === "vi" ? "Nhiệm vụ" : "Tasks",
                    icon: CheckCircle2,
                    description: t("language") === "vi" ? "Dữ liệu nhiệm vụ" : "Task data"
                  },
                  { 
                    key: "projects", 
                    label: t("language") === "vi" ? "Dự án" : "Projects",
                    icon: Target,
                    description: t("language") === "vi" ? "Thông tin dự án" : "Project information"
                  },
                  { 
                    key: "team", 
                    label: t("language") === "vi" ? "Nhóm" : "Team",
                    icon: Users,
                    description: t("language") === "vi" ? "Hiệu suất nhóm" : "Team performance"
                  },
                  { 
                    key: "analytics", 
                    label: t("language") === "vi" ? "Phân tích" : "Analytics",
                    icon: Activity,
                    description: t("language") === "vi" ? "Biểu đồ và thống kê" : "Charts and metrics"
                  },
                  { 
                    key: "timeTracking", 
                    label: t("language") === "vi" ? "Theo dõi thời gian" : "Time Tracking",
                    icon: Clock,
                    description: t("language") === "vi" ? "Dữ liệu thời gian" : "Time data"
                  },
                  { 
                    key: "financial", 
                    label: t("language") === "vi" ? "Tài chính" : "Financial",
                    icon: TrendingUp,
                    description: t("language") === "vi" ? "Báo cáo tài chính" : "Financial reports"
                  },
                  { 
                    key: "performance", 
                    label: t("language") === "vi" ? "Hiệu suất" : "Performance",
                    icon: PieChart,
                    description: t("language") === "vi" ? "Chỉ số hiệu suất" : "Performance metrics"
                  }
                ].map((section) => (
                  <Card key={section.key} className="p-4 hover:bg-accent/50 transition-colors">
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id={section.key}
                        checked={exportConfig.sections[section.key as keyof typeof exportConfig.sections]}
                        onCheckedChange={(checked) => handleSectionChange(section.key, checked as boolean)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <section.icon className="h-4 w-4 text-primary" />
                          <Label htmlFor={section.key} className="font-medium cursor-pointer">
                            {section.label}
                          </Label>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {section.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Content Options */}
            <div className="space-y-4">
              <Label className="text-base font-medium">
                <Filter className="h-4 w-4 inline mr-1" />
                {t("language") === "vi" ? "Tùy chọn nội dung" : "Content Options"}
              </Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{t("language") === "vi" ? "Bao gồm biểu đồ" : "Include Charts"}</Label>
                  <Switch 
                    checked={exportConfig.includeCharts} 
                    onCheckedChange={(checked) => setExportConfig({...exportConfig, includeCharts: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{t("language") === "vi" ? "Bao gồm hình ảnh" : "Include Images"}</Label>
                  <Switch 
                    checked={exportConfig.includeImages} 
                    onCheckedChange={(checked) => setExportConfig({...exportConfig, includeImages: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{t("language") === "vi" ? "Bao gồm bảng" : "Include Tables"}</Label>
                  <Switch 
                    checked={exportConfig.includeTables} 
                    onCheckedChange={(checked) => setExportConfig({...exportConfig, includeTables: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{t("language") === "vi" ? "Bao gồm bình luận" : "Include Comments"}</Label>
                  <Switch 
                    checked={exportConfig.includeComments} 
                    onCheckedChange={(checked) => setExportConfig({...exportConfig, includeComments: checked})}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="design" className="space-y-6">
            {/* Report Customization */}
            <div className="space-y-4">
              <Label className="text-base font-medium">
                <Palette className="h-4 w-4 inline mr-1" />
                {t("language") === "vi" ? "Tùy chỉnh báo cáo" : "Report Customization"}
              </Label>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm">{t("language") === "vi" ? "Tiêu đề báo cáo" : "Report Title"}</Label>
                  <Input 
                    value={exportConfig.title}
                    onChange={(e) => setExportConfig({...exportConfig, title: e.target.value})}
                    placeholder={t("language") === "vi" ? "Nhập tiêu đề..." : "Enter title..."}
                  />
                </div>
                <div>
                  <Label className="text-sm">{t("language") === "vi" ? "Mẫu báo cáo" : "Report Template"}</Label>
                  <Select value={exportConfig.template} onValueChange={(value) => setExportConfig({...exportConfig, template: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">{t("language") === "vi" ? "Tiêu chuẩn" : "Standard"}</SelectItem>
                      <SelectItem value="modern">{t("language") === "vi" ? "Hiện đại" : "Modern"}</SelectItem>
                      <SelectItem value="minimal">{t("language") === "vi" ? "Tối giản" : "Minimal"}</SelectItem>
                      <SelectItem value="corporate">{t("language") === "vi" ? "Doanh nghiệp" : "Corporate"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-sm">{t("language") === "vi" ? "Mô tả báo cáo" : "Report Description"}</Label>
                <Textarea 
                  value={exportConfig.description}
                  onChange={(e) => setExportConfig({...exportConfig, description: e.target.value})}
                  placeholder={t("language") === "vi" ? "Mô tả ngắn gọn về báo cáo..." : "Brief description of the report..."}
                  className="min-h-[80px]"
                />
              </div>
            </div>

            {/* Theme and Appearance */}
            <div className="space-y-4">
              <Label className="text-base font-medium">
                <Eye className="h-4 w-4 inline mr-1" />
                {t("language") === "vi" ? "Giao diện và chủ đề" : "Theme & Appearance"}
              </Label>
              
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "light", label: t("language") === "vi" ? "Sáng" : "Light", color: "bg-white border-2" },
                  { value: "dark", label: t("language") === "vi" ? "Tối" : "Dark", color: "bg-gray-800 border-2" },
                  { value: "auto", label: t("language") === "vi" ? "Tự động" : "Auto", color: "bg-gradient-to-r from-white to-gray-800 border-2" }
                ].map((theme) => (
                  <Card 
                    key={theme.value}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      exportConfig.theme === theme.value 
                        ? "ring-2 ring-primary" 
                        : "hover:bg-accent/50"
                    }`}
                    onClick={() => setExportConfig({...exportConfig, theme: theme.value})}
                  >
                    <CardContent className="p-4 text-center">
                      <div className={`h-8 w-8 mx-auto mb-2 rounded ${theme.color}`}></div>
                      <div className="font-medium text-sm">{theme.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{t("language") === "vi" ? "Bao gồm logo" : "Include Logo"}</Label>
                  <Switch 
                    checked={exportConfig.logo} 
                    onCheckedChange={(checked) => setExportConfig({...exportConfig, logo: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{t("language") === "vi" ? "Thêm watermark" : "Add Watermark"}</Label>
                  <Switch 
                    checked={exportConfig.watermark} 
                    onCheckedChange={(checked) => setExportConfig({...exportConfig, watermark: checked})}
                  />
                </div>
              </div>
            </div>

            {/* Security Settings */}
            {exportConfig.format === "pdf" && (
              <div className="space-y-4">
                <Label className="text-base font-medium">
                  <Shield className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Bảo mật PDF" : "PDF Security"}
                </Label>
                
                <div>
                  <Label className="text-sm">{t("language") === "vi" ? "Mật khẩu bảo vệ" : "Password Protection"}</Label>
                  <Input 
                    type="password"
                    value={exportConfig.password}
                    onChange={(e) => setExportConfig({...exportConfig, password: e.target.value})}
                    placeholder={t("language") === "vi" ? "Để trống nếu không cần mật khẩu" : "Leave empty for no password"}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm">{t("language") === "vi" ? "Cho phép in" : "Allow Printing"}</Label>
                    <Switch 
                      checked={exportConfig.permissions.print} 
                      onCheckedChange={(checked) => setExportConfig({
                        ...exportConfig, 
                        permissions: {...exportConfig.permissions, print: checked}
                      })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-sm">{t("language") === "vi" ? "Cho phép sao chép" : "Allow Copying"}</Label>
                    <Switch 
                      checked={exportConfig.permissions.copy} 
                      onCheckedChange={(checked) => setExportConfig({
                        ...exportConfig, 
                        permissions: {...exportConfig.permissions, copy: checked}
                      })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-sm">{t("language") === "vi" ? "Cho phép chỉnh sửa" : "Allow Editing"}</Label>
                    <Switch 
                      checked={exportConfig.permissions.edit} 
                      onCheckedChange={(checked) => setExportConfig({
                        ...exportConfig, 
                        permissions: {...exportConfig.permissions, edit: checked}
                      })}
                    />
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="delivery" className="space-y-6">
            {/* Delivery Method */}
            <div className="space-y-4">
              <Label className="text-base font-medium">
                <Share className="h-4 w-4 inline mr-1" />
                {t("language") === "vi" ? "Phương thức gửi" : "Delivery Method"}
              </Label>
              
              <RadioGroup value={exportConfig.delivery} onValueChange={(value) => setExportConfig({...exportConfig, delivery: value})}>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="download" id="download" />
                      <div className="flex-1">
                        <Label htmlFor="download" className="flex items-center gap-2 cursor-pointer">
                          <Download className="h-4 w-4" />
                          {t("language") === "vi" ? "Tải xuống" : "Download"}
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          {t("language") === "vi" ? "Tải trực tiếp về máy" : "Download directly to device"}
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="email" id="email" />
                      <div className="flex-1">
                        <Label htmlFor="email" className="flex items-center gap-2 cursor-pointer">
                          <Mail className="h-4 w-4" />
                          {t("language") === "vi" ? "Gửi email" : "Send Email"}
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          {t("language") === "vi" ? "Gửi qua email" : "Send via email"}
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="cloud" id="cloud" />
                      <div className="flex-1">
                        <Label htmlFor="cloud" className="flex items-center gap-2 cursor-pointer">
                          <Cloud className="h-4 w-4" />
                          {t("language") === "vi" ? "Lưu cloud" : "Cloud Storage"}
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          {t("language") === "vi" ? "Lưu lên cloud" : "Save to cloud"}
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="local" id="local" />
                      <div className="flex-1">
                        <Label htmlFor="local" className="flex items-center gap-2 cursor-pointer">
                          <HardDrive className="h-4 w-4" />
                          {t("language") === "vi" ? "Lưu cục bộ" : "Local Storage"}
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          {t("language") === "vi" ? "Lưu trên server" : "Save on server"}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </RadioGroup>

              {exportConfig.delivery === "email" && (
                <div>
                  <Label className="text-sm">{t("language") === "vi" ? "Địa chỉ email" : "Email Address"}</Label>
                  <Input 
                    type="email"
                    value={exportConfig.email}
                    onChange={(e) => setExportConfig({...exportConfig, email: e.target.value})}
                    placeholder={t("language") === "vi" ? "Nhập địa chỉ email..." : "Enter email address..."}
                  />
                </div>
              )}

              {exportConfig.delivery === "cloud" && (
                <div>
                  <Label className="text-sm">{t("language") === "vi" ? "Dịch vụ cloud" : "Cloud Service"}</Label>
                  <Select value={exportConfig.cloudStorage} onValueChange={(value) => setExportConfig({...exportConfig, cloudStorage: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">{t("language") === "vi" ? "Chọn dịch vụ..." : "Select service..."}</SelectItem>
                      <SelectItem value="google-drive">Google Drive</SelectItem>
                      <SelectItem value="dropbox">Dropbox</SelectItem>
                      <SelectItem value="onedrive">OneDrive</SelectItem>
                      <SelectItem value="aws-s3">AWS S3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Auto Schedule */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-medium">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Lên lịch tự động" : "Auto Schedule"}
                </Label>
                <Switch 
                  checked={exportConfig.autoSchedule} 
                  onCheckedChange={(checked) => setExportConfig({...exportConfig, autoSchedule: checked})}
                />
              </div>

              {exportConfig.autoSchedule && (
                <div>
                  <Label className="text-sm">{t("language") === "vi" ? "Tần suất" : "Frequency"}</Label>
                  <Select value={exportConfig.scheduleFrequency} onValueChange={(value) => setExportConfig({...exportConfig, scheduleFrequency: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">{t("language") === "vi" ? "Hàng ngày" : "Daily"}</SelectItem>
                      <SelectItem value="weekly">{t("language") === "vi" ? "Hàng tuần" : "Weekly"}</SelectItem>
                      <SelectItem value="monthly">{t("language") === "vi" ? "Hàng tháng" : "Monthly"}</SelectItem>
                      <SelectItem value="quarterly">{t("language") === "vi" ? "Hàng quý" : "Quarterly"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Preview Summary */}
            <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Eye className="h-4 w-4" />
                  {t("language") === "vi" ? "Tóm tắt cấu hình" : "Configuration Summary"}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  {getFormatIcon(exportConfig.format)}
                  <span className="font-medium">
                    {exportConfig.format.toUpperCase()} • {
                      exportConfig.dateRange === "today" ? (t("language") === "vi" ? "Hôm nay" : "Today") :
                      exportConfig.dateRange === "yesterday" ? (t("language") === "vi" ? "Hôm qua" : "Yesterday") :
                      exportConfig.dateRange === "last-7-days" ? (t("language") === "vi" ? "7 ngày qua" : "Last 7 days") :
                      exportConfig.dateRange === "last-30-days" ? (t("language") === "vi" ? "30 ngày qua" : "Last 30 days") :
                      exportConfig.dateRange === "last-3-months" ? (t("language") === "vi" ? "3 tháng qua" : "Last 3 months") :
                      exportConfig.dateRange === "custom" ? (t("language") === "vi" ? "Tùy chọn" : "Custom") :
                      (t("language") === "vi" ? "Tất cả" : "All time")
                    }
                  </span>
                </div>
                
                <div className="text-sm text-muted-foreground">
                  {Object.values(exportConfig.sections).filter(Boolean).length} {
                    t("language") === "vi" ? "phần được bao gồm" : "sections included"
                  }
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Badge variant="outline" className="text-xs">
                    {exportConfig.quality.charAt(0).toUpperCase() + exportConfig.quality.slice(1)} {
                      t("language") === "vi" ? "chất lượng" : "quality"
                    }
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {exportConfig.delivery === "download" ? (t("language") === "vi" ? "Tải xuống" : "Download") :
                     exportConfig.delivery === "email" ? (t("language") === "vi" ? "Email" : "Email") :
                     exportConfig.delivery === "cloud" ? (t("language") === "vi" ? "Cloud" : "Cloud") :
                     (t("language") === "vi" ? "Cục bộ" : "Local")
                    }
                  </Badge>
                  {exportConfig.password && (
                    <Badge variant="outline" className="text-xs flex items-center gap-1">
                      <Lock className="h-3 w-3" />
                      {t("language") === "vi" ? "Bảo mật" : "Secured"}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Export Progress */}
        {exportProgress > 0 && exportProgress < 100 && (
          <div className="space-y-3 mt-6">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                {t("language") === "vi" ? "Đang xuất báo cáo..." : "Exporting report..."}
              </Label>
              <span className="text-sm text-muted-foreground font-mono">{exportProgress}%</span>
            </div>
            <Progress value={exportProgress} className="h-2" />
            <div className="text-center">
              <p className="text-xs text-muted-foreground animate-pulse">
                {currentStep}
              </p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {exportProgress === 100 && (
          <Card className="mt-6 bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="font-medium text-green-800 dark:text-green-200">
                    {t("language") === "vi" ? "Xuất báo cáo thành công!" : "Report exported successfully!"}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    {exportConfig.delivery === "download" 
                      ? (t("language") === "vi" ? "Tệp đã được tải xuống" : "File has been downloaded")
                      : exportConfig.delivery === "email"
                      ? (t("language") === "vi" ? "Báo cáo đã được gửi qua email" : "Report has been sent via email")
                      : exportConfig.delivery === "cloud"
                      ? (t("language") === "vi" ? "Báo cáo đã được lưu lên cloud" : "Report has been saved to cloud")
                      : (t("language") === "vi" ? "Báo cáo đã được lưu trên server" : "Report has been saved on server")
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <DialogFooter className="gap-2 mt-6">
          <Button 
            variant="outline" 
            onClick={handleClose}
            disabled={exportProgress > 0 && exportProgress < 100}
          >
            {exportProgress === 100 
              ? (t("language") === "vi" ? "Đóng" : "Close")
              : (t("language") === "vi" ? "Hủy" : "Cancel")
            }
          </Button>
          <Button 
            onClick={handleExport}
            disabled={exportProgress > 0 && exportProgress < 100}
            className="min-w-[120px]"
          >
            {exportProgress > 0 && exportProgress < 100 ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent mr-2" />
                {exportProgress}%
              </>
            ) : exportProgress === 100 ? (
              <>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                {t("language") === "vi" ? "Hoàn thành" : "Complete"}
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                {t("language") === "vi" ? "Xuất báo cáo" : "Export Report"}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}