import type React from "react"
import type { Metadata } from "next"
import { SOCIAL_IMAGE } from "@/lib/product-media"

export const metadata: Metadata = {
  title: "Download Moonjaya Desktop — Mac, Windows & Linux",
  description:
    "Install Moonjaya Desktop on your computer and sign in once. From then on, work from your phone or the web on that computer whenever it's on — your files, your tools, your logins.",
  alternates: { canonical: "/download" },
  openGraph: {
    title: "Download Moonjaya Desktop",
    description:
      "Install once on your Mac, Windows PC, or Linux computer. Then send work to it from anywhere.",
    url: "/download",
    images: [SOCIAL_IMAGE],
  },
}

export default function DownloadLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
