# Portfolio Website

A modern, full-featured portfolio website built with Next.js, TypeScript, Prisma, and shadcn/ui. Features a complete dashboard for managing your portfolio content with authentication, and a beautiful public-facing portfolio site with smooth animations.

## Features

### ✨ Public Portfolio
- **Hero Section** - Eye-catching introduction with animated elements
- **Skills & Expertise** - Categorized skills display (Expertise, Learned, Currently Learning)
- **Projects Showcase** - Featured projects with images, descriptions, and tech stack
- **Work Experience** - Timeline of professional experience
- **Education** - Academic background and qualifications
- **Achievements** - Certifications and awards
- **Contact Form** - Direct contact with form submissions saved to dashboard
- **Social Links** - GitHub, LinkedIn, and other social media links
- **Responsive Design** - Mobile-first, works beautifully on all devices
- **Framer Motion Animations** - Smooth, professional animations throughout
- **Dark Mode Support** - Built-in theme support

### 🔐 Authentication
- NextAuth v5 with credentials provider
- Secure password hashing with bcryptjs
- Protected dashboard routes
- Middleware-based route protection

### 📊 Dashboard
Comprehensive admin dashboard to manage all portfolio content:
- **Profile Management** - Name, bio, contact details, avatar, resume
- **Skills** - Add/edit/delete skills with categories and proficiency levels
- **Projects** - Manage project portfolio with images, links, and tech stack
- **Experience** - Track work history
- **Education** - Academic credentials
- **Achievements** - Certifications and awards
- **Hobbies** - Personal interests
- **Social Links** - Manage all social media profiles
- **Messages** - View contact form submissions
- **Overview Dashboard** - Quick stats and progress tracking

### 🎨 Design & UX
- Modern, classic aesthetic
- Built with shadcn/ui components
- Tailwind CSS v4
- Smooth page transitions and scroll animations
- Placeholder content when data is not set
- Proper aspect ratios for images

## Tech Stack

- **Framework:** Next.js 16 (React 19)
- **Language:** TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** NextAuth v5
- **UI Components:** shadcn/ui + Radix UI
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Notifications:** Sonner

## Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your values:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/portfolio"
   NEXTAUTH_SECRET="generate-a-random-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma Client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   ```

5. **Create admin user**
   ```bash
   npm run create-admin
   ```
   
   Or with custom credentials:
   ```bash
   ADMIN_EMAIL=your@email.com ADMIN_PASSWORD=yourpassword npm run create-admin
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   - Portfolio: http://localhost:3000
   - Login: http://localhost:3000/login
   - Dashboard: http://localhost:3000/dashboard

## Database Management

```bash
# Generate Prisma Client after schema changes
npm run db:generate

# Push schema changes to database (development)
npm run db:push

# Create and run migrations (production)
npm run db:migrate

# Open Prisma Studio (database GUI)
npm run db:studio
```

## Project Structure

```
portfolio/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # NextAuth endpoints
│   │   ├── profile/      # Profile management
│   │   ├── skills/       # Skills CRUD
│   │   ├── projects/     # Projects CRUD
│   │   ├── achievements/ # Achievements CRUD
│   │   ├── social/       # Social links CRUD
│   │   ├── contact/      # Contact form submissions
│   │   └── portfolio/    # Public portfolio data
│   ├── dashboard/        # Protected admin pages
│   │   ├── profile/
│   │   ├── skills/
│   │   ├── projects/
│   │   ├── social/
│   │   ├── messages/
│   │   └── layout.tsx
│   ├── login/            # Login page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Public portfolio homepage
│   └── globals.css       # Global styles
├── components/
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Utility functions
├── prisma/
│   └── schema.prisma     # Database schema
├── scripts/
│   └── create-admin.ts   # Admin user creation
├── types/
│   └── next-auth.d.ts    # TypeScript declarations
└── middleware.ts         # Route protection
```

## Database Schema

The application uses a comprehensive schema with the following models:
- **User** - Authentication
- **Profile** - Personal information
- **SocialLink** - Social media links
- **Skill** - Technical and soft skills
- **Project** - Portfolio projects
- **Achievement** - Awards and certifications
- **Hobby** - Personal interests
- **Experience** - Work history
- **Education** - Academic background
- **ContactMessage** - Contact form submissions

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

Make sure to:
- Set up PostgreSQL database
- Configure environment variables
- Run database migrations
- Create admin user

## License

MIT License - feel free to use this for your portfolio!
