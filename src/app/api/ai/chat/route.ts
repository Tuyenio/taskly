import { openai } from "@ai-sdk/openai"
import { streamText } from "ai"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { messages, context } = await req.json()

    // Check if OpenAI API key is available
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        error: "AI service is currently unavailable. Please try again later.",
        fallbackResponse: "I'm sorry, but I'm currently unable to provide AI assistance. However, I'd recommend checking your task priorities and focusing on the most important items first."
      }, { status: 503 })
    }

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
  } catch (error) {
    console.error("AI chat error:", error)
    return NextResponse.json({
      error: "Failed to process chat request",
      fallbackResponse: "I'm sorry, I encountered an error. Please try asking your question again or contact support if the issue persists."
    }, { status: 500 })
  }
}
