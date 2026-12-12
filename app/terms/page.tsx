import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { CONTACT_EMAIL } from "@/lib/config"

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of JenesisLab — accounts, subscriptions and credits, acceptable use, content ownership, and AI output disclaimers.",
  alternates: {
    canonical: "/terms",
  },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight mb-3">Terms of Service</h1>
          <p className="text-muted-foreground text-sm mb-12">Last updated: December 12, 2026</p>

          <div className="space-y-10 text-sm leading-relaxed text-muted-foreground [&_h2]:text-foreground [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mb-3 [&_strong]:text-foreground">
            <section>
              <h2>1. Agreement</h2>
              <p>
                These Terms of Service (&quot;Terms&quot;) govern your use of the JenesisLab websites and applications (the
                &quot;Service&quot;). By creating an account or using the Service, you agree to these Terms. If you use the
                Service on behalf of an organization, you represent that you have authority to bind that organization.
              </p>
            </section>

            <section>
              <h2>2. The Service</h2>
              <p>
                JenesisLab is an AI-powered visual workspace: agentic research, canvas boards, document and media tools,
                browser and code agents, and publishing features. We may add, change, or remove features as the product
                evolves.
              </p>
            </section>

            <section>
              <h2>3. Accounts</h2>
              <p>
                You must provide accurate information when creating an account and keep your credentials secure. You are
                responsible for activity under your account. You must be at least 13 years old to use the Service. If
                you are 13 to 17, you need a parent&apos;s or guardian&apos;s permission to use the Service.
              </p>
            </section>

            <section>
              <h2>4. Plans, credits, and billing</h2>
              <p className="mb-3">
                The Service uses credits to meter AI usage. Free accounts include monthly credits and small daily top-ups.
                Paid plans (such as Pro and Ultra) include larger monthly credit allowances and additional features, and
                are billed in advance on a monthly basis. Plans bought on our website are billed through Stripe. Plans
                bought in the iOS app are auto-renewable subscriptions billed by Apple through your Apple Account:
                payment is charged when you confirm the purchase, and the subscription renews each month at the price
                shown unless it is cancelled at least 24 hours before the end of the current period.
              </p>
              <p className="mb-3">
                You can cancel a subscription at any time; access continues until the end of the current billing cycle.
                A plan bought on our website is cancelled from the Billing page. A subscription bought in the iOS app is
                managed and cancelled in your App Store account settings, and refunds for it are handled by Apple under
                its own policies. Deleting your account does not cancel a subscription billed by Apple.
              </p>
              <p>
                Except where required by law, payments are non-refundable and unused credits expire as described on the
                pricing page.
              </p>
            </section>

            <section>
              <h2>5. Your content</h2>
              <p className="mb-3">
                You own the content you create or upload. You grant us the license needed to host, process, and display that
                content in order to operate the Service. If you publish a board, you make it publicly accessible and grant
                other users the ability to view it; you can unpublish it at any time.
              </p>
              <p>
                You are responsible for having the rights to the content you upload and for how you use AI outputs.
              </p>
            </section>

            <section>
              <h2>6. Acceptable use</h2>
              <p className="mb-3">
                You agree not to misuse the Service — including attempting to breach security, abusing or reselling credits,
                infringing others&apos; rights, generating unlawful or harmful content, scraping at scale, or interfering with
                other users. In particular, you may not access the Service by automated means (a bot, a script, or any
                client other than the apps and interfaces we provide) without our written permission; create or use more
                than one account to get around a usage limit or a suspension; or resell, relay or share access to the
                Service or its credits with others.
              </p>
              <p className="mb-3">
                The Service has usage limits. They depend on your plan, can change over time, and may be lower for new
                accounts or while the Service is busy; the app tells you when you reach one and when it frees up.
              </p>
              <p>
                We may limit, suspend or terminate accounts that violate these Terms.
              </p>
            </section>

            <section>
              <h2>7. AI outputs</h2>
              <p>
                AI-generated content can be inaccurate, incomplete, or biased. The Service may cite sources, but you should
                independently verify important information before relying on it. AI outputs are provided for your use and do
                not constitute professional advice.
              </p>
            </section>

            <section>
              <h2>8. Intellectual property</h2>
              <p>
                The Service, including its software, design, and branding, is owned by JenesisLab and its licensors. These
                Terms do not grant you any rights to our trademarks or branding.
              </p>
            </section>

            <section>
              <h2>9. Disclaimers and limitation of liability</h2>
              <p className="mb-3">
                The Service is provided &quot;as is&quot; without warranties of any kind, express or implied. We do not
                warrant that the Service will be uninterrupted, error-free, or that outputs will be accurate.
              </p>
              <p>
                To the maximum extent permitted by law, JenesisLab will not be liable for indirect, incidental, special,
                consequential, or punitive damages, or for lost profits or data. Our total liability for any claim relating
                to the Service is limited to the amount you paid us in the twelve months before the claim arose.
              </p>
            </section>

            <section>
              <h2>10. Termination</h2>
              <p>
                You may stop using the Service or delete your account at any time. We may suspend or terminate access for
                violations of these Terms or to protect the Service, and will make reasonable efforts to notify you.
              </p>
            </section>

            <section>
              <h2>11. Changes to these Terms</h2>
              <p>
                We may update these Terms from time to time. Material changes will be posted on this page with an updated
                date. Continuing to use the Service after changes take effect constitutes acceptance.
              </p>
            </section>

            <section>
              <h2>12. Contact</h2>
              <p>
                Questions about these Terms? Email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-500 hover:underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
