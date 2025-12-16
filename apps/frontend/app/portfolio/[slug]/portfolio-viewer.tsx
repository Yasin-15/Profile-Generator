"use client"

import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"
import ModernTemplate from "@/components/templates/ModernTemplate"
import ClassicTemplate from "@/components/templates/ClassicTemplate"
import api from "@/lib/api"

// We can probably use a simplified fetch here since it's public,
// but relying on api.ts instance is fine if it doesn't force auth globally (interceptor checks token presence).
// If user is logged out (public visitor), no token, so it counts as public request.

export default function PortfolioViewer({ slug }: { slug: string }) {
    const [portfolio, setPortfolio] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                // Use the full URL or ensure api base is correct. 
                // Using axios instance from api.ts which points to localhost:3000
                const res = await api.get(`/portfolios/public/${slug}`)
                setPortfolio(res.data)
            } catch (err) {
                console.error("Failed to fetch public portfolio", err)
                setError(true)
            } finally {
                setLoading(false)
            }
        }
        fetchPortfolio()
    }, [slug])

    if (loading) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-gray-50">
                <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>
        )
    }

    if (error || !portfolio) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900">404</h1>
                    <p className="mt-2 text-gray-600">Portfolio not found</p>
                </div>
            </div>
        )
    }

    // Determine template
    const templateCode = portfolio.templateId?.code || "modern" // fallback

    switch (templateCode) {
        case "classic":
            return <ClassicTemplate portfolio={portfolio} />
        case "modern":
        default:
            return <ModernTemplate portfolio={portfolio} />
    }
}
