import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ResumeBuilder from './pages/ResumeBuilder';
import CvBuilder from './pages/CvBuilder';
import TemplatesPage from './pages/TemplatesPage';
import { authApi, clearAuth, getStoredAuth } from './utils/api';

export default function App() {
  const stored = getStoredAuth();
  // Navigation State: 'landing' | 'dashboard' | 'builder-resume' | 'builder-cv' | 'templates'
  const [currentView, setCurrentView] = useState('landing');
  const [activeTemplateId, setActiveTemplateId] = useState('modern-blue');
  const [editingDocument, setEditingDocument] = useState(null);
  const [user, setUser] = useState(
    stored.user || {
      name: 'Sahruk Ekbal',
      email: 'Sahruk.24@msu.edu.in'
    }
  );

  // Clean up any legacy theme key and verify stored JWT session on startup
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('theme');

    const { token } = getStoredAuth();
    if (token) {
      authApi
        .me()
        .then((res) => {
          if (res?.user) setUser(res.user);
        })
        .catch(() => {
          clearAuth();
        });
    }
  }, []);

  // Navigate directly into Builder
  const handleStartBuilder = ({ type, templateId }) => {
    setEditingDocument(null);
    setActiveTemplateId(templateId || 'modern-blue');
    if (type === 'cv' || (templateId && templateId.includes('cv'))) {
      setCurrentView('builder-cv');
    } else {
      setCurrentView('builder-resume');
    }
  };

  // Switch to Templates Gallery
  const handleOpenTemplates = () => {
    setCurrentView('templates');
  };

  // Selected template from Gallery
  const handleSelectFromGallery = (template) => {
    setEditingDocument(null);
    setActiveTemplateId(template.id);
    if (template.type === 'cv') {
      setCurrentView('builder-cv');
    } else {
      setCurrentView('builder-resume');
    }
  };

  // Edit existing document from Dashboard
  const handleEditDocument = (doc) => {
    setEditingDocument(doc);
    setActiveTemplateId(doc.templateId || (doc.type === 'cv' ? 'academic-cv' : 'modern-blue'));
    if (doc.type === 'cv') {
      setCurrentView('builder-cv');
    } else {
      setCurrentView('builder-resume');
    }
  };

  // Handle successful sign in / register
  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    clearAuth();
    setEditingDocument(null);
    setCurrentView('landing');
  };

  return (
    <div className="font-sans antialiased text-brand-text bg-brand-bg min-h-screen">
      
      {/* 1. Landing Page */}
      {currentView === 'landing' && (
        <LandingPage 
          onNavigateToBuilder={handleStartBuilder}
          onOpenTemplates={handleOpenTemplates}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {/* 2. User Dashboard */}
      {currentView === 'dashboard' && (
        <Dashboard 
          user={user}
          onCreateResume={() => {
            setEditingDocument(null);
            setActiveTemplateId('modern-blue');
            setCurrentView('builder-resume');
          }}
          onCreateCv={() => {
            setEditingDocument(null);
            setActiveTemplateId('academic-cv');
            setCurrentView('builder-cv');
          }}
          onOpenTemplates={handleOpenTemplates}
          onEditDocument={handleEditDocument}
          onLogout={handleLogout}
        />
      )}

      {/* 3. Resume Builder with Live Split-Screen Preview & PDF Download */}
      {currentView === 'builder-resume' && (
        <ResumeBuilder 
          initialTemplateId={activeTemplateId}
          initialDocument={editingDocument}
          onBack={() => setCurrentView('dashboard')}
          onSave={() => setCurrentView('dashboard')}
        />
      )}

      {/* 4. Academic CV Builder */}
      {currentView === 'builder-cv' && (
        <CvBuilder 
          initialTemplateId={activeTemplateId}
          initialDocument={editingDocument}
          onBack={() => setCurrentView('dashboard')}
          onSave={() => setCurrentView('dashboard')}
        />
      )}

      {/* 5. Templates Gallery */}
      {currentView === 'templates' && (
        <TemplatesPage 
          onBack={() => setCurrentView('landing')}
          onSelectTemplate={handleSelectFromGallery}
        />
      )}

    </div>
  );
}
