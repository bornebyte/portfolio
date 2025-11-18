"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase } from "lucide-react"

export default function ExperiencePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Work Experience</h1>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Manage your professional work history
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <Briefcase className="h-6 w-6 text-blue-600" />
                        <div>
                            <CardTitle>Work Experience Management</CardTitle>
                            <CardDescription>
                                This page is under construction. You can add experience management functionality similar to projects.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        The API endpoints are ready at /api/experience. You can extend this page with a form to add work experiences including company, position, dates, and description.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
