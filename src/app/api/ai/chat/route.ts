import { openai } from "@ai-sdk/openai"
import { streamText } from "ai"

export async function POST(req: Request) {
  const { messages, context } = await req.json()

  // Add system context for work management
  const systemMessage = {
    role: "system" as const,
    content: `You are an AI assistant for a work management platform. Help users with:
    - Task planning and organization
    - Project management advice
    - Team collaboration suggestions
    - Productivity tips
    - Deadline management
    - Priority setting
    
    Context: ${context || "General work management assistance"}
    
    Always provide practical, actionable advice. Be concise but helpful.`,
  }

  const result = await streamText({
    model: openai("gpt-3.5-turbo"),
    messages: [systemMessage, ...messages],
    temperature: 0.7,
  })

  return result.toDataStreamResponse()
}
