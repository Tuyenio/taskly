import { openai } from "@ai-sdk/openai"
import { generateObject } from "ai"
import { z } from "zod"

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

export async function POST(req: Request) {
  const { userContext, tasks, projects } = await req.json()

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
}
