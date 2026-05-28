import { Copy, Trash2, Check, ClipboardPaste } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const getFancyFonts = (text: string) => {
  const mapChars = (str: string, mapFunc: (c: string) => string) => str.split('').map(mapFunc).join('');

  const mathMap = (c: string, offsets: {A: number, a: number, num?: number}) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(code + offsets.A);
    if (code >= 97 && code <= 122) return String.fromCodePoint(code + offsets.a);
    if (offsets.num && code >= 48 && code <= 57) return String.fromCodePoint(code + offsets.num);
    return c;
  };

  const smallCapsMap: Record<string, string> = {'a':'ᴀ','b':'ʙ','c':'ᴄ','d':'ᴅ','e':'ᴇ','f':'ғ','g':'ɢ','h':'ʜ','i':'ɪ','j':'ᴊ','k':'ᴋ','l':'ʟ','m':'ᴍ','n':'ɴ','o':'ᴏ','p':'ᴘ','q':'ǫ','r':'ʀ','s':'s','t':'ᴛ','u':'ᴜ','v':'ᴠ','w':'ᴡ','x':'x','y':'ʏ','z':'ᴢ'};
  const superMap: Record<string, string> = {'a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','f':'ᶠ','g':'ᵍ','h':'ʰ','i':'ⁱ','j':'ʲ','k':'ᵏ','l':'ˡ','m':'ᵐ','n':'ⁿ','o':'ᵒ','p':'ᵖ','q':'ᵠ','r':'ʳ','s':'ˢ','t':'ᵗ','u':'ᵘ','v':'ᵛ','w':'ʷ','x':'ˣ','y':'ʸ','z':'ᶻ', '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
  const upsideDownMap: Record<string, string> = {'a':'ɐ','b':'q','c':'ɔ','d':'p','e':'ǝ','f':'ɟ','g':'ƃ','h':'ɥ','i':'ı','j':'ɾ','k':'ʞ','l':'l','m':'ɯ','n':'u','o':'o','p':'d','q':'b','r':'ɹ','s':'s','t':'ʇ','u':'n','v':'ʌ','w':'ʍ','x':'x','y':'ʎ','z':'z','A':'∀','B':'𐐒','C':'Ɔ','D':'◖','E':'Ǝ','F':'Ⅎ','G':'פ','H':'H','I':'I','J':'ſ','K':'⋊','L':'˥','M':'W','N':'N','O':'O','P':'Ԁ','Q':'Ό','R':'ᴚ','S':'S','T':'⊥','U':'∩','V':'Λ','W':'M','X':'X','Y':'⅄','Z':'Z','0':'0','1':'Ɩ','2':'ᄅ','3':'Ɛ','4':'ㄣ','5':'ϛ','6':'9','7':'ㄥ','8':'8','9':'6','.':'˙',',':"'",'!':'¡','?':'¿'};

  const fancyFonts = [
    { id: "bold", label: "Bold", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120146, a: 120140, num: 120764})) },
    { id: "italic", label: "Italic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 119795, a: 119789})) },
    { id: "bold-italic", label: "Bold Italic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 119847, a: 119841})) },
    { id: "cursive", label: "Cursive", process: (s: string) => mapChars(s, c => mathMap(c, {A: 119899, a: 119893})) },
    { id: "bold-cursive", label: "Bold Cursive", process: (s: string) => mapChars(s, c => mathMap(c, {A: 119951, a: 119945})) },
    { id: "gothic", label: "Gothic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120003, a: 119997})) },
    { id: "double-struck", label: "Double-struck", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120055, a: 120049, num: 120744})) },
    { id: "monospace", label: "Monospace", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120367, a: 120361, num: 120774})) },
    { id: "bubble", label: "Bubble", process: (s: string) => mapChars(s, c => {
        const code = c.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCodePoint(code + 9333);
        if (code >= 97 && code <= 122) return String.fromCodePoint(code + 9327);
        if (code >= 49 && code <= 57) return String.fromCodePoint(code + 9263);
        if (code === 48) return '⓪'; 
        return c;
    }) },
    { id: "small-caps", label: "Small Caps", process: (s: string) => mapChars(s, c => smallCapsMap[c] || c) },
    { id: "superscript", label: "Superscript", process: (s: string) => mapChars(s, c => superMap[c] || c) },
    { id: "strikethrough", label: "Strikethrough", process: (s: string) => mapChars(s, c => c + '\u0336') },
    { id: "upside-down", label: "Upside Down", process: (s: string) => s.split('').reverse().map(c => upsideDownMap[c] || c).join('') },
    { id: "fullwidth", label: "Fullwidth", process: (s: string) => mapChars(s, c => {
        const code = c.charCodeAt(0);
        if (code === 32) return '\u3000';
        if (code >= 33 && code <= 126) return String.fromCharCode(code + 65248);
        return c;
    }) }
  ];

  return fancyFonts.map(f => ({ ...f, output: f.process(text) }));
};

export function FancyTextGeneratorTool() {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch (err) {
      console.error("Failed to read clipboard contents: ", err);
    }
  };

  const copyToClipboard = async (textToCopy: string, id: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const results = getFancyFonts(text);

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
      <div className="space-y-12">
        
        {/* Input Section */}
        <div className="space-y-4 max-w-2xl mx-auto">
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
              className="w-full h-32 p-4 text-lg bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 resize-none font-sans"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={handlePaste}
              className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              <ClipboardPaste className="w-4 h-4" />
              {t('paste')}
            </button>
            <button
              onClick={() => setText("")}
              className="flex items-center justify-center gap-2 px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              <Trash2 className="w-4 h-4" />
              {t('clear')}
            </button>
            <Link 
              to="/"
              className="flex items-center justify-center px-5 py-3 w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors text-sm"
            >
              {t('nav_repeater')}
            </Link>
          </div>
        </div>

        {/* Output Section */}
        {text.trim() !== "" && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {results.map((font) => (
                <div 
                  key={font.id} 
                  onClick={() => copyToClipboard(font.output, font.id)}
                  className="group bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm cursor-pointer transition-all min-h-[100px]"
                >
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-slate-400 group-hover:text-blue-500 transition-colors uppercase tracking-wider block mb-2">
                      {font.label}
                    </span>
                    <p className="text-xl text-slate-800 break-all leading-relaxed whitespace-pre-wrap">
                      {font.output}
                    </p>
                  </div>
                  
                  <div className="flex justify-end">
                    <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md transition-colors ${
                      copiedId === font.id 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-white border border-slate-200 text-slate-500 group-hover:text-blue-600 group-hover:border-blue-200'
                    }`}>
                      {copiedId === font.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          {t('copied')}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          {t('copy')}
                        </>
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex justify-center">
              <Link 
                to="/fancy-text/more"
                state={{ initialText: text }}
                className="inline-flex items-center justify-center bg-blue-600 border border-blue-600 hover:border-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm"
              >
                Learn more
              </Link>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
