import Link from "next/link";

export const metadata = {
  title: "Terms of Service - Meowsic",
  description:
    "Terms of Service for Meowsic, an unofficial Android client for YouTube Music.",
};

export default function MeowsicTermsOfServicePage() {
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
            Terms of Service for Meowsic
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Effective Date: December 17, 2026
          </p>
          <nav className="mt-6 flex items-center gap-4 text-sm">
            <Link
              href="/meowsic/privacy-policy"
              className="rounded-full border border-zinc-800 px-4 py-1.5 text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="rounded-full bg-red-600/20 border border-red-500/40 px-4 py-1.5 text-red-300 font-medium">
              Terms of Service
            </span>
          </nav>
        </div>

        <article className="space-y-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-10 leading-relaxed text-zinc-300">
          <p>
            By downloading or using Meowsic (&quot;the App&quot;), you agree to
            be bound by these Terms of Service. If you do not agree, do not use
            the App.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              1. Description of Service
            </h2>
            <p>
              Meowsic is an unofficial Android client for accessing YouTube
              Music (
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-200">
                music.youtube.com
              </code>
              ) and your YouTube library via Google&apos;s official OAuth 2.0
              and YouTube Data APIs. Meowsic is not affiliated with, endorsed
              by, or sponsored by Google LLC or YouTube.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              2. User Responsibilities
            </h2>
            <p>
              You are responsible for complying with the{" "}
              <a
                href="https://www.youtube.com/t/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 underline underline-offset-4 hover:text-red-300"
              >
                YouTube Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 underline underline-offset-4 hover:text-red-300"
              >
                Google Terms of Service
              </a>{" "}
              when using the App.
            </p>
            <p>
              Any media downloaded for offline playback is strictly for your
              personal, non-commercial use where permitted by applicable law and
              platform terms. You agree not to redistribute, sell, or publicly
              broadcast downloaded content.
            </p>
            <p>
              You are responsible for maintaining the security of your device
              and your Google account.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              3. Intellectual Property
            </h2>
            <p>
              All trademarks, service marks, logos, audio, video, and metadata
              accessed through the App belong to their respective copyright
              owners and Google LLC / YouTube. Meowsic claims no ownership over
              any third-party content.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              4. Disclaimer of Warranties
            </h2>
            <p>
              Meowsic is provided &quot;AS IS&quot; and &quot;AS
              AVAILABLE&quot;, without warranties of any kind, express or
              implied. Because the App relies on third-party web services (
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-200">
                music.youtube.com
              </code>{" "}
              and Google APIs), we do not guarantee uninterrupted availability,
              compatibility, or error-free operation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              5. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, the developer of Meowsic
              shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages, or any loss of data or access,
              arising out of your use or inability to use the App.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              6. Changes to These Terms
            </h2>
            <p>
              We may update these Terms of Service from time to time. Continued
              use of the App after changes are posted constitutes acceptance of
              the updated terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">7. Contact</h2>
            <p>
              If you have any questions about these Terms of Service, please
              contact:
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

