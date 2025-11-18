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

        const socialLinks = await prisma.socialLink.findMany({
            where: { profileId: profile.id },
            orderBy: { order: 'asc' },
        })

        return NextResponse.json(socialLinks)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch social links" }, { status: 500 })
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

        const socialLink = await prisma.socialLink.create({
            data: {
                profileId: profile.id,
                platform: data.platform,
                url: data.url,
                order: data.order || 0,
            },
        })

        return NextResponse.json(socialLink)
    } catch (error) {
        return NextResponse.json({ error: "Failed to create social link" }, { status: 500 })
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
            return NextResponse.json({ error: "Social link ID required" }, { status: 400 })
        }

        await prisma.socialLink.delete({
            where: { id },
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete social link" }, { status: 500 })
    }
}
