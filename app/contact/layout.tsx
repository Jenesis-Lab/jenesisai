import type React from "react"
import type { Metadata } from "next"
import { SOCIAL_IMAGE } from "@/lib/product-media"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Moonjaya team — questions, feedback, enterprise inquiries, or support. We'd love to hear from you.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Moonjaya",
    description: "Questions, feedback, or enterprise inquiries — get in touch with the Moonjaya team.",
    url: "/contact",
    images: [SOCIAL_IMAGE],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
