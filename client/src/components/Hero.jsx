import React, { useState } from 'react';
import { 
  ArrowRight, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  Star,
  Layers,
  GraduationCap,
  Briefcase
} from 'lucide-react';

export default function Hero({ onStartBuilding, onExploreTemplates }) {
  const [activeTab, setActiveTab] = useState('resume'); // 'resume' | 'cv'

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-radial-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-[#162C5B]">
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              <span>Next-Gen Resume & Academic CV Studio</span>
              <span className="bg-teal-50 text-teal-800 text-[10px] px-2 py-0.5 rounded-full font-bold ml-1 border border-teal-200">
                BCA Final Project
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#162C5B] tracking-tight leading-[1.12]">
              Build Your Dream <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#162C5B] via-blue-800 to-teal-500 bg-clip-text text-transparent">
                Resume & CV
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Create professional, job-ready resumes and detailed academic CVs with beautiful templates, live preview and instant vector PDF downloads.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onStartBuilding}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#162C5B] text-white font-bold text-base shadow-soft-lg hover:bg-blue-950 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-3 border border-teal-400/30 group"
              >
                <span>Start Building Now</span>
                <ArrowRight className="w-5 h-5 text-teal-300 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreTemplates}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white text-[#162C5B] font-semibold text-base border-2 border-slate-200 hover:border-teal-400 hover:bg-slate-50 transition-all duration-300 shadow-soft-sm flex items-center justify-center gap-2"
              >
                <Layers className="w-5 h-5 text-teal-600" />
                <span>Explore Templates</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#162C5B]">
                <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span>ATS-Friendly Formats</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#162C5B]">
                <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span>10+ Unique Layouts</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#162C5B]">
                <Download className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span>Instant Vector PDF Export</span>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 pt-2">
              <div>
                <div className="text-2xl font-extrabold text-[#162C5B] tracking-tight">10+</div>
                <div className="text-xs text-slate-500 font-medium">Designer Templates</div>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <div className="text-2xl font-extrabold text-[#162C5B] tracking-tight">99.4%</div>
                <div className="text-xs text-slate-500 font-medium">ATS Pass Rate</div>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <div className="text-2xl font-extrabold text-[#162C5B] tracking-tight flex items-center gap-1">
                  <span>4.9</span>
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-xs text-slate-500 font-medium">Student Rating</div>
              </div>
            </div>

          </div>

          {/* Right Column: Original Interactive Mockup Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Glow backdrop */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-400 to-[#162C5B] rounded-3xl blur-xl opacity-30 pointer-events-none -z-10" />

              {/* Main Document Mockup */}
              <div className="bg-white rounded-2xl shadow-soft-xl border border-slate-200 p-6 sm:p-7 relative overflow-hidden transition-all duration-500">
                
                {/* Document Top Bar with switcher */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="text-[11px] font-mono text-slate-400 ml-2">
                      {activeTab === 'resume' ? 'Modern-Blue-Resume.pdf' : 'Academic-CV.pdf'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg text-[11px] font-semibold">
                    <button 
                      onClick={() => setActiveTab('resume')}
                      className={`px-2 py-0.5 rounded transition-all ${activeTab === 'resume' ? 'bg-white text-[#162C5B] shadow-sm font-bold' : 'text-slate-500'}`}
                    >
                      Resume
                    </button>
                    <button 
                      onClick={() => setActiveTab('cv')}
                      className={`px-2 py-0.5 rounded transition-all ${activeTab === 'cv' ? 'bg-white text-[#162C5B] shadow-sm font-bold' : 'text-slate-500'}`}
                    >
                      CV (Academic)
                    </button>
                  </div>
                </div>

                {/* Simulated Content */}
                {activeTab === 'resume' ? (
                  <div className="space-y-4">
                    <div className="border-l-4 border-teal-500 pl-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-extrabold text-[#162C5B]">Sahruk Ekbal</h3>
                        <span className="text-[10px] bg-teal-50 text-teal-800 font-bold px-2 py-0.5 rounded">BCA Graduate</span>
                      </div>
                      <p className="text-xs font-semibold text-blue-900">Software Developer</p>
                      <p className="text-[10px] text-slate-400">Assam, India • Sahruk.24@msu.edu.in • 6001405461</p>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Career Objective
                      </span>
                      <p className="text-[11px] text-slate-700 leading-relaxed">
                        Motivated BCA graduate with strong foundation in programming, data structures, and web development. Eager to start career as a Software Developer.
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#162C5B]">
                          Project Experience
                        </span>
                        <span className="text-[10px] text-slate-400">2025</span>
                      </div>
                      <div className="text-[11px] font-semibold text-slate-800">Personal Portfolio Website (React, Node.js)</div>
                      <ul className="text-[10px] text-slate-600 list-disc list-inside space-y-0.5 mt-1">
                        <li>End-to-End System Design & Responsive UI.</li>
                        <li>Showcasing technical skills, projects, and live contact portals.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#162C5B] block mb-1.5">
                        Technical Skills
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {['HTML/CSS', 'JavaScript', 'React.js', 'Node.js', 'Express', 'MySQL', 'Git & GitHub'].map((skill) => (
                          <span key={skill} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-medium rounded border border-slate-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-center pb-2 border-b border-slate-200">
                      <h3 className="text-lg font-serif font-bold text-[#162C5B]">Sahruk Ekbal, BCA</h3>
                      <p className="text-xs text-slate-600 italic">Department of Computer Science & Applications</p>
                      <p className="text-[10px] text-slate-400">Medhavi Skills University • Publications & Grants</p>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900 block mb-1">
                        Higher Education & Academics
                      </span>
                      <p className="text-[11px] font-semibold text-slate-800">Bachelor of Computer Applications (BCA)</p>
                      <p className="text-[10px] text-slate-500">Focus on system architecture, algorithms & full-stack engineering</p>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900 block mb-1">
                        Certifications & Licensure
                      </span>
                      <p className="text-[10px] text-slate-700">
                        • Certified in IBM Professional Development
                      </p>
                      <p className="text-[10px] text-slate-700 mt-1">
                        • Certified in MongoDB Learning Path Developer Track
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Floating Badge (Top-Right) */}
              <div className="absolute -top-6 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-soft-xl border border-slate-200 flex items-center gap-3 hidden sm:flex">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                  98%
                </div>
                <div>
                  <div className="text-xs font-bold text-[#162C5B] flex items-center gap-1">
                    ATS Pass Score <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <div className="text-[10px] text-slate-500">Recruiter & Print Ready</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Company Logos Bar */}
        <div className="mt-16 pt-8 border-t border-slate-200/70 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
            Trusted by students & job seekers hired at top tech and enterprise companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-65 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-bold text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              <span className="text-blue-600 font-black">G</span>oogle
            </span>
            <span className="font-bold text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              <span className="text-cyan-600 font-black">M</span>icrosoft
            </span>
            <span className="font-bold text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              amazon
            </span>
            <span className="font-bold text-lg text-slate-700 tracking-tight flex items-center gap-1.5">
              <span className="text-blue-500 font-black">∞</span> Meta
            </span>
            <span className="font-bold text-lg text-slate-700 tracking-tight">
              TATA CONSULTANCY SERVICES
            </span>
            <span className="font-bold text-lg text-slate-700 tracking-tight">
              Deloitte.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
