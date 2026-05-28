import { Header } from "./components/Header";
import { HowItWorks } from "./components/HowItWorks";
import { TextRepeaterTool } from "./components/TextRepeaterTool";
import { TextReverserTool } from "./components/TextReverserTool";
import { CaseConverterTool } from "./components/CaseConverterTool";
import { FancyTextGeneratorTool } from "./components/FancyTextGeneratorTool";
import { MoreFancyStylesPage } from "./components/MoreFancyStylesPage";
import { WordCounterTool } from "./components/WordCounterTool";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ContactPage } from "./components/ContactPage";
import { AboutPage } from "./components/AboutPage";
import { TextRepeaterContent } from "./components/TextRepeaterContent";
import { TextReverserContent } from "./components/TextReverserContent";
import { CaseConverterContent } from "./components/CaseConverterContent";
import { FancyTextContent } from "./components/FancyTextContent";
import { WordCounterContent } from "./components/WordCounterContent";
import { Zap, Shield, Type } from "lucide-react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

function Home() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Text Repeater Pro - Repeat Text Online 10000 Times</title>
        <meta name="description" content="Free online text repeater tool to easily repeat text, emojis, or messages 10000 times. Copy and share instantly." />
      </Helmet>
      <section className="pt-20 pb-16 px-6 max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          {t('nav_repeater')}
        </h1>
        <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
          {t('head_repeater')}
        </p>
      </section>
      <section id="tool" className="px-4 pb-20">
        <TextRepeaterTool />
      </section>
      <TextRepeaterContent />
      <ContactSection />
    </>
  );
}

function ReverserPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Text Reverser - Flip Text Backwards Online</title>
        <meta name="description" content="Free online text reverser tool to reverse words, letters, and string direction instantly. Flip your text backwards!" />
      </Helmet>
      <section className="pt-20 pb-16 px-6 max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          {t('nav_reverser')}
        </h1>
        <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
          {t('head_reverser')}
        </p>
      </section>
      <section id="tool" className="px-4 pb-20">
        <TextReverserTool />
      </section>
      <TextReverserContent />
      <ContactSection />
    </>
  );
}

function CaseConverterPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Case Converter - Convert to UPPERCASE, lowercase, and more</title>
        <meta name="description" content="Free online case converter tool. Change your text to uppercase, lowercase, title case, sentence case, and camelCase." />
      </Helmet>
      <section className="pt-20 pb-16 px-6 max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          {t('nav_case')}
        </h1>
        <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
          {t('head_case')}
        </p>
      </section>
      <section id="tool" className="px-4 pb-20">
        <CaseConverterTool />
      </section>
      <CaseConverterContent />
      <ContactSection />
    </>
  );
}

function FancyTextPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Fancy Text Generator - Font & Text Styles Creator</title>
        <meta name="description" content="Free online fancy text generator. Create bold, italic, cursive, and cool fonts to copy and paste anywhere." />
      </Helmet>
      <section className="pt-20 pb-16 px-6 max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          {t('nav_fancy')}
        </h1>
        <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
          {t('head_fancy')}
        </p>
      </section>
      <section id="tool" className="px-4 pb-20">
        <FancyTextGeneratorTool />
      </section>
      <FancyTextContent />
      <ContactSection />
    </>
  );
}

function WordCounterPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>Word Counter - Character & Word Counter Tool</title>
        <meta name="description" content="Free online word counter and character counter tool. Calculate reading time and text statistics instantly." />
      </Helmet>
      <section className="pt-20 pb-16 px-6 max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          {t('nav_counter')}
        </h1>
        <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
          {t('head_counter')}
        </p>
      </section>
      <section id="tool" className="px-4 pb-20">
        <WordCounterTool />
      </section>
      <WordCounterContent />
      <ContactSection />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
        <Header />
        
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reverser" element={<ReverserPage />} />
            <Route path="/case-converter" element={<CaseConverterPage />} />
            <Route path="/fancy-text" element={<FancyTextPage />} />
            <Route path="/fancy-text/more" element={<MoreFancyStylesPage />} />
            <Route path="/word-counter" element={<WordCounterPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
