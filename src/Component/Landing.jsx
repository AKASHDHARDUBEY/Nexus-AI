import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Bot, 
  User,
  Quote
} from 'lucide-react';

export default function Landing({ onNavigate }) {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
       {/* Navbar  */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-blue-900 tracking-tight">Nexus AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <a href="#" className="text-blue-900 border-b-2 border-blue-900 pb-1">Features</a>
          <a href="#" className="hover:text-blue-900 transition-colors">Solutions</a>
          <a href="#" className="hover:text-blue-900 transition-colors">How it Works</a>
          <a href="#" className="hover:text-blue-900 transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login'); }} className="text-sm font-semibold text-blue-900 hover:text-blue-700 hidden sm:block">Log In</a>
          <button className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold tracking-wide uppercase">
            <Bot size={14} />
            AGENTIC CRM IS HERE
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight">
            Where Human Insight Meets AI Intelligence
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
            Empower your sales team with an agentic AI CRM that handles the repetitive work while you close the deals. Experience a new era of collaborative productivity.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button className="flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Get Started <ArrowRight size={18} />
            </button>
            <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-6 py-3 rounded-lg font-semibold shadow-sm transition-colors">
               Watch Demo
            </button>
          </div>
        </div>
        <div className="relative">
          <img src="https://www.joinhgs.com/sites/default/files/inline-images/Step-by-Step%20Guide%20to%20Becoming%20a%20Data%20Analyst%20in%202025.jpg" alt="AI CRM Dashboard" className="w-full max-w-lg mx-auto rounded-xl shadow-2xl" />
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-xl border border-slate-100 max-w-xs hidden sm:block">
            <div className="flex items-start gap-3">
              <div className="bg-cyan-100 p-2 rounded-md text-cyan-700 mt-1">
                <Bot size={18} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">AI INSIGHT</p>
                <p className="text-sm font-medium text-slate-700">Lead qualification complete for Acme Corp. Score: 98/100.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-t border-b border-slate-100 bg-slate-50/50 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by sales teams at industry giants</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            <span className="text-2xl font-black text-slate-600 tracking-wider">LUMINA</span>
            <span className="text-2xl font-black text-slate-600 tracking-wider">VERTEX</span>
            <span className="text-2xl font-black text-slate-600 tracking-wider">QUANTUM</span>
            <span className="text-2xl font-black text-slate-600 tracking-wider">SYNAPSE</span>
          </div>
        </div>
      </section>

      {/* Intelligent Synergy */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Engineered for Intelligent Synergy</h2>
          <p className="text-lg text-slate-600">
            Nexus AI isn't just a tool; it's a tireless partner that manages the mundane so your team can focus on what they do best: building human relationships.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {/* AI Agent Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-cyan-100 p-2 rounded-lg text-cyan-700">
                <Bot size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">The AI Agent</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-cyan-500 shrink-0 mt-0.5" size={20} />
                <span className="text-slate-600">Scours databases to identify high-intent leads automatically.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-cyan-500 shrink-0 mt-0.5" size={20} />
                <span className="text-slate-600">Handles initial outreach and qualifying via personalized email/chat.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-cyan-500 shrink-0 mt-0.5" size={20} />
                <span className="text-slate-600">Updates CRM fields and manages scheduling in real-time.</span>
              </li>
            </ul>
          </div>
          {/* Human Expert Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 p-2 rounded-lg text-blue-900">
                <User size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">The Human Expert</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-blue-800 shrink-0 mt-0.5" size={20} />
                <span className="text-slate-600">Nurtures qualified leads with deep industry expertise.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-blue-800 shrink-0 mt-0.5" size={20} />
                <span className="text-slate-600">Handles complex negotiations and closes high-value deals.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-blue-800 shrink-0 mt-0.5" size={20} />
                <span className="text-slate-600">Builds long-term trust and strategic client relationships.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Solutions by Role */}
      <section className="py-20 bg-slate-50/50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Solutions by Role</h2>
            <p className="text-lg text-slate-600">
              Tailored intelligence for every level of your sales organization.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-md transition-all flex flex-col">
              <h3 className="text-lg font-bold text-blue-900 mb-3">Sales Reps</h3>
              <p className="text-slate-600 mb-8 flex-grow">Focus on closing. Let AI handle the 200+ emails and data entry tasks every day.</p>
              <a href="#" className="inline-flex items-center gap-2 text-blue-900 font-semibold hover:text-blue-700 mt-auto">
                Learn More <ArrowRight size={16} />
              </a>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-md transition-all flex flex-col">
              <h3 className="text-lg font-bold text-blue-900 mb-3">Sales Managers</h3>
              <p className="text-slate-600 mb-8 flex-grow">Get real-time visibility into pipeline health and automated performance coaching.</p>
              <a href="#" className="inline-flex items-center gap-2 text-blue-900 font-semibold hover:text-blue-700 mt-auto">
                Learn More <ArrowRight size={16} />
              </a>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-md transition-all flex flex-col">
              <h3 className="text-lg font-bold text-blue-900 mb-3">Executives</h3>
              <p className="text-slate-600 mb-8 flex-grow">Drive predictable growth with AI-powered forecasting and market sentiment analysis.</p>
              <a href="#" className="inline-flex items-center gap-2 text-blue-900 font-semibold hover:text-blue-700 mt-auto">
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">How It Works</h2>
          <p className="text-lg text-slate-600">
            Three steps to a more intelligent sales process.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Step 1 */}
          <div className="relative z-10 text-center">
            <div className="w-14 h-14 bg-blue-900 text-white rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg shadow-blue-900/20">1</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Integrate</h3>
            <p className="text-slate-600">Connect Nexus AI to your existing CRM and communication tools in minutes.</p>
          </div>
          {/* Step 2 */}
          <div className="relative z-10 text-center">
            <div className="w-14 h-14 bg-cyan-400 text-blue-900 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg shadow-cyan-400/20">2</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Augment</h3>
            <p className="text-slate-600">Our AI agents begin qualifying leads and preparing insights for your team.</p>
          </div>
          {/* Step 3 */}
          <div className="relative z-10 text-center">
            <div className="w-14 h-14 bg-blue-900 text-white rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg shadow-blue-900/20">3</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Close</h3>
            <p className="text-slate-600">Your experts receive high-intent opportunities ready for final negotiation.</p>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-indigo-600 py-24 text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-5xl font-black text-indigo-300 opacity-60 mb-6 font-serif">99</div>
          <p className="text-2xl md:text-3xl font-medium leading-snug italic mb-12 px-4">
            "Nexus AI has completely transformed our sales workflow. We've seen a 40% increase in lead conversion because my team isn't bogged down in data entry anymore. The AI handles the qualifying, we handle the closing."
          </p>
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-slate-300 rounded-2xl mb-4 overflow-hidden border-2 border-indigo-400">
               <img src="https://www.joinhgs.com/sites/default/files/inline-images/Step-by-Step%20Guide%20to%20Becoming%20a%20Data%20Analyst%20in%202025.jpg" alt="Marcus Thorne" className="w-full h-full object-cover" />
            </div>
            <h4 className="text-lg font-bold">Marcus Thorne</h4>
            <p className="text-indigo-200 text-sm">Director of Sales, Lumina Tech</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto bg-[#0a1128] rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Join the Future of Sales</h2>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Don't get left behind in the era of manual data entry. Harness the power of agentic AI today.
            </p>
            <button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold text-lg px-8 py-4 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 mb-6">
              Start Your Free 14-Day Trial
            </button>
            <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">
              NO CREDIT CARD REQUIRED • INSTANT SETUP
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 bg-white">
        <div className="text-center md:text-left">
          <span className="text-xl font-bold text-blue-900 tracking-tight block mb-2">Nexus AI</span>
          <span className="text-sm text-slate-500 font-medium">Intelligent Synergy for the modern enterprise.</span>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-500 font-semibold">
          <a href="#" className="hover:text-blue-900 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-900 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-900 transition-colors">Security</a>
          <a href="#" className="hover:text-blue-900 transition-colors">Contact Sales</a>
        </div>
        <div className="text-sm text-slate-400 text-center md:text-right font-medium">
          © 2024 Nexus AI. All rights reserved. Built for Intelligent Synergy.
        </div>
      </footer>
    </div>
  );
}
