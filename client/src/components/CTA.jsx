import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function CTA({ onGetStarted, onExploreTemplates }) {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card */}
        <div className="relative rounded-3xl bg-gradient-to-r from-brand-navyDark via-brand-navy to-brand-navyLight p-10 sm:p-16 text-center text-white overflow-hidden shadow-soft-xl border border-brand-teal/30">
          
          {/* Ambient Lighting */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-teal/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-navyLight/40 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-brand-teal">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ready for Campus Placements & Industry Roles?</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Start Building Your Job-Winning Resume Today
            </h2>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              Join thousands of students and professionals who built their standout resumes and academic CVs with CraftCV AI.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={onGetStarted}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-teal text-brand-navy font-bold text-base shadow-teal-glow hover:bg-teal-300 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Get Started Now — It's Free</span>
                <ArrowRight className="w-5 h-5 text-brand-navy" />
              </button>
              
              <button
                onClick={onExploreTemplates}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-white/20 backdrop-blur-sm transition-all"
              >
                <span>Explore All Templates</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-slate-300 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-teal" /> No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-teal" /> 100% Free BCA Project
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-teal" /> Instant PDF download
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

