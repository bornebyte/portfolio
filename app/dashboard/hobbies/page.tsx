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
import { Plus, Trash2, Heart } from "lucide-react"

interface Hobby {
    id: string
    name: string
    description?: string
}

export default function HobbiesPage() {
    const [hobbies, setHobbies] = useState<Hobby[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const [newHobby, setNewHobby] = useState({
        name: "",
        description: "",
    })

    useEffect(() => {
        fetchHobbies()
    }, [])

    const fetchHobbies = async () => {
        try {
            const response = await fetch("/api/hobbies")
            if (response.ok) {
                const data = await response.json()
                setHobbies(data)
            }
        } catch (error) {
            console.error("Failed to fetch hobbies:", error)
        }
    }

    const handleAdd = async () => {
        if (!newHobby.name) {
            toast.error("Please enter a hobby name")
            return
        }

        try {
            const response = await fetch("/api/hobbies", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newHobby),
            })

            if (response.ok) {
                toast.success("Hobby added successfully!")
                setIsOpen(false)
                setNewHobby({ name: "", description: "" })
                fetchHobbies()
            } else {
                toast.error("Failed to add hobby")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    const handleDelete = async (id: string) => {
        try {
            const response = await fetch(`/api/hobbies?id=${id}`, {
                method: "DELETE",
            })

            if (response.ok) {
                toast.success("Hobby deleted successfully!")
                fetchHobbies()
            } else {
                toast.error("Failed to delete hobby")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Hobbies & Interests</h1>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                        Share your personal interests and hobbies
                    </p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Hobby
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Hobby</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Hobby Name *</Label>
                                <Input
                                    id="name"
                                    value={newHobby.name}
                                    onChange={(e) => setNewHobby({ ...newHobby, name: e.target.value })}
                                    placeholder="Photography"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={newHobby.description}
                                    onChange={(e) =>
                                        setNewHobby({ ...newHobby, description: e.target.value })
                                    }
                                    placeholder="Brief description of your hobby"
                                    rows={3}
                                />
                            </div>
                            <Button onClick={handleAdd} className="w-full">
                                Add Hobby
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {hobbies.map((hobby, index) => (
                    <motion.div
                        key={hobby.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Card>
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <Heart className="h-5 w-5 text-pink-600" />
                                        <CardTitle className="text-lg">{hobby.name}</CardTitle>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleDelete(hobby.id)}
                                    >
                                        <Trash2 className="h-4 w-4 text-red-500" />
                                    </Button>
                                </div>
                                {hobby.description && (
                                    <CardDescription className="mt-2">{hobby.description}</CardDescription>
                                )}
                            </CardHeader>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {hobbies.length === 0 && (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <Heart className="h-12 w-12 text-slate-300 mb-4" />
                        <p className="text-slate-500">No hobbies yet. Add your interests!</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
