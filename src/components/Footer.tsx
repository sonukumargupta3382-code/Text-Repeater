import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 bg-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Text Repeater Pro. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Tool</Link>
          <Link to="/about" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">About</Link>
          <Link to="/contact" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
