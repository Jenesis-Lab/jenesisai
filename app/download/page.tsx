"use client"

import { useEffect, useState } from "react"
import { Download } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { FRONTEND_PLATFORM_URL, PLATFORM_API_URL } from "@/lib/config"
import { compatibleInstaller, readDesktopManifest, type DesktopManifest, type Installer } from "@/lib/desktop-downloads"

type Availability = "loading" | "failed" | DesktopManifest

export default function DownloadPage() {
  const [availability, setAvailability] = useState<Availability>(PLATFORM_API_URL ? "loading" : "failed")
  const [primary, setPrimary] = useState<Installer | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!PLATFORM_API_URL) return
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15000)
    let active = true

    async function load() {
      try {
        const response = await fetch(`${PLATFORM_API_URL.replace(/\/$/, "")}/downloads/desktop`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error("Download check failed")
        const manifest = readDesktopManifest(await response.json())
        if (!active) return
        setAvailability(manifest)
        const match = await compatibleInstaller(manifest, navigator)
        if (active) setPrimary(match)
      } catch {
        if (active) setAvailability("failed")
      } finally {
        window.clearTimeout(timeout)
      }
    }

    void load()
    return () => {
      active = false
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [attempt])

  const manifest = typeof availability === "object" ? availability : null
  const choices = manifest?.installers.filter((installer) => installer.key !== primary?.key) ?? []
  const status = availability === "loading" ? "Checking for desktop installers…"
    : availability === "failed" ? "We couldn’t check which installers are available."
    : !availability.installers.length ? "No desktop installers are available right now."
    : availability.version ? `Desktop version ${availability.version}` : "Desktop installers available"

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pt-32 pb-24">
        <section className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl" style={{ textWrap: "balance" }}>
            Download Moonjaya Desktop
          </h1>
          <p className="mx-auto mt-4 max-w-[52ch] text-lg text-muted-foreground" style={{ textWrap: "balance" }}>
            Connect your computer to Moonjaya to send it tasks from your phone or the web while it’s on.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <Button asChild size="lg" className="h-auto min-h-12 max-w-full whitespace-normal px-5 text-base">
              {primary ? (
                <a href={primary.url} data-platform={primary.key}>
                  <Download aria-hidden />
                  Download for {primary.label}
                </a>
              ) : (
                <a href={FRONTEND_PLATFORM_URL}>Use Moonjaya on the web</a>
              )}
            </Button>
            <p role="status" className="text-sm text-muted-foreground">{status}</p>
            {availability === "failed" && PLATFORM_API_URL && (
              <Button variant="outline" onClick={() => {
                setAvailability("loading")
                setAttempt((count) => count + 1)
              }}>Check again</Button>
            )}
            {primary && (
              <a href={FRONTEND_PLATFORM_URL} className="text-sm underline underline-offset-4">Use Moonjaya on the web</a>
            )}
            {choices.length > 0 && (
              <div className="mt-4 border-t border-border pt-5">
                <h2 className="text-sm font-medium">
                  {primary ? "Other installers" : "Choose an installer for your computer"}
                </h2>
                <ul className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
                  {choices.map(({ key, label, url }) => (
                    <li key={key}>
                      <a href={url} data-platform={key} className="inline-flex items-center gap-1.5 py-2 underline underline-offset-4">
                        <Download className="h-4 w-4" aria-hidden />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Three facts, one line each — what changes once it's installed. */}
        <section className="mx-auto mt-16 grid max-w-3xl gap-6 sm:grid-cols-3">
          {[
            { t: "Pair once", d: "Sign in on the desktop app. That’s the whole setup." },
            { t: "Reach it from your phone", d: "Send tasks from anywhere; they run on your computer when it’s on." },
            { t: "You stay in control", d: "It only acts with your approval, and you can disconnect any time." },
          ].map((f) => (
            <div key={f.t} className="rounded-xl border border-border p-5">
              <h2 className="text-base font-semibold text-foreground">{f.t}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  )
}
