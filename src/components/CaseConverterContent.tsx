import { Link } from "react-router-dom";

export function CaseConverterContent() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-16 text-slate-800">
      
      <section>
        <h2 className="text-3xl font-bold mb-6 font-sans tracking-tight">How it works</h2>
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <ol className="list-decimal list-outside ml-5 space-y-4 text-lg text-slate-700 leading-relaxed font-medium">
            <li className="pl-2">Type or paste the text you want to convert.</li>
            <li className="pl-2">Click a case button to see the converted output.</li>
            <li className="pl-2">Copy, select, or share the result.</li>
          </ol>
        </div>
      </section>

      <section className="space-y-10">
        <div>
          <h2 className="text-3xl font-bold mb-4 font-sans tracking-tight">Why people use Case Converter</h2>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Fixing accidental caps lock</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              You typed half a paragraph before realizing caps lock was on. Rather than retyping, paste the text here, click "lowercase" or "Sentence case," and copy the fixed version.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Formatting titles and headings</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              Title Case capitalizes the first letter of each word, which is useful for blog headings, email subject lines, and presentation slides. Paste a rough draft, convert it, and move on.
            </p>
          </div>

          <div>
             <h3 className="text-2xl font-bold mb-3 text-slate-800">Developer case conventions</h3>
             <p className="text-lg text-slate-600 leading-relaxed">
               camelCase, PascalCase, snake_case, and kebab-case are naming conventions in programming. If you are renaming a variable or building a slug from a title, the developer case buttons handle the conversion without a code editor.
             </p>
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <h2 className="text-3xl font-bold mb-8 font-sans tracking-tight border-b border-slate-100 pb-6">Frequently asked questions</h2>
        <div className="space-y-8">
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">Does it handle other languages?</h4>
            <p className="text-slate-600 text-lg">Yes. The converter uses JavaScript's built-in Unicode case mapping, so accented characters and non-Latin scripts convert correctly.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">What is alternating case?</h4>
            <p className="text-slate-600 text-lg">Alternating case toggles between lowercase and uppercase for each letter: "hello" becomes "hElLo." People use it for sarcastic memes and playful messages.</p>
          </div>
        </div>
      </section>

    </div>
  )
}
