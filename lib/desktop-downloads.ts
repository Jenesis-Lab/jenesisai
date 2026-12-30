const labels = {
  "mac-arm64": "Mac (Apple silicon)",
  "mac-x64": "Mac (Intel)",
  "windows-x64": "Windows (x64)",
  "linux-x64": "Linux (x64)",
} as const

type PlatformKey = keyof typeof labels
export type Installer = { key: PlatformKey; label: string; url: string }
export type DesktopManifest = { version: string | null; installers: Installer[] }

function isPlatform(key: unknown): key is PlatformKey {
  return typeof key === "string" && Object.hasOwn(labels, key)
}

// Only the manifest supplies links. An unusable response is a failed check,
// distinct from the API successfully reporting no published installers.
export function readDesktopManifest(data: unknown): DesktopManifest {
  const invalid = new Error("Invalid desktop manifest")
  if (!data || typeof data !== "object") throw invalid
  const { available, platforms, version } = data as Record<string, unknown>
  if (!Array.isArray(platforms) || available !== (platforms.length > 0)) throw invalid

  const installers: Installer[] = []
  for (const item of platforms) {
    if (!item || typeof item.key !== "string") throw invalid
    const key: unknown = item.key
    if (!isPlatform(key)) continue
    if (typeof item.url !== "string") throw invalid
    // A standalone URL parser repairs missing slashes. An HTTPS page can
    // instead resolve the same string as a path on the landing site.
    const authority = /^https:\/\/([^/?#]+)/i.exec(item.url)?.[1]
    if (!authority || authority.includes("@") || authority.endsWith(":")) throw invalid
    if (/[\\\s\p{Cc}]|%(?![\da-f]{2})/iu.test(item.url)) throw invalid
    const url = new URL(item.url)
    if (url.protocol !== "https:" || url.username || url.password) throw invalid
    if (new URL(item.url, "https://landing.invalid/download").href !== url.href) throw invalid
    if (installers.some((installer) => installer.key === key)) throw invalid
    installers.push({ key, label: labels[key], url: item.url })
  }
  if (available && !installers.length) throw invalid
  return { version: typeof version === "string" ? version : null, installers }
}

type Device = Pick<Navigator, "userAgent" | "maxTouchPoints"> & {
  userAgentData?: {
    mobile: boolean
    platform: string
    getHighEntropyValues: (keys: string[]) => Promise<{ architecture?: string; bitness?: string }>
  }
}

// The API suggestion and even "Intel Mac OS X" in a browser UA can be
// guesses. Use the UA only to exclude phones and iPads in desktop mode.
export async function compatibleInstaller({ installers }: DesktopManifest, device: Device) {
  const hints = device.userAgentData
  if (!installers.length || !hints || hints.mobile !== false) return null
  if (/android|iphone|ipad|ipod|mobile/i.test(device.userAgent)) return null
  if (hints.platform === "macOS" && device.maxTouchPoints > 1) return null

  const os = hints.platform
  if (os !== "macOS" && os !== "Windows" && os !== "Linux") return null
  try {
    const { architecture, bitness } = await hints.getHighEntropyValues(["architecture", "bitness"])
    if (bitness !== "64") return null
    let key: PlatformKey
    if (os === "macOS" && architecture === "arm") key = "mac-arm64"
    else if (architecture !== "x86") return null
    else if (os === "macOS") key = "mac-x64"
    else key = os === "Windows" ? "windows-x64" : "linux-x64"
    return installers.find((installer) => installer.key === key) ?? null
  } catch {
    // Hints are optional. Keep all published choices and default to the web.
    return null
  }
}
