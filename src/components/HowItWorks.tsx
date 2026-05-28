export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">How it Works</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Generate and manipulate text in three simple steps.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-8 left-[16.6%] right-[16.6%] h-0.5 bg-blue-100 rounded-full" />
          
          {[
            {
              step: "1",
              title: "Enter Text",
              desc: "Type or paste the text, emojis, or string you want to process into the main input box."
            },
            {
              step: "2",
              title: "Set Options",
              desc: "Choose your desired settings, formats, or processing modes for the text."
            },
            {
              step: "3",
              title: "Copy & Use",
              desc: "Instantly preview your generated text and securely copy it to your clipboard with a single click."
            }
          ].map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white font-bold text-2xl flex items-center justify-center border-4 border-slate-50 mb-6 shadow-md shadow-blue-600/20">
                {step.step}
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed font-light">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
