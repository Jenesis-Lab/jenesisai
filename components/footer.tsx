import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"

export default function Footer() {
  const sections = [
    {
      title: "Product",
      links: [
        { name: "Pricing", href: "/pricing" },
        { name: "Download", href: "/download" },
        { name: "Solutions", href: "/solutions" },
      ],
    },
    {
      title: "Company",
      links: [{ name: "Contact", href: "/contact" }],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy", href: "/privacy" },
        { name: "Terms", href: "/terms" },
        { name: "Security", href: "/security" },
      ],
    },
  ]

  return (
    <footer className="border-t border-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <BrandLogo className="mb-4" />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              A workspace where Imagination meets Intelligence
            </p>
          </div>

          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-medium text-sm mb-4 text-foreground">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">© 2026 JenesisLab. All rights reserved.</p>
          <div className="flex gap-4">
            <Link
              href="https://x.com/jenesisai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground text-xs transition-colors"
            >
              X
            </Link>
            <Link
              href="https://github.com/Jenesis-Lab"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground text-xs transition-colors"
            >
              GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/company/jenesisai/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground text-xs transition-colors"
            >
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
