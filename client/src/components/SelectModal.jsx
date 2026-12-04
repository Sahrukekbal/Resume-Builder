import React from 'react';
import { 
  X, 
  Briefcase, 
  GraduationCap, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Clock, 
  Layers
} from 'lucide-react';

export default function SelectModal({ isOpen, onClose, onSelect }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-navy/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-soft-xl border border-slate-200 relative max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-brand-navy hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center max-w-lg mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-brand-teal/30 text-teal-800 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-brand-tealDark" />
            <span>Select Document Goal</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
            What would you like to create?
          </h3>
          <p className="text-sm text-brand-muted mt-1.5">
            Choose the document type tailored to your target application. You can switch formats later without losing your entered data.
          </p>
        </div>

        {/* Two Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Option 1: Resume */}
          <div 
            onClick={() => onSelect('resume')}
            className="group cursor-pointer rounded-2xl p-6 border-2 border-slate-200 hover:border-brand-teal hover:shadow-teal-glow transition-all duration-300 bg-white flex flex-col justify-between relative"
          >
            <div className="absolute top-3 right-3 text-[10px] font-bold bg-teal-50 text-teal-800 px-2.5 py-0.5 rounded-full border border-teal-200">
              Job Applications
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 text-brand-navy flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6 text-brand-tealDark" />
              </div>

              <h4 className="text-xl font-bold text-brand-navy mb-1 group-hover:text-brand-navyLight">
                Professional Resume
              </h4>

              <div className="flex items-center gap-2 text-xs text-brand-muted mb-3 font-semibold">
                <span className="flex items-center gap-1 text-teal-700">
                  <Clock className="w-3.5 h-3.5" /> 1–2 Pages
                </span>
                <span>•</span>
                <span>Concise & Targeted</span>
              </div>

              <p className="text-xs text-brand-muted leading-relaxed mb-4">
                Designed for corporate jobs, startups, software engineering, and campus placements. Emphasizes skills, quantified experience, and key projects.
              </p>

              <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-brand-tealDark" />
                  <span>6 Modern Resume Layouts</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-brand-tealDark" />
                  <span>Student & Fresher Template</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-brand-tealDark" />
                  <span>AI Bullet & Summary Polish</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onSelect('resume')}
              className="w-full py-2.5 rounded-xl bg-brand-navy text-white text-xs font-bold flex items-center justify-center gap-2 group-hover:bg-gradient-to-r group-hover:from-brand-navy group-hover:to-brand-navyLight transition-colors"
            >
              <span>Build Resume</span>
              <ArrowRight className="w-3.5 h-3.5 text-brand-teal" />
            </button>
          </div>

          {/* Option 2: CV */}
          <div 
            onClick={() => onSelect('cv')}
            className="group cursor-pointer rounded-2xl p-6 border-2 border-slate-200 hover:border-indigo-400 hover:shadow-navy-glow transition-all duration-300 bg-white flex flex-col justify-between relative"
          >
            <div className="absolute top-3 right-3 text-[10px] font-bold bg-indigo-50 text-indigo-800 px-2.5 py-0.5 rounded-full border border-indigo-200">
              Academic & Scholar
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 text-brand-navy flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6 text-indigo-700" />
              </div>

              <h4 className="text-xl font-bold text-brand-navy mb-1 group-hover:text-indigo-900">
                Detailed Academic CV
              </h4>

              <div className="flex items-center gap-2 text-xs text-brand-muted mb-3 font-semibold">
                <span className="flex items-center gap-1 text-indigo-700">
                  <Layers className="w-3.5 h-3.5" /> Multi-Page Depth
                </span>
                <span>•</span>
                <span>Comprehensive Bio</span>
              </div>

              <p className="text-xs text-brand-muted leading-relaxed mb-4">
                Designed for academia, research labs, teaching positions, doctoral applications, and scientific fellowships.
              </p>

              <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-indigo-600" />
                  <span>4 Academic CV Layouts</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Publications & Grants Ledger</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Teaching & Committee References</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onSelect('cv')}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-2 group-hover:bg-indigo-950 transition-colors"
            >
              <span>Build Academic CV</span>
              <ArrowRight className="w-3.5 h-3.5 text-brand-teal" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

