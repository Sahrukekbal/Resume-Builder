export const RESUME_TEMPLATES = [
  {
    id: 'modern-blue',
    name: 'Modern Blue',
    type: 'resume',
    category: 'Corporate & Tech',
    badge: 'Popular',
    rating: '4.9/5',
    uses: '24.5k+ builds',
    description: 'Clean two-column layout with a sleek navy sidebar, teal accents, and structured timeline for maximum readability.',
    accentColor: '#1E40AF',
    tagColor: 'bg-blue-100 text-blue-800',
    bestFor: 'Software Engineers, Tech Leads, Product Managers',
    features: ['ATS Optimized Grid', 'Key Skills Chips', 'Project Impact Highlights']
  },
  {
    id: 'professional-classic',
    name: 'Professional Classic',
    type: 'resume',
    category: 'Business & Finance',
    badge: 'Recruiter Favorite',
    rating: '4.95/5',
    uses: '38k+ builds',
    description: 'Timeless single-column typography with elegant divider lines. Preferred by top Fortune 500 hiring managers.',
    accentColor: '#14264B',
    tagColor: 'bg-slate-100 text-slate-800',
    bestFor: 'Accountants, Analysts, HR, Executives',
    features: ['Single-Column Flow', 'Executive Summary Box', 'Certifications Grid']
  },
  {
    id: 'minimal-clean',
    name: 'Minimal Clean',
    type: 'resume',
    category: 'Modern Work',
    badge: 'Trending',
    rating: '4.85/5',
    uses: '19.2k+ builds',
    description: 'Generous whitespace, ultra-crisp typography, and focused sections that let your achievements speak for themselves.',
    accentColor: '#0F172A',
    tagColor: 'bg-emerald-100 text-emerald-800',
    bestFor: 'Startups, Consulting, Designers, Writers',
    features: ['High Whitespace Balance', 'Metric-focused Bullets', 'Compact Layout']
  },
  {
    id: 'creative-modern',
    name: 'Creative Modern',
    type: 'resume',
    category: 'Design & Media',
    badge: 'Creative Choice',
    rating: '4.8/5',
    uses: '15.8k+ builds',
    description: 'Vibrant dual-tone header, custom progress badges for skills, and stylish project showcase blocks.',
    accentColor: '#0D9488',
    tagColor: 'bg-teal-100 text-teal-800',
    bestFor: 'UI/UX Designers, Marketers, Creative Directors',
    features: ['Eye-Catching Header', 'Portfolio Link Accents', 'Visual Skill Bars']
  },
  {
    id: 'corporate-executive',
    name: 'Corporate Executive',
    type: 'resume',
    category: 'Leadership',
    badge: 'High Impact',
    rating: '4.9/5',
    uses: '12.1k+ builds',
    description: 'Sophisticated dark header band with gold/teal borders, dedicated core competencies grid, and board-level experience flow.',
    accentColor: '#1E293B',
    tagColor: 'bg-amber-100 text-amber-800',
    bestFor: 'Directors, VPs, Senior Consultants, C-Suite',
    features: ['Core Competencies Matrix', 'P&L / ROI Metric Badges', 'Formal Layout']
  },
  {
    id: 'student-fresher',
    name: 'Student / Fresher',
    type: 'resume',
    category: 'Entry Level',
    badge: 'BCA / College Favorite',
    rating: '4.9/5',
    uses: '42.3k+ builds',
    description: 'Designed specifically for college students and recent grads. Puts Education, Projects, and Technical Skills first.',
    accentColor: '#2DD4BF',
    tagColor: 'bg-teal-50 text-teal-700',
    bestFor: 'BCA, B.Tech, MCA, College Graduates, Interns',
    features: ['Education-First Hierarchy', 'Academic Projects Section', 'Coding Profiles (GitHub, LeetCode)']
  }
];

export const CV_TEMPLATES = [
  {
    id: 'academic-cv',
    name: 'Academic CV',
    type: 'cv',
    category: 'Higher Education',
    badge: 'Scholar Favorite',
    rating: '4.95/5',
    uses: '9.8k+ builds',
    description: 'Exhaustive multi-page layout designed for professors, lecturers, and doctoral candidates with teaching appointments.',
    accentColor: '#1E3A8A',
    tagColor: 'bg-indigo-100 text-indigo-800',
    bestFor: 'Faculty, Postdocs, PhD Scholars, Lecturers',
    features: ['Multi-Page Pagination', 'Teaching Experience Blocks', 'Courses & Syllabi Taught']
  },
  {
    id: 'professional-cv',
    name: 'Professional CV',
    type: 'cv',
    category: 'Industry & Consulting',
    badge: 'Enterprise',
    rating: '4.88/5',
    uses: '14.2k+ builds',
    description: 'Comprehensive curriculum vitae detailing long careers, multi-year consultative engagements, and board advisory roles.',
    accentColor: '#0F172A',
    tagColor: 'bg-slate-100 text-slate-800',
    bestFor: 'Senior Advisors, Medical Doctors, Legal Counsels',
    features: ['Chronological Depth', 'Client Case Studies', 'Full Licensure & Registrations']
  },
  {
    id: 'research-cv',
    name: 'Research CV',
    type: 'cv',
    category: 'R&D & Science',
    badge: 'Peer-Reviewed',
    rating: '4.92/5',
    uses: '8.4k+ builds',
    description: 'Dedicated sections for grant proposals, peer-reviewed publications, DOI links, conference presentations, and patents.',
    accentColor: '#0D9488',
    tagColor: 'bg-teal-100 text-teal-800',
    bestFor: 'Research Scientists, Laboratory Leads, Data Scientists',
    features: ['IEEE/APA Citation Formats', 'Grant Funding Ledger', 'Patents & Symposia Lists']
  },
  {
    id: 'minimal-cv',
    name: 'Minimal CV',
    type: 'cv',
    category: 'Modern Academia',
    badge: 'Clean Scholar',
    rating: '4.85/5',
    uses: '7.1k+ builds',
    description: 'Understated, scholarly typography with clean section dividers. Crisp printing on standard academic A4 paper.',
    accentColor: '#334155',
    tagColor: 'bg-gray-100 text-gray-800',
    bestFor: 'Graduate Students, International Scholars, Fellowship Applicants',
    features: ['Archival Typography', 'Print-Optimized Margins', 'Committee References Table']
  }
];

export const ALL_TEMPLATES = [...RESUME_TEMPLATES, ...CV_TEMPLATES];

