# Portfolio Setup Guide

Follow these steps to get your portfolio website up and running.

## Prerequisites

- Node.js 18 or higher
- PostgreSQL database (local or hosted like Neon, Supabase, etc.)
- npm or yarn package manager

## Step-by-Step Setup

### 1. Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and update with your actual values:

```env
# Database connection string
DATABASE_URL="postgresql://username:password@localhost:5432/portfolio"

# Generate a random secret key (use: openssl rand -base64 32)
NEXTAUTH_SECRET="your-random-secret-key-here"

# Your app URL
NEXTAUTH_URL="http://localhost:3000"
```

**Important:** 
- For `DATABASE_URL`, replace `username`, `password`, `localhost`, and `portfolio` with your PostgreSQL credentials
- For `NEXTAUTH_SECRET`, generate a secure random string
- Update `NEXTAUTH_URL` to your production URL when deploying

### 2. Generate Prisma Client

Generate the Prisma Client based on your schema:

```bash
npm run db:generate
```

This creates the Prisma Client at `app/generated/prisma/` that your app will use.

### 3. Set Up Database

Push the schema to your database:

```bash
npm run db:push
```

This creates all the necessary tables in your PostgreSQL database.

### 4. Create Admin User

Create your admin account to access the dashboard:

```bash
npm run create-admin
```

**Default credentials:**
- Email: `admin@example.com`
- Password: `admin123`

Or create with custom credentials:

```bash
ADMIN_EMAIL=your@email.com ADMIN_PASSWORD=yourpassword npm run create-admin
```

**⚠️ Important:** Change these credentials immediately after first login!

### 5. Run Development Server

Start the development server:

```bash
npm run dev
```

Your portfolio is now running at:
- **Public Portfolio:** http://localhost:3000
- **Login Page:** http://localhost:3000/login
- **Dashboard:** http://localhost:3000/dashboard (after login)

## First Steps After Setup

1. **Login to Dashboard**
   - Go to http://localhost:3000/login
   - Use your admin credentials
   - You'll be redirected to the dashboard

2. **Update Your Profile**
   - Navigate to Profile section
   - Add your name, bio, contact details
   - Upload avatar and resume URLs

3. **Add Social Links**
   - Go to Social Links section
   - Add GitHub, LinkedIn, and other profiles

4. **Showcase Your Skills**
   - Navigate to Skills section
   - Add skills in categories: Expertise, Learned, Learning

5. **Add Projects**
   - Go to Projects section
   - Add your portfolio projects with images, demos, and GitHub links

6. **Add Achievements**
   - Navigate to Achievements section
   - Add certifications, awards, and accomplishments

7. **Check Your Portfolio**
   - Go to http://localhost:3000
   - See your portfolio come to life!
   - Everything updates in real-time

## Database Management Commands

```bash
# Generate Prisma Client (after schema changes)
npm run db:generate

# Push schema to database (development)
npm run db:push

# Create migration (production)
npm run db:migrate

# Open Prisma Studio (database GUI)
npm run db:studio
```

## Troubleshooting

### Database Connection Issues

If you get database connection errors:

1. Verify PostgreSQL is running
2. Check `DATABASE_URL` in `.env` is correct
3. Ensure database exists: `createdb portfolio`
4. Test connection: `npm run db:studio`

### Prisma Client Not Found

If you see "Cannot find module '@/app/generated/prisma'":

```bash
npm run db:generate
```

### Authentication Issues

If login isn't working:

1. Check `NEXTAUTH_SECRET` is set in `.env`
2. Verify `NEXTAUTH_URL` matches your current URL
3. Clear browser cookies and try again
4. Restart dev server: `npm run dev`

### Build Errors

Before deploying, test the build:

```bash
npm run build
```

Fix any TypeScript or build errors before deployment.

## Production Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (your production URL)
4. Deploy!

### After Deployment

1. Run database migrations: The build process will handle this
2. Create admin user on production:
   - Use Vercel CLI or your platform's terminal
   - Run: `ADMIN_EMAIL=your@email.com ADMIN_PASSWORD=secure-password npm run create-admin`

## Database Providers

### Using Neon (Serverless PostgreSQL)

1. Sign up at [Neon](https://neon.tech)
2. Create a new project
3. Copy connection string to `DATABASE_URL` in `.env`
4. Continue with setup steps

### Using Supabase

1. Sign up at [Supabase](https://supabase.com)
2. Create a new project
3. Go to Settings > Database
4. Copy "Connection string" (URI mode)
5. Use as `DATABASE_URL` in `.env`

### Using Railway

1. Sign up at [Railway](https://railway.app)
2. Create PostgreSQL database
3. Copy connection URL
4. Use as `DATABASE_URL` in `.env`

## Security Checklist

- [ ] Change default admin credentials
- [ ] Use strong, unique `NEXTAUTH_SECRET`
- [ ] Never commit `.env` file to git
- [ ] Use environment variables for all secrets
- [ ] Enable HTTPS in production
- [ ] Regularly update dependencies

## Need Help?

- Check the main README.md for detailed documentation
- Review error messages in terminal
- Check browser console for client-side errors
- Open an issue on GitHub

## Next Steps

Once your portfolio is live:
- Customize colors and styling
- Add more sections as needed
- Share your portfolio link
- Keep your content updated

Enjoy your new portfolio website! 🎉
