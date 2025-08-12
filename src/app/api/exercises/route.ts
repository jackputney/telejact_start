import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const exercises = await prisma.exercise.findMany({ select: { id: true, name: true }, orderBy: { name: 'asc' } })
  return NextResponse.json({ exercises })
}

