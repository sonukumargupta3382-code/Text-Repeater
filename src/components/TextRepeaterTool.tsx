import { Copy, RefreshCw, Trash2, Check, ClipboardPaste } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function TextRepeaterTool() {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const [repeats, setRepeats] = useState<number | "">(5);
  const [separator, setSeparator] = useState("space");
  const [customSeparator, setCustomSeparator] = useState("");
  const [outputText, setOutputText] = useState("");
  const [copied, setCopied] = useState(false);

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch (err) {
      console.error("Failed to read clipboard contents: ", err);
    }
  };

  useEffect(() => {
    generateText();
  }, [text, repeats, separator, customSeparator]);

  const generateText = () => {
    if (!text || repeats === "" || repeats <= 0) {
      setOutputText("");
      return;
    }

    const numRepeats = Math.min(Number(repeats), 100000); // reasonable limit
    let sepStr = "";
    
    switch (separator) {
      case "space":
        sepStr = " ";
        break;
      case "newline":
        sepStr = "\n";
        break;
      case "none":
        sepStr = "";
        break;
      case "custom":
        sepStr = customSeparator;
        break;
      default:
        sepStr = " ";
    }

    const result = Array(numRepeats).fill(text).join(sepStr);
    setOutputText(result);
  };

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

  const clearAll = () => {
    setText("");
    setRepeats(5);
    setSeparator("space");
    setCustomSeparator("");
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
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
              className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 resize-none font-sans"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                {t('num_repeats')}
              </label>
              <input
                type="number"
                min="1"
                max="100000"
                value={repeats}
                onChange={(e) => setRepeats(e.target.value === "" ? "" : Number(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 font-sans"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                {t('separator')}
              </label>
              <select
                value={separator}
                onChange={(e) => setSeparator(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 font-sans appearance-none"
              >
                <option value="space">{t('sep_space')}</option>
                <option value="newline">{t('sep_newline')}</option>
                <option value="none">{t('sep_none')}</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>

          {separator === "custom" && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <label className="block text-sm font-medium text-slate-700">
                Custom Separator
              </label>
              <input
                type="text"
                value={customSeparator}
                onChange={(e) => setCustomSeparator(e.target.value)}
                placeholder="e.g. , or |"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 font-sans"
              />
            </motion.div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={handlePaste}
              className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              <ClipboardPaste className="w-4 h-4" />
              {t('paste')}
            </button>
            <button
              onClick={clearAll}
              className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              {t('clear')}
            </button>
            <Link 
              to="/reverser"
              className="flex items-center justify-center px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
            >
              {t('nav_reverser')}
            </Link>
            <button
              onClick={generateText}
              className="sm:flex-1 flex items-center justify-center gap-2 w-full px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              {t('nav_repeater')}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="flex flex-col h-full space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-slate-700">
              {t('output')}
              {outputText && (
                <span className="ml-2 text-xs text-slate-500 font-normal">
                  ({outputText.length.toLocaleString()} {t('char_count').toLowerCase()})
                </span>
              )}
            </label>
            <button
              onClick={copyToClipboard}
              disabled={!outputText}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                copied 
                  ? "bg-green-100 text-green-700"
                  : "bg-blue-50 text-blue-700 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? t('copied') : t('copy')}
            </button>
          </div>
          <div className="relative flex-1 group">
            <textarea
              readOnly
              value={outputText}
              placeholder={t('output')}
              className="w-full h-full min-h-[300px] p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 resize-none font-mono text-sm leading-relaxed"
            />
          </div>
        </div>
        
      </div>
    </div>
  );
}
