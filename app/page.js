'use client'

import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <span className="text-xl font-bold">Longevity<span className="gradient-text">OS</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#problems" className="hover:text-emerald-400 transition">Problems</a>
            <a href="#solution" className="hover:text-emerald-400 transition">Solution</a>
            <a href="#triad" className="hover:text-emerald-400 transition">Triad</a>
            <a href="#pricing" className="hover:text-emerald-400 transition">Pricing</a>
          </div>
          <a href="#pricing" className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-5 py-2.5 rounded-full text-sm font-semibold transition">
            Get Early Access
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-slate-950 to-slate-950"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            Democratizing Medicine 3.0
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Don&apos;t just track your data.<br/>
            <span className="gradient-text">Master your healthspan.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Bridging the gap between fragmented $500 diagnostic apps and $100,000 elite clinics. 
            Scientific rigor meets hyper-personalization for the mass-affluent professional.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full sm:w-80 px-6 py-4 rounded-2xl bg-slate-900 border border-slate-800 focus:outline-none focus:border-emerald-500 text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-8 py-4 rounded-2xl font-bold transition shadow-lg shadow-emerald-500/20">
              Secure Early Access →
            </button>
          </div>
          <div className="flex items-center justify-center gap-8 text-slate-500">
            <div className="flex items-center gap-2 text-sm font-medium">✓ Evidence-Based</div>
            <div className="flex items-center gap-2 text-sm font-medium">✓ Academic Geroscience</div>
            <div className="flex items-center gap-2 text-sm font-medium">✓ Personalized</div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section id="problems" className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Current Solutions <span className="gradient-text">Fail</span></h2>
            <p className="text-slate-400 text-lg">We interviewed 500+ longevity investors. Here&apos;s what they told us.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 card-hover transition-all duration-300">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3">Measurement Nightmare</h3>
              <p className="text-slate-400 mb-4">DEXA scans, InBody, VO2 max—all giving different results. No way to know if anything is actually working.</p>
              <div className="bg-slate-900 rounded-xl p-4 text-sm text-slate-400 italic border-l-2 border-emerald-500">
                &quot;My VO2 max tests vary 20%+ between clinics. How am I supposed to know if anything is working?&quot;
              </div>
            </div>
            
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 card-hover transition-all duration-300">
              <div className="text-4xl mb-4">🤷</div>
              <h3 className="text-xl font-bold mb-3">Contradictory Advice</h3>
              <p className="text-slate-400 mb-4">One clinic says keto, another says plant-based. This place pushes intensity, that one says it will kill you.</p>
              <div className="bg-slate-900 rounded-xl p-4 text-sm text-slate-400 italic border-l-2 border-blue-500">
                &quot;One says keto, another says plant-based. I&apos;m losing my mind.&quot;
              </div>
            </div>
            
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 card-hover transition-all duration-300">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3">Zero Personalization</h3>
              <p className="text-slate-400 mb-4">What&apos;s working for others does nothing for you. No framework exists for individual genetics and baselines.</p>
              <div className="bg-slate-900 rounded-xl p-4 text-sm text-slate-400 italic border-l-2 border-purple-500">
                &quot;What&apos;s working miracles for others does nothing for me. Zero framework.&quot;
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Your Personal <span className="gradient-text">Longevity OS</span></h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              We don&apos;t sell supplements or tests. We sell a framework—an AI-powered system that integrates your data and optimizes your decisions.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-300">
                <span className="text-emerald-400">✓</span> Unified dashboard for all health metrics
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="text-emerald-400">✓</span> AI synthesis of contradictory research
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="text-emerald-400">✓</span> Personal protocol based on your biology
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="text-emerald-400">✓</span> Longitudinal tracking with trend analysis
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="text-emerald-400">✓</span> Evidence-backed recommendations only
              </li>
            </ul>
          </div>
          
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 glow">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
              <div>
                <div className="text-sm text-slate-400">Your Longevity Score</div>
                <div className="text-2xl font-bold text-emerald-400">↑ 12% this month</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-400">Biological Age</div>
                <div className="text-2xl font-bold">32 <span className="text-slate-500 text-sm">years</span></div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">VO2 Max: 48</span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">Sleep: 8.2h</span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">HRV: 72ms</span>
              <span className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-full text-sm">Inflammation: +15%</span>
            </div>
            <div className="bg-slate-950 rounded-xl p-4">
              <div className="text-xs text-emerald-400 uppercase tracking-wider mb-2">AI Recommendation</div>
              <p className="text-slate-300 text-sm">Based on your inflammation spike, consider adding 500mg EPA/DHA and reducing high-intensity sessions this week.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Triad Section */}
      <section id="triad" className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">The Longevity <span className="gradient-text">Triad</span></h2>
            <p className="text-slate-400 text-lg">Our three pillars of optimized aging</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-b from-emerald-500/10 to-transparent rounded-2xl p-8 border border-emerald-500/20">
              <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-2xl mb-4 font-bold">01</div>
              <h3 className="text-xl font-bold mb-3 text-emerald-400">Metabolic Flexibility</h3>
              <p className="text-slate-400 text-sm">Optimizing mitochondrial function and redox balance via continuous monitoring.</p>
            </div>
            
            <div className="bg-gradient-to-b from-blue-500/10 to-transparent rounded-2xl p-8 border border-blue-500/20">
              <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center text-2xl mb-4 font-bold">02</div>
              <h3 className="text-xl font-bold mb-3 text-blue-400">Hormonal Networks</h3>
              <p className="text-slate-400 text-sm">Precision timing for HRT, Peptides, and GLP-1 optimization based on genetic baselines.</p>
            </div>
            
            <div className="bg-gradient-to-b from-purple-500/10 to-transparent rounded-2xl p-8 border border-purple-500/20">
              <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center text-2xl mb-4 font-bold">03</div>
              <h3 className="text-xl font-bold mb-3 text-purple-400">Inflammation Mitigation</h3>
              <p className="text-slate-400 text-sm">Aggressively tracking hs-CRP and ApoB to prevent the onset of chronic pathology.</p>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <div className="inline-block bg-slate-950 rounded-xl p-6 border border-slate-800 text-sm text-slate-400 italic max-w-2xl">
              &quot;We do not deal in hype or internet trends. Our protocols are rooted in rigorous academic geroscience.&quot;
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent <span className="gradient-text">Pricing</span></h2>
            <p className="text-slate-400 text-lg">A fraction of what you&apos;d spend on clinics and supplements.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 opacity-75">
              <h3 className="text-lg font-bold uppercase tracking-wider mb-2">Starter</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$29</span><span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-3 text-slate-400 text-sm mb-8">
                <li>✓ Basic health tracking</li>
                <li>✓ 5 biomarkers</li>
                <li>✓ Monthly report</li>
                <li>✓ Community access</li>
              </ul>
              <button className="w-full py-3 rounded-xl bg-slate-800 text-slate-400 font-semibold cursor-not-allowed">Start Free</button>
            </div>
            
            <div className="bg-slate-900 border-2 border-emerald-500 rounded-2xl p-8 relative transform scale-105 shadow-2xl shadow-emerald-500/20">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-900 px-4 py-1 rounded-full text-xs font-bold uppercase">Most Popular</div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-2">Pro</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$79</span><span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-3 text-slate-300 text-sm mb-8">
                <li>✓ Everything in Starter</li>
                <li>✓ Unlimited biomarkers</li>
                <li>✓ AI protocol optimization</li>
                <li>✓ Weekly personalized recommendations</li>
                <li>✓ Priority support</li>
              </ul>
              <button className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold transition">Start Free Trial</button>
            </div>
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 opacity-75">
              <h3 className="text-lg font-bold uppercase tracking-wider mb-2">Elite</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$199</span><span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-3 text-slate-400 text-sm mb-8">
                <li>✓ Everything in Pro</li>
                <li>✓ 1-on-1 coaching calls</li>
                <li>✓ Full genetic integration</li>
                <li>✓ Real-time interventions</li>
                <li>✓ Family sharing (up to 4)</li>
              </ul>
              <button className="w-full py-3 rounded-xl bg-slate-800 text-slate-400 font-semibold cursor-not-allowed">Contact Sales</button>
            </div>
          </div>
          
          <p className="text-center text-slate-500 text-sm mt-8">No credit card required. 14-day free trial.</p>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-6 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-2xl font-light italic text-slate-300 mb-8">
            &quot;The demographic that spends $500 on a blood panel is already engaged. They don&apos;t want more raw data—they want to be told precisely what to do to reach their 100-year performance goals.&quot;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold">VC</div>
            <div className="text-left">
              <div className="text-emerald-400 text-sm font-bold uppercase tracking-wider">Precision Insight</div>
              <div className="text-slate-500 text-sm">Market Research Summary v1.02</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              </div>
              <span className="text-lg font-bold">LongevityOS</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              The next generation of human vitality. We translate complex biological multi-omics into expert-guided, actionable roadmaps.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Scientific</h4>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li className="hover:text-emerald-400 cursor-pointer">Metabolic Flexibility</li>
              <li className="hover:text-emerald-400 cursor-pointer">Musculoskeletal Sync</li>
              <li className="hover:text-emerald-400 cursor-pointer">Menopause Optimization</li>
              <li className="hover:text-emerald-400 cursor-pointer">Cognitive Resilience</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Company</h4>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li className="hover:text-emerald-400 cursor-pointer">About Medicine 3.0</li>
              <li className="hover:text-emerald-400 cursor-pointer">Find a Clinic</li>
              <li className="hover:text-emerald-400 cursor-pointer">Science Advisory</li>
              <li className="hover:text-emerald-400 cursor-pointer">Privacy</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500 uppercase tracking-wider">
          <p>© 2026 LongevityOS. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Twitter</span>
            <span className="hover:text-slate-400 cursor-pointer">LinkedIn</span>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .gradient-text {
          background: linear-gradient(135deg, #00d4aa, #00ffcc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .glow {
          box-shadow: 0 0 60px rgba(0, 212, 170, 0.15);
        }
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  )
}
