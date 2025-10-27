"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type LogEntry = {
	ts: string
	ip: string
	ua?: string | null
	geo?: {
		ip?: string
		city?: string
		region?: string
		country?: string
		latitude?: number
		longitude?: number
		timezone?: string
		org?: string
	} | null
	headers?: Record<string, string | null>
}

type LogsResponse = {
	total: number
	returned: number
	logs: LogEntry[]
}

export default function LogsConsolePage() {
	const [logs, setLogs] = useState<LogEntry[]>([])
	const [total, setTotal] = useState(0)
	const [error, setError] = useState<string | null>(null)
	const [isLoading, setIsLoading] = useState(true)

	const fetchLogs = async () => {
		try {
			const response = await fetch("/api/logs?limit=100")
			if (!response.ok) {
				throw new Error("Failed to fetch logs")
			}
			const data: LogsResponse = await response.json()
			setLogs(data.logs.reverse()) // Most recent first
			setTotal(data.total)
			setError(null)
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unknown error")
			console.error("Error fetching logs:", err)
		} finally {
			setIsLoading(false)
		}
	}

	useEffect(() => {
		fetchLogs()
		// Poll every 5 seconds
		const interval = setInterval(fetchLogs, 5000)
		return () => clearInterval(interval)
	}, [])

	const formatDate = (ts: string) => {
		const date = new Date(ts)
		return date.toLocaleString()
	}

	if (error) {
		return (
			<div className="container mx-auto p-6">
				<Card className="border-red-500">
					<CardHeader>
						<CardTitle className="text-red-600">Error Loading Logs</CardTitle>
					</CardHeader>
					<CardContent>
						<p>{error}</p>
					</CardContent>
				</Card>
			</div>
		)
	}

	return (
		<div className="container mx-auto p-6 space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold">IP Logs Console</h1>
					<p className="text-muted-foreground">
						Real-time IP tracking and geolocation data
					</p>
				</div>
				<div className="flex gap-2 items-center">
					<Badge variant="outline">
						Total: {total}
					</Badge>
					<Badge variant="outline">
						Showing: {logs.length}
					</Badge>
					{isLoading && (
						<Badge variant="secondary">Loading...</Badge>
					)}
				</div>
			</div>

			<div className="grid gap-4">
				{logs.length === 0 ? (
					<Card>
						<CardContent className="p-12 text-center">
							<div className="space-y-4">
								<p className="text-muted-foreground text-lg">
									No logs yet.
								</p>
								<div className="space-y-2">
									<p className="text-sm">To create your first log entry, visit:</p>
									<a 
										href="/api/geo" 
										target="_blank"
										className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
									>
										Visit /api/geo
									</a>
								</div>
								<p className="text-xs text-muted-foreground mt-4">
									This page auto-refreshes every 5 seconds
								</p>
							</div>
						</CardContent>
					</Card>
				) : (
					logs.map((log, index) => (
						<Card key={`${log.ts}-${index}`} className="hover:bg-accent/50 transition-colors">
							<CardContent className="p-4">
								<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
									<div>
										<div className="text-xs text-muted-foreground mb-1">Timestamp</div>
										<div className="font-mono text-sm">{formatDate(log.ts)}</div>
									</div>
									<div>
										<div className="text-xs text-muted-foreground mb-1">IP Address</div>
										<Badge variant="default" className="font-mono">
											{log.ip}
										</Badge>
									</div>
									<div className="md:col-span-2">
										<div className="text-xs text-muted-foreground mb-1">Location</div>
										{log.geo ? (
											<div className="text-sm">
												{log.geo.city && `${log.geo.city}, `}
												{log.geo.region && `${log.geo.region}, `}
												{log.geo.country || "Unknown"}
												{log.geo.latitude && log.geo.longitude && (
													<span className="text-muted-foreground ml-2">
														({log.geo.latitude.toFixed(4)}, {log.geo.longitude.toFixed(4)})
													</span>
												)}
											</div>
										) : (
											<div className="text-sm text-muted-foreground">
												Private/Local IP
											</div>
										)}
									</div>
								</div>

								{log.ua && (
									<div className="mt-3 pt-3 border-t">
										<div className="text-xs text-muted-foreground mb-1">User Agent</div>
										<div className="text-xs font-mono text-muted-foreground truncate">
											{log.ua}
										</div>
									</div>
								)}

								{log.geo?.org && (
									<div className="mt-2">
										<div className="text-xs text-muted-foreground mb-1">Organization</div>
										<div className="text-xs">{log.geo.org}</div>
									</div>
								)}

								<details className="mt-3 pt-3 border-t">
									<summary className="text-xs text-muted-foreground cursor-pointer hover:text-foreground">
										Show Headers & Raw Data
									</summary>
									<pre className="mt-2 p-3 bg-muted rounded text-xs overflow-x-auto">
										{JSON.stringify({ headers: log.headers, geo: log.geo }, null, 2)}
									</pre>
								</details>
							</CardContent>
						</Card>
					))
				)}
			</div>

			{logs.length > 0 && (
				<div className="text-center text-sm text-muted-foreground">
					Auto-refreshing every 5 seconds
				</div>
			)}
		</div>
	)
}
