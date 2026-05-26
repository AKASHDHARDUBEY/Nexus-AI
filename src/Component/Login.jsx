import React from 'react';
import { Mail, Lock, Eye, BarChart2, Zap } from 'lucide-react';

export default function Login({ onNavigate }) {
  return (
    
    <div className="min-h-screen flex bg-white font-sans text-slate-900">
      {/* Left Panel - Hidden on Mobile */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#091535] overflow-hidden flex-col justify-center items-center p-12">
        {/* Background Network/Gradient Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-[#091535] to-blue-900/40"></div>
        
        {/* Decorative SVG Network */}
        <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="network" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="#60a5fa" />
              <circle cx="90" cy="45" r="2.5" fill="#60a5fa" />
              <circle cx="45" cy="90" r="1.5" fill="#60a5fa" />
              <circle cx="105" cy="105" r="2" fill="#60a5fa" />
              <path d="M30 30 L90 45 L45 90 L105 105 L90 45" stroke="#3b82f6" strokeWidth="0.5" fill="none" opacity="0.6" />
              <path d="M30 30 L45 90" stroke="#3b82f6" strokeWidth="0.5" fill="none" opacity="0.6" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#network)" />
          {/* Glowing Orbs */}
          <circle cx="30%" cy="40%" r="200" fill="#3b82f6" opacity="0.2" filter="blur(100px)" />
          <circle cx="70%" cy="60%" r="250" fill="#2dd4bf" opacity="0.1" filter="blur(120px)" />
        </svg>

        {/* Content */}
        <div className="relative z-10 w-full max-w-lg text-center cursor-pointer" onClick={() => onNavigate && onNavigate('landing')} title="Go back to Home">
          <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">Nexus AI</h1>
          <p className="text-blue-200 text-lg font-medium mb-16">Unleash the power of collaborative intelligence.</p>

          <div className="space-y-5 text-left">
            {/* Glass Card 1 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-xl flex items-start gap-4 shadow-xl">
              <BarChart2 className="text-cyan-400 shrink-0 mt-0.5" size={24} />
              <div>
                <h3 className="text-white font-bold text-lg">Predictive Lead Scoring</h3>
                <p className="text-blue-100/70 text-sm mt-1 font-medium">AI-driven prioritization for your sales team.</p>
              </div>
            </div>
            
            {/* Glass Card 2 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-xl flex items-start gap-4 shadow-xl">
              <Zap className="text-cyan-400 shrink-0 mt-0.5" size={24} />
              <div>
                <h3 className="text-white font-bold text-lg">Real-time Insights</h3>
                <p className="text-blue-100/70 text-sm mt-1 font-medium">Actionable data delivered when it matters most.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center bg-[#f8fafc] px-6 py-12 relative items-center">
        {/* Mobile Header (Hidden on Desktop) */}
        <div className="lg:hidden mb-8 text-center cursor-pointer" onClick={() => onNavigate && onNavigate('landing')}>
          <h1 className="text-4xl font-extrabold text-blue-900 tracking-tight">Nexus AI</h1>
        </div>

        <div className="w-full max-w-[420px]">
          <div className="bg-white py-10 px-8 sm:px-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] rounded-2xl border border-slate-100">
            <h2 className="text-[28px] font-extrabold text-slate-900 tracking-tight">Welcome Back</h2>
            <p className="text-sm text-slate-500 mt-2 mb-8 font-medium">Access your intelligent workspace.</p>
            
            <form className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-2 uppercase tracking-wide">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-[18px] w-[18px] text-slate-400" strokeWidth={2} />
                  </div>
                  <input 
                    type="email" 
                    placeholder="name@company.com" 
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-slate-900 bg-[#f8fafc] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:bg-white transition-colors text-sm font-medium placeholder:text-slate-400 placeholder:font-normal outline-none" 
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide">Password</label>
                  <a href="#" className="text-xs font-bold text-[#1c3c87] hover:text-blue-800">Forgot Password?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-[18px] w-[18px] text-slate-400" strokeWidth={2} />
                  </div>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="block w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-lg text-slate-900 bg-[#f8fafc] focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:bg-white transition-colors text-sm font-medium placeholder:text-slate-400 placeholder:font-normal outline-none tracking-widest" 
                  />
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center cursor-pointer">
                    <Eye className="h-[18px] w-[18px] text-slate-400 hover:text-slate-600" strokeWidth={2} />
                  </div>
                </div>
              </div>

              <div className="flex items-center pt-1">
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-[#1c3c87] focus:ring-[#1c3c87] border-slate-300 rounded cursor-pointer" 
                />
                <label className="ml-2.5 block text-sm font-medium text-slate-600 cursor-pointer">
                  Remember me for 30 days
                </label>
              </div>

              <div className="pt-2">
                <button 
                  type="button" 
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-[#142966] hover:bg-[#1a3680] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#142966] transition-colors"
                >
                  Login to Dashboard
                </button>
              </div>

              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-slate-400 text-[10px] font-bold tracking-widest uppercase">
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="mt-8">
                  <button 
                    type="button" 
                    className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-slate-200 rounded-lg shadow-sm bg-white text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <svg className="h-[18px] w-[18px] mr-3" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Login with Google
                  </button>
                </div>
              </div>

              <div className="mt-8 pt-2 text-center text-sm font-medium text-slate-600">
                Don't have an account? <a href="#" className="font-bold text-[#142966] hover:text-blue-800">Request Access</a>
              </div>
            </form>
          </div>

          {/* Footer Links */}
          <div className="mt-8 flex justify-center gap-6 text-[11px] font-bold tracking-wide text-slate-400">
            <a href="#" className="hover:text-slate-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-500 transition-colors">Help Center</a>
          </div>
        </div>
      </div>
    </div>
  );
}