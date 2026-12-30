import type React from "react"
import type { Metadata } from "next"
import { SOCIAL_IMAGE } from "@/lib/product-media"

const title = "Download Moonjaya Desktop"
const description = "Find an installer for your computer or use Moonjaya on the web."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/download" },
  openGraph: { title, description, url: "/download", images: [SOCIAL_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [SOCIAL_IMAGE] },
}

export default function DownloadLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
