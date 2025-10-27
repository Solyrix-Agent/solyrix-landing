export async function fetchGeoForIp(ip: string) {
  try {
    const res = await fetch(`https://ipapi.co/${ip}/json/`)
    if (!res.ok) return null
    const data = await res.json()

    return {
      ip: data.ip,
      city: data.city,
      region: data.region,
      country: data.country_name,
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
      org: data.org,
      raw: data,
    }
  } catch (e) {
    console.error("IP lookup failed:", e)
    return null
  }
}

export function isPrivateIp(ip: string) {
  if (!ip) return true
  // handle IPv6 mapped IPv4 (::ffff:127.0.0.1)
  const last = ip.split(":").pop() || ip

  // Common private / loopback ranges
  if (last === "::1") return true
  if (/^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2[0-9]|3[0-1])\.)/.test(last)) return true
  return false
}
