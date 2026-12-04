import React, { useState } from 'react';
import { ALL_TEMPLATES, RESUME_TEMPLATES, CV_TEMPLATES } from '../data/templatesData';
import { 
  ArrowLeft, 
  Layers, 
  Briefcase, 
  GraduationCap, 
  Star, 
  Eye, 
  ArrowRight,
  Sparkles,
  CheckCircle2,
  X
} from 'lucide-react';

export default function TemplatesPage({ onBack, onSelectTemplate }) {
  const [filter, setFilter] = useState('all');
  const [modalTemplate, setModalTemplate] = useState(null);

  const displayed = filter === 'all'
    ? ALL_TEMPLATES
    : filter === 'resume'
      ? RESUME_TEMPLATES
      : CV_TEMPLATES;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 shadow-soft-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 rounded-xl text-slate-500 hover:text-brand-navy hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-brand-navy">
                Templates Gallery
              </h1>
              <p className="text-xs text-brand-muted">
                10+ ATS-Certified Resumes and Academic CVs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === 'all' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-600'
              }`}
            >
              All ({ALL_TEMPLATES.length})
            </button>
            <button
              onClick={() => setFilter('resume')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === 'resume' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-600'
              }`}
            >
              Resumes ({RESUME_TEMPLATES.length})
            </button>
            <button
              onClick={() => setFilter('cv')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === 'cv' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-600'
              }`}
            >
              CVs ({CV_TEMPLATES.length})
            </button>
          </div>
        </div>
      </header>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-6 py-10 flex-1 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayed.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-soft-sm hover:shadow-soft-lg hover:border-brand-teal transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${template.tagColor}`}>
                    {template.badge}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-700">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{template.rating}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-brand-navy mb-1">
                  {template.name}
                </h3>
                <div className="text-xs font-semibold text-teal-700 mb-3">
                  {template.category} • {template.type === 'resume' ? '1–2 Pages' : 'Multi-Page'}
                </div>

                <p className="text-xs text-brand-muted leading-relaxed mb-4">
                  {template.description}
                </p>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px] text-slate-600 mb-4">
                  <strong className="text-brand-navy">Best for:</strong> {template.bestFor}
                </div>

                <div className="space-y-1.5">
                  {template.features?.map((f, i) => (
                    <div key={i} className="text-xs text-slate-600 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => setModalTemplate(template)}
                  className="flex-1 py-2 text-xs font-semibold text-brand-navy hover:bg-slate-200/70 rounded-xl transition-colors"
                >
                  Quick View
                </button>
                <button
                  onClick={() => onSelectTemplate && onSelectTemplate(template)}
                  className="flex-1 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold hover:bg-brand-navyLight transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Use Design</span>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-teal" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Quick View Modal */}
      {modalTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-soft-xl border border-slate-200 relative">
            <button
              onClick={() => setModalTemplate(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-brand-navy hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${modalTemplate.tagColor} mb-2 inline-block`}>
              {modalTemplate.badge}
            </span>
            <h3 className="text-xl font-bold text-brand-navy mb-2">
              {modalTemplate.name}
            </h3>
            <p className="text-xs text-brand-muted mb-4">
              {modalTemplate.description}
            </p>
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
              <button
                onClick={() => setModalTemplate(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const t = modalTemplate;
                  setModalTemplate(null);
                  onSelectTemplate(t);
                }}
                className="px-5 py-2 text-xs font-bold text-white bg-brand-navy rounded-xl shadow-sm hover:bg-brand-navyLight flex items-center gap-1.5"
              >
                <span>Select & Start Editing</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-teal" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

