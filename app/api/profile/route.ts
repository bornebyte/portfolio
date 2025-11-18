import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const profile = await prisma.profile.findUnique({
      where: { userId: session.user.id },
      include: {
        socialLinks: { orderBy: { order: 'asc' } },
        skills: { orderBy: { order: 'asc' } },
        projects: { orderBy: { order: 'asc' } },
        achievements: { orderBy: { order: 'asc' } },
        hobbies: { orderBy: { order: 'asc' } },
        experiences: { orderBy: { order: 'asc' } },
        educations: { orderBy: { order: 'asc' } },
      },
    })

    return NextResponse.json(profile)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const data = await request.json()

    const profile = await prisma.profile.upsert({
      where: { userId: session.user.id },
      update: {
        name: data.name,
        tagline: data.tagline,
        bio: data.bio,
        phone: data.phone,
        email: data.email,
        location: data.location,
        avatarUrl: data.avatarUrl,
        resumeUrl: data.resumeUrl,
      },
      create: {
        userId: session.user.id,
        name: data.name,
        tagline: data.tagline,
        bio: data.bio,
        phone: data.phone,
        email: data.email,
        location: data.location,
        avatarUrl: data.avatarUrl,
        resumeUrl: data.resumeUrl,
      },
    })

    return NextResponse.json(profile)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 })
  }
}
