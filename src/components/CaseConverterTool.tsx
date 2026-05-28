import { Copy, Trash2, Check, ClipboardPaste } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export function CaseConverterTool() {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [copied, setCopied] = useState(false);
  const [caseType, setCaseType] = useState("lowercase"); 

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
    
    switch(caseType) {
      case "lowercase":
        setOutputText(text.toLowerCase());
        break;
      case "uppercase":
        setOutputText(text.toUpperCase());
        break;
      case "titlecase":
        setOutputText(
          text.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        );
        break;
      case "sentencecase":
        setOutputText(
          text.toLowerCase().replace(/(^\w{1}|\.\s*\w{1})/gi, match => match.toUpperCase())
        );
        break;
      case "alternating":
        setOutputText(
          text.split('').map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join('')
        );
        break;
      case "inverse":
        setOutputText(
          text.split('').map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join('')
        );
        break;
      case "camelcase":
        setOutputText(
          text.replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase()).replace(/^[A-Z]/, c => c.toLowerCase())
        );
        break;
      case "pascalcase":
        setOutputText(
          text.replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase()).replace(/^[a-z]/, c => c.toUpperCase())
        );
        break;
      case "snakecase":
        setOutputText(
          text.trim().replace(/([a-z])([A-Z])/g, '$1_$2').replace(/[^a-zA-Z0-9]+/g, '_').toLowerCase()
        );
        break;
      case "kebabcase":
        setOutputText(
          text.trim().replace(/([a-z])([A-Z])/g, '$1-$2').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()
        );
        break;
      default:
        setOutputText(text.toLowerCase());
    }
  }, [text, caseType]);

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

  const caseOptions = [
    { id: "lowercase", label: t('lowercase') },
    { id: "uppercase", label: t('uppercase') },
    { id: "titlecase", label: t('title_case') },
    { id: "sentencecase", label: t('sentence_case') },
    { id: "alternating", label: "aLtErNaTiNg" },
    { id: "inverse", label: "InVeRsE" },
    { id: "camelcase", label: t('camel_case') },
    { id: "pascalcase", label: t('pascal_case') },
    { id: "snakecase", label: t('snake_case') },
    { id: "kebabcase", label: t('kebab_case') },
  ];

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
              Format
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {caseOptions.map(option => (
                <button
                  key={option.id}
                  onClick={() => setCaseType(option.id)}
                  className={`py-2 px-3 rounded-lg font-medium text-sm transition-all border ${
                    caseType === option.id 
                      ? "bg-blue-50 border-blue-200 text-blue-700 shadow-sm" 
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {option.label}
                </button>
              ))}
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
