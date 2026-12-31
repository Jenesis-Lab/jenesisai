import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { CONTACT_EMAIL } from "@/lib/config"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Moonjaya collects, the AI services it shares data with and why, how long data is kept, and how to delete it.",
  alternates: {
    canonical: "/privacy",
  },
}

// The policy Moonjaya's founder approved on 2026-12-03 (JEN-35), checked
// against the code and production settings that day; section 6 (Connected
// apps) approved 2026-12-04 (JEN-42). The app's own copy
// (jenesisai-ui src/pages/Privacy.tsx) and the AI services the iOS/Android
// apps list before asking permission (jenesisai-ui src/lib/privacy/aiConsent.ts)
// say the same thing: change all three together.

const AI_SERVICES: Array<[string, string]> = [
  [
    "OpenRouter",
    "passes each request to the AI model in use: Anthropic (Claude), OpenAI (GPT), Google (Gemini), xAI (Grok), TypeSafe (Jev), or the company hosting an open model (DeepSeek, Kimi, GLM, MiMo).",
  ],
  ["ElevenLabs, xAI and Google (through OpenRouter)", "turn your speech into text and read replies aloud."],
  ["Fish Audio (through OpenRouter)", "speaks in your custom voice, from the recording you made."],
  ["HeyGen", "creates and animates personal avatars, including live avatars you talk to."],
  ["Tripo AI", "generates 3D models you ask for."],
]

const OTHER_PROVIDERS: Array<[string, string]> = [
  [
    "Amazon Web Services (United States)",
    "hosting, database, file storage, video rendering, and the cloud browser Moonjaya uses when it opens web pages for you.",
  ],
  [
    "Qdrant (hosted on AWS in the United States)",
    "the search index that finds relevant passages in your documents and memories.",
  ],
  ["Brave Search, Google Search and Jina AI", "web searches and reading web pages for you."],
  ["YouTube (Google)", "finding videos you ask for."],
  ["Google Maps and Apple Weather", "places, routes and weather you ask about."],
  ["E2B", "runs code you ask Moonjaya to build or run."],
  ["Sketchfab and Poly Pizza", "searching for 3D models."],
  ["Google (Gmail)", "sends account emails."],
  ["Stripe", "processes payments made on our website."],
  ["Apple", "processes payments if you buy a plan through the App Store."],
  ["Google Analytics", "measures visits to our marketing website (not the app)."],
  ["Notion and Google (Drive, Calendar)", "only if you connect them, to read what you ask for (see section 6)."],
]

const Contact = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-500 hover:underline">
    {CONTACT_EMAIL}
  </a>
)

const Site = ({ href, children }: { href: string; children: string }) => (
  <a href={href} className="text-indigo-500 hover:underline">
    {children}
  </a>
)

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight mb-3">Moonjaya Privacy Policy</h1>
          <p className="text-muted-foreground text-sm mb-12">Last updated: January 1, 2027</p>

          <div className="space-y-10 text-sm leading-relaxed text-muted-foreground [&_h2]:text-foreground [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mb-3 [&_strong]:text-foreground">
            <section>
              <h2>1. Who we are</h2>
              <p className="mb-3">
                Moonjaya (formerly JenesisLab) is run by JenesisLab Inc, a Delaware corporation (&quot;Moonjaya&quot;,
                &quot;we&quot;, &quot;us&quot;). We provide an AI-powered visual workspace at{" "}
                <Site href="https://moonjaya.com">moonjaya.com</Site> and{" "}
                <Site href="https://app.moonjaya.com">app.moonjaya.com</Site>, and in the Moonjaya desktop, iOS and
                Android apps (together, the &quot;Service&quot;).
              </p>
              <p>
                This policy explains what we collect, why, who we share it with, how long we keep it, and the choices you
                have.
              </p>
            </section>

            <section>
              <h2>2. What we collect</h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Account details:</strong> your username, email address and name. If you sign in with Apple, Google
                  or GitHub, we receive the name, email address and account ID they share. Passwords are stored only as
                  one-way hashes.
                </li>
                <li>
                  <strong>Your content:</strong> your messages, the files, photos and documents you add, and what Moonjaya
                  makes for you: boards, documents, lessons, 3D films and quizzes. We also keep the memories Moonjaya saves
                  from your conversations, so your work is there on every device.
                </li>
                <li>
                  <strong>Records of what the AI did:</strong> when Moonjaya uses a tool for you (a web search, reading a
                  page, running code), we keep an encrypted record of that step so you can see how an answer was produced and
                  so we can fix problems.
                </li>
                <li>
                  <strong>Voice:</strong> while you talk to the Moonjaya companion or tutor, your audio is turned into text,
                  and the text becomes part of your conversation. A voice sample you record to create a custom voice is
                  stored with your account.
                </li>
                <li>
                  <strong>Photos for avatars:</strong> a photo you take or choose to create a personal avatar.
                </li>
                <li>
                  <strong>Create from a selfie:</strong> Your photo goes to Avaturn, a separate company that makes your
                  avatar. Avaturn&apos;s own privacy policy applies to it.
                </li>
                <li>
                  <strong>Screen and device access (desktop app only):</strong> if you allow it, the desktop app can see
                  your screen during a task you start, or read folders you pick. Nothing is captured until you start such a
                  task.
                </li>
                <li>
                  <strong>Location:</strong> only when you ask for weather near you or place yourself on a map. We use it
                  for that request and do not store it.
                </li>
                <li>
                  <strong>Notifications:</strong> a push notification token, if you turn on notifications in an app.
                </li>
                <li>
                  <strong>Usage and diagnostics:</strong> server logs (including IP addresses and errors) and records of the
                  credits each request uses.
                </li>
                <li>
                  <strong>Payments:</strong> we keep records of your plan, credits and transactions. Card details go
                  straight to our payment processor; we never receive full card numbers. If you buy a plan through the App
                  Store, Apple handles the payment and tells us which plan you bought.
                </li>
                <li>
                  <strong>Website analytics:</strong> our marketing website uses Google Analytics to count visits (pages
                  viewed, approximate location from an anonymized IP address, device and browser type).
                </li>
              </ul>
            </section>

            <section>
              <h2>3. How we use it</h2>
              <ul className="list-disc space-y-2 pl-5 mb-3">
                <li>To answer your requests and make the documents, boards, lessons, films and media you ask for.</li>
                <li>To keep your work in sync across your devices.</li>
                <li>
                  To sign you in, send account emails (verification and password resets), and protect accounts from abuse.
                </li>
                <li>To process payments and measure credit use for your plan.</li>
                <li>To keep the Service reliable, fix bugs, and understand which features people use so we can improve them.</li>
                <li>To send product news by email, only if you asked for it (see section 9).</li>
              </ul>
              <p className="mb-3">
                We do not sell your personal information, share it for targeted advertising, show ads, or track you across
                other apps and websites.
              </p>
              <p>
                To stop abuse, we limit how many accounts can be created from one network or email domain, and how much the
                free plan can be used. For this we keep a keyed, one-way fingerprint of the network a request comes from
                (not the IP address itself), and we compare email addresses in a normalized form. If an account is
                suspended for breaking our Terms of Service, we keep a record that it happened and why, without the
                account&apos;s content.
              </p>
            </section>

            <section>
              <h2>4. AI services that receive your data</h2>
              <p className="mb-3">
                Moonjaya does not run its own large AI models. To answer you, it sends what you share (your messages and
                files, your voice while you talk to the companion, a picture of the Moonjaya screen when you ask the
                companion something, and your photo or voice sample if you create an avatar or custom voice) to these
                services:
              </p>
              <ul className="list-disc space-y-1 pl-5 mb-3">
                {AI_SERVICES.map(([name, role]) => (
                  <li key={name}>
                    <strong>{name}:</strong> {role}
                  </li>
                ))}
              </ul>
              <p className="mb-3">
                We configure OpenRouter to use only providers that do not train on your data. Providers may keep requests
                for a limited time under their own policies, for example to prevent abuse.
              </p>
              <p>
                In the iOS and Android apps, Moonjaya asks your permission before anything is sent to these services. You
                can withdraw it at any time in Account settings (AI data sharing).
              </p>
            </section>

            <section>
              <h2>5. Other service providers</h2>
              <ul className="list-disc space-y-1 pl-5 mb-3">
                {OTHER_PROVIDERS.map(([name, role]) => (
                  <li key={name}>
                    <strong>{name}:</strong> {role}
                  </li>
                ))}
              </ul>
              <p>Each provider receives only what its task needs and may use it only to provide that service to us.</p>
            </section>

            <section>
              <h2>6. Connected apps</h2>
              <p className="mb-3">
                You can connect your own Notion, Google Drive and Google Calendar accounts to Moonjaya. Connecting is
                optional and is only for people 18 and over. You sign in on the app&apos;s own page and choose what to allow
                there; we never see your password for that app.
              </p>
              <ul className="list-disc space-y-2 pl-5 mb-3">
                <li>
                  <strong>Google Drive:</strong> we can open only the files you pick in Google&apos;s file picker. We
                  cannot see the rest of your Drive.
                </li>
                <li>
                  <strong>Google Calendar:</strong> we can read your events. We cannot add, change or delete them.
                </li>
                <li>
                  <strong>Notion:</strong> we can read the pages you allow on Notion&apos;s sign-in page. We change
                  something in Notion only after you approve that change in the chat, each time.
                </li>
                <li>
                  <strong>YouTube:</strong> lessons from public YouTube videos need no sign-in (see section 5).
                </li>
              </ul>
              <p className="mb-3">
                <strong>What we read and when:</strong> we read from a connected app only to do what you ask, for example
                when you choose &quot;Make a lesson from this&quot; or ask a question that needs your notes or calendar.
                Content you use this way (a file, a page, an event) is handled like a file you upload: it is sent to the AI
                services in section 4 to answer you, and kept with that lesson or conversation like an upload.
              </p>
              <p className="mb-3">
                <strong>Access tokens:</strong> the access a connected app gives us is stored encrypted on our servers and
                is never sent to AI services. While Google&apos;s file picker is open, your browser holds a short-lived
                Google token that lasts an hour at most and only lets the picker show your files.
              </p>
              <p className="mb-3">
                <strong>Disconnecting:</strong> you can disconnect an app at any time in Connected Apps. We then delete the
                stored access and ask the app to revoke it. You can also remove Moonjaya&apos;s access in that app&apos;s
                own settings. Deleting your account deletes all your connections. Content you already used is kept like
                your uploads (see section 8).
              </p>
              <p className="mb-3">
                <strong>Google user data:</strong> Moonjaya&apos;s use and transfer of information received from Google
                APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. We use
                Google user data only to provide the features you ask for. We do not sell it, use it for advertising, or
                use it to develop or train AI models.
              </p>
              <p>
                <strong>Your age:</strong> before your first connection we ask whether you are 18 or over, and keep your
                answer with your account.
              </p>
            </section>

            <section>
              <h2>7. Publishing and sharing</h2>
              <p>
                When you publish a board, document, lesson or conversation, anyone with its link can view it until you
                unpublish it. Nothing is published unless you choose to.
              </p>
            </section>

            <section>
              <h2>8. How long we keep data</h2>
              <ul className="list-disc space-y-2 pl-5 mb-3">
                <li>
                  <strong>Your account and content:</strong> while your account is open. You can delete individual
                  conversations at any time.
                </li>
                <li>
                  <strong>Temporary chats:</strong> not saved to your history and never used as memory. We keep a copy for
                  up to 30 days so misuse can be reviewed, then delete it automatically.
                </li>
                <li>
                  <strong>Records of what the AI did (section 2):</strong> up to 90 days, then deleted automatically.
                </li>
                <li>
                  <strong>Rendered films:</strong> the video files made when you save a film are deleted after 30 days.
                </li>
                <li>
                  <strong>Server logs:</strong> 30 days. File storage access logs: 90 days.
                </li>
                <li>
                  <strong>Database backups:</strong> 7 days.
                </li>
                <li>
                  <strong>Payment records:</strong> 7 years, for tax and accounting.
                </li>
                <li>
                  <strong>Connected-app access:</strong> until you disconnect the app or delete your account.
                </li>
              </ul>
              <p className="mb-3">
                <strong>Deleting your account.</strong> In the app, open the menu, select your name, then Account → Delete
                account. This immediately and permanently deletes your account and the conversations, documents, boards,
                memories and records of what the AI did that are linked to it, removes your data from our search index, and
                stops any website subscription from renewing. Copies in database backups expire within 7 days, and server
                logs within 30 days.
              </p>
              <p>
                Files you uploaded or recorded (including the sample behind a custom voice) and any personal avatar at
                HeyGen are not yet removed automatically. To have them erased, email <Contact /> from the address on your
                account.
              </p>
            </section>

            <section>
              <h2>9. Emails</h2>
              <p>
                We send account emails (verification, password resets, billing) whenever needed. We send occasional product
                news only if you choose to receive it. You can change your mind at any time in your email preferences, and
                every product email has an unsubscribe link. We stop at once and never send product news to an address
                that bounced or complained.
              </p>
            </section>

            <section>
              <h2>10. Cookies and similar technology</h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>The app</strong> uses a secure sign-in cookie to keep you signed in, and stores your settings
                  (such as theme and AI data sharing choice) in your browser&apos;s local storage. These are needed for the
                  app to work.
                </li>
                <li>
                  <strong>Our marketing website</strong> uses Google Analytics cookies to count visits. You can block them
                  in your browser settings or with Google&apos;s opt-out tool, and the site still works.
                </li>
                <li>We use no advertising cookies.</li>
              </ul>
            </section>

            <section>
              <h2>11. Your choices and rights</h2>
              <p className="mb-3">
                You can see and change your account details in Account settings, withdraw permission to share data with AI
                services, turn off product emails, and turn off microphone, camera, screen, location or notification access
                in your device settings. You can export your memories from the app and download documents you made.
              </p>
              <p className="mb-3">
                Depending on where you live, you may have the right to access, correct, export or delete your personal
                information, and to object to or limit certain uses. To use any of these rights, email <Contact /> from the
                address on your account. We reply within 30 days. We will not treat you differently for using your rights.
              </p>
              <p>If you are in the EU or UK, you can also complain to your local data protection authority.</p>
            </section>

            <section>
              <h2>12. Where data is processed</h2>
              <p>
                We are based in the United States, and our servers are in the United States (AWS, us-east-1). If you use
                Moonjaya from another country, your information is transferred to and processed in the United States and
                in the countries where our service providers operate.
              </p>
            </section>

            <section>
              <h2>13. Security</h2>
              <p>
                Data travels encrypted (HTTPS/TLS). Passwords are stored only as one-way hashes, and records of what the AI
                did are encrypted before they are stored. Access to production systems is limited. No system is perfectly
                secure; if a breach affects your personal information, we will tell you as the law requires.
              </p>
            </section>

            <section>
              <h2>14. Children</h2>
              <p>
                You must be at least 13 to use Moonjaya, or older if the law where you live requires it (for example, up
                to 16 in some EU countries). If you are 13 to 17, you need a parent&apos;s or guardian&apos;s permission to
                use Moonjaya. We do not knowingly collect information from children under 13. If you believe a child
                under 13 has an account, email <Contact /> and we will delete it. Connecting other apps (section 6) is
                only for people 18 and over.
              </p>
            </section>

            <section>
              <h2>15. Changes</h2>
              <p>
                We will post any change to this policy on this page and update the date at the top. If a change is
                significant, we will also tell you in the app or by email before it takes effect.
              </p>
            </section>

            <section>
              <h2>16. Contact</h2>
              <p>
                Questions or requests? Email <Contact />, or write to JenesisLab Inc, 3028 1st Avenue, Unit 601, Seattle,
                WA 98121, USA.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
