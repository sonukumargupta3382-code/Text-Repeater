import { Copy, Trash2, ArrowLeftRight, Check, ClipboardPaste } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export function TextReverserTool() {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [copied, setCopied] = useState(false);
  const [reverseMode, setReverseMode] = useState("characters"); // 'characters' or 'words'

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch (err) {
      console.error("Failed to read clipboard contents: ", err);
    }
  };

  useEffect(() => {
    if (!text) {
      setOutputText("");
      return;
    }
    
    if (reverseMode === "characters") {
      setOutputText(text.split("").reverse().join(""));
    } else {
      setOutputText(text.split(" ").reverse().join(" "));
    }
  }, [text, reverseMode]);

  const copyToClipboard = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Input Section */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-700">
                {t('type_paste')}
              </label>
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                {t('word_count')}: {text.trim() ? text.trim().split(/\s+/).length : 0} &middot; {t('char_count')}: {text.length}
              </span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t('type_paste')}
              className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 resize-none font-sans"
            />
          </div>

          <div className="space-y-3">
             <label className="block text-sm font-medium text-slate-700">
              Reverse Mode
            </label>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => setReverseMode("characters")}
                className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-colors ${reverseMode === "characters" ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
              >
                {t('rev_char')}
              </button>
              <button 
                onClick={() => setReverseMode("words")}
                className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-colors ${reverseMode === "words" ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
              >
                {t('rev_word')}
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={handlePaste}
              className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              <ClipboardPaste className="w-4 h-4" />
              {t('paste')}
            </button>
            <button
              onClick={() => setText("")}
              className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              {t('clear')}
            </button>
            <a 
              href="/"
              className="flex items-center justify-center px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
            >
              {t('nav_repeater')}
            </a>
            <button
              className="sm:flex-1 flex items-center justify-center gap-2 w-full px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4" />
              {t('nav_reverser')}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="space-y-6 flex flex-col">
          <div className="space-y-2 flex-1 flex flex-col">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-700">
                {t('output')}
              </label>
              {outputText && (
                <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                  {outputText.length} {t('char_count').toLowerCase()}
                </span>
              )}
            </div>
            
            <div className="relative flex-1 bg-slate-50 border border-slate-200 rounded-xl overflow-hidden min-h-[12rem]">
              {outputText ? (
                <div className="absolute inset-0 p-4 overflow-auto whitespace-pre-wrap text-slate-800 font-mono text-sm leading-relaxed">
                  {outputText}
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-light p-4 text-center text-sm">
                  {t('output')}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={copyToClipboard}
            disabled={!outputText}
            className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold transition-all ${
              !outputText 
                ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                : copied 
                  ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20" 
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 hover:shadow-lg hover:-translate-y-0.5"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                {t('copied')}
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                {t('copy')}
              </>
            )}
          </button>
        </div>
        
      </div>
    </div>
  );
}
