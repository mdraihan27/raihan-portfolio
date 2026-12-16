import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - Meowsic",
  description:
    "Privacy Policy for Meowsic, an Android music client for YouTube Music.",
};

export default function MeowsicPrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 flex flex-col items-center text-center">
          <img
            src="/assets/meowsic-logo.png"
            alt="Meowsic Logo"
            className="h-20 w-20 rounded-full shadow-lg shadow-red-500/20 mb-4"
          />
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Privacy Policy for Meowsic
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Effective Date: December 17, 2026
          </p>
          <nav className="mt-6 flex items-center gap-4 text-sm">
            <span className="rounded-full bg-red-600/20 border border-red-500/40 px-4 py-1.5 text-red-300 font-medium">
              Privacy Policy
            </span>
            <Link
              href="/meowsic/terms-of-service"
              className="rounded-full border border-zinc-800 px-4 py-1.5 text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
          </nav>
        </div>

        <article className="space-y-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-10 leading-relaxed text-zinc-300">
          <p>
            Meowsic (&quot;the App&quot;) is an Android music client for YouTube
            Music. Your privacy is important to us. This Privacy Policy explains
            how Meowsic handles your information.
          </p>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-white">
              1. Information We Access and Use
            </h2>
            <p>
              Meowsic does not operate any backend servers and does not collect,
              store, or sell your personal data.
            </p>

            <div className="space-y-2 pl-4 border-l-2 border-red-500/40">
              <h3 className="text-base font-semibold text-zinc-100">
                Google Sign-In &amp; YouTube Data API
              </h3>
              <p>If you choose to sign in with your Google account:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Authentication is handled directly with Google via OAuth 2.0
                  (Chrome Custom Tabs).
                </li>
                <li>
                  Meowsic requests read-only access (
                  <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-200 break-all">
                    https://www.googleapis.com/auth/youtube.readonly
                  </code>
                  ) solely to display your YouTube Music profile (name, email,
                  avatar) and your personal library (playlists, liked songs,
                  subscriptions) inside the App.
                </li>
                <li>
                  Your OAuth access and refresh tokens are stored locally on
                  your device in private app storage (DataStore) and are never
                  sent to any third party other than Google&apos;s official
                  APIs.
                </li>
              </ul>
            </div>

            <div className="space-y-2 pl-4 border-l-2 border-red-500/40">
              <h3 className="text-base font-semibold text-zinc-100">
                Web Playback &amp; Downloads
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Streaming playback connects directly to{" "}
                  <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-200">
                    music.youtube.com
                  </code>{" "}
                  using an embedded browser session on your device.
                </li>
                <li>
                  Songs, thumbnails, and metadata you choose to download are
                  saved locally on your device for offline playback.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              2. Data Sharing and Third-Party Services
            </h2>
            <p>
              Meowsic does not include third-party advertising SDKs, trackers,
              or analytics services. Network requests are made only to
              Google/YouTube services (
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-200">
                music.youtube.com
              </code>
              ,{" "}
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-200">
                accounts.google.com
              </code>
              ,{" "}
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-200">
                www.googleapis.com
              </code>
              ,{" "}
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-200">
                googlevideo.com
              </code>
              ) to provide music streaming, account sign-in, library syncing,
              and offline downloads.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              3. Data Retention &amp; Deletion
            </h2>
            <p>
              All app data (cached feeds, preferences, OAuth tokens, and
              downloaded songs) resides strictly on your device. You can delete
              this data at any time by:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Signing out from the Account screen inside the App,</li>
              <li>Deleting downloaded songs from the Downloads screen, or</li>
              <li>
                Clearing the App&apos;s storage / uninstalling Meowsic from your
                device.
              </li>
            </ul>
            <p>
              You can also revoke Meowsic&apos;s access to your Google account
              at any time from your{" "}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 underline underline-offset-4 hover:text-red-300"
              >
                Google Account Permissions
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              4. Children&apos;s Privacy
            </h2>
            <p>
              Meowsic is not directed to children under the age of 13, and we do
              not knowingly collect personal information from children.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              5. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be reflected by updating the effective date at the top of
              this document.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">6. Contact</h2>
            <p>
              If you have any questions about this Privacy Policy, please
              contact the developer at:
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:mdraihanhossen.cse@gmail.com"
                className="text-red-400 underline underline-offset-4 hover:text-red-300"
              >
                mdraihanhossen.cse@gmail.com
              </a>
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

