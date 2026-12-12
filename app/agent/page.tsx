import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { CONTACT_EMAIL } from "@/lib/config"

export const metadata: Metadata = {
  title: "JenesisLab-Agent",
  description:
    "How JenesisLab's browsing agent identifies itself to websites, what it does, and how site owners can verify, allow or block it.",
  alternates: {
    canonical: "/agent",
  },
}

// The agent's own description, linked from its User-Agent token
// (browser-ai agent-identity.js) and from its Cloudflare Verified submission
// (JEN-66). Keep it in step with those two.
const AGENT_URL = "https://api.jenesislab.com"
const DIRECTORY_URL = `${AGENT_URL}/.well-known/http-message-signatures-directory`
const TOKEN = "JenesisLab-Agent/1.0 (+https://jenesislab.com/agent)"

const Code = ({ children }: { children: string }) => (
  <code className="rounded bg-muted px-1.5 py-0.5 text-sm">{children}</code>
)

const sections: Array<{ title: string; body: React.ReactNode }> = [
  {
    title: "What it is",
    body: (
      <p>
        JenesisLab-Agent is the browser JenesisLab uses when a signed-in person asks it to do something on a website,
        like checking showtimes or filling in a form. It visits only the pages that person&apos;s task needs, one task
        at a time. It is not a crawler, and nothing it reads is used to train AI models.
      </p>
    ),
  },
  {
    title: "How it identifies itself",
    body: (
      <>
        <p className="mb-3">
          It never hides that it is automated. Its User-Agent is Chrome&apos;s own, with this token added:
        </p>
        <p className="mb-3">
          <Code>{TOKEN}</Code>
        </p>
        <p>
          Each request from our cloud browser is also signed with Web Bot Auth (HTTP Message Signatures, RFC 9421)
          and carries <Code>{`Signature-Agent: "${AGENT_URL}"`}</Code>. The public key is published at{" "}
          <a href={DIRECTORY_URL} className="text-indigo-500 hover:underline break-all">
            {DIRECTORY_URL}
          </a>
          . Anyone can send our User-Agent, so check the signature before you trust it.
        </p>
      </>
    ),
  },
  {
    title: "What it won't do",
    body: (
      <p>
        It does not try to get past bot checks, CAPTCHAs, sign-in walls or paywalls. When it meets one, it stops and
        hands the page to the person it is working for. Payments, sign-ins and agreements are always that person&apos;s
        own steps.
      </p>
    ),
  },
  {
    title: "Allowing or blocking it",
    body: (
      <p>
        You decide whether it may use your site. Allow or block it by the <Code>JenesisLab-Agent</Code> token, or by
        its verified signature in your bot management tool (Cloudflare, Akamai, HUMAN and others check Web Bot Auth
        signatures). If you block it, JenesisLab tells the person it could not open your site.
      </p>
    ),
  },
]

export default function AgentPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight mb-3">JenesisLab-Agent</h1>
          <p className="text-muted-foreground mb-12 leading-relaxed">
            The browsing agent that works on websites for JenesisLab&apos;s users, and how to recognize it.
          </p>

          <div className="space-y-10 mb-16">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-xl font-semibold mb-3">{s.title}</h2>
                <div className="text-muted-foreground leading-relaxed">{s.body}</div>
              </section>
            ))}
          </div>

          <p className="text-muted-foreground leading-relaxed">
            Questions or a problem with our agent on your site? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-500 hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
