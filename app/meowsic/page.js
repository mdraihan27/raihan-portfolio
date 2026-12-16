import Link from "next/link";

export const metadata = {
  title: "Meowsic - Android Music Client for YouTube Music",
  description:
    "Welcome to Meowsic, a lightweight, privacy-focused Android music client for YouTube Music.",
};

const features = [
  {
    title: "Direct YouTube Music Streaming",
    description:
      "Stream music directly from YouTube Music with a clean, native Android experience.",
  },
  {
    title: "Google Sign-In & Library Sync",
    description:
      "Connect your Google account via OAuth 2.0 (read-only) to access your playlists, liked songs, and subscriptions.",
  },
  {
    title: "Offline Downloads",
    description:
      "Save songs, thumbnails, and metadata locally on your device for uninterrupted offline playback.",
  },
  {
    title: "Privacy-First, Zero Trackers",
    description:
      "No backend servers, no ads, and no third-party analytics. Your tokens and data stay strictly on your device.",
  },
];

export default function MeowsicHomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <section className="flex flex-col items-center text-center">
          <img
            src="/assets/meowsic-logo.png"
            alt="Meowsic Logo"
            className="h-24 w-24 rounded-full shadow-xl shadow-red-500/20 mb-6"
          />
          <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-medium text-red-300 mb-4">
            Android Music Client
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Welcome to Meowsic
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed">
            A lightweight, privacy-respecting Android client for YouTube Music.
            Stream your favorite tracks, sync your library, and listen offline
            without trackers or bloat.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/meowsic/privacy-policy"
              className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-red-500 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/meowsic/terms-of-service"
              className="rounded-full border border-zinc-700 bg-zinc-900 px-6 py-2.5 text-sm font-medium text-zinc-200 hover:border-zinc-600 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white text-center mb-8">
            Features
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
              >
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t border-zinc-800/80 pt-8 text-center text-sm text-zinc-500">
          <p>
            Questions or feedback?{" "}
            <a
              href="mailto:mdraihanhossen.cse@gmail.com"
              className="text-zinc-300 underline underline-offset-4 hover:text-white"
            >
              mdraihanhossen.cse@gmail.com
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}

