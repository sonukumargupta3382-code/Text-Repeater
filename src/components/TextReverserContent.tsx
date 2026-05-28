import { Link } from "react-router-dom";

export function TextReverserContent() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-16 text-slate-800">
      
      <section>
        <h2 className="text-3xl font-bold mb-4 font-sans tracking-tight">What the reverser is useful for</h2>
        <p className="text-lg text-slate-600 leading-relaxed mb-8">
          Text Reverser is a browser utility for mirrored text, playful messages, quick string checks, and simple palindrome experiments. Whatever you type stays in the page until you clear it; nothing is sent to a server.
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 font-mono text-slate-700">
          <p className="font-semibold text-sm uppercase tracking-wider text-slate-500 mb-4 font-sans">Examples</p>
          <ul className="space-y-2">
            <li>hello &rarr; olleh</li>
            <li>civic &rarr; civic</li>
            <li>12345 &rarr; 54321</li>
            <li>emoji &rarr; ijome</li>
          </ul>
        </div>
      </section>

      <section className="space-y-10">
        <div>
          <h2 className="text-3xl font-bold mb-4 font-sans tracking-tight">Why people reverse text</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Reversing a string is a small operation with a surprising number of uses. Some are playful, some are practical, and a few show up in classrooms and code reviews.
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Palindrome checks</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              The quickest way to test whether a word or phrase reads the same forward and backward is to reverse it and compare. "civic", "kayak", and "A man a plan a canal Panama" are the classic examples. Paste a candidate, hit Reverse, and check.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Mirrored-text fun</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              People use mirrored text for novelty usernames, playful WhatsApp statuses, birthday cards that unfold into a message when read the other way, and inside jokes that only work if the reader knows to flip them. Because the output is plain text, it pastes into any chat app without special formatting.
            </p>
          </div>

          <div>
             <h3 className="text-2xl font-bold mb-3 text-slate-800">String handling and debugging</h3>
             <p className="text-lg text-slate-600 leading-relaxed">
               Developers reverse strings to test edge cases in string-handling code, to sanity-check character encoding, and to produce quick fixtures for unit tests. Text Reverser uses a Unicode-aware reverse that keeps emoji and combined characters intact, so a string like "hi 👋🏽" flips without splitting the flag or skin-tone modifier down the middle.
             </p>
          </div>

          <div>
             <h3 className="text-2xl font-bold mb-3 text-slate-800">Puzzles, word games, and classrooms</h3>
             <p className="text-lg text-slate-600 leading-relaxed">
               Teachers and puzzle-builders use reversed text for spelling drills, cipher lessons, and scavenger-hunt clues. It is also a quick way to check how a word looks as an anagram starting point, or to build the kind of mirrored riddle that a kid can decode with a small hand mirror.
             </p>
          </div>
        </div>
      </section>

      <section className="bg-blue-50 border border-blue-100 rounded-3xl p-8 md:p-12 shadow-sm text-center">
        <h2 className="text-3xl font-bold mb-4 font-sans tracking-tight text-slate-900">Need repeated text instead?</h2>
        <p className="text-slate-600 text-lg mb-6 max-w-2xl mx-auto">
          Go back to Text Repeater if you want repeated output with separators, line breaks, or a specific number of copies. Whatever you have typed here will carry over.
        </p>
        <Link to="/" className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm">
          Try Text Repeater
        </Link>
      </section>

    </div>
  )
}
