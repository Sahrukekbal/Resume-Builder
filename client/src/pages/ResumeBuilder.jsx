import React, { useState, useRef } from 'react';
import { DEFAULT_RESUME_DATA } from '../data/defaultData';
import { RESUME_TEMPLATES } from '../data/templatesData';
import TemplateRenderer from '../templates/TemplateRenderer';
import { saveDocumentWithFallback } from '../utils/api';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { 
  ArrowLeft, 
  Download, 
  Save, 
  Plus, 
  Trash2, 
  Eye, 
  Check, 
  Palette,
  User,
  GraduationCap,
  Briefcase,
  Award,
  FileCheck,
  Upload,
  Crosshair,
  Settings,
  Laptop,
  X
} from 'lucide-react';

export default function ResumeBuilder({ initialTemplateId = 'modern-blue', initialDocument = null, onBack, onSave }) {
  const [docId, setDocId] = useState(initialDocument?.id || null);
  const [templateId, setTemplateId] = useState(initialDocument?.templateId || initialTemplateId || 'modern-blue');
  const [resumeData, setResumeData] = useState(() =>
    initialDocument?.data
      ? {
          ...DEFAULT_RESUME_DATA,
          ...initialDocument.data,
          personalInfo: {
            ...DEFAULT_RESUME_DATA.personalInfo,
            ...(initialDocument.data.personalInfo || {}),
          },
        }
      : DEFAULT_RESUME_DATA
  );
  const [activeTab, setActiveTab] = useState('personal');
  const [documentTitle, setDocumentTitle] = useState(initialDocument?.title || 'Sahruk Ekbal — Resume');
  const [downloading, setDownloading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');
  
  const [newSoftSkill, setNewSoftSkill] = useState('');
  const [newTechSkill, setNewTechSkill] = useState('');
  const [newCert, setNewCert] = useState('');

  // Handle Photo Upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setResumeData({
          ...resumeData,
          personalInfo: {
            ...resumeData.personalInfo,
            photoUrl: reader.result
          }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setResumeData({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        photoUrl: ''
      }
    });
  };

  // Download PDF handler
  const handleDownloadPdf = async () => {
    const element = document.getElementById('resume-document');
    if (!element) return;

    try {
      setDownloading(true);
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = 210;
      const pageHeight = 297;
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      // Fit Guarantee: Always fit seamlessly on 1 single A4 page with zero cut-off
      if (imgHeight <= pageHeight) {
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      } else {
        const scale = pageHeight / imgHeight;
        const scaledWidth = imgWidth * scale;
        const xOffset = (pageWidth - scaledWidth) / 2;
        pdf.addImage(imgData, 'PNG', xOffset, 0, scaledWidth, pageHeight);
      }

      pdf.save(`${documentTitle.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('PDF generation error:', err);
      alert('Error generating PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  // Save Document (MongoDB Atlas if signed in, localStorage in guest mode)
  const handleSaveDocument = async () => {
    setSaving(true);
    setSaveError('');
    try {
      const { doc } = await saveDocumentWithFallback({
        id: docId,
        type: 'resume',
        title: documentTitle,
        templateId,
        data: resumeData,
      });
      setDocId(doc.id);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
      if (onSave) onSave(doc);
    } catch (err) {
      setSaveError(err.message || 'Could not save resume.');
      setTimeout(() => setSaveError(''), 4000);
    } finally {
      setSaving(false);
    }
  };

  // Add / Remove Education
  const handleAddEducation = () => {
    const newEdu = {
      id: Date.now().toString(),
      degreeTitle: 'New Qualification / Degree from Institute',
      subPoints: ['Key achievement or subject focus']
    };
    setResumeData({
      ...resumeData,
      education: [...(resumeData.education || []), newEdu]
    });
  };

  const handleRemoveEducation = (index) => {
    const updated = [...resumeData.education];
    updated.splice(index, 1);
    setResumeData({ ...resumeData, education: updated });
  };

  // Add / Remove Project
  const handleAddProject = () => {
    const newProj = {
      id: Date.now().toString(),
      title: 'New Project (Tech Stack)',
      subPoints: ['End-to-End System Design', 'Responsive Web Implementation']
    };
    setResumeData({
      ...resumeData,
      projects: [...(resumeData.projects || []), newProj]
    });
  };

  const handleRemoveProject = (index) => {
    const updated = [...resumeData.projects];
    updated.splice(index, 1);
    setResumeData({ ...resumeData, projects: updated });
  };

  // Add / Remove Soft Skill
  const handleAddSoftSkill = (e) => {
    if (e.key === 'Enter' && newSoftSkill.trim()) {
      e.preventDefault();
      setResumeData({
        ...resumeData,
        softSkills: [...(resumeData.softSkills || []), newSoftSkill.trim()]
      });
      setNewSoftSkill('');
    }
  };

  const handleRemoveSoftSkill = (idx) => {
    const updated = [...(resumeData.softSkills || [])];
    updated.splice(idx, 1);
    setResumeData({ ...resumeData, softSkills: updated });
  };

  // Add / Remove Tech Skill
  const handleAddTechSkill = (e) => {
    if (e.key === 'Enter' && newTechSkill.trim()) {
      e.preventDefault();
      setResumeData({
        ...resumeData,
        technicalSkills: [...(resumeData.technicalSkills || []), newTechSkill.trim()]
      });
      setNewTechSkill('');
    }
  };

  const handleRemoveTechSkill = (idx) => {
    const updated = [...(resumeData.technicalSkills || [])];
    updated.splice(idx, 1);
    setResumeData({ ...resumeData, technicalSkills: updated });
  };

  // Add / Remove Certification
  const handleAddCertification = (e) => {
    if (e.key === 'Enter' && newCert.trim()) {
      e.preventDefault();
      setResumeData({
        ...resumeData,
        certifications: [...(resumeData.certifications || []), newCert.trim()]
      });
      setNewCert('');
    }
  };

  const handleRemoveCertification = (idx) => {
    const updated = [...(resumeData.certifications || [])];
    updated.splice(idx, 1);
    setResumeData({ ...resumeData, certifications: updated });
  };

  const tabs = [
    { id: 'personal', name: 'Personal Details & Photo', icon: User },
    { id: 'objective', name: 'Objective', icon: Crosshair },
    { id: 'skills', name: 'Soft Skills', icon: Settings },
    { id: 'technical', name: 'Technical Skills', icon: Laptop },
    { id: 'education', name: 'Education', icon: GraduationCap },
    { id: 'projects', name: 'Projects', icon: Briefcase },
    { id: 'certifications', name: 'Certifications', icon: Award },
    { id: 'declaration', name: 'Declaration', icon: FileCheck },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans">
      
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-6 py-3 shadow-soft-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 rounded-xl text-slate-500 hover:text-[#162C5B] hover:bg-slate-100 transition-colors"
              title="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <input
                type="text"
                value={documentTitle}
                onChange={(e) => setDocumentTitle(e.target.value)}
                className="font-bold text-base sm:text-lg text-[#162C5B] bg-transparent border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none px-1"
              />
              <div className="text-[11px] text-slate-500 px-1 font-medium">
                Active Template: <strong className="text-blue-900 uppercase">{templateId.replace('-', ' ')}</strong>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200">
              <Palette className="w-4 h-4 text-[#162C5B]" />
              <select
                value={templateId}
                onChange={(e) => setTemplateId(e.target.value)}
                className="bg-transparent text-xs font-bold text-[#162C5B] focus:outline-none cursor-pointer"
              >
                {RESUME_TEMPLATES.map((tmpl) => (
                  <option key={tmpl.id} value={tmpl.id}>
                    {tmpl.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSaveDocument}
              disabled={saving}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[#162C5B] text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50 transition-colors shadow-soft-sm disabled:opacity-60"
            >
              {saveSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5 text-slate-600" />
                  <span>{saving ? 'Saving...' : 'Save Draft'}</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="px-4 py-2 rounded-xl bg-[#162C5B] text-white text-xs font-bold flex items-center gap-2 shadow-md hover:bg-blue-950 transition-all"
            >
              <Download className="w-4 h-4 text-teal-300" />
              <span>{downloading ? 'Exporting PDF...' : 'Download PDF'}</span>
            </button>
          </div>

        </div>
      </header>

      {saveError && (
        <div className="bg-rose-50 border-b border-rose-200 text-rose-700 text-xs font-semibold px-6 py-2 text-center">
          {saveError}
        </div>
      )}

      {/* Main Split-Screen Workspace */}
      <div className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Form */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-soft-sm flex gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#162C5B] text-white shadow-soft-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm flex-1">
            
            {/* 1. Personal Details & Photo */}
            {activeTab === 'personal' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#162C5B] border-b border-slate-100 pb-2">
                  Personal Details & Photo
                </h3>

                {/* Photo Upload / Placeholder Box */}
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-4">
                  <div className="w-16 h-20 rounded-xl overflow-hidden border border-slate-300 bg-white flex items-center justify-center flex-shrink-0">
                    {resumeData.personalInfo.photoUrl ? (
                      <img 
                        src={resumeData.personalInfo.photoUrl} 
                        alt="Avatar" 
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-400">
                        <User className="w-7 h-7" />
                        <span className="text-[8px] uppercase font-bold mt-0.5">Placeholder</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800">
                      Profile Photo (Optional)
                    </label>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer shadow-sm">
                        <Upload className="w-3.5 h-3.5 text-[#162C5B]" />
                        <span>Upload Photo</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={handlePhotoUpload} 
                          className="hidden" 
                        />
                      </label>
                      {resumeData.personalInfo.photoUrl && (
                        <button
                          onClick={handleRemovePhoto}
                          className="px-2 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 text-xs font-medium flex items-center gap-1 border border-rose-200"
                        >
                          <X className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500">
                      Empty placeholder dikhega agar photo upload nahi karte.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.fullName}
                    onChange={(e) => setResumeData({
                      ...resumeData,
                      personalInfo: { ...resumeData.personalInfo, fullName: e.target.value }
                    })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Job Title</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.jobTitle}
                    onChange={(e) => setResumeData({
                      ...resumeData,
                      personalInfo: { ...resumeData.personalInfo, jobTitle: e.target.value }
                    })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Email</label>
                    <input
                      type="email"
                      value={resumeData.personalInfo.email}
                      onChange={(e) => setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, email: e.target.value }
                      })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={resumeData.personalInfo.phone}
                      onChange={(e) => setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, phone: e.target.value }
                      })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Location / Address</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.location}
                    onChange={(e) => setResumeData({
                      ...resumeData,
                      personalInfo: { ...resumeData.personalInfo, location: e.target.value }
                    })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Nationality</label>
                    <input
                      type="text"
                      value={resumeData.personalInfo.nationality || 'Indian'}
                      onChange={(e) => setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, nationality: e.target.value }
                      })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Marital Status</label>
                    <input
                      type="text"
                      value={resumeData.personalInfo.maritalStatus || 'Single'}
                      onChange={(e) => setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, maritalStatus: e.target.value }
                      })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Languages Known</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.languagesKnown || 'English, Hindi, and Assamese'}
                    onChange={(e) => setResumeData({
                      ...resumeData,
                      personalInfo: { ...resumeData.personalInfo, languagesKnown: e.target.value }
                    })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>
            )}

            {/* 2. Objective */}
            {activeTab === 'objective' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#162C5B] border-b border-slate-100 pb-2">
                  Career Objective
                </h3>
                <textarea
                  rows="6"
                  value={resumeData.personalInfo.summary}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, summary: e.target.value }
                  })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs leading-relaxed"
                />
              </div>
            )}

            {/* 3. Soft Skills */}
            {activeTab === 'skills' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#162C5B] border-b border-slate-100 pb-2">
                  Soft Skills
                </h3>
                <p className="text-xs text-slate-500">
                  Type a skill and press <strong>Enter</strong> to add it.
                </p>
                <input
                  type="text"
                  placeholder="e.g. Problem Solving, Time management..."
                  value={newSoftSkill}
                  onChange={(e) => setNewSoftSkill(e.target.value)}
                  onKeyDown={handleAddSoftSkill}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                />
                <div className="space-y-2 pt-2">
                  {(resumeData.softSkills || []).map((skill, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                      <span className="font-medium text-slate-800">• {skill}</span>
                      <button onClick={() => handleRemoveSoftSkill(idx)} className="text-slate-400 hover:text-rose-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Technical Skills */}
            {activeTab === 'technical' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#162C5B] border-b border-slate-100 pb-2">
                  Technical Skills
                </h3>
                <p className="text-xs text-slate-500">
                  Type categorized tech skill and press <strong>Enter</strong>.
                </p>
                <input
                  type="text"
                  placeholder="e.g. Web: HTML, CSS, React..."
                  value={newTechSkill}
                  onChange={(e) => setNewTechSkill(e.target.value)}
                  onKeyDown={handleAddTechSkill}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                />
                <div className="space-y-2 pt-2">
                  {(resumeData.technicalSkills || []).map((tech, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                      <span className="font-medium text-slate-800">• {tech}</span>
                      <button onClick={() => handleRemoveTechSkill(idx)} className="text-slate-400 hover:text-rose-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Education */}
            {activeTab === 'education' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h3 className="text-base font-bold text-[#162C5B]">Education Entries</h3>
                  <button onClick={handleAddEducation} className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Add Degree
                  </button>
                </div>
                {resumeData.education.map((edu, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 relative">
                    <button onClick={() => handleRemoveEducation(idx)} className="absolute top-2.5 right-2.5 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700">Degree & Institution Headline</label>
                      <input
                        type="text"
                        value={edu.degreeTitle || ''}
                        onChange={(e) => {
                          const updated = [...resumeData.education];
                          updated[idx].degreeTitle = e.target.value;
                          setResumeData({ ...resumeData, education: updated });
                        }}
                        className="w-full p-2 rounded-lg border border-slate-200 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700">Sub-Bullets (One per line)</label>
                      <textarea
                        rows="3"
                        value={(edu.subPoints || []).join('\n')}
                        onChange={(e) => {
                          const updated = [...resumeData.education];
                          updated[idx].subPoints = e.target.value.split('\n');
                          setResumeData({ ...resumeData, education: updated });
                        }}
                        className="w-full p-2 rounded-lg border border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 6. Projects */}
            {activeTab === 'projects' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h3 className="text-base font-bold text-[#162C5B]">Project Experience</h3>
                  <button onClick={handleAddProject} className="text-xs font-bold text-blue-900 hover:underline flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Add Project
                  </button>
                </div>
                {resumeData.projects.map((proj, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 relative">
                    <button onClick={() => handleRemoveProject(idx)} className="absolute top-2.5 right-2.5 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700">Project Headline</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => {
                          const updated = [...resumeData.projects];
                          updated[idx].title = e.target.value;
                          setResumeData({ ...resumeData, projects: updated });
                        }}
                        className="w-full p-2 rounded-lg border border-slate-200 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700">Project Bullets (One per line)</label>
                      <textarea
                        rows="3"
                        value={(proj.subPoints || []).join('\n')}
                        onChange={(e) => {
                          const updated = [...resumeData.projects];
                          updated[idx].subPoints = e.target.value.split('\n');
                          setResumeData({ ...resumeData, projects: updated });
                        }}
                        className="w-full p-2 rounded-lg border border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 7. Certifications */}
            {activeTab === 'certifications' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#162C5B] border-b border-slate-100 pb-2">
                  Certifications
                </h3>
                <p className="text-xs text-slate-500">
                  Type certificate name and press <strong>Enter</strong>.
                </p>
                <input
                  type="text"
                  placeholder="e.g. Certified in IBM..."
                  value={newCert}
                  onChange={(e) => setNewCert(e.target.value)}
                  onKeyDown={handleAddCertification}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                />
                <div className="space-y-2 pt-2">
                  {(resumeData.certifications || []).map((c, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                      <span className="font-medium text-slate-800">• {typeof c === 'string' ? c : c.name}</span>
                      <button onClick={() => handleRemoveCertification(idx)} className="text-slate-400 hover:text-rose-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. Declaration */}
            {activeTab === 'declaration' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#162C5B] border-b border-slate-100 pb-2">
                  Declaration Statement
                </h3>
                <textarea
                  rows="4"
                  value={resumeData.personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, declaration: e.target.value }
                  })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs leading-relaxed"
                />
                <p className="text-xs text-slate-500">
                  Signed automatically at the bottom right as: <strong>{resumeData.personalInfo.fullName}</strong>
                </p>
              </div>
            )}

          </div>

        </div>

        {/* Right Live Document Preview */}
        <div className="lg:col-span-7 flex flex-col items-center">
          
          <div className="w-full flex items-center justify-between mb-3 px-2">
            <span className="text-xs font-bold text-[#162C5B] flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-blue-800" />
              <span>Real-Time Live Document Preview</span>
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              Matches your uploaded template design
            </span>
          </div>

          <div className="w-full max-w-[800px] bg-slate-300/40 p-4 rounded-2xl border border-slate-300/70 shadow-inner overflow-x-auto">
            <div className="mx-auto transform transition-all duration-300">
              <TemplateRenderer 
                templateId={templateId} 
                data={resumeData} 
                type="resume"
              />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
