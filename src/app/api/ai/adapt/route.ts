export const runtime = 'nodejs'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getAIContext } from '@/lib/context'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const userId = session.user.id
  const context = await getAIContext(userId)

  // Simple rule-based adaptation (placeholder for LLM)
  const avgRpe = context.weekly.avgRpe ?? 7
  const baseSets = avgRpe > 8.5 ? 3 : avgRpe < 6.5 ? 5 : 4

  const plan = {
    title: 'Adaptive Full-Body Session',
    notes: avgRpe > 8.5 ? 'Deload focus' : avgRpe < 6.5 ? 'Progressive overload' : 'Maintain volume',
    exercises: [
      { name: 'Squat', sets: baseSets, reps: 5, rpe: avgRpe > 8.5 ? 6.5 : 7.5 },
      { name: 'Bench Press', sets: baseSets, reps: 5, rpe: avgRpe > 8.5 ? 6.5 : 7.5 },
      { name: 'Barbell Row', sets: baseSets, reps: 8, rpe: 7 },
      { name: 'Accessory: Lateral Raises', sets: 3, reps: 12, rpe: 7 },
    ],
  }

  const saved = await prisma.aIWorkoutPlan.create({
    data: {
      userId,
      splitType: context.profile?.split ?? null,
      plan: JSON.stringify(plan),
      context: JSON.stringify({ weekly: context.weekly }),
    }
  })

  return NextResponse.json({ plan, id: saved.id })
}

