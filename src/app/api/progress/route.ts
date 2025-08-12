import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const [weights, workouts] = await Promise.all([
    prisma.progressSample.findMany({ where: { userId: session.user.id }, orderBy: { date: 'asc' }, take: 180 }),
    prisma.workout.findMany({ where: { userId: session.user.id, date: { gte: new Date(Date.now() - 56 * 86400000) } }, include: { entries: true } })
  ])

  const volumeByWeek: { week: string; volume: number }[] = []
  const weekMap = new Map<string, number>()
  for (const w of workouts) {
    const d = new Date(w.date)
    const weekKey = `${d.getUTCFullYear()}-W${Math.ceil((((d.getTime() - Date.UTC(d.getUTCFullYear(),0,1)) / 86400000) + new Date(Date.UTC(d.getUTCFullYear(),0,1)).getUTCDay()+1) /7)}`
    weekMap.set(weekKey, (weekMap.get(weekKey) ?? 0) + (w.totalVolume || 0))
  }
  for (const [week, volume] of weekMap) volumeByWeek.push({ week, volume })
  volumeByWeek.sort((a, b) => a.week.localeCompare(b.week))

  return NextResponse.json({ weights, volumeByWeek })
}

