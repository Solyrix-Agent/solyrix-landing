import { list } from "@vercel/blob"

export async function GET(req: Request) {
	try {
		const { searchParams } = new URL(req.url)
		const limit = parseInt(searchParams.get("limit") || "100")
		const format = searchParams.get("format") || "json" // json or jsonl

		console.log("Fetching logs with token:", !!process.env.BLOB_READ_WRITE_TOKEN)

		// List blobs to find ip_logs.jsonl
		const { blobs } = await list({
			token: process.env.BLOB_READ_WRITE_TOKEN,
			prefix: "solyrix/",
		})

		console.log("Found blobs:", blobs.map(b => b.pathname))

		const logBlob = blobs.find((blob) => blob.pathname === "solyrix/ip_logs.jsonl")

		if (!logBlob) {
			console.log("No log blob found yet")
			return new Response(
				JSON.stringify({ 
					error: "No logs found yet. Visit /api/geo to create the first log.", 
					total: 0,
					returned: 0,
					logs: [] 
				}),
				{
					status: 200,
					headers: { "Content-Type": "application/json" },
				}
			)
		}

		// Fetch the blob content
		const response = await fetch(logBlob.url)
		if (!response.ok) {
			throw new Error("Failed to fetch blob content")
		}

		const content = await response.text()
		const lines = content.trim().split("\n").filter(Boolean)

		// Parse JSONL
		const allLogs = lines.map((line) => {
			try {
				return JSON.parse(line)
			} catch {
				return null
			}
		}).filter(Boolean)

		// Apply limit (get last N entries)
		const logs = allLogs.slice(-limit)

		// Return based on format
		if (format === "jsonl") {
			return new Response(logs.map((log) => JSON.stringify(log)).join("\n"), {
				status: 200,
				headers: {
					"Content-Type": "application/x-ndjson",
					"Content-Disposition": "attachment; filename=ip_logs.jsonl",
				},
			})
		}

		// Default: return as JSON array
		return new Response(
			JSON.stringify({
				total: allLogs.length,
				returned: logs.length,
				logs,
			}),
			{
				status: 200,
				headers: { "Content-Type": "application/json" },
			}
		)
	} catch (e) {
		console.error("Failed to fetch logs:", e)
		return new Response(
			JSON.stringify({
				error: "Failed to fetch logs",
				message: e instanceof Error ? e.message : "Unknown error",
			}),
			{
				status: 500,
				headers: { "Content-Type": "application/json" },
			}
		)
	}
}
