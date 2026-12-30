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

for (const url of ["https:assets.test/file.msi", "https:/assets.test/file.msi"]) {
  test("reject a URL that resolves against the landing page: " + url, () => {
    assert.notEqual(new URL(url).href, new URL(url, "https://landing.test/download").href)
    assert.throws(() => manifest({ ...win, url }))
  })
}

test("reject ambiguous installer links even alongside a valid platform", () => {
  for (const url of [
    "//assets.test/file", "/file", "file", "http://assets.test/file", "https://",
    "https:///assets.test/file", "https:////assets.test/file", "https:\\\\assets.test\\file",
    "https://assets.test\\file", "https://assets.test:/file", "https://assets.test:99999/file",
    "https://@assets.test/file", "https://user:pass@assets.test/file",
    " https://assets.test/file", "https://assets.test/file ", "https://assets.\ntest/file",
    "https://assets.test/\u0000file", "https://assets.test/bad%2", "https://assets.test/file?x=%zz",
  ]) assert.throws(() => manifest(mac, { ...win, url }), JSON.stringify(url))
})

test("preserve published HTTPS links exactly through selection, including signed queries", async () => {
  for (const url of [
    "https://assets.test/v2/Setup%20x64.msi?key=A%2fb%2BC%3D&n=1&n=2&empty=&sig=x+y",
    "HTTPS://CDN.example.test:443//builds/app.msi?return=https%3A%2F%2Fapp.test%2F#install",
    "https://[2001:db8::1]:8443/setup.msi?key=one%40two",
  ]) {
    const result = manifest(mac, { ...win, url })
    assert.equal(result.installers[1].url, url)
    assert.equal((await compatibleInstaller(result, device("Windows", "x86"))).url, url)
    assert.equal(new URL(url, "https://landing.test/download").href, new URL(url).href)
  }
})
