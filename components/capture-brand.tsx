/**
 * These product captures predate Moonjaya. Keep the recordings and screenshots
 * intact and put the current identity in the old toolbar slot. Coordinates
 * are in each original capture's pixels. Remove the entry when replacing it.
 */
const captures: Record<string, "sidebar" | "viewer" | "browser"> = {
  "/product/shots/research-answer-with-citations.webp": "sidebar",
  "/product/shots/added-to-canvas.webp": "sidebar",
  "/product/shots/explainer-pdf-viewer.webp": "viewer",
  "/slides/slide3_light.webp": "browser",
}

// Branded captures stay anchored to their top-left corner on narrow phones.
export function capturePosition(src: string) {
  return captures[src] ? "object-left-top" : "object-top"
}

export function CaptureBrand({ src }: { src: string }) {
  const slot = captures[src]
  if (!slot) return null
  const browser = slot === "browser"
  const x = browser ? 24 : slot === "viewer" ? 104 : 10

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox={browser ? "0 0 1600 925" : "0 0 1464 823"}
      preserveAspectRatio="xMinYMin slice"
    >
      <g transform={`translate(${x} 6)`}>
        <rect
          x="-5" y="-4" width={browser ? 36 : 122} height={slot === "viewer" ? 38 : 34}
          className={browser ? "fill-[#f9fbfc] dark:fill-[#070b13]" : undefined}
          fill={slot === "sidebar" ? "#f3f4ef" : "#f6f6f4"}
        />
        <image href="/brand/Moonjaya.svg" width="26" height="26" style={{ clipPath: "inset(0 round 6px) fill-box" }} />
        {!browser && <text x="33" y="19" fill="#171716" fontSize="16" className="jenesis-wordmark">Moonjaya</text>}
      </g>
    </svg>
  )
}
