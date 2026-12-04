import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Menu, 
  X, 
  ArrowRight,
  LogIn
} from 'lucide-react';

export default function Navbar({ onOpenSelectModal, onOpenAuthModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Templates', href: '#templates' },
    { name: 'Resume vs CV', href: '#resume-vs-cv' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass-nav shadow-soft-sm py-3' 
          : 'bg-white/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#162C5B] flex items-center justify-center text-teal-300 shadow-sm border border-teal-400/30">
              <FileText className="w-5 h-5 text-teal-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-[#162C5B]">
                  Craft<span className="text-teal-500">CV</span>
                </span>
                <span className="bg-[#162C5B] text-teal-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-teal-400/30">
                  PRO
                </span>
              </div>
              <p className="text-[10px] font-medium text-slate-500 tracking-wide -mt-0.5">
                Resume & CV Studio
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-[#162C5B] hover:bg-slate-100 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenAuthModal && onOpenAuthModal('login')}
              className="px-4 py-2 text-sm font-semibold text-[#162C5B] hover:text-blue-900 transition-colors flex items-center gap-1.5"
            >
              <LogIn className="w-4 h-4 text-slate-600" />
              Sign In
            </button>
            <button
              onClick={onOpenSelectModal}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#162C5B] text-white font-semibold text-sm shadow-md hover:bg-blue-950 transition-all duration-300 hover:scale-[1.02]"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-teal-300 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#162C5B] hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav border-t border-slate-200 mt-2 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-[#162C5B] hover:bg-slate-100 rounded-lg"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuthModal && onOpenAuthModal('login');
              }}
              className="w-full py-2.5 text-center text-sm font-semibold text-[#162C5B] bg-slate-100 rounded-lg"
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSelectModal();
              }}
              className="w-full py-2.5 text-center text-sm font-semibold text-white bg-[#162C5B] rounded-lg shadow-sm flex items-center justify-center gap-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4 text-teal-300" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
