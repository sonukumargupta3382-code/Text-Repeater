import { Link } from "react-router-dom";

export function FancyTextContent() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-16 text-slate-800">
      
      <section>
        <h2 className="text-3xl font-bold mb-6 font-sans tracking-tight">How it works</h2>
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <ol className="list-decimal list-outside ml-5 space-y-4 text-lg text-slate-700 leading-relaxed font-medium">
            <li className="pl-2">Type or paste the text you want to style.</li>
            <li className="pl-2">Every style updates in real time as you type.</li>
            <li className="pl-2">Click any style card to copy it to your clipboard.</li>
            <li className="pl-2">Paste into Instagram bios, TikTok captions, Discord, or any app.</li>
          </ol>
        </div>
      </section>

      <section className="space-y-10">
        <div>
          <h2 className="text-3xl font-bold mb-4 font-sans tracking-tight">Why people use Fancy Text</h2>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Social media bios</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              Instagram, TikTok, and Twitter bios support Unicode, so you can paste bold, cursive, or bubble text directly into your profile. It stands out in a feed where everyone else is using the default font.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">Discord and gaming</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              Gothic and monospace text are popular in Discord servers and gaming usernames. They work because these are Unicode characters, not custom fonts, so they display on any device.
            </p>
          </div>

          <div>
             <h3 className="text-2xl font-bold mb-3 text-slate-800">Creative messaging</h3>
             <p className="text-lg text-slate-600 leading-relaxed">
               Upside-down text, strikethrough, and small caps are conversation starters in group chats. Type your message, click the style you want, and paste it into WhatsApp, Messenger, or SMS.
             </p>
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <h2 className="text-3xl font-bold mb-8 font-sans tracking-tight border-b border-slate-100 pb-6">Frequently asked questions</h2>
        <div className="space-y-8">
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">Will these fonts work everywhere?</h4>
            <p className="text-slate-600 text-lg">These are Unicode characters, not fonts. They work in most apps and browsers. Some characters may show as boxes on older devices that lack the required Unicode support.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-2 text-slate-900">Can I use them in emails?</h4>
            <p className="text-slate-600 text-lg">Most email clients render Unicode text correctly. Bold and italic styles tend to have the widest support. More decorative styles like gothic or bubble may not display on every email client.</p>
          </div>
        </div>
      </section>

    </div>
  )
}
