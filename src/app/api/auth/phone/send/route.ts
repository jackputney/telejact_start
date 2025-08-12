import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"

function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function POST(req: NextRequest) {
  try {
    const { phone } = await req.json()
    if (!phone || typeof phone !== 'string') {
      return NextResponse.json({ error: 'Phone is required' }, { status: 400 })
    }

    const code = generateOtp()
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    // Persist code (invalidate previous)
    await prisma.phoneOTP.deleteMany({ where: { phone } })
    await prisma.phoneOTP.create({ data: { phone, code, expiresAt } })

    // TODO: Integrate with SMS provider (Twilio, etc.)
    // For dev, return code for convenience
    return NextResponse.json({ ok: true, devCode: code })
  } catch (e) {
    return NextResponse.json({ error: 'Failed to send code' }, { status: 500 })
  }
}

