"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

export default function EducationPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Education</h1>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Manage your academic background
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <GraduationCap className="h-6 w-6 text-blue-600" />
                        <div>
                            <CardTitle>Education Management</CardTitle>
                            <CardDescription>
                                This page is under construction. You can add education management functionality similar to projects.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        The API endpoints are ready at /api/education. You can extend this page with a form to add educational qualifications including institution, degree, field of study, dates, and grades.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
