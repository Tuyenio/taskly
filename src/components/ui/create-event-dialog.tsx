"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/components/providers/i18n-provider"
import { useToast } from "@/hooks/use-toast"
import { Calendar, Clock, MapPin, Users, Video, Link, Plus, X } from "lucide-react"

interface CreateEventDialogProps {
  open: boolean
  onClose: () => void
}

export function CreateEventDialog({ open, onClose }: CreateEventDialogProps) {
  const { t } = useI18n()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [attendees, setAttendees] = useState<string[]>([])
  const [newAttendee, setNewAttendee] = useState("")
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    timezone: "Asia/Ho_Chi_Minh",
    location: "",
    meetingType: "in-person",
    meetingLink: "",
    priority: "medium",
    category: "meeting",
    reminders: ["15", "60"]
  })

  const addAttendee = () => {
    if (newAttendee.trim() && !attendees.includes(newAttendee.trim())) {
      setAttendees([...attendees, newAttendee.trim()])
      setNewAttendee("")
    }
  }

  const removeAttendee = (email: string) => {
    setAttendees(attendees.filter(a => a !== email))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.date || !formData.startTime) {
      toast({
        variant: "destructive",
        title: t("language") === "vi" ? "Lỗi" : "Error",
        description: t("language") === "vi" ? "Vui lòng điền đầy đủ thông tin bắt buộc" : "Please fill in all required fields"
      })
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    toast({
      title: t("language") === "vi" ? "Sự kiện đã được tạo" : "Event Created",
      description: t("language") === "vi" 
        ? `Sự kiện "${formData.title}" đã được tạo thành công`
        : `Event "${formData.title}" has been created successfully`
    })
    
    setFormData({
      title: "",
      description: "",
      date: "",
      startTime: "",
      endTime: "",
      timezone: "Asia/Ho_Chi_Minh",
      location: "",
      meetingType: "in-person",
      meetingLink: "",
      priority: "medium",
      category: "meeting",
      reminders: ["15", "60"]
    })
    setAttendees([])
    setIsLoading(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            {t("language") === "vi" ? "Tạo sự kiện mới" : "Create New Event"}
          </DialogTitle>
          <DialogDescription>
            {t("language") === "vi" 
              ? "Tạo sự kiện hoặc cuộc họp mới và mời những người tham gia"
              : "Create a new event or meeting and invite attendees"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                {t("language") === "vi" ? "Tiêu đề sự kiện" : "Event Title"} *
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder={t("language") === "vi" 
                  ? "Nhập tiêu đề sự kiện..."
                  : "Enter event title..."}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                {t("language") === "vi" ? "Mô tả" : "Description"}
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder={t("language") === "vi" 
                  ? "Mô tả chi tiết về sự kiện..."
                  : "Detailed description of the event..."}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">
                  {t("language") === "vi" ? "Ngày" : "Date"} *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="startTime">
                  {t("language") === "vi" ? "Giờ bắt đầu" : "Start Time"} *
                </Label>
                <Input
                  id="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime">
                  {t("language") === "vi" ? "Giờ kết thúc" : "End Time"}
                </Label>
                <Input
                  id="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  {t("language") === "vi" ? "Loại cuộc họp" : "Meeting Type"}
                </Label>
                <Select value={formData.meetingType} onValueChange={(value) => setFormData({...formData, meetingType: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in-person">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {t("language") === "vi" ? "Trực tiếp" : "In Person"}
                      </div>
                    </SelectItem>
                    <SelectItem value="online">
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4" />
                        {t("language") === "vi" ? "Trực tuyến" : "Online"}
                      </div>
                    </SelectItem>
                    <SelectItem value="hybrid">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {t("language") === "vi" ? "Kết hợp" : "Hybrid"}
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>
                  {t("language") === "vi" ? "Độ ưu tiên" : "Priority"}
                </Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">{t("language") === "vi" ? "Thấp" : "Low"}</SelectItem>
                    <SelectItem value="medium">{t("language") === "vi" ? "Trung bình" : "Medium"}</SelectItem>
                    <SelectItem value="high">{t("language") === "vi" ? "Cao" : "High"}</SelectItem>
                    <SelectItem value="urgent">{t("language") === "vi" ? "Khẩn cấp" : "Urgent"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {formData.meetingType === "in-person" || formData.meetingType === "hybrid" ? (
              <div className="space-y-2">
                <Label htmlFor="location">
                  <MapPin className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Địa điểm" : "Location"}
                </Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder={t("language") === "vi" 
                    ? "Nhập địa điểm..."
                    : "Enter location..."}
                />
              </div>
            ) : null}

            {formData.meetingType === "online" || formData.meetingType === "hybrid" ? (
              <div className="space-y-2">
                <Label htmlFor="meetingLink">
                  <Link className="h-4 w-4 inline mr-1" />
                  {t("language") === "vi" ? "Link cuộc họp" : "Meeting Link"}
                </Label>
                <Input
                  id="meetingLink"
                  value={formData.meetingLink}
                  onChange={(e) => setFormData({...formData, meetingLink: e.target.value})}
                  placeholder="https://meet.google.com/..."
                />
              </div>
            ) : null}

            <div className="space-y-3">
              <Label>
                <Users className="h-4 w-4 inline mr-1" />
                {t("language") === "vi" ? "Người tham gia" : "Attendees"}
              </Label>
              <div className="flex gap-2">
                <Input
                  value={newAttendee}
                  onChange={(e) => setNewAttendee(e.target.value)}
                  placeholder={t("language") === "vi" 
                    ? "Nhập email người tham gia..."
                    : "Enter attendee email..."}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAttendee())}
                />
                <Button type="button" onClick={addAttendee} variant="outline" size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {attendees.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {attendees.map((email) => (
                    <Badge key={email} variant="secondary" className="flex items-center gap-1">
                      {email}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 hover:bg-transparent"
                        onClick={() => removeAttendee(email)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label>
                {t("language") === "vi" ? "Danh mục" : "Category"}
              </Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="meeting">{t("language") === "vi" ? "Cuộc họp" : "Meeting"}</SelectItem>
                  <SelectItem value="workshop">{t("language") === "vi" ? "Workshop" : "Workshop"}</SelectItem>
                  <SelectItem value="presentation">{t("language") === "vi" ? "Thuyết trình" : "Presentation"}</SelectItem>
                  <SelectItem value="training">{t("language") === "vi" ? "Đào tạo" : "Training"}</SelectItem>
                  <SelectItem value="social">{t("language") === "vi" ? "Xã hội" : "Social"}</SelectItem>
                  <SelectItem value="other">{t("language") === "vi" ? "Khác" : "Other"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              {t("language") === "vi" ? "Hủy" : "Cancel"}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  {t("language") === "vi" ? "Đang tạo..." : "Creating..."}
                </>
              ) : (
                <>
                  <Calendar className="h-4 w-4 mr-2" />
                  {t("language") === "vi" ? "Tạo sự kiện" : "Create Event"}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}