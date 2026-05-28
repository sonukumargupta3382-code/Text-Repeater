import { Link } from "react-router-dom";

export function TextRepeaterContent() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-16 text-slate-800">
      
      <section>
        <h2 className="text-3xl font-bold mb-4 font-sans tracking-tight">Repeat text without installing anything</h2>
        <p className="text-lg text-slate-600 leading-relaxed mb-8">
          TextRepeater.com is a browser-based utility for repeating text, emojis, punctuation, and short strings. It is designed to stay fast and understandable: type once, choose your formatting, generate the output, then copy or share it.
        </p>
        <div className="flex flex-wrap gap-3">
          {["Message formatting", "Repeated emojis", "Placeholder text", "Quick copy workflows", "Simple QA testing"].map((item, i) => (
             <span key={i} className="bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded-xl text-sm font-medium">
               {item}
             </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-6 font-sans tracking-tight">How it works</h2>
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <ol className="list-decimal list-outside ml-5 space-y-4 text-lg text-slate-700 leading-relaxed mb-6 font-medium">
            <li className="pl-2">Type or paste the text you want to repeat.</li>
            <li className="pl-2">Choose whether to add a period, space, or new line.</li>
            <li className="pl-2">Set the number of repetitions you want.</li>
            <li className="pl-2">Generate the output, then select, copy, or share it.</li>
          </ol>
          <p className="text-slate-600 leading-relaxed pt-4 border-t border-slate-100">
            The tool also shows a live word and character count so you can keep output sizes manageable before you generate longer blocks.
          </p>
        </div>
      </section>



      <section className="space-y-10">
        <div>
          <h2 className="text-3xl font-bold mb-4 font-sans tracking-tight">Why people use Text Repeater</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Typing the same phrase a hundred times by hand is slow. Text Repeater does it in one step, so you can decide what to say and how much of it you want.
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Sending love in a big way</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              One "I love you" is sweet. Two hundred of them filling someone's WhatsApp screen on their birthday is unforgettable. People use Text Repeater to build affectionate walls of text for partners, parents, and close friends: "I miss you" repeated until the screen scrolls, "Happy Birthday" one hundred times across a family group chat, or a favorite inside joke copied until it's funny again. Pick your count, pick a separator, send.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Mantras and Likhita Japa</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              In the Hindu tradition of Likhita Japa, a devotee writes a chosen mantra by hand, often 108 times, as a meditative discipline that engages the hand along with the mind. The handwritten practice is the point, and Text Repeater does not replace it. But many people still want a digital version for adjacent purposes: posting a mantra to a WhatsApp status, sharing Om Namah Shivaya with a family group, or keeping a digital affirmation log alongside the paper one. Set the count to 108, choose a new-line separator, and you have a clean block ready to copy.
            </p>
          </div>

          <div>
             <h3 className="text-2xl font-bold mb-3 text-slate-800">Chat apps and message formatting</h3>
             <p className="text-lg text-slate-600 leading-relaxed">
               Emoji walls, divider bars, long 😂😂😂 reactions, and ASCII-style banners are everyday uses. Because the output is plain text, it pastes cleanly into WhatsApp, Telegram, Instagram DMs, Messenger, SMS, Discord, and most other chat apps without formatting surprises.
             </p>
          </div>

          <div>
             <h3 className="text-2xl font-bold mb-3 text-slate-800">Placeholder text and testing</h3>
             <p className="text-lg text-slate-600 leading-relaxed">
               Developers use Text Repeater to generate filler text for mockups and to stress-test input fields. Students use it for typing practice and for the kind of repetition drills a teacher might assign. The live word and character count lets you stop at the exact size you need.
             </p>
             <p className="text-lg text-slate-600 leading-relaxed mt-4">
               The site also includes a dedicated <Link to="/reverser" className="text-blue-600 hover:text-blue-800 hover:underline font-medium">text reverser</Link> if you need one.
             </p>
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <h2 className="text-3xl font-bold mb-8 font-sans tracking-tight border-b border-slate-100 pb-6">Frequently asked questions</h2>
        <div className="space-y-8">
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">Do I need an account?</h4>
            <p className="text-slate-600 text-lg">No. The core repeater works without sign-up.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">What can I repeat?</h4>
            <p className="text-slate-600 text-lg">Plain text, emojis, punctuation, and short phrases all work.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">Does it work on phones?</h4>
            <p className="text-slate-600 text-lg">Yes. The site is designed to work in modern mobile and desktop browsers.</p>
          </div>
        </div>
      </section>

    </div>
  )
}
