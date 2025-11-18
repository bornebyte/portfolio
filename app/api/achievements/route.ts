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
        })

        if (!profile) {
            return NextResponse.json([])
        }

        const achievements = await prisma.achievement.findMany({
            where: { profileId: profile.id },
            orderBy: { order: 'asc' },
        })

        return NextResponse.json(achievements)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch achievements" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const session = await auth()

        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const profile = await prisma.profile.findUnique({
            where: { userId: session.user.id },
        })

        if (!profile) {
            return NextResponse.json({ error: "Profile not found" }, { status: 404 })
        }

        const data = await request.json()

        const achievement = await prisma.achievement.create({
            data: {
                profileId: profile.id,
                title: data.title,
                description: data.description,
                date: data.date ? new Date(data.date) : null,
                issuer: data.issuer,
                certificateUrl: data.certificateUrl,
                order: data.order || 0,
            },
        })

        return NextResponse.json(achievement)
    } catch (error) {
        return NextResponse.json({ error: "Failed to create achievement" }, { status: 500 })
    }
}

export async function DELETE(request: Request) {
    try {
        const session = await auth()

        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: "Achievement ID required" }, { status: 400 })
        }

        await prisma.achievement.delete({
            where: { id },
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete achievement" }, { status: 500 })
    }
}
