import React from 'react';
import { 
  FileText, 
  Wand2, 
  Palette, 
  Download, 
  ArrowRight, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function HowItWorks({ onGetStarted }) {
  const steps = [
    {
      step: '01',
      title: 'Pick Format & Template',
      desc: 'Select whether you need a quick industry Resume or a detailed Academic CV, then browse 10+ designer templates.',
      icon: Palette,
      accent: 'from-blue-600 to-indigo-600'
    },
    {
      step: '02',
      title: 'Enter or Autofill Details',
      desc: 'Fill your education, work experience, projects and skills using our intuitive step-by-step guidance.',
      icon: FileText,
      accent: 'from-indigo-600 to-purple-600'
    },
    {
      step: '03',
      title: 'Polish with AI Magic',
      desc: 'Use one-click AI assistance to generate strong career summaries, enhance bullet points, and fix phrasing.',
      icon: Wand2,
      accent: 'from-brand-tealDark to-brand-teal'
    },
    {
      step: '04',
      title: 'Download & Apply',
      desc: 'Export a pixel-perfect, ATS-compliant PDF ready to submit to recruiters or university committees.',
      icon: Download,
      accent: 'from-emerald-600 to-teal-500'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-brand-navy text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-tealDark" />
            <span>Fast & Effortless Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            How It Works in 4 Simple Steps
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-muted">
            Go from a blank page to a recruiter-ready resume in under 5 minutes without design headaches.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index} 
                className="relative bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 hover:border-brand-teal hover:bg-white hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Step Number Watermark */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-soft-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-brand-navy" />
                  </div>
                  <span className="text-3xl font-extrabold text-slate-300 font-mono group-hover:text-brand-teal transition-colors">
                    {item.step}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-200/60 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-tealDark" />
                  <span>Takes ~1 minute</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA within How It Works */}
        <div className="mt-14 text-center">
          <button
            onClick={onGetStarted}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-navy text-white font-semibold text-sm shadow-soft-md hover:shadow-teal-glow transition-all duration-300 hover:scale-105"
          >
            <span>Create Your Free Resume Now</span>
            <ArrowRight className="w-4 h-4 text-brand-teal" />
          </button>
        </div>

      </div>
    </section>
  );
}

