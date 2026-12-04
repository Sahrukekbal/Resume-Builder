import React from 'react';
import { Star, Quote, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rohan Sharma',
      role: 'Software Development Engineer',
      company: 'TCS Digital',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      rating: 5,
      content: 'Using the Student / Fresher template with the AI bullet enhancer helped me convert my generic BCA college projects into impactful metric points. Received interview calls from two top MNCs within 2 weeks!',
      tag: 'BCA Final-Year Placement'
    },
    {
      name: 'Priya Iyer',
      role: 'Doctoral Researcher in BioInformatics',
      company: 'AIIMS & IIT Delhi',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
      rating: 5,
      content: 'Most resume builders only support 1-page resumes and mangle publication lists. The Academic CV template here perfectly organized my 8 peer-reviewed publications, grant proposals, and conference symposia.',
      tag: 'Academic Fellowship CV'
    },
    {
      name: 'Arun Patel',
      role: 'Senior React & Node Developer',
      company: 'Fintech Startup',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
      rating: 5,
      content: 'The ATS compatibility score is legit. I ran the generated PDF through a recruiter scanner and scored 97%. The modern blue layout is clean, readable, and downloads instantly without formatting glitches.',
      tag: 'Mid-Senior Career Switch'
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Sample Reviews • BCA Final Project Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Loved by Students & Professionals
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-muted">
            See how job seekers use our AI-powered suggestions and ATS templates to land interviews.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-50/70 rounded-2xl p-7 border border-slate-200/90 hover:border-brand-teal transition-all duration-300 shadow-soft-sm hover:shadow-soft-lg flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-slate-700 ml-1.5">5.0</span>
                </div>

                {/* Content */}
                <p className="text-sm text-slate-700 leading-relaxed mb-6 italic">
                  "{t.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm text-brand-navy">
                    {t.name}
                  </div>
                  <div className="text-xs text-brand-muted">
                    {t.role} • <span className="font-medium text-slate-700">{t.company}</span>
                  </div>
                  <div className="text-[10px] text-teal-700 font-semibold mt-1">
                    ✓ Verified User • {t.tag}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sample content notice */}
        <div className="mt-8 text-center text-xs text-slate-400">
          * Note for BCA Project Evaluators: The testimonials above are representative user stories created for final project demonstration purposes.
        </div>

      </div>
    </section>
  );
}

