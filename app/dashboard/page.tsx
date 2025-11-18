"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import {
  Lightbulb,
  FolderGit2,
  Trophy,
  Mail,
  User,
} from "lucide-react"

export default function DashboardPage() {
  const [stats, setStats] = useState({
    skills: 0,
    projects: 0,
    achievements: 0,
    messages: 0,
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [skills, projects, achievements, messages] = await Promise.all([
          fetch("/api/skills").then((r) => r.json()),
          fetch("/api/projects").then((r) => r.json()),
          fetch("/api/achievements").then((r) => r.json()),
          fetch("/api/contact").then((r) => r.json()),
        ])

        setStats({
          skills: Array.isArray(skills) ? skills.length : 0,
          projects: Array.isArray(projects) ? projects.length : 0,
          achievements: Array.isArray(achievements) ? achievements.length : 0,
          messages: Array.isArray(messages) ? messages.filter((m: any) => !m.read).length : 0,
        })
      } catch (error) {
        console.error("Failed to fetch stats:", error)
      }
    }

    fetchStats()
  }, [])

  const cards = [
    {
      title: "Skills",
      value: stats.skills,
      icon: Lightbulb,
      description: "Total skills added",
      color: "text-blue-600",
    },
    {
      title: "Projects",
      value: stats.projects,
      icon: FolderGit2,
      description: "Portfolio projects",
      color: "text-green-600",
    },
    {
      title: "Achievements",
      value: stats.achievements,
      icon: Trophy,
      description: "Total achievements",
      color: "text-yellow-600",
    },
    {
      title: "Unread Messages",
      value: stats.messages,
      icon: Mail,
      description: "Contact form submissions",
      color: "text-red-600",
    },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Welcome back! Here's an overview of your portfolio.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, index) => {
          const Icon = card.icon
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {card.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${card.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{card.value}</div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Start Guide</CardTitle>
            <CardDescription>
              Complete these steps to set up your portfolio
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <Badge variant={stats.skills > 0 ? "default" : "outline"}>
                {stats.skills > 0 ? "✓" : "1"}
              </Badge>
              <p className="text-sm">Add your profile information</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={stats.skills > 0 ? "default" : "outline"}>
                {stats.skills > 0 ? "✓" : "2"}
              </Badge>
              <p className="text-sm">Add your skills</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={stats.projects > 0 ? "default" : "outline"}>
                {stats.projects > 0 ? "✓" : "3"}
              </Badge>
              <p className="text-sm">Showcase your projects</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={stats.achievements > 0 ? "default" : "outline"}>
                {stats.achievements > 0 ? "✓" : "4"}
              </Badge>
              <p className="text-sm">Add achievements and certifications</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
