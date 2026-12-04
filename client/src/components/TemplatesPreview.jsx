import React, { useState } from 'react';
import { 
  ALL_TEMPLATES, 
  RESUME_TEMPLATES, 
  CV_TEMPLATES 
} from '../data/templatesData';
import { 
  Sparkles, 
  Layers, 
  Eye, 
  Check, 
  ArrowRight, 
  Star, 
  Briefcase, 
  GraduationCap,
  X,
  FileText,
  CheckCircle2
} from 'lucide-react';

export default function TemplatesPreview({ onSelectTemplate }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'resume' | 'cv'
  const [selectedTemplateForModal, setSelectedTemplateForModal] = useState(null);

  const displayedTemplates = filter === 'all' 
    ? ALL_TEMPLATES 
    : filter === 'resume' 
      ? RESUME_TEMPLATES 
      : CV_TEMPLATES;

  return (
    <section id="templates" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-brand-navy text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5 text-brand-tealDark" />
            <span>10+ Handcrafted Designs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Popular Resume & CV Templates
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-muted">
            Engineered for ATS compliance and verified by recruiters. Pick a layout that reflects your personality and career stage.
          </p>

          {/* Filter Tabs */}
          <div className="flex items-center justify-center gap-2 mt-8 p-1.5 bg-slate-100 rounded-2xl max-w-md mx-auto border border-slate-200/70">
            <button
              onClick={() => setFilter('all')}
              className={`flex-1 py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-white text-brand-navy shadow-soft-sm'
                  : 'text-brand-muted hover:text-brand-navy'
              }`}
            >
              All Designs ({ALL_TEMPLATES.length})
            </button>
            <button
              onClick={() => setFilter('resume')}
              className={`flex-1 py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                filter === 'resume'
                  ? 'bg-white text-brand-navy shadow-soft-sm'
                  : 'text-brand-muted hover:text-brand-navy'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-brand-tealDark" />
              <span>Resumes ({RESUME_TEMPLATES.length})</span>
            </button>
            <button
              onClick={() => setFilter('cv')}
              className={`flex-1 py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                filter === 'cv'
                  ? 'bg-white text-brand-navy shadow-soft-sm'
                  : 'text-brand-muted hover:text-brand-navy'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
              <span>CVs ({CV_TEMPLATES.length})</span>
            </button>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedTemplates.map((template) => (
            <div
              key={template.id}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-brand-teal/80 transition-all duration-300 shadow-soft-sm hover:shadow-soft-xl flex flex-col overflow-hidden"
            >
              
              {/* Card Thumbnail / Miniature Layout Preview */}
              <div className="relative h-64 bg-slate-100/80 p-5 flex items-center justify-center overflow-hidden border-b border-slate-100">
                
                {/* Visual miniature template representation */}
                <div className="w-44 h-56 bg-white rounded-lg shadow-md border border-slate-200 p-3 transform group-hover:scale-105 transition-transform duration-300 flex flex-col justify-between overflow-hidden relative">
                  
                  {/* Miniature Header Style based on template */}
                  {template.id === 'modern-blue' && (
                    <div className="flex gap-2 h-full">
                      <div className="w-12 bg-blue-900 rounded-l p-1 flex flex-col gap-1">
                        <div className="w-4 h-4 rounded-full bg-blue-300 mx-auto" />
                        <div className="w-full h-1 bg-blue-400/50 rounded" />
                        <div className="w-full h-1 bg-blue-400/50 rounded" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="w-20 h-2.5 bg-blue-900 rounded" />
                        <div className="w-12 h-1.5 bg-blue-500 rounded" />
                        <div className="w-full h-1 bg-slate-200 rounded mt-2" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                        <div className="w-3/4 h-1 bg-slate-200 rounded" />
                      </div>
                    </div>
                  )}

                  {template.id === 'professional-classic' && (
                    <div className="space-y-1.5">
                      <div className="w-24 h-2.5 bg-slate-900 rounded mx-auto" />
                      <div className="w-16 h-1.5 bg-slate-400 rounded mx-auto" />
                      <div className="w-full h-px bg-slate-300 my-1" />
                      <div className="w-full h-1 bg-slate-200 rounded" />
                      <div className="w-full h-1 bg-slate-200 rounded" />
                      <div className="w-4/5 h-1 bg-slate-200 rounded" />
                      <div className="w-14 h-2 bg-slate-800 rounded mt-2" />
                      <div className="w-full h-1 bg-slate-200 rounded" />
                    </div>
                  )}

                  {template.id === 'minimal-clean' && (
                    <div className="space-y-2">
                      <div className="w-20 h-3 bg-slate-900 rounded" />
                      <div className="w-14 h-1 bg-slate-300 rounded" />
                      <div className="w-full h-1 bg-slate-200 rounded mt-3" />
                      <div className="w-full h-1 bg-slate-200 rounded" />
                      <div className="w-2/3 h-1 bg-slate-200 rounded" />
                      <div className="flex gap-1 mt-2">
                        <div className="w-6 h-2 bg-slate-100 rounded" />
                        <div className="w-6 h-2 bg-slate-100 rounded" />
                      </div>
                    </div>
                  )}

                  {template.id === 'creative-modern' && (
                    <div>
                      <div className="bg-gradient-to-r from-teal-500 to-emerald-400 -m-3 p-2 mb-2">
                        <div className="w-16 h-2 bg-white rounded" />
                        <div className="w-10 h-1 bg-white/70 rounded mt-0.5" />
                      </div>
                      <div className="space-y-1">
                        <div className="w-full h-1 bg-slate-200 rounded" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                        <div className="w-2/3 h-1 bg-slate-200 rounded" />
                      </div>
                    </div>
                  )}

                  {template.id === 'corporate-executive' && (
                    <div>
                      <div className="bg-slate-900 -m-3 p-2 mb-2 flex items-center justify-between">
                        <div className="w-16 h-2 bg-white rounded" />
                        <div className="w-6 h-2 bg-amber-400 rounded" />
                      </div>
                      <div className="space-y-1 mt-1">
                        <div className="w-12 h-1.5 bg-slate-800 rounded" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                      </div>
                    </div>
                  )}

                  {template.id === 'student-fresher' && (
                    <div>
                      <div className="border-b-2 border-brand-teal pb-1 mb-1.5">
                        <div className="w-20 h-2 bg-brand-navy rounded" />
                        <div className="w-12 h-1 bg-teal-600 rounded mt-0.5" />
                      </div>
                      <div className="space-y-1">
                        <div className="w-14 h-1.5 bg-slate-700 rounded" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                        <div className="w-14 h-1.5 bg-slate-700 rounded mt-1.5" />
                        <div className="w-3/4 h-1 bg-slate-200 rounded" />
                      </div>
                    </div>
                  )}

                  {/* CV Academic Miniature */}
                  {template.type === 'cv' && (
                    <div className="space-y-1 text-center">
                      <div className="w-24 h-2 bg-brand-navy rounded mx-auto" />
                      <div className="w-16 h-1 bg-slate-400 rounded mx-auto" />
                      <div className="w-full h-px bg-slate-200 my-1" />
                      <div className="text-left space-y-1">
                        <div className="w-14 h-1.5 bg-indigo-900 rounded" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                        <div className="w-14 h-1.5 bg-indigo-900 rounded mt-1.5" />
                        <div className="w-full h-1 bg-slate-200 rounded" />
                      </div>
                    </div>
                  )}

                  {/* Watermark badge */}
                  <div className="absolute bottom-1 right-2 text-[8px] font-mono text-slate-300">
                    {template.type.toUpperCase()}
                  </div>
                </div>

                {/* Hover overlay with Preview Button */}
                <div className="absolute inset-0 bg-brand-navy/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setSelectedTemplateForModal(template)}
                    className="p-2.5 bg-white text-brand-navy rounded-xl shadow-lg hover:scale-105 transition-transform font-semibold text-xs flex items-center gap-1.5"
                  >
                    <Eye className="w-4 h-4 text-brand-tealDark" />
                    <span>Quick Preview</span>
                  </button>
                  <button
                    onClick={() => onSelectTemplate && onSelectTemplate(template)}
                    className="p-2.5 bg-brand-teal text-brand-navy rounded-xl shadow-lg hover:scale-105 transition-transform font-bold text-xs flex items-center gap-1.5"
                  >
                    <span>Use Design</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Top Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm ${template.tagColor}`}>
                    {template.badge}
                  </span>
                </div>

                {/* Rating */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-[11px] font-semibold text-slate-700 shadow-sm flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{template.rating}</span>
                </div>

              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="font-bold text-lg text-brand-navy">
                      {template.name}
                    </h3>
                    <span className="text-xs text-brand-muted font-medium">
                      {template.uses}
                    </span>
                  </div>

                  <p className="text-xs text-brand-muted leading-relaxed mb-4 line-clamp-2">
                    {template.description}
                  </p>

                  {/* Best For Tag */}
                  <div className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100 mb-4">
                    <span className="font-semibold text-brand-navy">Best for: </span>
                    {template.bestFor}
                  </div>
                </div>

                {/* Card Action */}
                <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedTemplateForModal(template)}
                    className="flex-1 py-2 px-3 text-xs font-semibold text-brand-navy hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5 text-slate-500" />
                    <span>Preview</span>
                  </button>
                  <button
                    onClick={() => onSelectTemplate && onSelectTemplate(template)}
                    className="flex-1 py-2 px-3 text-xs font-bold text-white bg-brand-navy hover:bg-brand-navyLight rounded-lg transition-colors flex items-center justify-center gap-1 shadow-sm"
                  >
                    <span>Select</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-teal" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Quick Preview Modal */}
      {selectedTemplateForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-soft-xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedTemplateForModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-brand-navy hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${selectedTemplateForModal.tagColor}`}>
                {selectedTemplateForModal.badge}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {selectedTemplateForModal.type === 'resume' ? 'Job Resume Format' : 'Academic CV Format'}
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-brand-navy mb-2">
              {selectedTemplateForModal.name} Template
            </h3>

            <p className="text-sm text-brand-muted mb-6">
              {selectedTemplateForModal.description}
            </p>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-6 space-y-2">
              <div className="text-xs font-bold text-brand-navy uppercase tracking-wider">
                Key Design Features
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {selectedTemplateForModal.features?.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-tealDark" />
                    <span>{f}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-tealDark" />
                  <span>100% Vector PDF Download</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-tealDark" />
                  <span>Compatible with AI Bullet Generator</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedTemplateForModal(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  const tmpl = selectedTemplateForModal;
                  setSelectedTemplateForModal(null);
                  onSelectTemplate && onSelectTemplate(tmpl);
                }}
                className="px-6 py-2.5 rounded-xl bg-brand-navy text-white text-sm font-bold shadow-soft-md hover:bg-brand-navyLight transition-colors flex items-center gap-2"
              >
                <span>Use This Template Now</span>
                <ArrowRight className="w-4 h-4 text-brand-teal" />
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

