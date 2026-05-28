import { Repeat, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="Text Repeater Pro Logo" className="w-8 h-8 rounded-full shadow-sm" />
          <span className="font-bold text-xl tracking-tight text-slate-900 font-sans">
            Text Repeater Pro
          </span>
        </Link>
    <div className="flex items-center gap-3 md:gap-4">
          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">{t('nav_repeater')}</Link>
            <Link to="/reverser" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">{t('nav_reverser')}</Link>
            <Link to="/case-converter" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">{t('nav_case')}</Link>
            <Link to="/fancy-text" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">{t('nav_fancy')}</Link>
            <Link to="/word-counter" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">{t('nav_counter')}</Link>
          </nav>
          
          <div className="relative">
            <select
              className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-1.5 pl-3 pr-8 shadow-sm cursor-pointer hover:bg-slate-100 transition-colors font-medium outline-none"
              value={i18n.language}
              onChange={handleLanguageChange}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="zh">中文</option>
              <option value="ar">العربية</option>
              <option value="bn">বাংলা</option>
              <option value="pt">Português</option>
              <option value="ru">Русский</option>
              <option value="ja">日本語</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
            </div>
          </div>

          <button 
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden px-6 py-4 bg-white border-t border-slate-100 shadow-lg absolute w-full left-0 top-16">
          <nav className="flex flex-col gap-4">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav_repeater')}</Link>
            <Link to="/reverser" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav_reverser')}</Link>
            <Link to="/case-converter" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav_case')}</Link>
            <Link to="/fancy-text" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav_fancy')}</Link>
            <Link to="/word-counter" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors" onClick={() => setIsMenuOpen(false)}>{t('nav_counter')}</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
