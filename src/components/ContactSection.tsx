import { Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function ContactSection() {
  return (
    <section id="contact" className="w-full max-w-5xl mx-auto py-16 px-6">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden shadow-xl">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 mb-2">
            <Mail className="w-8 h-8 text-blue-300" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight">
            Need custom features? Let's talk.
          </h2>
          <p className="text-slate-300 text-lg md:text-xl font-light">
            We're building professional tools for modern workflows. Reach out for support, feature requests, or business inquiries.
          </p>
          <div className="pt-6">
            <Link 
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Mail className="w-5 h-5" />
              Contact Us
              <ArrowRight className="w-5 h-5 ml-2 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
