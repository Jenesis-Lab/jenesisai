// After a static build, run with an existing Playwright + Chromium installation:
// node scripts/check-download-focus.mjs
// All responses are local. Never navigate to the app or fetch an installer.
import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { resolve } from "node:path"

const { chromium } = createRequire(import.meta.url)("playwright")
const origin = "https://landing.test"
const installer = "https://assets.test/desktop.msi"
const web = process.env.NEXT_PUBLIC_FRONTEND_PLATFORM_URL || "https://app.moonjaya.com"
const browser = await chromium.launch({ chromiumSandbox: true })

async function check(hintsReadyFirst) {
  const context = await browser.newContext({ viewport: { width: 320, height: 700 }, serviceWorkers: "block" })
  const manifest = Promise.withResolvers()
  try {
    const page = await context.newPage()
    page.setDefaultTimeout(8000)
    await context.route("**/*", async (route) => {
      const url = new URL(route.request().url())
      if (url.pathname.endsWith("/downloads/desktop")) {
        await manifest.promise
        return route.fulfill({
          headers: { "access-control-allow-origin": origin },
          json: { available: true, platforms: [{ key: "windows-x64", url: installer }] },
        })
      }
      if (url.origin !== origin) return route.abort()
      if (url.pathname === "/download") return route.fulfill({ path: resolve("out/download.html") })
      if (url.pathname.startsWith("/_next/static/")) return route.fulfill({ path: resolve("out" + url.pathname) })
      return route.abort()
    })
    await page.addInitScript(() => {
      const hints = Promise.withResolvers()
      window.releaseHints = () => hints.resolve({ architecture: "x86", bitness: "64" })
      Object.defineProperty(navigator, "userAgentData", {
        value: { platform: "Windows", mobile: false, getHighEntropyValues: () => hints.promise },
      })
      window.activations = []
      document.addEventListener("click", (event) => {
        const link = event.target.closest("main a")
        if (!link) return
        event.preventDefault()
        window.activations.push(link.href)
      }, true)
    })
    await Promise.all([
      page.waitForRequest("**/downloads/desktop"),
      page.goto(origin + "/download", { waitUntil: "domcontentloaded" }),
    ])
    const webLink = page.getByRole("link", { name: "Use Moonjaya on the web", exact: true })
    const download = page.getByRole("link", { name: "Download for Windows (x64)", exact: true })
    if (hintsReadyFirst) await page.evaluate(() => window.releaseHints())
    else {
      manifest.resolve()
      await page.locator("main [data-platform='windows-x64']").waitFor()
    }

    await webLink.focus()
    const original = await webLink.elementHandle()
    if (hintsReadyFirst) manifest.resolve()
    else await page.evaluate(() => window.releaseHints())
    await page.locator("main [data-platform='windows-x64'].bg-primary").waitFor()
    await download.waitFor()
    assert.equal(await original.evaluate((link) => link === document.activeElement), true)
    assert.equal(await original.evaluate((link) => link.href), new URL(web).href)
    await page.keyboard.press("Enter")
    assert.deepEqual(await page.evaluate(() => window.activations), [new URL(web).href])
    await page.keyboard.press("Tab")
    assert.equal(await download.evaluate((link) => link === document.activeElement), true)
    await page.keyboard.press("Enter")
    assert.deepEqual(await page.evaluate(() => window.activations), [new URL(web).href, installer])
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    console.log("Passed at 320px", hintsReadyFirst ? "hints ready first" : "manifest first")
  } finally {
    manifest.resolve()
    await context.close()
  }
}

try {
  await check(false)
  await check(true)
} finally {
  await browser.close()
}
