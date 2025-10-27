import { put, list } from "@vercel/blob"
import { fetchGeoForIp, isPrivateIp } from "./../../../lib/ip-geo"

type LogEntry = {
	ts: string
	ip: string
	ua?: string | null
	geo?: Record<string, unknown> | null
	headers?: Record<string, string | null>
}

function getClientIp(headers: Headers) {
	// Prefer X-Forwarded-For (may contain comma-separated list)
	const xff = headers.get("x-forwarded-for")
	if (xff) return xff.split(",")[0].trim()

	const xr = headers.get("x-real-ip")
	if (xr) return xr

	return (
		headers.get("cf-connecting-ip") ||
		headers.get("fastly-client-ip") ||
		headers.get("true-client-ip") ||
		"127.0.0.1"
	)
}

async function writeLog(entry: LogEntry) {
	try {
		const blobName = "solyrix/ip_logs.jsonl"
		const logLine = JSON.stringify(entry) + "\n"

		// Find existing blob using list API
		let existingContent = ""
		
		try {
			const { blobs } = await list({
				token: process.env.BLOB_READ_WRITE_TOKEN,
				prefix: "solyrix/",
			})
			
			const existingBlob = blobs.find((blob) => blob.pathname === blobName)
			
			if (existingBlob) {
				const response = await fetch(existingBlob.url)
				if (response.ok) {
					existingContent = await response.text()
				}
			}
		} catch {
			// Blob doesn't exist yet or list failed, start fresh
		}

		// Upload the updated content
		await put(blobName, existingContent + logLine, {
			access: "public",
			token: process.env.BLOB_READ_WRITE_TOKEN,
		})
	} catch (e) {
		// Swallow write errors but print to server console for visibility
		console.error("Failed to write IP log:", e)
	}
}

export async function GET(req: Request) {
	const headers = req.headers
	const ip = getClientIp(headers)
	const ua = headers.get("user-agent")

	console.log("Detected IP:", ip)
	console.log("Has BLOB_READ_WRITE_TOKEN:", !!process.env.BLOB_READ_WRITE_TOKEN)

	// If private/local IP, we won't call the external lookup provider
	const geo = isPrivateIp(ip) ? null : await fetchGeoForIp(ip)

	const entry: LogEntry = {
		ts: new Date().toISOString(),
		ip,
		ua,
		geo,
		headers: {
			host: headers.get("host"),
			referer: headers.get("referer"),
			"x-forwarded-for": headers.get("x-forwarded-for"),
			"x-real-ip": headers.get("x-real-ip"),
		},
	}

	console.log("Logging entry:", JSON.stringify(entry))

	// Fire-and-forget write (await so we at least attempt to persist during the request)
	await writeLog(entry)

	return new Response(JSON.stringify({ ip, geo }), {
		status: 200,
		headers: { "Content-Type": "application/json" },
	})
}

