"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import api from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Save } from "lucide-react"

export default function EditPortfolioPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const { id } = use(params)
    const [portfolio, setPortfolio] = useState<any>(null)
    const [jsonContent, setJsonContent] = useState("")
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [templates, setTemplates] = useState<any[]>([])
    const [selectedTemplateId, setSelectedTemplateId] = useState("")

    // Explicitly unwrap params if needed in older Next.js/React versions, 
    // but standard Next.js 13/14 App Router params are objects.
    // Safely handling if params is a Promise in newer canary versions.
    // const id = params.id

    useEffect(() => {
        fetchPortfolio()
        fetchTemplates()
    }, [])

    const fetchTemplates = async () => {
        try {
            const res = await api.get("/templates")
            setTemplates(res.data)
        } catch (error) {
            console.error("Failed to fetch templates", error)
        }
    }

    const fetchPortfolio = async () => {
        try {
            const response = await api.get(`/portfolios/${id}`)
            setPortfolio(response.data)
            setJsonContent(JSON.stringify(response.data.content || {}, null, 2))
            setSelectedTemplateId(response.data.templateId?._id || response.data.templateId || "")
        } catch (error) {
            console.error("Failed to load portfolio", error)
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async () => {
        try {
            setSaving(true)
            const parsedContent = JSON.parse(jsonContent)
            await api.patch(`/portfolios/${id}`, {
                content: parsedContent,
                templateId: selectedTemplateId
            })
            alert("Saved successfully!")
        } catch (error) {
            console.error("Failed to save", error)
            alert("Invalid JSON or Server Error")
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <Loader2 className="mx-auto mt-10 h-8 w-8 animate-spin" />

    return (
        <div className="grid h-[calc(100vh-8rem)] gap-6 lg:grid-cols-2">
            <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Editor</h2>
                    <Button onClick={handleSave} disabled={saving}>
                        <Save className="mr-2 h-4 w-4" />
                        {saving ? "Saving..." : "Save Changes"}
                    </Button>
                </div>
                <div className="mb-4">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="template-select">
                        Template
                    </label>
                    <select
                        id="template-select"
                        className="flex h-10 w-full rounded-md border border-input bg-slate-950 text-slate-50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
                        value={selectedTemplateId}
                        onChange={(e) => setSelectedTemplateId(e.target.value)}
                    >
                        <option value="" disabled>Select a template</option>
                        {templates.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                    </select>
                </div>
                <Card className="flex-1 overflow-hidden">
                    <textarea
                        className="h-full w-full resize-none bg-slate-950 p-4 font-mono text-sm text-slate-50 focus:outline-none"
                        value={jsonContent}
                        onChange={(e) => setJsonContent(e.target.value)}
                    />
                </Card>
            </div>

            <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Preview</h2>
                    <Button variant="outline" asChild>
                        <a href={`http://localhost:3000/portfolios/public/${portfolio?.slug}`} target="_blank" rel="noopener noreferrer">
                            Open Live View
                        </a>
                    </Button>
                </div>
                <Card className="flex-1 overflow-auto bg-white p-4">
                    <pre className="text-xs">{JSON.stringify(JSON.parse(jsonContent || "{}"), null, 2)}</pre>
                    {/* In a real scenario, this would render the actual template components */}
                    <div className="mt-4 border-t pt-4">
                        <h1 className="text-4xl font-bold">{(JSON.parse(jsonContent || "{}").personalInfo || {}).name}</h1>
                        <p className="text-gray-600">{(JSON.parse(jsonContent || "{}").personalInfo || {}).bio}</p>
                    </div>
                </Card>
            </div>
        </div>
    )
}
