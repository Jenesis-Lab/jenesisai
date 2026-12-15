import type React from "react"
import type { Metadata } from "next"
import { SOCIAL_IMAGE } from "@/lib/product-media"

export const metadata: Metadata = {
  title: "Solutions — Research, Canvas & Team AI",
  description:
    "How Moonjaya fits your workflow: agentic research with cited sources, visual presentations on a drag-and-drop canvas, browser and code agents, and shareable team boards.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Moonjaya Solutions — Research, Canvas & Team AI",
    description:
      "From solo research to team collaboration — one agentic workspace for research, creation, and sharing.",
    url: "/solutions",
    images: [SOCIAL_IMAGE],
  },
}

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return children
}
