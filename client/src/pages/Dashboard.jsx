import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Plus, 
  Layers, 
  Trash2, 
  Edit3, 
  Copy, 
  Search, 
  LogOut, 
  Home, 
  ChevronRight
} from 'lucide-react';
import { docsApi, getStoredAuth, isMongoId } from '../utils/api';

export default function Dashboard({ 
  user = { name: 'Sahruk Ekbal', email: 'Sahruk.24@msu.edu.in' }, 
  onCreateResume, 
  onCreateCv, 
  onOpenTemplates, 
  onEditDocument,
  onLogout 
}) {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [documents, setDocuments] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  useEffect(() => {
    const loadDocuments = async () => {
      const { token } = getStoredAuth();
      if (token) {
        setLoadingDocs(true);
        try {
          const cloudDocs = await docsApi.listAll();
          setDocuments(cloudDocs);
          setLoadingDocs(false);
          return;
        } catch (err) {
          triggerToast(err.message || 'Could not load cloud documents.');
          setLoadingDocs(false);
        }
      }

      const saved = JSON.parse(localStorage.getItem('user_documents') || '[]');
      if (saved.length === 0) {
        const initialDocs = [
          {
            id: 'doc-1',
            title: 'Sahruk Ekbal — Software Developer Resume',
            type: 'resume',
            templateId: 'modern-blue',
            updatedAt: 'Today',
            description: 'Customized Modern Blue layout with Medhavi Skills University credentials.'
          }
        ];
        localStorage.setItem('user_documents', JSON.stringify(initialDocs));
        setDocuments(initialDocs);
      } else {
        setDocuments(saved);
      }
    };

    loadDocuments();
  }, []);

  const totalResumes = documents.filter(d => d.type === 'resume').length;
  const totalCvs = documents.filter(d => d.type === 'cv').length;

  const handleDelete = async (doc, e) => {
    e.stopPropagation();
    const { token } = getStoredAuth();

    if (token && isMongoId(doc.id)) {
      try {
        await docsApi.deleteDocument(doc);
        setDocuments((prev) => prev.filter((d) => d.id !== doc.id));
        triggerToast('Document deleted from MongoDB.');
      } catch (err) {
        triggerToast(err.message || 'Failed to delete document.');
      }
      return;
    }

    const updated = documents.filter(d => d.id !== doc.id);
    setDocuments(updated);
    localStorage.setItem('user_documents', JSON.stringify(updated));
    triggerToast('Document deleted.');
  };

  const handleDuplicate = async (doc, e) => {
    e.stopPropagation();
    const { token } = getStoredAuth();

    if (token && isMongoId(doc.id)) {
      try {
        const duplicated = await docsApi.duplicateDocument(doc);
        setDocuments((prev) => [duplicated, ...prev]);
        triggerToast('Document duplicated in MongoDB.');
      } catch (err) {
        triggerToast(err.message || 'Failed to duplicate document.');
      }
      return;
    }

    const duplicate = {
      ...doc,
      id: Date.now().toString(),
      title: `${doc.title} (Copy)`,
      updatedAt: 'Just now'
    };
    const updated = [duplicate, ...documents];
    setDocuments(updated);
    localStorage.setItem('user_documents', JSON.stringify(updated));
    triggerToast('Document duplicated successfully.');
  };

  const filteredDocs = documents.filter(d => {
    if (activeMenu === 'resumes') return d.type === 'resume';
    if (activeMenu === 'cvs') return d.type === 'cv';
    return true;
  }).filter(d => d.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans transition-colors duration-200">
      
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#162C5B] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold animate-bounce">
          <span className="w-2 h-2 rounded-full bg-teal-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#162C5B] text-slate-300 flex flex-col justify-between p-5 border-r border-slate-800 hidden md:flex">
        <div className="space-y-6">
          
          {/* Logo */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-teal-400 text-slate-900 flex items-center justify-center font-extrabold shadow-sm">
              <FileText className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <div className="font-extrabold text-lg text-white tracking-tight">
                Craft<span className="text-teal-400">CV</span>
              </div>
              <div className="text-[10px] text-teal-400/80 font-medium">BCA Final Project</div>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1">
            <button
              onClick={() => setActiveMenu('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeMenu === 'dashboard'
                  ? 'bg-white/10 text-teal-400 border border-teal-400/30 shadow-soft-sm'
                  : 'hover:bg-white/5 hover:text-white'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={onCreateResume}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-teal-300 hover:bg-teal-500/10 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Resume</span>
            </button>

            <button
              onClick={onCreateCv}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-indigo-300 hover:bg-indigo-500/10 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create New CV</span>
            </button>

            <div className="pt-3 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Documents
            </div>

            <button
              onClick={() => setActiveMenu('resumes')}
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeMenu === 'resumes'
                  ? 'bg-white/10 text-teal-400'
                  : 'hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4" /> My Resumes
              </span>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-400 font-mono">
                {totalResumes}
              </span>
            </button>

            <button
              onClick={() => setActiveMenu('cvs')}
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeMenu === 'cvs'
                  ? 'bg-white/10 text-teal-400'
                  : 'hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4" /> My CVs
              </span>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-400 font-mono">
                {totalCvs}
              </span>
            </button>

            <div className="pt-3 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Gallery
            </div>

            <button
              onClick={onOpenTemplates}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold hover:bg-white/5 hover:text-white transition-all"
            >
              <Layers className="w-4 h-4" />
              <span>Template Gallery</span>
            </button>
          </nav>
        </div>

        {/* User Card & Logout */}
        <div className="pt-4 border-t border-slate-800/80">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-teal-400/20 text-teal-400 flex items-center justify-center font-bold text-xs border border-teal-400/30">
              {user.name ? user.name[0] : 'S'}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate">{user.name}</div>
              <div className="text-[10px] text-slate-400 truncate">{user.email}</div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <div>
            <h1 className="text-xl font-bold text-[#162C5B]">
              Welcome back, {user.name} 👋
            </h1>
            <p className="text-xs text-slate-500">
              Resume & CV Builder workspace
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onCreateResume}
              className="px-4 py-2 rounded-xl bg-[#162C5B] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm hover:bg-blue-950 transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-teal-300" />
              <span>New Resume</span>
            </button>
          </div>
        </header>

        <div className="p-6 max-w-6xl mx-auto w-full space-y-8">
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Total Documents
                </div>
                <div className="text-3xl font-extrabold text-[#162C5B] mt-1">
                  {documents.length}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-[#162C5B] flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Total Resumes
                </div>
                <div className="text-3xl font-extrabold text-[#162C5B] mt-1">
                  {totalResumes}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#162C5B] flex items-center justify-center">
                <Briefcase className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Total CVs
                </div>
                <div className="text-3xl font-extrabold text-[#162C5B] mt-1">
                  {totalCvs}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-900 flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Shortcuts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div 
              onClick={onCreateResume}
              className="group cursor-pointer bg-gradient-to-r from-blue-500/10 via-blue-500/5 to-transparent p-5 rounded-2xl border border-blue-200 hover:border-blue-400 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#162C5B] text-white flex items-center justify-center shadow-sm">
                  <Briefcase className="w-6 h-6 text-teal-300" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#162C5B]">
                    Create Resume (Modern Blue)
                  </h4>
                  <p className="text-xs text-slate-500">
                    Matches your two-column format with photo, icons & declaration.
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </div>

            <div 
              onClick={onCreateCv}
              className="group cursor-pointer bg-gradient-to-r from-indigo-500/10 via-indigo-500/5 to-transparent p-5 rounded-2xl border border-indigo-200 hover:border-indigo-400 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-900 text-white flex items-center justify-center shadow-sm">
                  <GraduationCap className="w-6 h-6 text-teal-300" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#162C5B]">
                    Create Academic CV
                  </h4>
                  <p className="text-xs text-slate-500">
                    Detailed multi-page format for research and publications.
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-indigo-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Recent Documents List */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#162C5B]">
                  Recent Documents
                </h3>
                <p className="text-xs text-slate-500">
                  Click any document to open editor & preview.
                </p>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search by title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs w-full sm:w-64 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loadingDocs && (
                <div className="col-span-full py-10 text-center text-xs font-semibold text-slate-500">
                  Loading your documents from MongoDB...
                </div>
              )}

              {!loadingDocs && filteredDocs.length === 0 && (
                <div className="col-span-full py-10 text-center text-xs text-slate-500">
                  No documents found yet. Click <strong>New Resume</strong> or <strong>Create Academic CV</strong> to start building!
                </div>
              )}

              {!loadingDocs && filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => onEditDocument && onEditDocument(doc)}
                  className="p-4 rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-soft-md transition-all cursor-pointer bg-slate-50/50 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-blue-50 text-blue-900 border border-blue-200">
                        {doc.type === 'resume' ? 'Resume' : 'Academic CV'}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {doc.updatedAt}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-[#162C5B] group-hover:text-blue-900 mb-1">
                      {doc.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {doc.description || `Configured with ${doc.templateId} template layout.`}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-200/60">
                    <span className="text-[11px] font-medium text-blue-900 flex items-center gap-1">
                      <Edit3 className="w-3 h-3" /> Edit in Studio
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => handleDuplicate(doc, e)}
                        title="Duplicate"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleDelete(doc, e)}
                        title="Delete"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>

    </div>
  );
}
