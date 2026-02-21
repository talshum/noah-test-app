import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-amber-950/40 to-stone-950" />
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIvPgo8cGF0aCBkPSJNMCAzMGgzME0zMCAwdjMwIiBzdHJva2U9IiNkOTdmMDAiIHN0cm9rZS13aWR0aD0iMC41Ii8+Cjwvc3ZnPg==')]" />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="text-amber-400 text-lg tracking-widest uppercase mb-4 animate-fade-in">Welcome to</p>
          <h1 className="text-6xl md:text-8xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6 animate-fade-in-up">
            Guitar Studio
          </h1>
          <p className="text-xl md:text-2xl text-stone-300 mb-10 animate-fade-in-up animation-delay-200">
            Master the guitar with personalized lessons, weekly homework, and video tutorials that bring practice to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Link href="/portal" className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-600/30">
              Student Portal →
            </Link>
            <Link href="/resources" className="border-2 border-amber-600/50 hover:border-amber-400 text-amber-400 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105">
              Browse Resources
            </Link>
          </div>
        </div>
        {/* Decorative strings */}
        <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-amber-600/20 to-transparent ml-[20%]" />
        <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-amber-600/10 to-transparent ml-[40%]" />
        <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-amber-600/10 to-transparent ml-[60%]" />
        <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-amber-600/20 to-transparent ml-[80%]" />
      </section>

      {/* About */}
      <section className="py-24 px-6 bg-gradient-to-b from-stone-950 to-stone-900">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-amber-400 mb-6">
              About Your Teacher
            </h2>
            <p className="text-stone-300 text-lg leading-relaxed mb-4">
              With over 15 years of teaching experience and a passion for making guitar accessible to everyone, 
              I believe that learning music should be <span className="text-amber-400 font-semibold">joyful, structured, and inspiring</span>.
            </p>
            <p className="text-stone-400 text-lg leading-relaxed mb-6">
              Each week, you&apos;ll receive personalized homework with video references you can watch anytime. 
              No more forgotten instructions — everything you need to practice is right here.
            </p>
            <div className="flex gap-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-amber-400">500+</p>
                <p className="text-stone-400 text-sm">Students Taught</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-amber-400">15+</p>
                <p className="text-stone-400 text-sm">Years Teaching</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-amber-400">4.9★</p>
                <p className="text-stone-400 text-sm">Student Rating</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-amber-900/40 to-stone-800 flex items-center justify-center text-9xl border border-amber-900/30">
              🎶
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-600/20 rounded-full blur-2xl" />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-stone-900">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-amber-400 mb-4">How It Works</h2>
          <p className="text-stone-400 text-lg">Your weekly learning flow, simplified.</p>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: "📋", title: "Get Your Homework", desc: "Each week, new assignments appear in your Student Portal with clear instructions." },
            { icon: "🎬", title: "Watch & Learn", desc: "Every assignment comes with embedded video tutorials you can reference while practicing." },
            { icon: "✅", title: "Track Progress", desc: "Check off practice items as you complete them and build consistent habits." },
          ].map((step, i) => (
            <div key={i} className="bg-stone-800/50 border border-amber-900/20 rounded-2xl p-8 text-center hover:border-amber-600/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-amber-900/10">
              <div className="text-5xl mb-4">{step.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-stone-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-b from-stone-900 to-stone-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">Ready to Start Playing?</h2>
          <p className="text-stone-400 text-lg mb-10">Join hundreds of students who have transformed their guitar skills with guided, video-enhanced lessons.</p>
          <Link href="/portal" className="bg-amber-600 hover:bg-amber-500 text-white px-10 py-5 rounded-xl text-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-600/30 inline-block">
            Enter Student Portal →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-amber-900/20 text-center text-stone-500 text-sm">
        © 2026 Guitar Studio. All rights reserved. Made with 🎸 and ❤️
      </footer>
    </main>
  );
}
