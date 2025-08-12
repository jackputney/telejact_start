import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { calculateEpley1RM, calculateBrzycki1RM, calculateLombardi1RM, estimate1RM } from "@/lib/calc"

const calcSchema = z.object({
  weight: z.number().positive(),
  reps: z.number().int().min(1).max(20),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { weight, reps } = calcSchema.parse(body)

    const epley = calculateEpley1RM(weight, reps)
    const brzycki = calculateBrzycki1RM(weight, reps)
    const lombardi = calculateLombardi1RM(weight, reps)
    const average = estimate1RM(weight, reps)

    return NextResponse.json({
      epley: Math.round(epley * 10) / 10,
      brzycki: Math.round(brzycki * 10) / 10,
      lombardi: Math.round(lombardi * 10) / 10,
      average: Math.round(average * 10) / 10,
    })
  } catch (error) {
    console.error("1RM calculation error:", error)
    return NextResponse.json(
      { error: "Invalid input data" },
      { status: 400 }
    )
  }
}
