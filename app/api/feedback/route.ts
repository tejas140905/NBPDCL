import { type NextRequest, NextResponse } from "next/server"
import path from "path"
import fs from "fs/promises"

const DB_PATH = path.join(process.cwd(), "db.json")

// Read db.json and return an array
async function readDB() {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8")
    return JSON.parse(data)
  } catch (err: any) {
    // If file missing or empty, start with an empty array
    if (err.code === "ENOENT") {
      await fs.writeFile(DB_PATH, "[]")
      return []
    }
    throw err
  }
}

// Write array back to db.json
async function writeDB(data: any[]) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2))
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Generate unique ticket ID
    const ticketId = `NBPDCL-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`

    const feedback = {
      id: Date.now(),
      ticketId,
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Read existing feedbacks
    const feedbackData = await readDB()

    // Simulate AI analysis
    const aiAnalysis = await analyzeWithAI(feedback)
    feedback.aiSentiment = aiAnalysis.sentiment
    feedback.aiPriority = aiAnalysis.priority
    feedback.aiSummary = aiAnalysis.summary
    feedback.aiSuggestedAction = aiAnalysis.suggestedAction

    // Add new feedback and write back
    feedbackData.push(feedback)
    await writeDB(feedbackData)

    return NextResponse.json({
      success: true,
      ticketId: feedback.ticketId,
      message: "Feedback submitted successfully",
    })
  } catch (error) {
    console.error("Error submitting feedback:", error)
    return NextResponse.json(
      { success: false, message: "Failed to submit feedback" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const priority = searchParams.get("priority")
    const category = searchParams.get("category")

    // Read from db.json every time
    let filteredFeedback = await readDB()

    if (status) {
      filteredFeedback = filteredFeedback.filter((f) => f.status === status)
    }
    if (priority) {
      filteredFeedback = filteredFeedback.filter((f) => f.priority === priority)
    }
    if (category) {
      filteredFeedback = filteredFeedback.filter((f) => f.category === category)
    }

    return NextResponse.json({
      success: true,
      data: filteredFeedback,
      total: filteredFeedback.length,
    })
  } catch (error) {
    console.error("Error fetching feedback:", error)
    return NextResponse.json(
      { success: false, message: "Failed to fetch feedback" },
      { status: 500 }
    )
  }
}

// Simple mock AI analysis
async function analyzeWithAI(feedback: any) {
  const text = `${feedback.title || ""} ${feedback.description || ""}`.toLowerCase()

  let sentiment = "neutral"
  if (text.includes("excellent") || text.includes("good") || text.includes("satisfied")) {
    sentiment = "positive"
  } else if (text.includes("bad") || text.includes("terrible") || text.includes("outage") || text.includes("problem")) {
    sentiment = "negative"
  }

  let priority = feedback.priority || "medium"
  if (text.includes("urgent") || text.includes("emergency") || text.includes("outage")) {
    priority = "high"
  }

  return {
    sentiment,
    priority,
    summary: `Customer feedback regarding ${(feedback.category || "general")
      .toLowerCase()
      .replace("_", " ")} - ${sentiment} sentiment detected`,
    suggestedAction:
      priority === "high"
        ? "Immediate attention required - assign to field team"
        : "Standard processing - follow up within 24 hours",
  }
}
