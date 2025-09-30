import { openai } from "@ai-sdk/openai"
import { generateObject } from "ai"
import { z } from "zod"
import { NextRequest, NextResponse } from "next/server"

const SuggestionSchema = z.object({
  suggestions: z.array(
    z.object({
      type: z.enum(["task", "project", "optimization", "reminder"]),
      title: z.string(),
      description: z.string(),
      priority: z.enum(["low", "medium", "high"]),
      actionable: z.boolean(),
    }),
  ),
})

export async function POST(req: NextRequest) {
  try {
    const { userContext, tasks, projects } = await req.json()

    // Check if OpenAI API key is available
    if (!process.env.OPENAI_API_KEY) {
      // Return mock suggestions when API key is not available
      const mockSuggestions = {
        suggestions: [
          {
            type: "task",
            title: "Review pending tasks",
            description: "Check your task list for any overdue items",
            priority: "medium",
            estimatedTime: 15
          },
          {
            type: "productivity",
            title: "Take a short break",
            description: "Consider taking a 5-minute break to refresh your mind",
            priority: "low",
            estimatedTime: 5
          },
          {
            type: "organization",
            title: "Update project status",
            description: "Ensure all project statuses are up to date",
            priority: "medium",
            estimatedTime: 10
          }
        ]
      }
      
      return NextResponse.json(mockSuggestions)
    }

    const result = await generateObject({
    model: openai("gpt-3.5-turbo"),
    schema: SuggestionSchema,
    prompt: `Based on the user's current work context, generate helpful suggestions:
    
    User Context: ${userContext}
    Current Tasks: ${JSON.stringify(tasks?.slice(0, 5) || [])}
    Current Projects: ${JSON.stringify(projects?.slice(0, 3) || [])}
    
    Generate 3-5 actionable suggestions to improve productivity, organize work better, or address potential issues.
    Focus on practical, specific recommendations.`,
  })

    return Response.json(result.object)
  } catch (error) {
    console.error("AI suggestions error:", error)
    
    // Return fallback suggestions on error
    const fallbackSuggestions = {
      suggestions: [
        {
          type: "task",
          title: "Review your task list",
          description: "Take a few minutes to review and prioritize your current tasks",
          priority: "medium",
          estimatedTime: 10
        },
        {
          type: "organization", 
          title: "Clean up workspace",
          description: "Organize your digital workspace for better productivity",
          priority: "low",
          estimatedTime: 15
        }
      ]
    }
    
    return NextResponse.json(fallbackSuggestions)
  }
}
