import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { estimate1RM } from '@/lib/calc'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    const { title, splitType, sets } = body as {
      title?: string
      splitType?: string
      sets: { exerciseId: string; setNumber: number; weightKg: number; reps: number; rpe?: number }[]
    }
    if (!Array.isArray(sets) || sets.length === 0) {
      return NextResponse.json({ error: 'No sets provided' }, { status: 400 })
    }

    const result = await prisma.$transaction(async (tx) => {
      const workout = await tx.workout.create({ data: { userId: session.user.id, title: title ?? null, splitType: splitType ?? null } })

      let totalVolume = 0
      const entries = [] as any[]
      for (const s of sets) {
        const e1rm = estimate1RM(s.weightKg, s.reps)
        const entryVolume = s.weightKg * s.reps
        totalVolume += entryVolume

        const entry = await tx.workoutEntry.create({
          data: { workoutId: workout.id, exerciseId: s.exerciseId, setNumber: s.setNumber, weightKg: s.weightKg, reps: s.reps, rpe: s.rpe ?? null, e1rm, entryVolume }
        })
        entries.push(entry)

        const lastMax = await tx.maxRecord.findFirst({ where: { userId: session.user.id, exerciseId: s.exerciseId }, orderBy: { date: 'desc' } })
        if (!lastMax || e1rm > lastMax.e1rm * 1.01) {
          await tx.maxRecord.create({ data: { userId: session.user.id, exerciseId: s.exerciseId, e1rm, source: 'Estimated' } })
        }
      }

      const rpes = entries.map((e) => e.rpe).filter((x: number | null): x is number => !!x)
      const avgRpe = rpes.length ? rpes.reduce((a: number, b: number) => a + b, 0) / rpes.length : null

      const updated = await tx.workout.update({ where: { id: workout.id }, data: { totalVolume, avgRpe } })
      return updated
    })

    return NextResponse.json({ ok: true, workout: result })
  } catch (e) {
    return NextResponse.json({ error: 'Failed to save workout' }, { status: 500 })
  }
}

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const workouts = await prisma.workout.findMany({
    where: { userId: session.user.id },
    orderBy: { date: 'desc' },
    include: { entries: { include: { exercise: true } } },
    take: 20,
  })
  return NextResponse.json({ workouts })
}

