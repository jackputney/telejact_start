import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { calculateCalories, CalorieCalculationParams } from "@/lib/calc"

const calcSchema = z.object({
  sex: z.enum(['male', 'female', 'other']),
  weightKg: z.number().positive(),
  heightCm: z.number().int().min(120).max(220),
  age: z.number().int().min(15).max(80),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'high', 'athlete']),
  goal: z.enum(['cut', 'recomp', 'bulk']),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const params = calcSchema.parse(body) as CalorieCalculationParams

    const results = calculateCalories(params)

    return NextResponse.json(results)
  } catch (error) {
    console.error("Calorie calculation error:", error)
    return NextResponse.json(
      { error: "Invalid input data" },
      { status: 400 }
    )
  }
}
