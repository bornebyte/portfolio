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

        const hobbies = await prisma.hobby.findMany({
            where: { profileId: profile.id },
            orderBy: { order: 'asc' },
        })

        return NextResponse.json(hobbies)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch hobbies" }, { status: 500 })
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

        const hobby = await prisma.hobby.create({
            data: {
                profileId: profile.id,
                name: data.name,
                description: data.description,
                icon: data.icon,
                order: data.order || 0,
            },
        })

        return NextResponse.json(hobby)
    } catch (error) {
        return NextResponse.json({ error: "Failed to create hobby" }, { status: 500 })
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
            return NextResponse.json({ error: "Hobby ID required" }, { status: 400 })
        }

        await prisma.hobby.delete({
            where: { id },
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete hobby" }, { status: 500 })
    }
}
