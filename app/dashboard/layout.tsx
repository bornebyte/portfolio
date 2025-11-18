"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Home,
  User,
  Lightbulb,
  FolderGit2,
  Trophy,
  Heart,
  Briefcase,
  GraduationCap,
  Mail,
  Link2,
  LogOut,
} from "lucide-react"
import { motion } from "framer-motion"

const navigation = [
  { name: "Overview", href: "/dashboard", icon: Home },
  { name: "Profile", href: "/dashboard/profile", icon: User },
  { name: "Skills", href: "/dashboard/skills", icon: Lightbulb },
  { name: "Projects", href: "/dashboard/projects", icon: FolderGit2 },
  { name: "Experience", href: "/dashboard/experience", icon: Briefcase },
  { name: "Education", href: "/dashboard/education", icon: GraduationCap },
  { name: "Achievements", href: "/dashboard/achievements", icon: Trophy },
  { name: "Hobbies", href: "/dashboard/hobbies", icon: Heart },
  { name: "Social Links", href: "/dashboard/social", icon: Link2 },
  { name: "Messages", href: "/dashboard/messages", icon: Mail },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
        className="hidden md:flex md:w-64 md:flex-col"
      >
        <div className="flex flex-col grow border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center h-16 shrink-0 px-4 bg-slate-900 dark:bg-slate-950">
            <h1 className="text-xl font-bold text-white">Dashboard</h1>
          </div>
          <ScrollArea className="grow">
            <nav className="flex-1 px-2 py-4 space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors
                      ${
                        isActive
                          ? "bg-slate-900 text-white dark:bg-slate-800"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                      }
                    `}
                  >
                    <Icon
                      className={`mr-3 shrink-0 h-5 w-5 ${
                        isActive ? "text-white" : "text-slate-500 dark:text-slate-400"
                      }`}
                    />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </ScrollArea>
          <Separator />
          <div className="p-4">
            <Button
              onClick={() => signOut({ callbackUrl: "/login" })}
              variant="outline"
              className="w-full"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
