import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const body = await req.json()
    const { type, durationMin, distanceKm, avgHr, rpe, notes } = body
    if (!type || !durationMin) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    const saved = await prisma.cardioSession.create({ data: { userId: session.user.id, type, durationMin, distanceKm, avgHr, rpe, notes } })
    return NextResponse.json({ ok: true, cardio: saved })
  } catch {
    return NextResponse.json({ error: 'Failed to save cardio' }, { status: 500 })
  }
}

