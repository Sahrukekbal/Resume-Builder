import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  User,
  Crosshair,
  Settings,
  Laptop,
  GraduationCap,
  Briefcase,
  BookOpen,
  FileCheck,
  Award
} from 'lucide-react';

export default function TemplateRenderer({ templateId = 'modern-blue', data, type = 'resume' }) {
  if (!data) return null;

  // Strip blank lines in bullet lists so pressing Enter in the editor never renders empty bullets
  const cleanData = {
    ...data,
    education: (data.education || []).map((edu) => ({
      ...edu,
      subPoints: (edu.subPoints || []).filter((pt) => pt && pt.trim()),
    })),
    projects: (data.projects || []).map((proj) => ({
      ...proj,
      subPoints: (proj.subPoints || []).filter((pt) => pt && pt.trim()),
    })),
  };

  // Render CV Templates
  if (type === 'cv' || templateId.includes('cv')) {
    return <CvTemplateRenderer templateId={templateId} data={cleanData} />;
  }

  // Render Resume Templates
  switch (templateId) {
    case 'modern-blue':
      return <ModernBlueResume data={cleanData} />;
    case 'professional-classic':
      return <ProfessionalClassicResume data={cleanData} />;
    case 'minimal-clean':
      return <MinimalCleanResume data={cleanData} />;
    case 'creative-modern':
      return <CreativeModernResume data={cleanData} />;
    case 'corporate-executive':
      return <CorporateExecutiveResume data={cleanData} />;
    case 'student-fresher':
      return <StudentFresherResume data={cleanData} />;
    default:
      return <ModernBlueResume data={cleanData} />;
  }
}

// Reusable Helper: Format bottom signature name cleanly in Title Case
function formatSignatureName(name) {
  if (!name) return 'Sahruk Ekbal';
  // If text is ALL CAPS, convert to proper Title Case
  if (name === name.toUpperCase()) {
    return name
      .toLowerCase()
      .split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }
  return name;
}

// Reusable Helper: Photo box or Placeholder
function PhotoBox({ photoUrl, fullName, className = 'w-24 h-28', borderClass = 'border-slate-300', dark = false }) {
  if (photoUrl) {
    return (
      <div className={`${className} rounded-2xl overflow-hidden border-2 ${borderClass} shadow-md bg-slate-200 flex-shrink-0`}>
        <img src={photoUrl} alt={fullName || 'Avatar'} className="w-full h-full object-cover" />
      </div>
    );
  }
  return (
    <div className={`${className} rounded-2xl border-2 border-dashed ${borderClass} flex flex-col items-center justify-center ${dark ? 'bg-white/5 text-slate-300' : 'bg-slate-50 text-slate-400'} shadow-sm flex-shrink-0`}>
      <User className={`w-8 h-8 ${dark ? 'text-white/50' : 'text-slate-400'} mb-0.5`} />
      <span className={`text-[8px] font-bold uppercase tracking-wider ${dark ? 'text-white/70' : 'text-slate-400'}`}>
        Photo
      </span>
    </div>
  );
}

// Reusable Helper: Normalize skills
function getSkills(data) {
  const soft = data.softSkills?.length > 0 
    ? data.softSkills 
    : (data.skills?.slice(0, 5) || []);
  const tech = data.technicalSkills?.length > 0 
    ? data.technicalSkills 
    : (data.skills?.slice(5) || []);
  return { soft, tech };
}

/* =========================================================================
   1. MODERN BLUE TEMPLATE (Navy sidebar + Photo + Icons)
   ========================================================================= */

function ModernBlueResume({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-800 font-sans shadow-xl min-h-[1050px] flex text-[12px] leading-relaxed select-text"
      style={{ fontFamily: '"Plus Jakarta Sans", Inter, Arial, sans-serif' }}
    >
      {/* Left Navy Sidebar */}
      <div className="w-[34%] bg-[#162C5B] text-white p-5 sm:p-6 flex flex-col justify-between">
        <div className="space-y-4">
          
          {/* Photo */}
          <div className="flex justify-center pt-2">
            <PhotoBox 
              photoUrl={personalInfo.photoUrl} 
              fullName={personalInfo.fullName} 
              className="w-28 h-32 sm:w-32 sm:h-36" 
              borderClass="border-white/20"
              dark={true}
            />
          </div>

          {/* Name & Title */}
          <div className="text-center pt-1">
            <h1 className="font-extrabold text-base sm:text-lg tracking-wider text-white uppercase leading-tight">
              {personalInfo.fullName || 'SAHRUK EKBAL'}
            </h1>
            <p className="font-bold text-[10px] sm:text-[11px] tracking-widest text-slate-200 uppercase mt-0.5">
              {personalInfo.jobTitle || 'SOFTWARE DEVELOPER'}
            </p>
          </div>

          <div className="w-full h-px bg-white/25 my-3" />

          {/* CONTACT */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <User className="w-4 h-4 text-white flex-shrink-0" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-white">CONTACT</h3>
            </div>
            <div className="space-y-2 text-[11px] text-slate-100 pl-1">
              {personalInfo.email && (
                <div className="flex items-start gap-2 break-all">
                  <Mail className="w-3.5 h-3.5 text-white flex-shrink-0 mt-0.5" />
                  <span>Email: {personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-white flex-shrink-0" />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-white flex-shrink-0 mt-0.5" />
                  <span>{personalInfo.location}</span>
                </div>
              )}
            </div>
          </div>

          <div className="w-full h-px bg-white/25 my-3" />

          {/* OBJECTIVE */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Crosshair className="w-4 h-4 text-white flex-shrink-0" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-white">OBJECTIVE</h3>
            </div>
            <p className="text-[10px] sm:text-[10.5px] text-slate-100 leading-relaxed pl-1 text-justify">
              {personalInfo.summary}
            </p>
          </div>

          <div className="w-full h-px bg-white/25 my-3" />

          {/* SOFT SKILLS */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Settings className="w-4 h-4 text-white flex-shrink-0" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-white">SKILLS</h3>
            </div>
            <ul className="space-y-1 text-[11px] text-slate-100 pl-4 list-disc">
              {soft.map((s, idx) => (
                <li key={idx} className="leading-tight">{s}</li>
              ))}
            </ul>
          </div>

          <div className="w-full h-px bg-white/25 my-3" />

          {/* TECHNICAL SKILLS */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Laptop className="w-4 h-4 text-white flex-shrink-0" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-white">TECHNICAL SKILLS</h3>
            </div>
            <ul className="space-y-1 text-[10.5px] sm:text-[11px] text-slate-100 pl-4 list-disc">
              {tech.map((t, idx) => (
                <li key={idx} className="leading-tight">{t}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Right Content */}
      <div className="w-[66%] p-6 sm:p-8 flex flex-col justify-between space-y-5">
        <div className="space-y-5">
          
          {/* EDUCATION */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <GraduationCap className="w-5 h-5 text-[#162C5B] flex-shrink-0" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#162C5B]">EDUCATION</h2>
              <div className="h-[1.5px] bg-slate-300 flex-1 ml-2" />
            </div>

            <div className="space-y-3 pl-1">
              {education.map((edu, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-bold text-[11.5px] text-slate-900 leading-snug flex items-start gap-1.5">
                    <span className="text-[#162C5B] text-xs">➤</span>
                    <span>{edu.degreeTitle || `${edu.degree || ''} from ${edu.institution || ''}`}</span>
                  </div>
                  {edu.subPoints && edu.subPoints.length > 0 && (
                    <ul className="pl-6 space-y-0.5 list-disc text-[10.5px] text-slate-700">
                      {edu.subPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="leading-relaxed">{pt}</li>
                      ))}
                    </ul>
                  )}
                  {idx < education.length - 1 && (
                    <div className="w-full h-px bg-slate-200/90 my-2" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* PROJECT EXPERIENCE */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Briefcase className="w-5 h-5 text-[#162C5B] flex-shrink-0" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#162C5B]">PROJECT EXPERIENCE</h2>
              <div className="h-[1.5px] bg-slate-300 flex-1 ml-2" />
            </div>

            <div className="space-y-3 pl-1">
              {projects.map((proj, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-bold text-[11.5px] text-slate-900 leading-snug flex items-start gap-1.5">
                    <span className="text-[#162C5B] text-xs">➤</span>
                    <span>{proj.title}</span>
                  </div>
                  {proj.subPoints && proj.subPoints.length > 0 ? (
                    <ul className="pl-6 space-y-0.5 list-disc text-[10.5px] text-slate-700">
                      {proj.subPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="leading-relaxed">{pt}</li>
                      ))}
                    </ul>
                  ) : proj.description ? (
                    <p className="pl-6 text-[10.5px] text-slate-700 whitespace-pre-line leading-relaxed">
                      {proj.description}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {/* CERTIFICATION */}
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <BookOpen className="w-5 h-5 text-[#162C5B] flex-shrink-0" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#162C5B]">CERTIFICATION</h2>
              <div className="h-[1.5px] bg-slate-300 flex-1 ml-2" />
            </div>
            <ul className="space-y-1 text-[11px] text-slate-800 pl-6 list-disc">
              {certifications.map((cert, idx) => (
                <li key={idx} className="leading-snug">
                  {typeof cert === 'string' ? cert : cert.name}
                </li>
              ))}
            </ul>
          </div>

          {/* PERSONAL DETAILS */}
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <User className="w-5 h-5 text-[#162C5B] flex-shrink-0" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#162C5B]">PERSONAL DETAILS</h2>
              <div className="h-[1.5px] bg-slate-300 flex-1 ml-2" />
            </div>
            <div className="space-y-1 text-[11px] text-slate-800 pl-3">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 inline-block" />
                <span className="w-28 font-medium text-slate-700">Address</span>
                <span>: {personalInfo.location || 'Nalbari, Assam -781306'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 inline-block" />
                <span className="w-28 font-medium text-slate-700">Nationality</span>
                <span>: {personalInfo.nationality || 'Indian'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 inline-block" />
                <span className="w-28 font-medium text-slate-700">Marital Status</span>
                <span>: {personalInfo.maritalStatus || 'Single'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 inline-block" />
                <span className="w-28 font-medium text-slate-700">Language Known</span>
                <span>: {personalInfo.languagesKnown || 'English, Hindi, and Assamese'}</span>
              </div>
            </div>
          </div>

          {/* DECLARATION */}
          <div className="mt-3">
            <div className="flex items-center gap-2.5 mb-2.5">
              <FileCheck className="w-5 h-5 text-[#162C5B] flex-shrink-0" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#162C5B]">DECLARATION</h2>
              <div className="h-[1.5px] bg-slate-300 flex-1 ml-2" />
            </div>
            <p className="text-[11px] text-slate-800 pl-3 leading-relaxed">
              {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
            </p>
            <div className="pt-8 pb-1 text-right pr-6">
              <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
                {formatSignatureName(personalInfo.fullName)}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   2. PROFESSIONAL CLASSIC (Single column formal with photo & icons)
   ========================================================================= */

function ProfessionalClassicResume({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-800 font-serif p-10 shadow-lg min-h-[1050px] text-[12.5px] leading-relaxed"
    >
      {/* Header with Photo */}
      <div className="flex items-center justify-between pb-6 border-b-2 border-slate-900 mb-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-900 font-serif">
            {personalInfo.fullName || 'SAHRUK EKBAL'}
          </h1>
          <p className="text-xs font-sans font-bold tracking-widest text-slate-600 uppercase">
            {personalInfo.jobTitle || 'SOFTWARE DEVELOPER'}
          </p>
          <div className="flex flex-wrap items-center gap-3 font-sans text-xs text-slate-600 pt-1">
            {personalInfo.email && <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-700" /> {personalInfo.email}</span>}
            {personalInfo.phone && <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-slate-700" /> {personalInfo.phone}</span>}
            {personalInfo.location && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-700" /> {personalInfo.location}</span>}
          </div>
        </div>
        <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-20 h-24 sm:w-24 sm:h-28" />
      </div>

      {/* Summary with Icon */}
      {personalInfo.summary && (
        <div className="mb-6 font-sans">
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
            <Crosshair className="w-4 h-4 text-slate-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Career Objective</h3>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">{personalInfo.summary}</p>
        </div>
      )}

      {/* Education with Icon */}
      {education && education.length > 0 && (
        <div className="mb-6 font-sans">
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-3">
            <GraduationCap className="w-4 h-4 text-slate-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Education</h3>
          </div>
          <div className="space-y-3">
            {education.map((edu, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-bold text-xs text-slate-900">
                  ➤ {edu.degreeTitle || `${edu.degree || ''} from ${edu.institution || ''}`}
                </div>
                {edu.subPoints && edu.subPoints.length > 0 && (
                  <ul className="pl-6 space-y-0.5 list-disc text-[11px] text-slate-700">
                    {edu.subPoints.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects with Icon */}
      {projects && projects.length > 0 && (
        <div className="mb-6 font-sans">
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-3">
            <Briefcase className="w-4 h-4 text-slate-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Project Experience</h3>
          </div>
          <div className="space-y-3">
            {projects.map((proj, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-bold text-xs text-slate-900">
                  ➤ {proj.title}
                </div>
                {proj.subPoints && proj.subPoints.length > 0 ? (
                  <ul className="pl-6 space-y-0.5 list-disc text-[11px] text-slate-700">
                    {proj.subPoints.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="pl-6 text-[11px] text-slate-700">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills with Icons */}
      <div className="grid grid-cols-2 gap-6 mb-6 font-sans">
        <div>
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
            <Laptop className="w-4 h-4 text-slate-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Technical Skills</h3>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 pl-4 list-disc">
            {tech.map((t, idx) => (
              <li key={idx}>{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
            <Settings className="w-4 h-4 text-slate-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Key Competencies</h3>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 pl-4 list-disc">
            {soft.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Certifications with Icon */}
      {certifications && certifications.length > 0 && (
        <div className="mb-6 font-sans">
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
            <BookOpen className="w-4 h-4 text-slate-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Certifications</h3>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 pl-4 list-disc">
            {certifications.map((c, idx) => (
              <li key={idx}>{typeof c === 'string' ? c : c.name}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Personal Details with Icon */}
      <div className="mb-6 font-sans">
        <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
          <User className="w-4 h-4 text-slate-900" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Personal Information</h3>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
          <div><strong>Address:</strong> {personalInfo.location}</div>
          <div><strong>Nationality:</strong> {personalInfo.nationality || 'Indian'}</div>
          <div><strong>Marital Status:</strong> {personalInfo.maritalStatus || 'Single'}</div>
          <div><strong>Languages:</strong> {personalInfo.languagesKnown || 'English, Hindi, Assamese'}</div>
        </div>
      </div>

      {/* Declaration with Icon */}
      <div className="pt-4 border-t border-slate-300 font-sans">
        <div className="flex items-center gap-2 mb-1">
          <FileCheck className="w-4 h-4 text-slate-900" />
          <span className="font-bold text-xs uppercase tracking-wider text-slate-900">Declaration</span>
        </div>
        <p className="text-xs text-slate-700 italic pl-6">
          {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
        </p>
        <div className="text-right font-bold text-xs text-slate-900 mt-6 pr-4">
          {formatSignatureName(personalInfo.fullName)}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   3. MINIMAL CLEAN (Modern, whitespace-focused with Photo & Icons)
   ========================================================================= */

function MinimalCleanResume({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-900 font-sans p-10 shadow-lg min-h-[1050px] text-[12.5px] leading-relaxed"
    >
      {/* Header with Photo */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-slate-900 mb-1">
            {personalInfo.fullName || 'SAHRUK EKBAL'}
          </h1>
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase mb-3">
            {personalInfo.jobTitle || 'SOFTWARE DEVELOPER'}
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-mono">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
        <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-20 h-24 sm:w-24 sm:h-28" />
      </div>

      {personalInfo.summary && (
        <div className="mb-6 flex items-start gap-2">
          <Crosshair className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Education */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <GraduationCap className="w-4 h-4 text-slate-700" />
          <h3 className="text-xs font-mono uppercase tracking-widest text-slate-600">// EDUCATION</h3>
        </div>
        <div className="space-y-3">
          {education.map((edu, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-semibold text-xs text-slate-900">
                ➤ {edu.degreeTitle || `${edu.degree || ''} from ${edu.institution || ''}`}
              </div>
              {edu.subPoints && edu.subPoints.length > 0 && (
                <ul className="pl-5 space-y-0.5 list-disc text-[11px] text-slate-600">
                  {edu.subPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Briefcase className="w-4 h-4 text-slate-700" />
          <h3 className="text-xs font-mono uppercase tracking-widest text-slate-600">// PROJECTS</h3>
        </div>
        <div className="space-y-3">
          {projects.map((proj, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-semibold text-xs text-slate-900">
                ➤ {proj.title}
              </div>
              {proj.subPoints && proj.subPoints.length > 0 ? (
                <ul className="pl-5 space-y-0.5 list-disc text-[11px] text-slate-600">
                  {proj.subPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              ) : (
                <p className="pl-5 text-[11px] text-slate-600">{proj.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 gap-6 mb-6 pt-4 border-t border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Laptop className="w-4 h-4 text-slate-700" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-600">// TECHNICAL SKILLS</h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tech.map((t, idx) => (
              <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Settings className="w-4 h-4 text-slate-700" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-600">// SOFT SKILLS</h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {soft.map((s, idx) => (
              <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px]">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications & Personal */}
      <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs text-slate-600">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4 text-slate-700" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-600">// CERTIFICATIONS</h3>
          </div>
          {certifications.map((c, idx) => (
            <div key={idx} className="mb-1">• {typeof c === 'string' ? c : c.name}</div>
          ))}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-slate-700" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-600">// PERSONAL</h3>
          </div>
          <div>Address: {personalInfo.location}</div>
          <div>Nationality: {personalInfo.nationality || 'Indian'}</div>
          <div>Languages: {personalInfo.languagesKnown || 'English, Hindi, Assamese'}</div>
        </div>
      </div>

      {/* Declaration */}
      <div className="pt-5 mt-6 border-t border-slate-200 font-sans">
        <div className="flex items-center gap-2 mb-2">
          <FileCheck className="w-4 h-4 text-slate-800" />
          <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-900">// DECLARATION</h3>
        </div>
        <p className="text-[11px] text-slate-700 italic pl-6 leading-relaxed">
          {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
        </p>
        <div className="pt-8 pb-2 text-right pr-4">
          <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
            {formatSignatureName(personalInfo.fullName)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   4. CREATIVE MODERN (Dual-tone Teal banner + Photo + Icons)
   ========================================================================= */

function CreativeModernResume({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-800 font-sans shadow-lg min-h-[1050px] overflow-hidden text-[12.5px] leading-relaxed"
    >
      {/* Banner with Photo */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 p-8 text-white flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-1">{personalInfo.fullName || 'SAHRUK EKBAL'}</h1>
          <p className="text-sm font-semibold text-teal-100 uppercase tracking-wider mb-2">{personalInfo.jobTitle || 'SOFTWARE DEVELOPER'}</p>
          <div className="flex flex-wrap gap-3 text-xs text-teal-50">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
        <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-24 h-28" borderClass="border-white/40" dark={true} />
      </div>

      <div className="p-8 space-y-6">
        {personalInfo.summary && (
          <div className="bg-teal-50/70 p-4 rounded-xl border border-teal-200">
            <div className="flex items-center gap-2 mb-1">
              <Crosshair className="w-4 h-4 text-teal-900" />
              <h3 className="text-xs font-bold uppercase text-teal-900">Career Objective</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed pl-6">{personalInfo.summary}</p>
          </div>
        )}

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8 space-y-6">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 border-b border-teal-200 pb-1 mb-3">
                <GraduationCap className="w-4 h-4 text-teal-800" />
                <h3 className="text-xs font-bold text-teal-900 uppercase tracking-wider">Education</h3>
              </div>
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="font-bold text-xs text-slate-900">
                      ➤ {edu.degreeTitle || `${edu.degree || ''} from ${edu.institution || ''}`}
                    </div>
                    {edu.subPoints && edu.subPoints.length > 0 && (
                      <ul className="pl-5 space-y-0.5 list-disc text-[11px] text-slate-600">
                        {edu.subPoints.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div>
              <div className="flex items-center gap-2 border-b border-teal-200 pb-1 mb-3">
                <Briefcase className="w-4 h-4 text-teal-800" />
                <h3 className="text-xs font-bold text-teal-900 uppercase tracking-wider">Project Experience</h3>
              </div>
              <div className="space-y-3">
                {projects.map((proj, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="font-bold text-xs text-slate-900">
                      ➤ {proj.title}
                    </div>
                    {proj.subPoints && proj.subPoints.length > 0 ? (
                      <ul className="pl-5 space-y-0.5 list-disc text-[11px] text-slate-600">
                        {proj.subPoints.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="pl-5 text-[11px] text-slate-600">{proj.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-4 space-y-5 border-l border-slate-200 pl-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Laptop className="w-4 h-4 text-teal-800" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Technical Skills</h3>
              </div>
              <div className="space-y-1 text-xs text-slate-700">
                {tech.map((t, idx) => (
                  <div key={idx} className="bg-teal-50 px-2 py-1 rounded text-[11px] font-medium border border-teal-100">{t}</div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Settings className="w-4 h-4 text-teal-800" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Soft Skills</h3>
              </div>
              <div className="space-y-1 text-xs text-slate-700">
                {soft.map((s, idx) => (
                  <div key={idx} className="text-[11px]">• {s}</div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-teal-800" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Certifications</h3>
              </div>
              <div className="space-y-1 text-[11px] text-slate-700">
                {certifications.map((c, idx) => (
                  <div key={idx}>✓ {typeof c === 'string' ? c : c.name}</div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-teal-800" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Personal</h3>
              </div>
              <div className="text-[11px] text-slate-600 space-y-1">
                <div>{personalInfo.location}</div>
                <div>{personalInfo.nationality || 'Indian'}</div>
                <div>{personalInfo.maritalStatus || 'Single'}</div>
                <div>{personalInfo.languagesKnown}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Declaration */}
        <div className="pt-5 border-t border-slate-200 font-sans">
          <div className="flex items-center gap-2 mb-2">
            <FileCheck className="w-4 h-4 text-teal-800" />
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-teal-900">DECLARATION</h3>
          </div>
          <p className="text-[11px] text-slate-700 italic pl-6 leading-relaxed">
            {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
          </p>
          <div className="pt-8 pb-2 text-right pr-4">
            <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
              {formatSignatureName(personalInfo.fullName)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   5. CORPORATE EXECUTIVE (Executive Navy Header + Gold Accents + Icons)
   ========================================================================= */

function CorporateExecutiveResume({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-800 font-sans shadow-lg min-h-[1050px] p-6 text-[12px] leading-relaxed"
    >
      {/* Header with Photo */}
      <div className="bg-[#14264B] text-white p-4.5 rounded-xl mb-3.5 flex justify-between items-center border-b-4 border-amber-400">
        <div>
          <h1 className="text-xl font-bold tracking-tight uppercase">{personalInfo.fullName || 'Sahruk Ekbal'}</h1>
          <p className="text-xs font-semibold text-amber-300 uppercase tracking-wider mt-0.5">{personalInfo.jobTitle || 'SOFTWARE DEVELOPER'}</p>
          <div className="text-[11px] text-slate-300 space-y-0.5 mt-1.5 flex flex-wrap gap-3">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
        <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-20 h-24 sm:w-22 sm:h-26" borderClass="border-amber-400" dark={true} />
      </div>

      {personalInfo.summary && (
        <div className="mb-3.5">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-1.5">
            <Crosshair className="w-4 h-4 text-[#14264B]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Executive Profile</h3>
          </div>
          <p className="text-[11px] text-slate-700 leading-relaxed pl-6">{personalInfo.summary}</p>
        </div>
      )}

      {/* Skills Grid */}
      <div className="mb-3.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2 mb-1.5">
          <Laptop className="w-4 h-4 text-[#14264B]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Technical Skills & Competencies</h4>
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-800 pl-6">
          {tech.concat(soft).map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-3.5">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2">
          <GraduationCap className="w-4 h-4 text-[#14264B]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Education & Credentials</h3>
        </div>
        <div className="space-y-2 pl-6">
          {education.map((edu, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="font-bold text-xs text-slate-900">
                ➤ {edu.degreeTitle || `${edu.degree || ''} from ${edu.institution || ''}`}
              </div>
              {edu.subPoints && edu.subPoints.length > 0 && (
                <ul className="pl-6 space-y-0.5 list-disc text-[11px] text-slate-700">
                  {edu.subPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="mb-3.5">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2">
          <Briefcase className="w-4 h-4 text-[#14264B]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Key Projects</h3>
        </div>
        <div className="space-y-2 pl-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="font-bold text-xs text-slate-900">
                ➤ {proj.title}
              </div>
              {proj.subPoints && proj.subPoints.length > 0 ? (
                <ul className="pl-6 space-y-0.5 list-disc text-[11px] text-slate-700">
                  {proj.subPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              ) : (
                <p className="pl-6 text-[11px] text-slate-700">{proj.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Details */}
      <div className="grid grid-cols-2 gap-4 mb-3.5">
        <div>
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-1.5">
            <BookOpen className="w-4 h-4 text-[#14264B]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Certifications</h3>
          </div>
          <ul className="space-y-0.5 text-[11px] text-slate-700 pl-6 list-disc">
            {certifications.map((c, idx) => (
              <li key={idx}>{typeof c === 'string' ? c : c.name}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-1.5">
            <User className="w-4 h-4 text-[#14264B]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Personal Details</h3>
          </div>
          <div className="text-[11px] text-slate-700 space-y-0.5 pl-6">
            <div>Address: {personalInfo.location}</div>
            <div>Nationality: {personalInfo.nationality || 'Indian'}</div>
            <div>Status: {personalInfo.maritalStatus || 'Single'}</div>
            <div>Languages: {personalInfo.languagesKnown}</div>
          </div>
        </div>
      </div>

      {/* Declaration */}
      <div className="pt-3 border-t border-slate-200 font-sans">
        <div className="flex items-center gap-2 mb-1.5">
          <FileCheck className="w-4 h-4 text-[#14264B]" />
          <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#14264B]">DECLARATION</h3>
        </div>
        <p className="text-[11px] text-slate-700 italic pl-6 leading-relaxed">
          {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
        </p>
        <div className="pt-5 pb-1 text-right pr-4">
          <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
            {formatSignatureName(personalInfo.fullName)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   6. STUDENT / FRESHER RESUME (Education first + Photo + Icons)
   ========================================================================= */

function StudentFresherResume({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-800 font-sans p-8 shadow-lg min-h-[1050px] text-[12.5px] leading-relaxed"
    >
      {/* Header with Photo */}
      <div className="flex items-center justify-between border-b-2 border-teal-500 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-[#14264B] uppercase tracking-tight">{personalInfo.fullName || 'SAHRUK EKBAL'}</h1>
            <span className="text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200 px-2.5 py-0.5 rounded-full">
              BCA Graduate / Fresher
            </span>
          </div>
          <p className="text-xs font-bold text-teal-600 tracking-wide mt-0.5 uppercase">{personalInfo.jobTitle || 'SOFTWARE DEVELOPER'}</p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 mt-2 font-medium">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
        <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-22 h-26 sm:w-24 sm:h-28" borderClass="border-teal-400" />
      </div>

      {personalInfo.summary && (
        <div className="mb-5">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2">
            <Crosshair className="w-4 h-4 text-teal-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Career Objective</h3>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed pl-6">{personalInfo.summary}</p>
        </div>
      )}

      {/* Education First with Icon */}
      <div className="mb-5">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2.5">
          <GraduationCap className="w-4 h-4 text-teal-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Education</h3>
        </div>
        <div className="space-y-3 pl-6">
          {education.map((edu, idx) => (
            <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
              <div className="font-bold text-xs text-slate-900">
                ➤ {edu.degreeTitle || `${edu.degree || ''} from ${edu.institution || ''}`}
              </div>
              {edu.subPoints && edu.subPoints.length > 0 && (
                <ul className="pl-6 space-y-0.5 list-disc text-[11px] text-slate-700">
                  {edu.subPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Projects Second with Icon */}
      <div className="mb-5">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2.5">
          <Briefcase className="w-4 h-4 text-teal-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Academic Projects</h3>
        </div>
        <div className="space-y-3 pl-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="border-l-2 border-teal-500 pl-3 space-y-1">
              <div className="font-bold text-xs text-slate-900">
                ➤ {proj.title}
              </div>
              {proj.subPoints && proj.subPoints.length > 0 ? (
                <ul className="pl-6 space-y-0.5 list-disc text-[11px] text-slate-700">
                  {proj.subPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              ) : (
                <p className="pl-6 text-[11px] text-slate-700">{proj.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Skills with Icons */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2">
            <Laptop className="w-4 h-4 text-teal-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Technical Skills</h3>
          </div>
          <div className="flex flex-wrap gap-1.5 pl-6">
            {tech.map((t, idx) => (
              <span key={idx} className="bg-teal-50 text-teal-800 text-[11px] font-semibold px-2 py-0.5 rounded border border-teal-200">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2">
            <Settings className="w-4 h-4 text-teal-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Soft Skills</h3>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 pl-6 list-disc">
            {soft.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Certifications & Personal */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2">
            <BookOpen className="w-4 h-4 text-teal-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Certifications</h3>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 pl-6 list-disc">
            {certifications.map((c, idx) => (
              <li key={idx}>{typeof c === 'string' ? c : c.name}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 border-b border-slate-200 pb-1 mb-2">
            <User className="w-4 h-4 text-teal-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#14264B]">Personal Details</h3>
          </div>
          <div className="text-xs text-slate-700 space-y-0.5 pl-6">
            <div>Address: {personalInfo.location}</div>
            <div>Nationality: {personalInfo.nationality || 'Indian'}</div>
            <div>Status: {personalInfo.maritalStatus || 'Single'}</div>
            <div>Languages: {personalInfo.languagesKnown}</div>
          </div>
        </div>
      </div>

      {/* Declaration */}
      <div className="pt-5 border-t border-slate-200 font-sans">
        <div className="flex items-center gap-2 mb-2">
          <FileCheck className="w-4 h-4 text-teal-700" />
          <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#14264B]">DECLARATION</h3>
        </div>
        <p className="text-[11px] text-slate-700 italic pl-6 leading-relaxed">
          {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
        </p>
        <div className="pt-8 pb-2 text-right pr-4">
          <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
            {formatSignatureName(personalInfo.fullName)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   7. CV TEMPLATES (4 Visibly Distinct Templates with Photo & Icons)
   ========================================================================= */

export function CvTemplateRenderer({ templateId, data }) {
  switch (templateId) {
    case 'academic-cv':
      return <AcademicCvTemplate data={data} />;
    case 'professional-cv':
      return <ProfessionalCvTemplate data={data} />;
    case 'research-cv':
      return <ResearchCvTemplate data={data} />;
    case 'minimal-cv':
      return <MinimalCvTemplate data={data} />;
    default:
      return <AcademicCvTemplate data={data} />;
  }
}

/* --- 7.1 ACADEMIC CV (Classic Formal Scholar) --- */
function AcademicCvTemplate({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-900 font-serif p-10 shadow-lg min-h-[1100px] text-[12.5px] leading-relaxed"
    >
      {/* Header with Photo */}
      <div className="flex items-center justify-between pb-6 border-b-2 border-slate-900 mb-6 font-sans">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-wide text-slate-900 mb-1">
            {personalInfo.fullName || 'Sahruk Ekbal'}
          </h1>
          <p className="text-xs italic text-indigo-900 font-semibold uppercase">
            {personalInfo.jobTitle || 'SOFTWARE DEVELOPER / SCHOLAR'}
          </p>
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 mt-2">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
        <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-22 h-26 sm:w-24 sm:h-28" />
      </div>

      {personalInfo.summary && (
        <div className="mb-6 font-sans">
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
            <Crosshair className="w-4 h-4 text-indigo-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-900">
              Academic & Scholarly Profile
            </h3>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed pl-6">{personalInfo.summary}</p>
        </div>
      )}

      {/* Education */}
      <div className="space-y-3 font-sans mb-6">
        <div className="flex items-center gap-2 border-b border-slate-300 pb-1">
          <GraduationCap className="w-4 h-4 text-indigo-900" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-900">
            Higher Education & Qualifications
          </h3>
        </div>
        <div className="space-y-3 pl-6">
          {education.map((edu, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-bold text-xs text-slate-900">
                ➤ {edu.degreeTitle || `${edu.degree || ''} from ${edu.institution || ''}`}
              </div>
              {edu.subPoints && edu.subPoints.length > 0 && (
                <ul className="pl-6 space-y-0.5 list-disc text-[11px] text-slate-700">
                  {edu.subPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="space-y-3 font-sans mb-6">
        <div className="flex items-center gap-2 border-b border-slate-300 pb-1">
          <Briefcase className="w-4 h-4 text-indigo-900" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-900">
            Research Projects & System Architectures
          </h3>
        </div>
        <div className="space-y-3 pl-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-bold text-xs text-slate-900">
                ➤ {proj.title}
              </div>
              {proj.subPoints && proj.subPoints.length > 0 ? (
                <ul className="pl-6 space-y-0.5 list-disc text-[11px] text-slate-700">
                  {proj.subPoints.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              ) : (
                <p className="pl-6 text-[11px] text-slate-700">{proj.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="grid grid-cols-2 gap-6 font-sans mb-6">
        <div>
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
            <Laptop className="w-4 h-4 text-indigo-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-900">
              Technical Stack
            </h3>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 pl-6 list-disc">
            {tech.map((t, idx) => (
              <li key={idx}>{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
            <Settings className="w-4 h-4 text-indigo-900" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-900">
              Competencies
            </h3>
          </div>
          <ul className="space-y-1 text-xs text-slate-700 pl-6 list-disc">
            {soft.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Certifications */}
      <div className="font-sans mb-6">
        <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
          <BookOpen className="w-4 h-4 text-indigo-900" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-900">
            Certifications & Accreditations
          </h3>
        </div>
        <ul className="space-y-1 text-xs text-slate-700 pl-6 list-disc">
          {certifications.map((c, idx) => (
            <li key={idx}>{typeof c === 'string' ? c : c.name}</li>
          ))}
        </ul>
      </div>

      {/* Personal Details */}
      <div className="font-sans mb-6">
        <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
          <User className="w-4 h-4 text-indigo-900" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-900">
            Curriculum Vitae Personal Record
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 pl-6">
          <div>Address: {personalInfo.location}</div>
          <div>Nationality: {personalInfo.nationality || 'Indian'}</div>
          <div>Status: {personalInfo.maritalStatus || 'Single'}</div>
          <div>Languages: {personalInfo.languagesKnown}</div>
        </div>
      </div>

      {/* Declaration */}
      <div className="pt-5 border-t border-slate-200 font-sans">
        <div className="flex items-center gap-2 mb-2">
          <FileCheck className="w-4 h-4 text-indigo-900" />
          <h3 className="font-extrabold text-xs uppercase tracking-wider text-indigo-900">
            DECLARATION
          </h3>
        </div>
        <p className="text-[11px] text-slate-700 italic pl-6 leading-relaxed">
          {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
        </p>
        <div className="pt-8 pb-2 text-right pr-4">
          <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
            {formatSignatureName(personalInfo.fullName)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* --- 7.2 PROFESSIONAL CV (Executive Navy Banner + Two-Column) --- */
function ProfessionalCvTemplate({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-800 font-sans shadow-lg min-h-[1100px] text-[12px] leading-relaxed"
    >
      {/* Executive Header Banner */}
      <div className="bg-[#0F172A] text-white p-8 flex justify-between items-center">
        <div>
          <div className="inline-block bg-teal-400 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-2">
            Professional Curriculum Vitae
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">
            {personalInfo.fullName || 'Sahruk Ekbal'}
          </h1>
          <p className="text-sm font-semibold text-teal-300 uppercase tracking-wide">
            {personalInfo.jobTitle || 'SOFTWARE DEVELOPER / LEAD'}
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-slate-300 mt-3">
            <span>{personalInfo.email}</span>
            <span>|</span>
            <span>{personalInfo.phone}</span>
            <span>|</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
        <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-24 h-28" borderClass="border-teal-400" dark={true} />
      </div>

      <div className="p-8 space-y-6">
        {personalInfo.summary && (
          <div>
            <div className="flex items-center gap-2 border-b-2 border-slate-800 pb-1.5 mb-2">
              <Crosshair className="w-4 h-4 text-slate-800" />
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-900">Executive Summary</h3>
            </div>
            <p className="text-slate-700 leading-relaxed pl-6">{personalInfo.summary}</p>
          </div>
        )}

        {/* Two-Column Core Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Main Column */}
          <div className="col-span-8 space-y-6">
            {/* Experience & Projects */}
            <div>
              <div className="flex items-center gap-2 border-b-2 border-slate-800 pb-1.5 mb-3">
                <Briefcase className="w-4 h-4 text-slate-800" />
                <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-900">Projects & Experience</h3>
              </div>
              <div className="space-y-4 pl-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="border-l-2 border-slate-300 pl-3">
                    <h4 className="font-bold text-xs text-slate-900">{proj.title}</h4>
                    {proj.subPoints && proj.subPoints.length > 0 && (
                      <ul className="mt-1 space-y-0.5 text-[11px] text-slate-600 list-disc pl-4">
                        {proj.subPoints.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2 border-b-2 border-slate-800 pb-1.5 mb-3">
                <GraduationCap className="w-4 h-4 text-slate-800" />
                <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-900">Education & Degrees</h3>
              </div>
              <div className="space-y-3 pl-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="border-l-2 border-slate-300 pl-3">
                    <div className="font-bold text-xs text-slate-900">{edu.degreeTitle}</div>
                    {edu.subPoints && edu.subPoints.length > 0 && (
                      <ul className="mt-1 space-y-0.5 text-[11px] text-slate-600 list-disc pl-4">
                        {edu.subPoints.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="col-span-4 space-y-5 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
                <Laptop className="w-3.5 h-3.5 text-slate-800" />
                <h4 className="font-bold text-[11px] uppercase tracking-wider text-slate-900">Technical Skills</h4>
              </div>
              <ul className="text-[11px] text-slate-700 space-y-1 pl-3 list-disc">
                {tech.map((t, idx) => (
                  <li key={idx}>{t}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
                <Settings className="w-3.5 h-3.5 text-slate-800" />
                <h4 className="font-bold text-[11px] uppercase tracking-wider text-slate-900">Competencies</h4>
              </div>
              <ul className="text-[11px] text-slate-700 space-y-1 pl-3 list-disc">
                {soft.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
                <BookOpen className="w-3.5 h-3.5 text-slate-800" />
                <h4 className="font-bold text-[11px] uppercase tracking-wider text-slate-900">Certifications</h4>
              </div>
              <ul className="text-[11px] text-slate-700 space-y-1 pl-3 list-disc">
                {certifications.map((c, idx) => (
                  <li key={idx}>{typeof c === 'string' ? c : c.name}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
                <User className="w-3.5 h-3.5 text-slate-800" />
                <h4 className="font-bold text-[11px] uppercase tracking-wider text-slate-900">Personal Info</h4>
              </div>
              <div className="text-[10.5px] text-slate-600 space-y-0.5">
                <div>Address: {personalInfo.location}</div>
                <div>Nationality: {personalInfo.nationality || 'Indian'}</div>
                <div>Status: {personalInfo.maritalStatus || 'Single'}</div>
                <div>Languages: {personalInfo.languagesKnown}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Declaration */}
        <div className="pt-5 border-t border-slate-200 font-sans">
          <div className="flex items-center gap-2 mb-2">
            <FileCheck className="w-4 h-4 text-[#0F172A]" />
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#0F172A]">
              DECLARATION
            </h3>
          </div>
          <p className="text-[11px] text-slate-700 italic pl-6 leading-relaxed">
            {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
          </p>
          <div className="pt-8 pb-2 text-right pr-4">
            <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
              {formatSignatureName(personalInfo.fullName)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- 7.3 RESEARCH CV (R&D Science & Lab Accents) --- */
function ResearchCvTemplate({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-800 font-sans shadow-lg min-h-[1100px] text-[12px] leading-relaxed p-10"
    >
      {/* Top Banner with Teal Accent */}
      <div className="flex justify-between items-start border-b-2 border-teal-600 pb-6 mb-6">
        <div>
          <div className="inline-block px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[10px] font-bold border border-teal-200 mb-2 uppercase tracking-wide">
            Scientific & Research Curriculum Vitae
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-1">
            {personalInfo.fullName || 'Sahruk Ekbal'}
          </h1>
          <p className="text-sm font-bold text-teal-700 uppercase tracking-wide">
            {personalInfo.jobTitle || 'RESEARCH SCHOLAR & DEVELOPER'}
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-slate-600 mt-2">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
        <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-24 h-28" borderClass="border-teal-500" />
      </div>

      <div className="space-y-6">
        {personalInfo.summary && (
          <div>
            <div className="flex items-center gap-2 border-b border-teal-200 pb-1 mb-2">
              <Crosshair className="w-4 h-4 text-teal-700" />
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-teal-900">
                Research & Scientific Interests
              </h3>
            </div>
            <p className="text-slate-700 leading-relaxed pl-6">{personalInfo.summary}</p>
          </div>
        )}

        {/* Education */}
        <div>
          <div className="flex items-center gap-2 border-b border-teal-200 pb-1 mb-3">
            <GraduationCap className="w-4 h-4 text-teal-700" />
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-teal-900">
              Academic Background & Degrees
            </h3>
          </div>
          <div className="space-y-3 pl-6">
            {education.map((edu, idx) => (
              <div key={idx}>
                <div className="font-bold text-xs text-slate-900">➤ {edu.degreeTitle}</div>
                {edu.subPoints && edu.subPoints.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-[11px] text-slate-600 list-disc pl-4">
                    {edu.subPoints.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Projects / Research Work */}
        <div>
          <div className="flex items-center gap-2 border-b border-teal-200 pb-1 mb-3">
            <Briefcase className="w-4 h-4 text-teal-700" />
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-teal-900">
              Research Implementations & Software Systems
            </h3>
          </div>
          <div className="space-y-3 pl-6">
            {projects.map((proj, idx) => (
              <div key={idx}>
                <div className="font-bold text-xs text-slate-900">➤ {proj.title}</div>
                {proj.subPoints && proj.subPoints.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-[11px] text-slate-600 list-disc pl-4">
                    {proj.subPoints.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technical & Core Skills */}
        <div className="grid grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div>
            <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
              <Laptop className="w-4 h-4 text-teal-700" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900">Technologies & Tools</h4>
            </div>
            <ul className="text-xs text-slate-700 space-y-1 pl-4 list-disc">
              {tech.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2 border-b border-slate-300 pb-1 mb-2">
              <Settings className="w-4 h-4 text-teal-700" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900">Scientific Skills</h4>
            </div>
            <ul className="text-xs text-slate-700 space-y-1 pl-4 list-disc">
              {soft.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications & Record */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 border-b border-teal-200 pb-1 mb-2">
              <BookOpen className="w-4 h-4 text-teal-700" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-teal-900">Certifications & Accreditations</h4>
            </div>
            <ul className="text-xs text-slate-700 space-y-1 pl-4 list-disc">
              {certifications.map((c, idx) => (
                <li key={idx}>{typeof c === 'string' ? c : c.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 border-b border-teal-200 pb-1 mb-2">
              <User className="w-4 h-4 text-teal-700" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-teal-900">Personal Details</h4>
            </div>
            <div className="text-xs text-slate-700 pl-4 space-y-0.5">
              <div>Address: {personalInfo.location}</div>
              <div>Nationality: {personalInfo.nationality || 'Indian'}</div>
              <div>Status: {personalInfo.maritalStatus || 'Single'}</div>
              <div>Languages: {personalInfo.languagesKnown}</div>
            </div>
          </div>
        </div>

        {/* Declaration */}
        <div className="pt-5 border-t border-slate-200 font-sans">
          <div className="flex items-center gap-2 mb-2">
            <FileCheck className="w-4 h-4 text-teal-700" />
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-teal-900">
              DECLARATION
            </h3>
          </div>
          <p className="text-[11px] text-slate-700 italic pl-6 leading-relaxed">
            {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
          </p>
          <div className="pt-8 pb-2 text-right pr-4">
            <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
              {formatSignatureName(personalInfo.fullName)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- 7.4 MINIMAL CV (Clean Academic Scholar) --- */
function MinimalCvTemplate({ data }) {
  const { 
    personalInfo = {}, 
    education = [], 
    projects = [], 
    certifications = [] 
  } = data;
  const { soft, tech } = getSkills(data);

  return (
    <div 
      id="resume-document" 
      className="w-full bg-white text-slate-800 font-sans shadow-lg min-h-[1100px] text-[12px] leading-relaxed p-12"
    >
      {/* Minimalist Centered Header */}
      <div className="text-center pb-6 border-b border-slate-300 mb-8">
        <div className="flex justify-center mb-3">
          <PhotoBox photoUrl={personalInfo.photoUrl} fullName={personalInfo.fullName} className="w-20 h-24" />
        </div>
        <h1 className="text-2xl font-light tracking-widest uppercase text-slate-900 mb-1">
          {personalInfo.fullName || 'Sahruk Ekbal'}
        </h1>
        <p className="text-xs font-mono tracking-widest text-slate-500 uppercase">
          {personalInfo.jobTitle || 'SOFTWARE DEVELOPER / SCHOLAR'}
        </p>
        <div className="flex justify-center gap-4 text-[11px] text-slate-500 mt-2 font-mono">
          <span>{personalInfo.email}</span>
          <span>/</span>
          <span>{personalInfo.phone}</span>
          <span>/</span>
          <span>{personalInfo.location}</span>
        </div>
      </div>

      <div className="space-y-6">
        {personalInfo.summary && (
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              // PROFILE
            </h3>
            <p className="text-slate-700 leading-relaxed">{personalInfo.summary}</p>
          </div>
        )}

        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3">
            // HIGHER EDUCATION
          </h3>
          <div className="space-y-3">
            {education.map((edu, idx) => (
              <div key={idx}>
                <div className="font-bold text-xs text-slate-900">{edu.degreeTitle}</div>
                {edu.subPoints && edu.subPoints.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-[11px] text-slate-600 list-disc pl-4">
                    {edu.subPoints.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3">
            // RESEARCH & PROJECTS
          </h3>
          <div className="space-y-3">
            {projects.map((proj, idx) => (
              <div key={idx}>
                <div className="font-bold text-xs text-slate-900">{proj.title}</div>
                {proj.subPoints && proj.subPoints.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-[11px] text-slate-600 list-disc pl-4">
                    {proj.subPoints.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-2">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              // TECHNICAL SKILLS
            </h3>
            <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
              {tech.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              // COMPETENCIES
            </h3>
            <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
              {soft.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-2">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              // CERTIFICATIONS
            </h3>
            <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
              {certifications.map((c, idx) => (
                <li key={idx}>{typeof c === 'string' ? c : c.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">
              // PERSONAL DETAILS
            </h3>
            <div className="text-xs text-slate-700 space-y-0.5">
              <div>Address: {personalInfo.location}</div>
              <div>Nationality: {personalInfo.nationality || 'Indian'}</div>
              <div>Status: {personalInfo.maritalStatus || 'Single'}</div>
              <div>Languages: {personalInfo.languagesKnown}</div>
            </div>
          </div>
        </div>

        {/* Declaration */}
        <div className="pt-6 border-t border-slate-200 font-sans">
          <div className="flex items-center gap-2 mb-2">
            <FileCheck className="w-4 h-4 text-slate-800" />
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-900">
              DECLARATION
            </h3>
          </div>
          <p className="text-[11px] text-slate-700 italic pl-6 leading-relaxed">
            {personalInfo.declaration || 'I hereby declare that the information provided in the CV is true and accurate to the best of my knowledge.'}
          </p>
          <div className="pt-8 pb-2 text-right pr-4">
            <span className="font-bold text-xs text-slate-900 tracking-wide font-sans">
              {formatSignatureName(personalInfo.fullName)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
