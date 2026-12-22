// Run with node --experimental-strip-types --test scripts/downloads.test.mjs
import assert from "node:assert/strict"
import test from "node:test"
import { compatibleInstaller, readDesktopManifest } from "../lib/desktop-downloads.ts"

const mac = { key: "mac-arm64", label: "Mac", url: "https://example.test/arm.dmg" }
const win = { key: "windows-x64", url: "https://example.test/x64.msi" }
const intel = { key: "mac-x64", url: "https://example.test/x64.dmg" }
const linux = { key: "linux-x64", url: "https://example.test/amd64.AppImage" }
const manifest = (...platforms) => readDesktopManifest({
  version: "0.1.26", suggested: "mac-arm64", available: platforms.length > 0, platforms,
})
const macUA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"
function device(platform, architecture, bitness = "64") {
  return {
    userAgent: platform === "macOS" ? macUA : platform,
    maxTouchPoints: 0,
    userAgentData: { platform, mobile: false, getHighEntropyValues: async () => ({ architecture, bitness }) },
  }
}

test("a Mac UA or server suggestion alone cannot choose an installer", async () => {
  const current = manifest(mac)
  assert.equal(current.installers[0].label, "Mac (Apple silicon)")
  for (const visitor of [
    { userAgent: macUA }, { userAgent: "Unknown" }, { userAgent: "iPhone" },
    device("macOS", "x86"), device("macOS", ""), device("macOS", "arm", ""),
    device("Windows", "x86"), device("Linux", "x86"), device("Android", "arm"),
    { ...device("macOS", "arm"), maxTouchPoints: 5 },
    { ...device("macOS", "arm"), userAgent: "iPhone Mobile" },
  ]) assert.equal(await compatibleInstaller(current, visitor), null)
  const denied = device("macOS", "arm")
  denied.userAgentData.getHighEntropyValues = async () => { throw new Error("denied") }
  assert.equal(await compatibleInstaller(current, denied), null)
  assert.equal((await compatibleInstaller(current, device("macOS", "arm"))).url, mac.url)
})

test("only a matching published binary can take priority, regardless of order", async () => {
  const all = manifest(linux, mac, intel, win)
  for (const [os, cpu, expected] of [
    ["Windows", "x86", win], ["Linux", "x86", linux], ["macOS", "arm", mac], ["macOS", "x86", intel],
  ]) assert.equal((await compatibleInstaller(all, device(os, cpu))).url, expected.url)
  assert.equal(await compatibleInstaller(all, device("Windows", "arm")), null)
  assert.equal(await compatibleInstaller(all, device("Linux", "x86", "32")), null)
  const mobile = device("Windows", "x86")
  mobile.userAgentData.mobile = true
  assert.equal(await compatibleInstaller(all, mobile), null)
})

test("empty is a successful check, malformed or conflicting data is not", async () => {
  assert.equal(await compatibleInstaller(manifest(), device("macOS", "arm")), null)
  assert.throws(() => readDesktopManifest(null))
  assert.throws(() => readDesktopManifest({ available: true, platforms: [] }))
  assert.throws(() => readDesktopManifest({ available: false, platforms: [mac] }))
  assert.throws(() => manifest({ ...mac, url: "http://example.test/file" }))
  assert.throws(() => manifest(mac, mac))
})
