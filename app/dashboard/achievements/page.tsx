"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Plus, Trash2, Award, ExternalLink } from "lucide-react"

interface Achievement {
    id: string
    title: string
    description: string
    date?: string
    issuer?: string
    certificateUrl?: string
}

export default function AchievementsPage() {
    const [achievements, setAchievements] = useState<Achievement[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const [newAchievement, setNewAchievement] = useState({
        title: "",
        description: "",
        date: "",
        issuer: "",
        certificateUrl: "",
    })

    useEffect(() => {
        fetchAchievements()
    }, [])

    const fetchAchievements = async () => {
        try {
            const response = await fetch("/api/achievements")
            if (response.ok) {
                const data = await response.json()
                setAchievements(data)
            }
        } catch (error) {
            console.error("Failed to fetch achievements:", error)
        }
    }

    const handleAdd = async () => {
        if (!newAchievement.title || !newAchievement.description) {
            toast.error("Please fill in required fields")
            return
        }

        try {
            const response = await fetch("/api/achievements", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newAchievement),
            })

            if (response.ok) {
                toast.success("Achievement added successfully!")
                setIsOpen(false)
                setNewAchievement({
                    title: "",
                    description: "",
                    date: "",
                    issuer: "",
                    certificateUrl: "",
                })
                fetchAchievements()
            } else {
                toast.error("Failed to add achievement")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    const handleDelete = async (id: string) => {
        try {
            const response = await fetch(`/api/achievements?id=${id}`, {
                method: "DELETE",
            })

            if (response.ok) {
                toast.success("Achievement deleted successfully!")
                fetchAchievements()
            } else {
                toast.error("Failed to delete achievement")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                        Achievements & Certifications
                    </h1>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                        Showcase your awards and certifications
                    </p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Achievement
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>Add New Achievement</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title *</Label>
                                <Input
                                    id="title"
                                    value={newAchievement.title}
                                    onChange={(e) =>
                                        setNewAchievement({ ...newAchievement, title: e.target.value })
                                    }
                                    placeholder="AWS Certified Developer"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description *</Label>
                                <Textarea
                                    id="description"
                                    value={newAchievement.description}
                                    onChange={(e) =>
                                        setNewAchievement({ ...newAchievement, description: e.target.value })
                                    }
                                    placeholder="Details about the achievement"
                                    rows={3}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="issuer">Issuer</Label>
                                    <Input
                                        id="issuer"
                                        value={newAchievement.issuer}
                                        onChange={(e) =>
                                            setNewAchievement({ ...newAchievement, issuer: e.target.value })
                                        }
                                        placeholder="Amazon Web Services"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="date">Date</Label>
                                    <Input
                                        id="date"
                                        type="date"
                                        value={newAchievement.date}
                                        onChange={(e) =>
                                            setNewAchievement({ ...newAchievement, date: e.target.value })
                                        }
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="certificateUrl">Certificate URL</Label>
                                <Input
                                    id="certificateUrl"
                                    type="url"
                                    value={newAchievement.certificateUrl}
                                    onChange={(e) =>
                                        setNewAchievement({ ...newAchievement, certificateUrl: e.target.value })
                                    }
                                    placeholder="https://example.com/certificate"
                                />
                            </div>
                            <Button onClick={handleAdd} className="w-full">
                                Add Achievement
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                    <motion.div
                        key={achievement.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Card>
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-3">
                                        <Award className="h-6 w-6 text-yellow-600 shrink-0 mt-1" />
                                        <div className="flex-1">
                                            <CardTitle>{achievement.title}</CardTitle>
                                            {achievement.issuer && (
                                                <CardDescription>{achievement.issuer}</CardDescription>
                                            )}
                                            {achievement.date && (
                                                <p className="text-sm text-slate-500 mt-1">
                                                    {new Date(achievement.date).toLocaleDateString()}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleDelete(achievement.id)}
                                    >
                                        <Trash2 className="h-4 w-4 text-red-500" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-slate-700 dark:text-slate-300">
                                    {achievement.description}
                                </p>
                                {achievement.certificateUrl && (
                                    <Button size="sm" variant="outline" asChild>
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

            {achievements.length === 0 && (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <Award className="h-12 w-12 text-slate-300 mb-4" />
                        <p className="text-slate-500">No achievements yet. Add your first achievement!</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
