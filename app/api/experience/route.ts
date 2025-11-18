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

        const experiences = await prisma.experience.findMany({
            where: { profileId: profile.id },
            orderBy: { startDate: 'desc' },
        })

        return NextResponse.json(experiences)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch experiences" }, { status: 500 })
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

        const experience = await prisma.experience.create({
            data: {
                profileId: profile.id,
                company: data.company,
                position: data.position,
                description: data.description,
                location: data.location,
                startDate: new Date(data.startDate),
                endDate: data.endDate ? new Date(data.endDate) : null,
                current: data.current || false,
                order: data.order || 0,
            },
        })

        return NextResponse.json(experience)
    } catch (error) {
        return NextResponse.json({ error: "Failed to create experience" }, { status: 500 })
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
            return NextResponse.json({ error: "Experience ID required" }, { status: 400 })
        }

        await prisma.experience.delete({
            where: { id },
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete experience" }, { status: 500 })
    }
}
