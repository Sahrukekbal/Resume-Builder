import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Clock, 
  FileCheck, 
  BookOpen, 
  Layers,
  Award,
  ChevronRight
} from 'lucide-react';

export default function DocumentTypeSelector({ onSelectType, isModal = false, onClose }) {
  return (
    <div className={isModal ? 'p-6 sm:p-8' : 'py-20 bg-slate-50 relative'}>
      {/* Background Decor */}
      {!isModal && (
        <div className="absolute inset-0 bg-radial-glow pointer-events-none -z-10" />
      )}

      <div className={isModal ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-brand-teal/30 text-teal-800 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-tealDark" />
            <span>Format Decision Made Simple</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Choose Your Document Format
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-muted">
            Are you applying for commercial industry roles or detailed academic and research positions? Select the format designed for your exact career goal.
          </p>
        </div>

        {/* The 2 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Card 1: Resume */}
          <div className="group relative bg-white rounded-3xl p-8 border-2 border-slate-200 hover:border-brand-teal transition-all duration-300 shadow-soft-lg hover:shadow-teal-glow flex flex-col justify-between overflow-hidden">
            
            {/* Top Badge */}
            <div className="absolute top-0 right-0 bg-gradient-to-l from-brand-teal to-teal-400 text-brand-navyDark font-extrabold text-[11px] uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl shadow-sm">
              Recommended for Job Applications
            </div>

            <div>
              {/* Icon & Title */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-200 text-brand-navy flex items-center justify-center group-hover:scale-110 transition-transform shadow-soft-sm">
                  <Briefcase className="w-7 h-7 text-brand-tealDark" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-brand-navy">
                    Create Resume
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5 text-xs font-semibold text-brand-muted">
                    <span className="flex items-center gap-1 text-teal-700">
                      <Clock className="w-3.5 h-3.5" /> 1–2 Pages Ideal
                    </span>
                    <span>•</span>
                    <span>Corporate & Tech</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-brand-muted leading-relaxed mb-6">
                A concise, punchy document engineered specifically to capture recruiter attention within 6 seconds. Emphasizes your latest work experience, quantified achievements, and target core skills.
              </p>

              {/* Key Sections Included */}
              <div className="bg-slate-50/80 rounded-2xl p-4 mb-6 border border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-3 flex items-center gap-1.5">
                  <FileCheck className="w-3.5 h-3.5 text-brand-tealDark" /> Included Resume Sections
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-brand-tealDark flex-shrink-0" /> Personal Details
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-brand-tealDark flex-shrink-0" /> Career Objective
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-brand-tealDark flex-shrink-0" /> Work Experience
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-brand-tealDark flex-shrink-0" /> Core Skills
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-brand-tealDark flex-shrink-0" /> Key Projects
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-brand-tealDark flex-shrink-0" /> Education & Certs
                  </span>
                </div>
              </div>

              {/* Best For Tag */}
              <div className="text-xs text-slate-600 mb-6 bg-teal-50/50 p-2.5 rounded-xl border border-teal-100">
                <strong className="text-brand-navy font-semibold">Best for:</strong> Tech Jobs, Startups, MNCs, Corporate Roles, Internships, BCA/Freshers.
              </div>
            </div>

            {/* Action CTA */}
            <button
              onClick={() => onSelectType('resume')}
              className="w-full py-3.5 px-6 rounded-xl bg-brand-navy text-white font-semibold text-sm flex items-center justify-center gap-2 group-hover:bg-gradient-to-r group-hover:from-brand-navy group-hover:to-brand-navyLight group-hover:shadow-teal-glow transition-all duration-300"
            >
              <span>Build My Resume Now</span>
              <ArrowRight className="w-4 h-4 text-brand-teal group-hover:translate-x-1 transition-transform" />
            </button>

          </div>

          {/* Card 2: CV */}
          <div className="group relative bg-white rounded-3xl p-8 border-2 border-slate-200 hover:border-brand-navyLight transition-all duration-300 shadow-soft-lg hover:shadow-navy-glow flex flex-col justify-between overflow-hidden">
            
            {/* Top Badge */}
            <div className="absolute top-0 right-0 bg-gradient-to-l from-brand-navy to-brand-navyLight text-brand-teal font-extrabold text-[11px] uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl shadow-sm border-b border-l border-brand-teal/20">
              For Academia, Research & Scholars
            </div>

            <div>
              {/* Icon & Title */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-200 text-brand-navy flex items-center justify-center group-hover:scale-110 transition-transform shadow-soft-sm">
                  <GraduationCap className="w-7 h-7 text-indigo-700" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-brand-navy">
                    Create CV (Curriculum Vitae)
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5 text-xs font-semibold text-brand-muted">
                    <span className="flex items-center gap-1 text-indigo-700">
                      <Layers className="w-3.5 h-3.5" /> Multi-Page Comprehensive
                    </span>
                    <span>•</span>
                    <span>Academic & Clinical</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-brand-muted leading-relaxed mb-6">
                A full chronological bio-record of your entire scholarly, teaching, clinical, and scientific career. Includes full citations, grant proposals, conference symposia, and academic references.
              </p>

              {/* Key Sections Included */}
              <div className="bg-slate-50/80 rounded-2xl p-4 mb-6 border border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> Included CV Sections
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" /> Academic Profile
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" /> Research & Labs
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" /> Peer Publications
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" /> Teaching Roles
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" /> Grants & Awards
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" /> Academic References
                  </span>
                </div>
              </div>

              {/* Best For Tag */}
              <div className="text-xs text-slate-600 mb-6 bg-indigo-50/50 p-2.5 rounded-xl border border-indigo-100">
                <strong className="text-brand-navy font-semibold">Best for:</strong> Professors, Researchers, PhD Candidates, Medical Doctors, Fellowships.
              </div>
            </div>

            {/* Action CTA */}
            <button
              onClick={() => onSelectType('cv')}
              className="w-full py-3.5 px-6 rounded-xl bg-slate-900 text-white font-semibold text-sm flex items-center justify-center gap-2 group-hover:bg-gradient-to-r group-hover:from-indigo-900 group-hover:to-brand-navy group-hover:shadow-navy-glow transition-all duration-300"
            >
              <span>Build Academic / Detailed CV</span>
              <ArrowRight className="w-4 h-4 text-brand-teal group-hover:translate-x-1 transition-transform" />
            </button>

          </div>

        </div>

        {/* Helpful Footnote */}
        <div className="mt-8 text-center text-xs text-brand-muted max-w-xl mx-auto">
          💡 <span className="font-semibold text-brand-navy">Not sure which one to pick?</span> If you're applying to corporate software, business, or marketing jobs, pick <span className="text-teal-700 font-bold">Resume</span>. You can switch formats later anytime!
        </div>

      </div>
    </div>
  );
}

