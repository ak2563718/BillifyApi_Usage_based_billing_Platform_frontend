import { NavLink, useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-white flex flex-col">

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="text-center max-w-4xl">

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Monetize Your APIs <br />
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Without Complexity
            </span>
          </h1>

          <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
            Track usage, manage subscriptions, and automate billing — all in one powerful platform built for developers.
          </p>

          {/* CTA */}
          <div className="flex justify-center gap-4 mb-16">
            <button onClick={()=>navigate('/signup')} className="px-8 py-3 rounded-md bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition-transform font-medium">
              Get Started
            </button>

            <button onClick={()=>navigate('/api')} className="px-8 py-3 rounded-md border border-white/20 hover:bg-white/10 transition">
              View API
            </button>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                title: "Real-time Tracking",
                desc: "Monitor API usage, costs, and performance instantly with powerful analytics."
              },
              {
                title: "Flexible Billing",
                desc: "Usage-based, subscriptions, or custom pricing — tailor billing your way."
              },
              {
                title: "Easy Integration",
                desc: "Plug into your system with simple REST APIs and developer-friendly SDKs."
              }
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 transition"
              >
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </div>
            ))}

          </div>
        </div>
      </main>

     
    </div>
  );
}