"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, CheckCircle, Clock, AlertTriangle, Sparkles } from "lucide-react"
import { useI18n } from "@/components/providers/i18n-provider"

interface Suggestion {
  type: "task" | "project" | "optimization" | "reminder"
  title: string
  description: string
  priority: "low" | "medium" | "high"
  actionable: boolean
}

interface AISuggestionsProps {
  userContext?: string
  tasks?: unknown[]
  projects?: unknown[]
}

export function AISuggestions({ userContext, tasks, projects }: AISuggestionsProps) {
  const { t } = useI18n()
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [loading, setLoading] = useState(false)
  const [dismissedSuggestions, setDismissedSuggestions] = useState<Set<string>>(new Set())

  const fetchSuggestions = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/ai/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userContext, tasks, projects }),
      })
      const data = await response.json()
      setSuggestions(data.suggestions || [])
    } catch (error) {
      console.error("Failed to fetch AI suggestions:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSuggestions()
  }, [userContext, tasks, projects])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "task":
        return <CheckCircle className="w-4 h-4" />
      case "project":
        return <Lightbulb className="w-4 h-4" />
      case "optimization":
        return <Sparkles className="w-4 h-4" />
      case "reminder":
        return <Clock className="w-4 h-4" />
      default:
        return <AlertTriangle className="w-4 h-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "outline"
    }
  }

  const visibleSuggestions = suggestions.filter((suggestion) => !dismissedSuggestions.has(suggestion.title))

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-500" />
            {t("ai.suggestions")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                <div className="h-3 bg-muted rounded w-full" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (visibleSuggestions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-500" />
            {t("ai.suggestions")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6 text-muted-foreground">
            <Lightbulb className="w-12 h-12 mx-auto mb-4 text-blue-500/50" />
            <p>{t("ai.noSuggestions")}</p>
            <Button variant="outline" size="sm" className="mt-2 bg-transparent" onClick={fetchSuggestions}>
              {t("ai.refresh")}
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-500" />
          {t("ai.suggestions")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {visibleSuggestions.map((suggestion, index) => (
            <div key={index} className="p-4 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className="text-blue-500 mt-0.5">{getTypeIcon(suggestion.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm">{suggestion.title}</h4>
                      <Badge variant={getPriorityColor(suggestion.priority)} className="text-xs">
                        {t(`priority.${suggestion.priority}`)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDismissedSuggestions((prev) => new Set([...prev, suggestion.title]))}
                  className="text-xs"
                >
                  {t("common.dismiss")}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-4 pt-4 border-t">
          <Button variant="outline" size="sm" onClick={fetchSuggestions}>
            {t("ai.refresh")}
          </Button>
          <p className="text-xs text-muted-foreground">{t("ai.poweredBy")} GPT-3.5</p>
        </div>
      </CardContent>
    </Card>
  )
}
