"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  Twitter,
  Instagram,
  Facebook,
  Globe,
  Calendar,
  Award,
  Briefcase,
  GraduationCap,
  Heart,
} from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

interface PortfolioData {
  id?: string
  name?: string
  tagline?: string
  bio?: string
  phone?: string
  email?: string
  location?: string
  avatarUrl?: string
  resumeUrl?: string
  socialLinks?: Array<{ platform: string; url: string }>
  skills?: Array<{ name: string; category: string; level: string }>
  projects?: Array<{
    title: string
    description: string
    imageUrl?: string
    demoUrl?: string
    githubUrl?: string
    technologies: string[]
    featured: boolean
  }>
  achievements?: Array<{
    title: string
    description: string
    date?: string
    issuer?: string
    certificateUrl?: string
  }>
  hobbies?: Array<{ name: string; description?: string }>
  experiences?: Array<{
    company: string
    position: string
    description?: string
    location?: string
    startDate: string
    endDate?: string
    current: boolean
  }>
  educations?: Array<{
    institution: string
    degree: string
    field?: string
    description?: string
    startDate: string
    endDate?: string
    current: boolean
    grade?: string
  }>
}

const getPlatformIcon = (platform: string) => {
  switch (platform.toLowerCase()) {
    case "github":
      return Github
    case "linkedin":
      return Linkedin
    case "twitter":
      return Twitter
    case "instagram":
      return Instagram
    case "facebook":
      return Facebook
    default:
      return Globe
  }
}

export default function Home() {
  const [data, setData] = useState<PortfolioData>({})
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    fetchPortfolioData()
  }, [])

  const fetchPortfolioData = async () => {
    try {
      const response = await fetch("/api/portfolio")
      if (response.ok) {
        const portfolioData = await response.json()
        setData(portfolioData)
      }
    } catch (error) {
      console.error("Failed to fetch portfolio data:", error)
    }
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      })

      if (response.ok) {
        toast.success("Message sent successfully!")
        setContactForm({ name: "", email: "", subject: "", message: "" })
      } else {
        toast.error("Failed to send message")
      }
    } catch (error) {
      toast.error("An error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Default values when no data is set
  const displayName = data.name || "Your Name"
  const displayTagline = data.tagline || "Full Stack Developer | Creative Problem Solver"
  const displayBio =
    data.bio ||
    "Welcome to my portfolio! I'm passionate about creating innovative solutions and bringing ideas to life through code. Explore my work and feel free to reach out."
  const displayEmail = data.email || "contact@example.com"

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white">
                  Hi, I'm{" "}
                  <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-purple-600">
                    {displayName}
                  </span>
                </h1>
                <p className="mt-4 text-xl text-slate-600 dark:text-slate-400">
                  {displayTagline}
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-slate-700 dark:text-slate-300"
              >
                {displayBio}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Button size="lg" asChild>
                  <a href="#contact">Get In Touch</a>
                </Button>
                {data.resumeUrl && (
                  <Button size="lg" variant="outline" asChild>
                    <a href={data.resumeUrl} target="_blank" rel="noopener noreferrer">
                      Download Resume
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </motion.div>

              {/* Social Links */}
              {data.socialLinks && data.socialLinks.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex gap-4"
                >
                  {data.socialLinks.map((link, index) => {
                    const Icon = getPlatformIcon(link.platform)
                    return (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      >
                        <Icon className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                      </a>
                    )
                  })}
                </motion.div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-20 animate-pulse" />
                <Avatar className="h-64 w-64 md:h-80 md:w-80 ring-4 ring-white dark:ring-slate-900 shadow-2xl">
                  <AvatarImage src={data.avatarUrl} alt={displayName} />
                  <AvatarFallback className="text-6xl bg-linear-to-br from-blue-500 to-purple-500 text-white">
                    {displayName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      {data.skills && data.skills.length > 0 && (
        <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
                Skills & Expertise
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                Technologies and tools I work with
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {["expertise", "learned", "learning"].map((category, catIndex) => {
                const categorySkills = data.skills!.filter((s) => s.category === category)
                if (categorySkills.length === 0) return null

                return (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="capitalize">{category}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {categorySkills.map((skill, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.05 }}
                              whileHover={{ scale: 1.05 }}
                            >
                              <Badge variant="secondary" className="text-sm px-3 py-1">
                                {skill.name}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {data.projects && data.projects.length > 0 && (
        <section id="projects" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
                Featured Projects
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                Some of my recent work
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full flex flex-col overflow-hidden">
                    {project.imageUrl && (
                      <div className="aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <Badge key={i} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        {project.demoUrl && (
                          <Button size="sm" asChild>
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Demo
                            </a>
                          </Button>
                        )}
                        {project.githubUrl && (
                          <Button size="sm" variant="outline" asChild>
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="mr-2 h-4 w-4" />
                              Code
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {data.experiences && data.experiences.length > 0 && (
        <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
                Work Experience
              </h2>
            </motion.div>

            <div className="space-y-8">
              {data.experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{exp.position}</CardTitle>
                          <CardDescription className="text-base mt-1">
                            {exp.company}
                            {exp.location && ` • ${exp.location}`}
                          </CardDescription>
                        </div>
                        <Badge variant={exp.current ? "default" : "outline"}>
                          {exp.current ? "Current" : "Past"}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-500 flex items-center gap-2 mt-2">
                        <Calendar className="h-4 w-4" />
                        {new Date(exp.startDate).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })}{" "}
                        -{" "}
                        {exp.current
                          ? "Present"
                          : new Date(exp.endDate!).toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                          })}
                      </p>
                    </CardHeader>
                    {exp.description && (
                      <CardContent>
                        <p className="text-slate-700 dark:text-slate-300">
                          {exp.description}
                        </p>
                      </CardContent>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Achievements Section */}
      {data.achievements && data.achievements.length > 0 && (
        <section id="achievements" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
                Achievements & Certifications
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <Award className="h-6 w-6 text-yellow-600 shrink-0 mt-1" />
                        <div className="flex-1">
                          <CardTitle>{achievement.title}</CardTitle>
                          {achievement.issuer && (
                            <CardDescription>{achievement.issuer}</CardDescription>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-700 dark:text-slate-300">
                        {achievement.description}
                      </p>
                      {achievement.certificateUrl && (
                        <Button size="sm" variant="outline" className="mt-4" asChild>
                          <a
                            href={achievement.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Certificate
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
              Get In Touch
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Have a question or want to work together?
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white dark:bg-slate-800 rounded-lg">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Email</p>
                  <a
                    href={`mailto:${displayEmail}`}
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600"
                  >
                    {displayEmail}
                  </a>
                </div>
              </div>

              {data.phone && (
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-lg">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Phone</p>
                    <a
                      href={`tel:${data.phone}`}
                      className="text-slate-600 dark:text-slate-400 hover:text-blue-600"
                    >
                      {data.phone}
                    </a>
                  </div>
                </div>
              )}

              {data.location && (
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-lg">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Location</p>
                    <p className="text-slate-600 dark:text-slate-400">{data.location}</p>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="contact-name">Name</Label>
                      <Input
                        id="contact-name"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-subject">Subject</Label>
                      <Input
                        id="contact-subject"
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, subject: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-message">Message</Label>
                      <Textarea
                        id="contact-message"
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, message: e.target.value })
                        }
                        rows={4}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-slate-400">
              © {new Date().getFullYear()} {displayName}. All rights reserved.
            </p>
            {data.socialLinks && data.socialLinks.length > 0 && (
              <div className="flex justify-center gap-4 mt-6">
                {data.socialLinks.map((link, index) => {
                  const Icon = getPlatformIcon(link.platform)
                  return (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
                    >
                      <Icon className="h-5 w-5 text-slate-300" />
                    </a>
                  )
                })}
              </div>
            )}
            <div className="mt-6">
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                  Dashboard Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
