import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import DocumentTypeSelector from '../components/DocumentTypeSelector';
import TemplatesPreview from '../components/TemplatesPreview';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Comparison from '../components/Comparison';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import SelectModal from '../components/SelectModal';
import AuthModal from '../components/AuthModal';

export default function LandingPage({ onNavigateToBuilder, onOpenTemplates, onAuthSuccess }) {
  const [selectModalOpen, setSelectModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleOpenAuth = (mode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleSelectFormat = (type) => {
    setSelectModalOpen(false);
    triggerToast(`Opening ${type === 'resume' ? 'Modern Blue Resume' : 'Academic CV'} Studio...`);
    setTimeout(() => {
      if (onNavigateToBuilder) {
        onNavigateToBuilder({ type, templateId: selectedTemplate?.id || 'modern-blue' });
      }
    }, 200);
  };

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
    triggerToast(`Selected "${template.name}". Opening Editor...`);
    setTimeout(() => {
      if (onNavigateToBuilder) {
        onNavigateToBuilder({ type: template.type, templateId: template.id });
      }
    }, 200);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text transition-colors duration-200">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#162C5B] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-sm font-semibold animate-bounce">
          <span className="w-2.5 h-2.5 rounded-full bg-teal-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Glassmorphic Navbar */}
      <Navbar 
        onOpenSelectModal={() => setSelectModalOpen(true)}
        onOpenAuthModal={handleOpenAuth}
      />

      <main className="flex-grow">
        
        {/* 1. Hero Section */}
        <Hero 
          onStartBuilding={() => setSelectModalOpen(true)}
          onExploreTemplates={() => {
            if (onOpenTemplates) onOpenTemplates();
            else scrollToSection('templates');
          }}
        />

        {/* 2. Resume & CV Selection Showcase Section */}
        <section id="resume-vs-cv">
          <DocumentTypeSelector 
            onSelectType={handleSelectFormat}
          />
        </section>

        {/* 3. Popular Templates Gallery */}
        <TemplatesPreview 
          onSelectTemplate={handleSelectTemplate}
        />

        {/* 4. Key Features Section */}
        <Features />

        {/* 5. How It Works Section */}
        <HowItWorks 
          onGetStarted={() => setSelectModalOpen(true)}
        />

        {/* 6. Why Choose Us / Comparison Matrix */}
        <Comparison />

        {/* 7. Testimonials */}
        <Testimonials />

        {/* 8. FAQ Section */}
        <FAQ />

        {/* 9. Call to Action Banner */}
        <CTA 
          onGetStarted={() => setSelectModalOpen(true)}
          onExploreTemplates={() => {
            if (onOpenTemplates) onOpenTemplates();
            else scrollToSection('templates');
          }}
        />

      </main>

      {/* 10. Footer */}
      <Footer 
        onOpenSelectModal={() => setSelectModalOpen(true)}
      />

      {/* Modals */}
      <SelectModal 
        isOpen={selectModalOpen}
        onClose={() => setSelectModalOpen(false)}
        onSelect={handleSelectFormat}
      />

      <AuthModal 
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={(user) => {
          if (onAuthSuccess) onAuthSuccess(user);
        }}
      />

    </div>
  );
}
