import React from 'react';
import { 
  Sparkles, 
  Wand2, 
  ShieldCheck, 
  Download, 
  Layers, 
  Eye, 
  GraduationCap, 
  CheckCircle, 
  Clock, 
  Cpu, 
  FileCheck2,
  Lock
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Wand2,
      iconColor: 'text-brand-tealDark',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
      title: 'AI Smart Bullet & Summary Polish',
      description: 'Transform simple job notes into metric-driven, action-oriented bullet points that capture hiring managers\' attention instantly.',
      badge: 'Powered by AI API'
    },
    {
      icon: ShieldCheck,
      iconColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      title: '100% ATS-Friendly Parsing',
      description: 'Zero dropped fields. Formatted with standard semantic hierarchy so enterprise ATS systems like Workday and Greenhouse parse you cleanly.',
      badge: 'Verified Layouts'
    },
    {
      icon: GraduationCap,
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      title: 'Multi-Page Academic CV Support',
      description: 'Unlike standard resume tools, CraftCV AI provides dedicated CV templates supporting research labs, peer publications, and grants.',
      badge: 'Academic Grade'
    },
    {
      icon: Eye,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      title: 'Real-Time Live Split Preview',
      description: 'See every keystroke update your document instantly. Switch color schemes and typography with zero delay.',
      badge: 'Instant Feedback'
    },
    {
      icon: Download,
      iconColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      title: 'Crisp Vector PDF Export',
      description: 'Download standard A4 print-ready PDF files with selectable text, clickable hyperlinks, and perfect formatting preservation.',
      badge: 'Instant Vector'
    },
    {
      icon: Lock,
      iconColor: 'text-slate-700',
      bgColor: 'bg-slate-100',
      borderColor: 'border-slate-200',
      title: 'Secure Cloud Save & Duplication',
      description: 'Create multiple targeted resumes for different roles, duplicate saved documents with one click, and access your drafts anywhere.',
      badge: 'MongoDB Protected'
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-brand-teal/30 text-teal-800 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-tealDark" />
            <span>Built for Modern Career Success</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Everything You Need to Stand Out
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-muted">
            CraftCV AI combines cutting-edge AI assistance with recruiter-approved layout standards to make job and academia applications seamless.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const IconComp = feature.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-7 border border-slate-200/90 hover:border-brand-teal transition-all duration-300 shadow-soft-sm hover:shadow-soft-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl ${feature.bgColor} ${feature.borderColor} border flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <IconComp className={`w-6 h-6 ${feature.iconColor}`} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-brand-navy mb-2 group-hover:text-brand-navyLight transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-brand-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-brand-tealDark">
                  <CheckCircle className="w-4 h-4 text-brand-teal" />
                  <span>Tested & Approved for 2026/2027 ATS</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

