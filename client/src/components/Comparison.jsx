import React from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  FileCheck2,
  TrendingUp
} from 'lucide-react';

export default function Comparison() {
  const comparisonRows = [
    {
      feature: 'ATS-Friendly Parsing Compliance',
      us: '99.4% Pass Rate (Semantic HTML/PDF)',
      canva: 'Fails frequently (Graphic/Canvas-based)',
      word: 'Inconsistent margins & lost formatting',
    },
    {
      feature: 'Built-in AI Bullet & Summary Enhancer',
      us: 'Yes, Real AI Action-Verb Generator',
      canva: 'No AI content suggestions',
      word: 'None / Generic spell check only',
    },
    {
      feature: 'Dedicated Multi-Page Academic CV Support',
      us: 'Yes (Publications, Grants, Labs)',
      canva: 'Limited single-page designs',
      word: 'Manual alignment nightmare',
    },
    {
      feature: 'Instant 1-Click Template Switching',
      us: 'Instant data transfer across all 10+ layouts',
      canva: 'Must restart design from scratch',
      word: 'Manual copy-paste required',
    },
    {
      feature: 'Vector PDF Export with Selectable Text',
      us: 'Crisp vector PDF with live URLs',
      canva: 'Flattened image-based PDF',
      word: 'Font substitution errors across devices',
    },
    {
      feature: 'Pricing & Transparency',
      us: '100% Free BCA Project Showcase',
      canva: 'Hidden paid assets & watermarks',
      word: 'Requires MS Office Subscription',
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-brand-teal/30 text-teal-800 text-xs font-semibold mb-3">
            <TrendingUp className="w-3.5 h-3.5 text-brand-tealDark" />
            <span>Why Choose CraftCV AI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Built Different. Proven by Results.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-muted">
            See how our tailored AI resume & CV builder stacks up against traditional document editors and generic graphic tools.
          </p>
        </div>

        {/* Comparison Table Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft-xl overflow-hidden max-w-5xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-5 px-6 text-sm font-bold text-brand-navy">Core Capabilities</th>
                  <th className="py-5 px-6 text-sm font-bold text-brand-navy bg-teal-50/60 border-x border-teal-100 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-teal" />
                      <span className="text-brand-navy font-extrabold">CraftCV AI (Us)</span>
                    </div>
                  </th>
                  <th className="py-5 px-6 text-xs font-semibold text-slate-500">Canva / Graphics Apps</th>
                  <th className="py-5 px-6 text-xs font-semibold text-slate-500">Generic MS Word</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-brand-navy">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 font-semibold text-brand-tealDark bg-teal-50/30 border-x border-teal-100/60">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-teal-700" />
                        </div>
                        <span className="text-xs sm:text-sm text-slate-800 font-medium">{row.us}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <X className="w-4 h-4 text-rose-500 flex-shrink-0" />
                        <span>{row.canva}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <X className="w-4 h-4 text-rose-500 flex-shrink-0" />
                        <span>{row.word}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}

