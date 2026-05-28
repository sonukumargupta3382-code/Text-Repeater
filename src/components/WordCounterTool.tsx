import { Trash2, Copy, TextSelect, ClipboardPaste } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function WordCounterTool() {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  
  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch (err) {
      console.error("Failed to read clipboard contents: ", err);
    }
  };

  const [stats, setStats] = useState({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    paragraphs: 0,
    sentences: 0,
    readingTimeMin: 0,
    readingTimeSec: 0,
    tokens: 0
  });

  useEffect(() => {
    if (!text) {
      setStats({
        words: 0,
        characters: 0,
        charactersNoSpaces: 0,
        paragraphs: 0,
        sentences: 0,
        readingTimeMin: 0,
        readingTimeSec: 0,
        tokens: 0
      });
      return;
    }

    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;
    const paragraphs = text.split(/\n+/).filter(p => p.trim().length > 0).length;
    const sentences = text.trim() ? text.split(/[.!?]+\s/).length : 0;
    const totalMinutes = words / 200;
    const readingTimeMin = Math.floor(totalMinutes);
    const readingTimeSec = Math.round((totalMinutes - readingTimeMin) * 60);
    const tokens = Math.ceil(characters / 4);

    setStats({
      words,
      characters,
      charactersNoSpaces,
      paragraphs,
      sentences,
      readingTimeMin,
      readingTimeSec,
      tokens
    });
  }, [text]);

  const copyToClipboard = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const handleSelectText = () => {
    if (textAreaRef.current) {
      textAreaRef.current.select();
    }
  };

  const StatBox = ({ label, value }: { label: string, value: string | number }) => (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center py-6">
      <span className="text-3xl font-bold text-slate-800 mb-2">{value}</span>
      <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">{label}</span>
    </div>
  );

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Input Section */}
        <div className="lg:col-span-3 space-y-4 flex flex-col">
          <div className="space-y-3 flex-1 flex flex-col">
            <label className="block text-sm font-medium text-slate-700">
              {t('type_paste')}
            </label>
            <textarea
              ref={textAreaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t('type_paste')}
              className="w-full flex-1 min-h-[300px] p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 resize-y font-sans leading-relaxed"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handlePaste}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              <ClipboardPaste className="w-4 h-4" />
              {t('paste')}
            </button>
            <button
              onClick={() => setText("")}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              <Trash2 className="w-4 h-4" />
              {t('clear')}
            </button>
            <button
              onClick={handleSelectText}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              <TextSelect className="w-4 h-4" />
              Select
            </button>
            <button
              onClick={copyToClipboard}
              className={`flex items-center justify-center gap-2 px-4 py-2.5 font-medium rounded-xl transition-colors text-sm ${copied ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
            >
              <Copy className="w-4 h-4" />
              {copied ? t('copied') : t('copy')}
            </button>
            <Link
              to="/"
              className="flex items-center justify-center px-4 py-2.5 ml-auto sm:ml-0 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              {t('nav_repeater')}
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="lg:col-span-2 flex flex-col">
           <label className="block text-sm font-medium text-slate-700 mb-3">Stats</label>
           <div className="grid grid-cols-2 gap-3 flex-1 content-start">
             <div className="col-span-2 bg-blue-50 border border-blue-100 rounded-xl py-8 flex flex-col items-center justify-center text-center">
                <span className="text-6xl font-extrabold text-blue-700 mb-3">{stats.words}</span>
                <span className="text-xs font-bold text-blue-600/80 uppercase tracking-widest">{t('word_count')}</span>
             </div>
             
             <StatBox label={t('char_count')} value={stats.characters} />
             <StatBox label="No spaces" value={stats.charactersNoSpaces} />
             
             <StatBox label="Sentences" value={stats.sentences} />
             <StatBox label="Paragraphs" value={stats.paragraphs} />
             
             <div className="col-span-2 grid grid-cols-2 gap-3">
               <StatBox label={t('reading_time')} value={`${stats.readingTimeMin} min ${stats.readingTimeSec} sec`} />
               <StatBox label="Tokens (est.)" value={stats.tokens} />
             </div>
           </div>
        </div>
        
      </div>
    </div>
  );
}
