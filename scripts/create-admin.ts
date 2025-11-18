import { prisma } from '../lib/prisma'
import bcrypt from 'bcryptjs'

async function main() {
    const email = process.env.ADMIN_EMAIL || 'admin@example.com'
    const password = process.env.ADMIN_PASSWORD || 'admin123'

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.upsert({
        where: { email },
        update: {},
        create: {
            email,
            password: hashedPassword,
        },
    })

    // Create default profile
    await prisma.profile.upsert({
        where: { userId: user.id },
        update: {},
        create: {
            userId: user.id,
            name: 'Your Name',
            tagline: 'Full Stack Developer',
            bio: 'Welcome to my portfolio!',
        },
    })

    console.log('Admin user created successfully!')
    console.log('Email:', email)
    console.log('Password:', password)
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
