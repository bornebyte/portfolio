"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Plus, Trash2, Link2, ExternalLink } from "lucide-react"

interface SocialLink {
    id: string
    platform: string
    url: string
    order: number
}

const platforms = [
    "GitHub",
    "LinkedIn",
    "Twitter",
    "Instagram",
    "Facebook",
    "YouTube",
    "Medium",
    "Dev.to",
    "Portfolio",
    "Other",
]

export default function SocialLinksPage() {
    const [links, setLinks] = useState<SocialLink[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const [newLink, setNewLink] = useState({
        platform: "GitHub",
        url: "",
    })

    useEffect(() => {
        fetchLinks()
    }, [])

    const fetchLinks = async () => {
        try {
            const response = await fetch("/api/social")
            if (response.ok) {
                const data = await response.json()
                setLinks(data)
            }
        } catch (error) {
            console.error("Failed to fetch social links:", error)
        }
    }

    const handleAdd = async () => {
        if (!newLink.url) {
            toast.error("Please enter a URL")
            return
        }

        try {
            const response = await fetch("/api/social", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newLink),
            })

            if (response.ok) {
                toast.success("Social link added successfully!")
                setIsOpen(false)
                setNewLink({ platform: "GitHub", url: "" })
                fetchLinks()
            } else {
                toast.error("Failed to add social link")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    const handleDelete = async (id: string) => {
        try {
            const response = await fetch(`/api/social?id=${id}`, {
                method: "DELETE",
            })

            if (response.ok) {
                toast.success("Social link deleted successfully!")
                fetchLinks()
            } else {
                toast.error("Failed to delete social link")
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
                        Social Links
                    </h1>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                        Manage your social media and online presence
                    </p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Link
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add Social Link</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="platform">Platform</Label>
                                <Select
                                    value={newLink.platform}
                                    onValueChange={(value) =>
                                        setNewLink({ ...newLink, platform: value })
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {platforms.map((platform) => (
                                            <SelectItem key={platform} value={platform}>
                                                {platform}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="url">URL</Label>
                                <Input
                                    id="url"
                                    type="url"
                                    value={newLink.url}
                                    onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                                    placeholder="https://github.com/username"
                                />
                            </div>
                            <Button onClick={handleAdd} className="w-full">
                                Add Link
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {links.length === 0 ? (
                    <Card className="col-span-2">
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <Link2 className="h-12 w-12 text-slate-300 mb-4" />
                            <p className="text-slate-500">No social links yet</p>
                        </CardContent>
                    </Card>
                ) : (
                    links.map((link, index) => (
                        <motion.div
                            key={link.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Link2 className="h-5 w-5 text-blue-600" />
                                            <div>
                                                <CardTitle className="text-lg">{link.platform}</CardTitle>
                                                <CardDescription className="flex items-center gap-1">
                                                    <a
                                                        href={link.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="hover:text-blue-600 flex items-center gap-1"
                                                    >
                                                        {link.url}
                                                        <ExternalLink className="h-3 w-3" />
                                                    </a>
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleDelete(link.id)}
                                        >
                                            <Trash2 className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </div>
                                </CardHeader>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    )
}
