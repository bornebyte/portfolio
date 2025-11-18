"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Mail, MailOpen, Trash2 } from "lucide-react"
import { toast } from "sonner"

interface Message {
    id: string
    name: string
    email: string
    subject: string | null
    message: string
    read: boolean
    createdAt: string
}

export default function MessagesPage() {
    const [messages, setMessages] = useState<Message[]>([])

    useEffect(() => {
        fetchMessages()
    }, [])

    const fetchMessages = async () => {
        try {
            const response = await fetch("/api/contact")
            if (response.ok) {
                const data = await response.json()
                setMessages(data)
            }
        } catch (error) {
            console.error("Failed to fetch messages:", error)
        }
    }

    const handleDelete = async (id: string) => {
        try {
            const response = await fetch(`/api/contact?id=${id}`, {
                method: "DELETE",
            })

            if (response.ok) {
                toast.success("Message deleted successfully!")
                fetchMessages()
            } else {
                toast.error("Failed to delete message")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Contact Messages
                </h1>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Messages from your portfolio contact form
                </p>
            </div>

            <div className="space-y-4">
                {messages.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <Mail className="h-12 w-12 text-slate-300 mb-4" />
                            <p className="text-slate-500">No messages yet</p>
                        </CardContent>
                    </Card>
                ) : (
                    messages.map((message, index) => (
                        <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card>
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            {message.read ? (
                                                <MailOpen className="h-5 w-5 text-slate-400 mt-1" />
                                            ) : (
                                                <Mail className="h-5 w-5 text-blue-600 mt-1" />
                                            )}
                                            <div>
                                                <CardTitle className="text-lg">{message.name}</CardTitle>
                                                <CardDescription>
                                                    {message.email}
                                                    {message.subject && ` • ${message.subject}`}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {!message.read && (
                                                <Badge variant="default" className="bg-blue-600">
                                                    New
                                                </Badge>
                                            )}
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleDelete(message.id)}
                                            >
                                                <Trash2 className="h-4 w-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                                        {message.message}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-4">
                                        {new Date(message.createdAt).toLocaleString()}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    )
}
