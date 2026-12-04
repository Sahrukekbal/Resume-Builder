import React from 'react';
import { Sparkles, Heart, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

export default function Footer({ onOpenSelectModal }) {
  return (
    <footer className="bg-brand-navyDark text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-navy to-brand-navyLight flex items-center justify-center text-brand-teal border border-brand-teal/40">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Craft<span className="text-brand-teal">CV</span>
                </span>
                <span className="bg-white/10 text-brand-teal text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-brand-teal/40">
                  AI
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Next-generation AI-powered Resume and CV builder engineered for BCA students, college freshers, and seasoned industry professionals.
            </p>

            <div className="inline-block p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="text-brand-teal font-bold block mb-1">🎓 BCA Final Year Capstone Project</span>
              <span>Full-Stack MERN Architecture (React, Node.js, Express, MongoDB) with Real AI Integration.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#hero" className="hover:text-brand-teal transition-colors">Home</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Templates Gallery</a></li>
              <li><a href="#resume-vs-cv" className="hover:text-brand-teal transition-colors">Resume vs CV</a></li>
              <li><a href="#features" className="hover:text-brand-teal transition-colors">Key Features</a></li>
              <li><a href="#how-it-works" className="hover:text-brand-teal transition-colors">How It Works</a></li>
              <li><a href="#faq" className="hover:text-brand-teal transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Resume Templates */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Resume Formats
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Modern Blue</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Professional Classic</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Student / Fresher</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Minimal Clean</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Corporate Executive</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Creative Modern</a></li>
            </ul>
          </div>

          {/* CV & Academic Formats */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Academic CVs
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Academic CV (Faculty)</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Research CV (Labs & Grants)</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Professional Executive CV</a></li>
              <li><a href="#templates" className="hover:text-brand-teal transition-colors">Minimal Scholar CV</a></li>
              <li className="pt-2">
                <button 
                  onClick={onOpenSelectModal}
                  className="text-xs font-bold text-brand-teal hover:underline flex items-center gap-1"
                >
                  Create Document <ExternalLink className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
          
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>Made by Sahruk</span>
          </div>

          <div className="flex items-center gap-6">
            <span>100% Free & Open Project</span>
            <span>ATS Certified Layouts</span>
            <span>All Rights Reserved</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

