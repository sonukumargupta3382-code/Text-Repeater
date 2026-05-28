import { Link } from "react-router-dom";

export function WordCounterContent() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-16 text-slate-800">
      
      <section>
        <h2 className="text-3xl font-bold mb-6 font-sans tracking-tight">How it works</h2>
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <ol className="list-decimal list-outside ml-5 space-y-4 text-lg text-slate-700 leading-relaxed font-medium">
            <li className="pl-2">Type or paste the text you want to analyze.</li>
            <li className="pl-2">All stats update in real time as you type.</li>
            <li className="pl-2">Use select or copy to grab the input text for use elsewhere.</li>
          </ol>
        </div>
      </section>

      <section className="space-y-10">
        <div>
          <h2 className="text-3xl font-bold mb-4 font-sans tracking-tight">Why people use a word counter</h2>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Meeting word limits</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              College essays, cover letters, and social media bios all have word or character limits. Paste your draft here to see the count instantly and trim as needed before submitting.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Estimating reading time</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              Blog writers and newsletter editors check reading time to keep content at a length their audience will actually finish. The reading time stat here assumes 200 words per minute, which is a standard estimate for adult English reading.
            </p>
          </div>

          <div>
             <h3 className="text-2xl font-bold mb-3 text-slate-800">Estimating LLM token costs</h3>
             <p className="text-lg text-slate-600 leading-relaxed">
               If you are working with ChatGPT, Claude, Gemini, or other language models, the estimated token count gives you a rough idea of how much a prompt will cost. One token is roughly 4 characters of English text.
             </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-6 font-sans tracking-tight">Methodology</h2>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 shadow-sm">
          <p className="text-lg text-slate-700 leading-relaxed">
            Words are counted by splitting on whitespace. Sentences are counted by terminal punctuation (. ! ?) followed by a space or end of text. Text without terminal punctuation counts as one sentence. Paragraphs are blocks separated by one or more blank lines. Reading time assumes 200 words per minute. Token count is estimated at roughly 1 token per 4 characters. This approximation works for most English text across GPT, Claude, and Gemini models. Actual token counts vary by model, language, and vocabulary.
          </p>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <h2 className="text-3xl font-bold mb-8 font-sans tracking-tight border-b border-slate-100 pb-6">Frequently asked questions</h2>
        <div className="space-y-8">
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">How accurate is the token estimate?</h4>
            <p className="text-slate-600 text-lg">The 1-token-per-4-characters heuristic is approximately 80% accurate for English text. Non-Latin scripts and code may tokenize differently. For exact counts, use your model provider's tokenizer.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">Does it count spaces as characters?</h4>
            <p className="text-slate-600 text-lg">The "Characters" stat includes spaces. The "No spaces" stat excludes all whitespace characters.</p>
          </div>
        </div>
      </section>

    </div>
  )
}
