import { Copy, Check, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const getExtendedFancyFonts = (text: string) => {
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
  const subMap: Record<string, string> = {'a':'ₐ','e':'ₑ','h':'ₕ','i':'ᵢ','j':'ⱼ','k':'ₖ','l':'ₗ','m':'ₘ','n':'ₙ','o':'ₒ','p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','u':'ᵤ','v':'ᵥ','x':'ₓ','0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
  const upsideDownMap: Record<string, string> = {'a':'ɐ','b':'q','c':'ɔ','d':'p','e':'ǝ','f':'ɟ','g':'ƃ','h':'ɥ','i':'ı','j':'ɾ','k':'ʞ','l':'l','m':'ɯ','n':'u','o':'o','p':'d','q':'b','r':'ɹ','s':'s','t':'ʇ','u':'n','v':'ʌ','w':'ʍ','x':'x','y':'ʎ','z':'z','A':'∀','B':'𐐒','C':'Ɔ','D':'◖','E':'Ǝ','F':'Ⅎ','G':'פ','H':'H','I':'I','J':'ſ','K':'⋊','L':'˥','M':'W','N':'N','O':'O','P':'Ԁ','Q':'Ό','R':'ᴚ','S':'S','T':'⊥','U':'∩','V':'Λ','W':'M','X':'X','Y':'⅄','Z':'Z','0':'0','1':'Ɩ','2':'ᄅ','3':'Ɛ','4':'ㄣ','5':'ϛ','6':'9','7':'ㄥ','8':'8','9':'6','.':'˙',',':"'",'!':'¡','?':'¿'};

  const baseMappers = [
    { label: "Normal", process: (s: string) => s },
    { label: "Bold", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120146, a: 120140, num: 120764})) },
    { label: "Italic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 119795, a: 119789})) },
    { label: "Bold Italic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 119847, a: 119841})) },
    { label: "Cursive", process: (s: string) => mapChars(s, c => mathMap(c, {A: 119899, a: 119893})) },
    { label: "Bold Cursive", process: (s: string) => mapChars(s, c => mathMap(c, {A: 119951, a: 119945})) },
    { label: "Gothic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120003, a: 119997})) },
    { label: "Bold Gothic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120055, a: 120049})) },
    { label: "Double-struck", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120055, a: 120049, num: 120744})) },
    { label: "Monospace", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120367, a: 120361, num: 120774})) },
    { label: "Sans-serif", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120198, a: 120192, num: 120754})) },
    { label: "Sans-serif Bold", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120250, a: 120244, num: 120764})) },
    { label: "Sans-serif Italic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120302, a: 120296})) },
    { label: "Sans-serif Bold Italic", process: (s: string) => mapChars(s, c => mathMap(c, {A: 120354, a: 120348})) },
    { label: "Bubble", process: (s: string) => mapChars(s, c => {
        const code = c.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCodePoint(code + 9333);
        if (code >= 97 && code <= 122) return String.fromCodePoint(code + 9327);
        if (code >= 49 && code <= 57) return String.fromCodePoint(code + 9263);
        if (code === 48) return '⓪'; 
        return c;
    }) },
    { label: "Black Bubble", process: (s: string) => mapChars(s, c => {
        const code = c.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCodePoint(code + 9385);
        if (code >= 97 && code <= 122) return String.fromCodePoint(code + 9379);
        if (code >= 49 && code <= 57) return String.fromCodePoint(code + 10041);
        if (code === 48) return '⓿';
        return c;
    }) },
    { label: "Square", process: (s: string) => mapChars(s, c => {
        const code = c.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCodePoint(code + 127215);
        if (code >= 97 && code <= 122) return String.fromCodePoint(code + 127215 - 32);
        return c;
    }) },
    { label: "Black Square", process: (s: string) => mapChars(s, c => {
        const code = c.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCodePoint(code + 127247);
        if (code >= 97 && code <= 122) return String.fromCodePoint(code + 127247 - 32); 
        return c;
    }) },
    { label: "Small Caps", process: (s: string) => mapChars(s, c => smallCapsMap[c] || c) },
    { label: "Upside Down", process: (s: string) => s.split('').reverse().map(c => upsideDownMap[c] || c).join('') },
  ];

  const decorations = [
    { label: "", process: (s: string) => s },
    { label: "Underline", process: (s: string) => mapChars(s, c => c + '\u0332') },
    { label: "Double Underline", process: (s: string) => mapChars(s, c => c + '\u0333') },
    { label: "Wavy Underline", process: (s: string) => mapChars(s, c => c + '\u0330') },
    { label: "Strikethrough", process: (s: string) => mapChars(s, c => c + '\u0336') },
  ];

  const modifiers = [
    { label: "", process: (s: string) => s },
    { label: "Spaced", process: (s: string) => s.split('').join(' ') },
    { label: "Brackets", process: (s: string) => `【${s}】` },
    { label: "Quotes", process: (s: string) => `«${s}»` },
    { label: "Tildes", process: (s: string) => `~${s}~` },
    { label: "Hearts", process: (s: string) => s.split('').join(' ♡ ') },
    { label: "Stars", process: (s: string) => s.split('').join(' ★ ') },
    { label: "Dots", process: (s: string) => s.split('').join(' • ') },
    { label: "Sparkles", process: (s: string) => `✧･ﾟ: *✧･ﾟ:* ${s} *:･ﾟ✧*:･ﾟ✧` },
    { label: "Ornate", process: (s: string) => `꧁${s}꧂` },
  ];

  const combinations = [];
  let idCounter = 1;
  const maxCombinations = 1000;

  // Ensure 'Normal + none + none' variation isn't included multiple times or generate exact 1000 items.
  for (const mod of modifiers) {
    for (const dec of decorations) {
      for (const base of baseMappers) {
        if (combinations.length >= maxCombinations) break;
        
        let output = base.process(text);
        output = dec.process(output);
        output = mod.process(output);
        
        const labelParts = [base.label, dec.label, mod.label].filter(l => l !== "");
        const labelText = labelParts.length > 0 ? labelParts.join(" + ") : "Normal";

        combinations.push({
          id: `style-${idCounter++}`,
          label: labelText,
          output
        });
      }
    }
  }

  return combinations;
};

export function MoreFancyStylesPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const text = location.state?.initialText || "Text Repeater";
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [displayCount, setDisplayCount] = useState(100);

  const copyToClipboard = async (textToCopy: string, id: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const results = getExtendedFancyFonts(text);
  const visibleResults = results.slice(0, displayCount);

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + 100, 1000));
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-12 bg-slate-50 min-h-screen font-sans text-slate-900">
      
      <div className="mb-8">
        <Link to="/fancy-text" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
      </div>

      <div className="space-y-6 text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          {t('explore_all')}
        </h1>
      </div>

      <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
        <div className="space-y-12">
          
          {/* Output Section */}
          {text.trim() !== "" && (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {visibleResults.map((font) => (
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
              
              {displayCount < results.length && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={handleLoadMore}
                    className="inline-flex items-center justify-center bg-blue-600 border border-blue-600 hover:border-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm"
                  >
                    Load More styles ({displayCount} / {Math.min(1000, results.length)})
                  </button>
                </div>
              )}
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}
