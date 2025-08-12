import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { cookies } from "next/headers"
import { getToken } from "next-auth/jwt"

export async function POST(req: NextRequest) {
  try {
    const { phone, code, name } = await req.json()
    if (!phone || !code) {
      return NextResponse.json({ error: 'Phone and code are required' }, { status: 400 })
    }

    const record = await prisma.phoneOTP.findFirst({ where: { phone, code } })
    if (!record || record.expiresAt < new Date()) {
      return NextResponse.json({ error: 'Invalid or expired code' }, { status: 400 })
    }

    // Upsert user by phone
    const user = await prisma.user.upsert({
      where: { phone },
      update: {},
      create: { phone, name: name ?? null, email: `${phone}@telejact.local` },
    })

    // Cleanup used code
    await prisma.phoneOTP.deleteMany({ where: { phone } })

    // Create a session via JSON response (NextAuth credentials flow handles JWT normally).
    // Here we return user and client can call signIn('credentials') if needed.
    return NextResponse.json({ ok: true, user: { id: user.id, phone: user.phone, name: user.name } })
  } catch (e) {
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}

