"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import api from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewPortfolioPage() {
    const router = useRouter()
    const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm()
    const [templates, setTemplates] = useState<any[]>([])

    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const res = await api.get("/templates")
                setTemplates(res.data)
            } catch (error) {
                console.error("Failed to fetch templates", error)
            }
        }
        fetchTemplates()
    }, [])

    const onSubmit = async (data: any) => {
        try {
            // Initialize with basic content structure
            const payload = {
                ...data,
                content: {
                    personalInfo: { name: "", bio: "" },
                    skills: [],
                    projects: []
                },
                templateId: data.templateId || (templates[0]?._id),
            }
            await api.post("/portfolios", payload)
            router.push("/dashboard")
        } catch (error) {
            console.error("Failed to create portfolio", error)
            alert("Failed to create portfolio")
        }
    }

    return (
        <div className="mx-auto max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle>Create New Portfolio</CardTitle>
                    <CardDescription>Give your portfolio a title and a unique slug.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Portfolio Title</Label>
                            <Input id="title" placeholder="My Awesome Portfolio" {...register("title", { required: true })} />
                            {errors.title && <span className="text-sm text-red-500">Title is required</span>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="slug">Slug (URL)</Label>
                            <Input id="slug" placeholder="my-portfolio" {...register("slug", { required: true })} />
                            {errors.slug && <span className="text-sm text-red-500">Slug is required</span>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="templateId">Template</Label>
                            <select
                                id="templateId"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                {...register("templateId", { required: true })}
                            >
                                <option value="" disabled>Select a template</option>
                                {templates.map((t) => (
                                    <option key={t._id} value={t._id}>
                                        {t.name}
                                    </option>
                                ))}
                            </select>
                            {errors.templateId && <span className="text-sm text-red-500">Template is required</span>}
                        </div>

                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Creating..." : "Create Portfolio"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
