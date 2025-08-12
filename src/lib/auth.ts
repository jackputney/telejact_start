import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "./db"
import bcrypt from "bcryptjs"

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/login",
    signUp: "/auth/signup",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email
          }
        })

        if (!user || !user.hashedPassword) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.hashedPassword
        )

        if (!isPasswordValid) {
          return null
        }

        return { id: user.id, email: user.email ?? undefined, name: user.name ?? undefined }
      }
    }),
    CredentialsProvider({
      id: 'phone-otp',
      name: 'phone-otp',
      credentials: {
        phone: { label: 'Phone', type: 'text' },
        code: { label: 'Code', type: 'text' },
        name: { label: 'Name', type: 'text' }
      },
      async authorize(credentials) {
        const phone = credentials?.phone as string | undefined
        const code = credentials?.code as string | undefined
        if (!phone || !code) return null

        const record = await prisma.phoneOTP.findFirst({ where: { phone, code } })
        if (!record || record.expiresAt < new Date()) return null

        const user = await prisma.user.upsert({
          where: { phone },
          update: {},
          create: { phone, name: (credentials?.name as string | undefined) ?? null, email: `${phone}@telejact.local` },
        })

        await prisma.phoneOTP.deleteMany({ where: { phone } })

        return { id: user.id, name: user.name ?? undefined, email: user.email ?? undefined }
      }
    })
  ],
  callbacks: {
    session: ({ session, token }) => {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
        },
      }
    },
    jwt: ({ token, user }) => {
      if (user) {
        return { ...token, id: (user as any).id }
      }
      return token
    },
  },
}
