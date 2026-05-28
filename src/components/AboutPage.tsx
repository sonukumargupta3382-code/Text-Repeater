import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <div className="min-h-[calc(100vh-4rem-120px)] w-full max-w-3xl mx-auto py-12 px-6 flex flex-col relative">
      <div>
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 font-medium">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>

      <div className="space-y-6">
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-blue-100/50 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
          <h1 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-slate-900 mb-4">
            About TextRepeater.com
          </h1>
          <p className="text-slate-700 text-lg leading-relaxed">
            TextRepeater.com is an independent browser-based text utility. The site focuses on simple tools that solve repetitive text jobs quickly, without requiring an app install or account for the core experience.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-6 md:p-8 border border-blue-100/50 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-slate-900 mb-4">
            What the site is for
          </h2>
          <p className="text-slate-700 text-lg leading-relaxed">
            The main tool helps users repeat text, emojis, punctuation, and short strings. The companion reverser handles backward text output and quick palindrome-style checks. The goal is straightforward utility, not a large network of low-effort pages.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-6 md:p-8 border border-blue-100/50 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-slate-900 mb-4">
            How the site is funded
          </h2>
          <p className="text-slate-700 text-lg leading-relaxed">
            TextRepeater.com may earn revenue from advertising. That supports hosting, maintenance, and ongoing improvements while helping keep the core tools broadly accessible.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-6 md:p-8 border border-blue-100/50 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-slate-900 mb-4">
            Independence
          </h2>
          <p className="text-slate-700 text-lg leading-relaxed">
            TextRepeater.com is an independent site and is not operated by or affiliated with WhatsApp, Telegram, Messenger, or other third-party messaging platforms referenced for compatibility examples.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-6 md:p-8 border border-blue-100/50 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-slate-900 mb-4">
            Contact
          </h2>
          <p className="text-slate-700 text-lg leading-relaxed mb-6">
            Questions, bug reports, or business inquiries can be sent via our contact page.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-sm">
            Contact Now
          </Link>
        </section>
      </div>
    </div>
  );
}
