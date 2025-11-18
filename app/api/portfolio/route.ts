import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
    try {
        // Get the first user's profile (assuming single-user portfolio)
        const profile = await prisma.profile.findFirst({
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

        if (!profile) {
            return NextResponse.json({
                profile: null,
                socialLinks: [],
                skills: [],
                projects: [],
                achievements: [],
                hobbies: [],
                experiences: [],
                educations: [],
            })
        }

        return NextResponse.json(profile)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch portfolio data" }, { status: 500 })
    }
}
