"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { toast } from "sonner"

export default function ProfilePage() {
    const [profile, setProfile] = useState({
        name: "",
        tagline: "",
        bio: "",
        phone: "",
        email: "",
        location: "",
        avatarUrl: "",
        resumeUrl: "",
    })
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        fetchProfile()
    }, [])

    const fetchProfile = async () => {
        try {
            const response = await fetch("/api/profile")
            if (response.ok) {
                const data = await response.json()
                if (data) {
                    setProfile({
                        name: data.name || "",
                        tagline: data.tagline || "",
                        bio: data.bio || "",
                        phone: data.phone || "",
                        email: data.email || "",
                        location: data.location || "",
                        avatarUrl: data.avatarUrl || "",
                        resumeUrl: data.resumeUrl || "",
                    })
                }
            }
        } catch (error) {
            console.error("Failed to fetch profile:", error)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const response = await fetch("/api/profile", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(profile),
            })

            if (response.ok) {
                toast.success("Profile updated successfully!")
            } else {
                toast.error("Failed to update profile")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Profile Settings
                </h1>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Manage your personal information and portfolio details
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>
                            Update your profile details that will be displayed on your portfolio
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        value={profile.name}
                                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={profile.email}
                                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        id="phone"
                                        value={profile.phone}
                                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        value={profile.location}
                                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                                        placeholder="San Francisco, CA"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tagline">Tagline</Label>
                                <Input
                                    id="tagline"
                                    value={profile.tagline}
                                    onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                                    placeholder="Full Stack Developer | Tech Enthusiast"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="bio">Bio</Label>
                                <Textarea
                                    id="bio"
                                    value={profile.bio}
                                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                    placeholder="Tell us about yourself..."
                                    rows={4}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="avatarUrl">Avatar URL</Label>
                                    <Input
                                        id="avatarUrl"
                                        value={profile.avatarUrl}
                                        onChange={(e) => setProfile({ ...profile, avatarUrl: e.target.value })}
                                        placeholder="https://example.com/avatar.jpg"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="resumeUrl">Resume URL</Label>
                                    <Input
                                        id="resumeUrl"
                                        value={profile.resumeUrl}
                                        onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
                                        placeholder="https://example.com/resume.pdf"
                                    />
                                </div>
                            </div>

                            <Button type="submit" disabled={isLoading}>
                                {isLoading ? "Saving..." : "Save Changes"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}
