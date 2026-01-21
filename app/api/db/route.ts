import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export async function GET() {
  try {
    const dbPath = path.join(process.cwd(), 'db.json')
    const data = await fs.readFile(dbPath, 'utf-8')
    const feedback = JSON.parse(data || '[]')
    
    // Ensure it's an array
    const feedbackArray = Array.isArray(feedback) ? feedback : []
    
    return NextResponse.json({
      success: true,
      data: feedbackArray
    })
  } catch (error) {
    console.error('Error reading db.json:', error)
    return NextResponse.json({
      success: false,
      data: [],
      error: 'Failed to read database'
    }, { status: 500 })
  }
}