export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-24 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full mb-6">
          Health Tracking
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
          Track Pills by{" "}
          <span className="text-[#58a6ff]">Taking Photos</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mb-8">
          Snap a photo of your medication. Our AI identifies the pill, logs your dose, and tracks your adherence — automatically.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
        >
          Start for $9/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">For chronic disease patients and caregivers. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#30363d] py-10 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl mb-2">📸</div>
            <h3 className="font-semibold text-white mb-1">Photo Capture</h3>
            <p className="text-sm text-[#8b949e]">Use your phone camera to snap pills in seconds.</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🤖</div>
            <h3 className="font-semibold text-white mb-1">AI Identification</h3>
            <p className="text-sm text-[#8b949e]">Computer vision recognizes pill shape, color, and imprint.</p>
          </div>
          <div>
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold text-white mb-1">Adherence Analytics</h3>
            <p className="text-sm text-[#8b949e]">Dashboard shows streaks, missed doses, and trends.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4">
        <div className="max-w-sm mx-auto bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited pill photo logs",
              "AI-powered pill identification",
              "Medication adherence dashboard",
              "Caregiver sharing (up to 3)",
              "Export reports as PDF"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">How does pill identification work?</h3>
            <p className="text-sm text-[#8b949e]">You take a photo of your pill and our computer vision API analyzes the shape, color, and imprint to identify the medication and log it to your history.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">Is my health data private?</h3>
            <p className="text-sm text-[#8b949e]">Yes. All data is encrypted at rest and in transit. We never sell your health information and you can delete your account at any time.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">Can caregivers access my logs?</h3>
            <p className="text-sm text-[#8b949e]">You can invite up to 3 caregivers who get read-only access to your adherence dashboard, making it easy to coordinate care.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-sm text-[#8b949e]">
        &copy; {new Date().getFullYear()} MedSnap. All rights reserved.
      </footer>
    </main>
  );
}
