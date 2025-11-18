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

        const educations = await prisma.education.findMany({
            where: { profileId: profile.id },
            orderBy: { startDate: 'desc' },
        })

        return NextResponse.json(educations)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch education" }, { status: 500 })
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

        const education = await prisma.education.create({
            data: {
                profileId: profile.id,
                institution: data.institution,
                degree: data.degree,
                field: data.field,
                description: data.description,
                startDate: new Date(data.startDate),
                endDate: data.endDate ? new Date(data.endDate) : null,
                current: data.current || false,
                grade: data.grade,
                order: data.order || 0,
            },
        })

        return NextResponse.json(education)
    } catch (error) {
        return NextResponse.json({ error: "Failed to create education" }, { status: 500 })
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
            return NextResponse.json({ error: "Education ID required" }, { status: 400 })
        }

        await prisma.education.delete({
            where: { id },
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete education" }, { status: 500 })
    }
}
