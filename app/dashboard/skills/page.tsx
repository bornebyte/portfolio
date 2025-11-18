"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Plus, Trash2 } from "lucide-react"

interface Skill {
    id: string
    name: string
    category: string
    level: string
    order: number
}

export default function SkillsPage() {
    const [skills, setSkills] = useState<Skill[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const [newSkill, setNewSkill] = useState({
        name: "",
        category: "learned",
        level: "intermediate",
    })

    useEffect(() => {
        fetchSkills()
    }, [])

    const fetchSkills = async () => {
        try {
            const response = await fetch("/api/skills")
            if (response.ok) {
                const data = await response.json()
                setSkills(data)
            }
        } catch (error) {
            console.error("Failed to fetch skills:", error)
        }
    }

    const handleAdd = async () => {
        try {
            const response = await fetch("/api/skills", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newSkill),
            })

            if (response.ok) {
                toast.success("Skill added successfully!")
                setIsOpen(false)
                setNewSkill({ name: "", category: "learned", level: "intermediate" })
                fetchSkills()
            } else {
                toast.error("Failed to add skill")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    const handleDelete = async (id: string) => {
        try {
            const response = await fetch(`/api/skills?id=${id}`, {
                method: "DELETE",
            })

            if (response.ok) {
                toast.success("Skill deleted successfully!")
                fetchSkills()
            } else {
                toast.error("Failed to delete skill")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    const groupedSkills = {
        learned: skills.filter((s) => s.category === "learned"),
        learning: skills.filter((s) => s.category === "learning"),
        expertise: skills.filter((s) => s.category === "expertise"),
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Skills</h1>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                        Manage your technical and soft skills
                    </p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Skill
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Skill</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Skill Name</Label>
                                <Input
                                    id="name"
                                    value={newSkill.name}
                                    onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                                    placeholder="e.g., React, Python, Design"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select
                                    value={newSkill.category}
                                    onValueChange={(value) => setNewSkill({ ...newSkill, category: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="learned">Learned</SelectItem>
                                        <SelectItem value="learning">Currently Learning</SelectItem>
                                        <SelectItem value="expertise">Expertise</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="level">Proficiency Level</Label>
                                <Select
                                    value={newSkill.level}
                                    onValueChange={(value) => setNewSkill({ ...newSkill, level: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="beginner">Beginner</SelectItem>
                                        <SelectItem value="intermediate">Intermediate</SelectItem>
                                        <SelectItem value="advanced">Advanced</SelectItem>
                                        <SelectItem value="expert">Expert</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button onClick={handleAdd} className="w-full">
                                Add Skill
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Expertise</CardTitle>
                        <CardDescription>Your strongest skills</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        {groupedSkills.expertise.map((skill, index) => (
                            <motion.div
                                key={skill.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800"
                            >
                                <div>
                                    <p className="font-medium">{skill.name}</p>
                                    <Badge variant="outline" className="text-xs mt-1">
                                        {skill.level}
                                    </Badge>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDelete(skill.id)}
                                >
                                    <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                            </motion.div>
                        ))}
                        {groupedSkills.expertise.length === 0 && (
                            <p className="text-sm text-slate-500 text-center py-4">
                                No expertise skills yet
                            </p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Learned</CardTitle>
                        <CardDescription>Skills you've acquired</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        {groupedSkills.learned.map((skill, index) => (
                            <motion.div
                                key={skill.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800"
                            >
                                <div>
                                    <p className="font-medium">{skill.name}</p>
                                    <Badge variant="outline" className="text-xs mt-1">
                                        {skill.level}
                                    </Badge>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDelete(skill.id)}
                                >
                                    <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                            </motion.div>
                        ))}
                        {groupedSkills.learned.length === 0 && (
                            <p className="text-sm text-slate-500 text-center py-4">
                                No learned skills yet
                            </p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Currently Learning</CardTitle>
                        <CardDescription>Skills in progress</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        {groupedSkills.learning.map((skill, index) => (
                            <motion.div
                                key={skill.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800"
                            >
                                <div>
                                    <p className="font-medium">{skill.name}</p>
                                    <Badge variant="outline" className="text-xs mt-1">
                                        {skill.level}
                                    </Badge>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDelete(skill.id)}
                                >
                                    <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                            </motion.div>
                        ))}
                        {groupedSkills.learning.length === 0 && (
                            <p className="text-sm text-slate-500 text-center py-4">
                                No skills in progress yet
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
