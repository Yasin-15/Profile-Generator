"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import api from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Plus } from "lucide-react"

export default function DashboardPage() {
    const [portfolios, setPortfolios] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchPortfolios()
    }, [])

    const fetchPortfolios = async () => {
        try {
            const response = await api.get("/portfolios")
            setPortfolios(response.data)
        } catch (error) {
            console.error("Failed to fetch portfolios", error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this portfolio?")) return
        try {
            await api.delete(`/portfolios/${id}`)
            fetchPortfolios()
        } catch (error) {
            console.error("Failed to delete portfolio", error)
        }
    }

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                    <p className="text-muted-foreground">Manage your portfolios.</p>
                </div>
                <Button asChild>
                    <Link href="/dashboard/portfolios/new">
                        <Plus className="mr-2 h-4 w-4" /> Create Portfolio
                    </Link>
                </Button>
            </div>

            {portfolios.length === 0 ? (
                <Card className="border-dashed">
                    <CardHeader className="text-center">
                        <CardTitle>No portfolios found</CardTitle>
                        <CardDescription>Create your first portfolio to get started.</CardDescription>
                    </CardHeader>
                </Card>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {portfolios.map((portfolio) => (
                        <Card key={portfolio._id}>
                            <CardHeader>
                                <CardTitle>{portfolio.title}</CardTitle>
                                <CardDescription>/{portfolio.slug}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    Template: {portfolio.templateId || "Default"}
                                </p>
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/dashboard/portfolios/${portfolio._id}`}>Edit</Link>
                                </Button>
                                <Button variant="destructive" size="sm" onClick={() => handleDelete(portfolio._id)}>
                                    Delete
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
