import React, { useState, useMemo, useEffect } from 'react';
import {
  supabase,
  isSupabaseConfigured,
  PORTFOLIO_STATE_ROW_ID,
  PORTFOLIO_FILES_BUCKET
} from './lib/supabase';
import {
  BarChart3,
  Code2,
  Brain,
  Database,
  Sparkles,
  GraduationCap,
  Briefcase,
  FolderKanban,
  Award,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Download,
  Upload,
  Eye,
  Trash2,
  Edit3,
  Plus,
  X,
  ZoomIn,
  ZoomOut,
  Lock,
  Unlock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Send,
  FileText,
  Menu,
  Moon,
  Sun
} from 'lucide-react';



const INITIAL_PROFILE = {
  brand: 'PRR',
  brandTagline: 'Learn. Analyse. Build. Grow.',
  name: 'Puja Rani Roy',
  title: 'Computer Science Engineering Student | Aspiring Data Analyst',
  tagline: 'Turning curiosity into insights and ideas into meaningful solutions.',
  location: 'Gautam Buddha Nagar, Dankaur, Uttar Pradesh, India',
  phone: '+91-79081 79118',
  email: 'pujaroy56661@gmail.com',
  github: '',
  linkedin: '',
  liveProject: 'https://shbhx-vision-3appwbul4tfa69gmejuoqts.streamlit.app/',
  aboutSubheading: 'A Curious Learner Building Skills in Data and Technology.',
  aboutSummary:
    'Motivated Computer Science and Engineering student pursuing a career in data analytics and software development, with strong foundational skills in MS Excel, SQL, C Programming, and data-focused project development. Hands-on experience building ShubhX Vision, a web-based tool for dataset cleaning, profiling, visualisation, and AI-assisted analysis. Interested in turning raw data into meaningful insights.'
};

const SKILL_GROUPS = [
  {
    id: 'technical',
    category: 'Technical & Office Tools',
    items: ['MS Excel', 'MS PowerPoint', 'MS Word', 'SQL', 'C Programming']
  },
  {
    id: 'data',
    category: 'Data & Project Tools',
    items: ['Data Cleaning', 'Data Profiling', 'Data Visualisation', 'CSV / Excel']
  },
  {
    id: 'soft',
    category: 'Soft Skills',
    items: ['Problem Solving', 'Analytical Thinking', 'Team Collaboration', 'Time Management', 'Effective Communication']
  }
];

const EXPERIENCE_ITEMS: any[] = [];

const INITIAL_PROJECTS = [
  {
    id: 'proj-vision',
    title: 'ShubhX Vision — Premium Data Intelligence Studio',
    year: '2026',
    category: 'Data Analytics & AI Platform',
    status: 'Collaborative Project',
    theme: 'vision',
    shortDescription:
      'A web-based data analytics application for dataset uploading, cleaning, profiling, and interactive visualisation. It includes data-cleaning workflows, KPI dashboards, CSV, Excel, and JSON exports, and a Gemini-powered AI Assistant.',
    features: [
      'Dataset upload and processing',
      'Dataset cleaning and profiling workflows',
      'Interactive KPI dashboards and visualisation',
      'CSV, Excel, and JSON export options',
      'Gemini-powered AI Assistant'
    ],
    tech: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Gemini API', 'Plotly'],
    liveUrl: 'https://shbhx-vision-3appwbul4tfa69gmejuoqts.streamlit.app/',
    githubUrl: '',
    collaborators: ['Puja Rani Roy', 'Shubham Kumar']
  }
];

const ACHIEVEMENTS_ITEMS = [
  {
    id: 'ach-1',
    title: 'Project Showcase 3.0 — Global AI Summit 2026',
    date: '18–20 November 2026',
    organizer: 'IEEE UP Section (SAC) & Xebia, Bennett University',
    tag: 'Project Showcase',
    points: ['Participated in Project Showcase 3.0 at the 3rd International Conference on Artificial Intelligence & Emerging Technology 3.0.']
  },
  {
    id: 'ach-2',
    title: 'Career Guidance Session',
    date: '06 November 2026',
    organizer: 'GradGuru Innovations',
    tag: 'Career Development',
    points: ['Participated in a career guidance and professional development session.']
  },
  {
    id: 'ach-3',
    title: 'IEEE Week 2026 — Tech Quest Quiz Competition',
    date: '05 October 2026',
    organizer: 'School of Engineering and Technology, Noida International University',
    tag: 'Technical Quiz',
    points: ['Certificate of Participation in a technical quiz competition.']
  },
  {
    id: 'ach-4',
    title: 'Industry Exposure Program on Future-Ready Automation',
    date: '02 September 2026',
    organizer: 'MISUMI India & Noida International University',
    tag: 'Industry Exposure',
    points: ['Completed a seminar covering practical industry insights, real-world applications, and automation components.']
  },
  {
    id: 'ach-5',
    title: 'Campus to Success Masterclass',
    date: 'Date not provided',
    organizer: 'Leadership Development Academy — International Leadership Competition 1.0',
    tag: 'Masterclass',
    points: ['Successfully completed a leadership and career-readiness masterclass.']
  }
];

const EDUCATION_ITEMS = [
  {
    id: 'edu-1',
    degree: 'Diploma in Computer Science and Engineering',
    institution: 'Noida International University',
    period: '2025–2028',
    grade: 'Pursuing — 3rd Semester'
  },
  {
    id: 'edu-2',
    degree: 'Secondary School Certificate (10th, Science Group)',
    institution: 'Mohana Mangalpur High School, Dinajpur',
    period: '2025',
    grade: 'GPA: 4.17 / 5.00 • Board of Intermediate and Secondary Education, Dinajpur, Bangladesh'
  }
];

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  credentialId: string;
  date: string;
  verificationUrl: string;
  isPublic: boolean;
  files: any[];
};
const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    title: 'Project Showcase 3.0 — Global AI Summit 2026',
    issuer: 'IEEE UP Section (SAC) & Xebia, Bennett University',
    credentialId: '',
    date: '18–20 November 2026',
    verificationUrl: '',
    isPublic: true,
    files: []
  },
  {
    id: 'cert-2',
    title: 'Career Guidance Session — GradGuru Innovations',
    issuer: 'GradGuru Innovations',
    credentialId: '',
    date: '06 November 2026',
    verificationUrl: '',
    isPublic: true,
    files: []
  },
  {
    id: 'cert-3',
    title: 'IEEE Week 2026 — Tech Quest Quiz Competition',
    issuer: 'School of Engineering and Technology, Noida International University',
    credentialId: '',
    date: '05 October 2026',
    verificationUrl: '',
    isPublic: true,
    files: []
  },
  {
    id: 'cert-4',
    title: 'Industry Exposure Program on Future-Ready Automation',
    issuer: 'MISUMI India & Noida International University',
    credentialId: '',
    date: '02 September 2026',
    verificationUrl: '',
    isPublic: true,
    files: []
  },
  {
    id: 'cert-5',
    title: 'Campus to Success Masterclass',
    issuer: 'Leadership Development Academy — International Leadership Competition 1.0',
    credentialId: '',
    date: 'Date not provided',
    verificationUrl: '',
    isPublic: true,
    files: []
  }
];

function Glass3DCard({
  children,
  className = '',
  dark = false,
  onClick
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  onClick?: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(
          2
        )}deg) translateY(${tilt.active ? '-4px' : '0px'})`,
        transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d'
      }}
      className={`group relative overflow-hidden rounded-3xl border backdrop-blur-xl transition-shadow duration-300 ${
        dark
          ? 'border-slate-700/80 bg-slate-900/80 shadow-xl shadow-black/30 hover:border-teal-400/50 hover:shadow-2xl hover:shadow-teal-500/15'
          : 'border-white/90 bg-white/80 shadow-xl shadow-teal-950/[0.06] hover:border-teal-200 hover:shadow-2xl hover:shadow-teal-500/15'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 0.55 : 0,
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${
            dark ? 'rgba(129,140,248,0.22)' : 'rgba(255,255,255,0.9)'
          }, transparent 62%)`
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function Hero3DScene({ dark = false }: { dark?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-lg py-4">
      <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-teal-400/25 via-teal-300/20 to-emerald-400/25 blur-2xl" />

      <div
        className={`animate-float-slow relative z-20 ml-auto mb-3 w-52 rounded-2xl border p-3.5 shadow-xl backdrop-blur-xl ${
          dark
            ? 'border-slate-700/80 bg-slate-900/90 text-slate-100 shadow-black/30'
            : 'border-white/90 bg-white/85 text-slate-700 shadow-teal-900/10'
        }`}
      >
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span>KPI &amp; Trend Stream</span>
          <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] text-teal-700">
            SQL + BI
          </span>
        </div>
        <div className="mt-3 flex h-14 items-end gap-1.5">
          {[35, 58, 48, 76, 68, 92, 85].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-teal-600 to-emerald-500 transition-all duration-300"
            />
          ))}
        </div>
      </div>

      <div
        className={`relative z-10 rounded-3xl border p-5 shadow-2xl backdrop-blur-xl ${
          dark
            ? 'border-slate-700/80 bg-slate-900/85 shadow-black/30'
            : 'border-white/90 bg-white/85 shadow-teal-900/10'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200/40 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[11px] font-semibold text-teal-500">
            puja_data_analytics.py
          </span>
        </div>

        <div className="mt-3 rounded-2xl bg-slate-950 p-4 font-mono text-xs text-slate-100 leading-relaxed">
          <p className="text-teal-300">import pandas as pd</p>
          <p className="text-emerald-300">from insights import clean_and_profile</p>
          <p className="mt-1.5 text-emerald-300">
            df = clean_and_profile(&quot;revenue_2026.csv&quot;)
          </p>
          <p className="text-amber-200">print(&quot;Insights ready • PRR Portfolio&quot;)</p>
        </div>

        <div className="mx-auto mt-3 h-3 w-4/5 rounded-b-2xl bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300 shadow-inner" />
      </div>

      <div
        className={`animate-float-delayed relative z-20 -mt-4 mr-auto w-56 rounded-2xl border p-3.5 shadow-xl backdrop-blur-xl ${
          dark
            ? 'border-slate-700/80 bg-slate-900/90 text-white shadow-black/30'
            : 'border-white/90 bg-white/90 text-slate-900 shadow-emerald-900/10'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-extrabold">Data Intelligence</p>
            <p className="text-[11px] text-slate-500">Clean • Model • Visualise</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ theme }: { theme: string }) {
  if (theme === 'vision') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-700 p-4 text-white">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span>SHUBHX VISION</span>
          <span className="rounded-full bg-white/20 px-2.5 py-0.5">2026</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-white/20 bg-white/15 p-2.5 backdrop-blur-sm">
            <p className="text-[10px] text-teal-100">Profiling</p>
            <p className="mt-0.5 text-xs font-bold">Auto-Clean</p>
          </div>
          <div className="rounded-xl border border-white/20 bg-white/15 p-2.5 backdrop-blur-sm">
            <p className="text-[10px] text-teal-100">Assistant</p>
            <p className="mt-0.5 text-xs font-bold">Gemini AI</p>
          </div>
          <div className="rounded-xl border border-white/20 bg-white/15 p-2.5 backdrop-blur-sm">
            <p className="text-[10px] text-teal-100">Export</p>
            <p className="mt-0.5 text-xs font-bold">CSV/XLS/JSON</p>
          </div>
        </div>
        <div className="mt-3 flex h-12 items-end gap-1.5 px-1">
          {[45, 68, 55, 84, 72, 95, 82, 90].map((h, i) => (
            <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-white/80" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700 p-4 text-white">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span>CROWDSENSE AI</span>
        <span className="rounded-full border border-amber-200/50 bg-amber-400/25 px-2.5 py-0.5 text-amber-100">
          PROTOTYPE
        </span>
      </div>
      <div className="mt-4 flex h-28 items-center justify-around rounded-xl border border-white/25 bg-slate-950/25 p-3">
        <div className="relative flex h-16 w-12 items-end justify-center rounded border-2 border-emerald-300 pb-1">
          <span className="absolute -top-4 left-0 rounded bg-emerald-400 px-1 font-mono text-[9px] font-bold text-slate-950">
            P1
          </span>
          <div className="h-8 w-5 rounded-t-full bg-white/75" />
        </div>
        <div className="relative flex h-16 w-12 items-end justify-center rounded border-2 border-teal-300 pb-1">
          <span className="absolute -top-4 left-0 rounded bg-teal-300 px-1 font-mono text-[9px] font-bold text-slate-950">
            P2
          </span>
          <div className="h-8 w-5 rounded-t-full bg-white/75" />
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] text-teal-200">OpenCV • YOLO</p>
          <p className="mt-0.5 text-xs font-bold">Crowd Density</p>
          <p className="text-[10px] text-white/75">FastAPI Prototype</p>
        </div>
      </div>
    </div>
  );
}

function CertificateSlotCard({
  cert,
  index,
  dark,
  isAdmin,
  onOpenViewer,
  onUploadFiles,
  onRemoveFile,
  onEditSlot,
  onDeleteSlot
}: any) {
  const [dragging, setDragging] = useState(false);
  const files = Array.isArray(cert.files) ? cert.files : [];
  const primaryFile = files[0] || null;

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (!isAdmin) return;
    const dropped = Array.from(e.dataTransfer.files || []);
    if (dropped.length > 0) onUploadFiles(cert.id, dropped);
  };

  return (
    <Glass3DCard
      dark={dark}
      className={`flex flex-col justify-between p-5 transition ${
        dragging ? 'ring-2 ring-teal-500' : ''
      }`}
    >
      <div
        onDragOver={(e) => {
          if (isAdmin) {
            e.preventDefault();
            setDragging(true);
          }
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-teal-50 px-2.5 py-1 font-mono text-[11px] font-bold text-teal-700">
            #{index + 1}
          </span>
          <span className="text-[11px] font-semibold text-slate-500">{cert.date}</span>
        </div>

        <div className="relative mb-4 h-56 w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50">
          {primaryFile ? (
            <div className="relative h-full w-full bg-white">
              {primaryFile.kind === 'image' ? (
                <img
                  src={primaryFile.dataUrl}
                  alt={cert.title}
                  onClick={() => onOpenViewer(cert, 0)}
                  className="h-full w-full cursor-pointer object-contain p-2 transition-transform duration-300 hover:scale-[1.02]"
                />
              ) : (
                <div
                  onClick={() => onOpenViewer(cert, 0)}
                  className="relative h-full w-full cursor-pointer bg-slate-100"
                >
                  <iframe
                    src={primaryFile.dataUrl}
                    title={primaryFile.name}
                    className="pointer-events-none h-full w-full border-0"
                  />
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded-xl bg-slate-900/85 px-3 py-1.5 text-white backdrop-blur-md">
                    <span className="truncate text-[11px] font-semibold">{primaryFile.name}</span>
                    <span className="ml-2 rounded bg-rose-500 px-1.5 py-0.5 text-[9px] font-bold">
                      PDF
                    </span>
                  </div>
                </div>
              )}

              {files.length > 1 && (
                <span className="absolute top-2.5 left-2.5 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[10px] font-bold text-white">
                  +{files.length - 1} file{files.length > 2 ? 's' : ''}
                </span>
              )}

              <button
                type="button"
                onClick={() => onOpenViewer(cert, 0)}
                className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white/95 px-2.5 py-1.5 text-[11px] font-bold text-slate-900 shadow-sm hover:bg-teal-600 hover:text-white transition"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View</span>
              </button>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-4 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-teal-100 bg-white text-teal-600 shadow-xs">
                <FileText className="h-5 w-5" />
              </div>
              <p className="mt-2.5 text-xs font-bold text-slate-700">Certificate Slot Ready</p>
              <p className="mt-1 max-w-[220px] text-[11px] text-slate-500">
                {isAdmin
                  ? 'Upload Image (JPG/PNG/WEBP) or PDF below.'
                  : 'Document will appear here once uploaded by Puja Rani Roy.'}
              </p>
            </div>
          )}
        </div>

        <h3 className="text-base font-bold leading-snug">{cert.title}</h3>
        <p className="mt-1 text-xs font-semibold text-emerald-600">{cert.issuer}</p>
        {cert.credentialId && (
          <p className="mt-1 font-mono text-[11px] text-slate-500">ID / Ref: {cert.credentialId}</p>
        )}

        {files.length > 0 && (
          <div className="mt-3 space-y-1.5">
            {files.map((f: any, fIdx: number) => (
              <div
                key={f.id || fIdx}
                className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-50/90 px-2.5 py-1.5 text-[11px] text-slate-800"
              >
                <button
                  type="button"
                  onClick={() => onOpenViewer(cert, fIdx)}
                  className="truncate font-semibold text-teal-700 hover:underline text-left"
                >
                  {f.name}
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onRemoveFile(cert.id, fIdx)}
                    aria-label="Remove file"
                    className="ml-2 text-rose-500 hover:text-rose-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-200/50 space-y-2">
        {files.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenViewer(cert, 0)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800 transition"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Full Preview</span>
            </button>
            <a
              href={primaryFile.dataUrl}
              download={primaryFile.name}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-bold text-teal-700 hover:bg-teal-100 transition"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>
          </div>
        )}

        {isAdmin && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-teal-700 to-emerald-600 px-2.5 py-2 text-[11px] font-bold text-white hover:opacity-95">
              <Upload className="h-3 w-3" />
              <span>{files.length > 0 ? 'Replace / Add' : 'Upload Image / PDF'}</span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf,image/*,application/pdf"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    onUploadFiles(cert.id, Array.from(e.target.files));
                    e.target.value = '';
                  }
                }}
              />
            </label>

            <button
              type="button"
              onClick={() => onEditSlot(cert)}
              aria-label="Edit certificate info"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:text-teal-600"
            >
              <Edit3 className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onDeleteSlot(cert.id)}
              aria-label="Delete certificate slot"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:text-rose-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </Glass3DCard>
  );
}

export default function App() {
  const [page, setPage] = useState('home');
  const [dark, setDark] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [profile] = useState(INITIAL_PROFILE);
  const [projects] = useState(INITIAL_PROJECTS);
  const CERTS_STORAGE_KEY = 'puja_certificates_v1';
  const RESUME_STORAGE_KEY = 'puja_resume_pdf_v1';

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    try {
      const saved = localStorage.getItem(CERTS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
    } catch {
      return INITIAL_CERTIFICATES;
    }
  });

  const [resumePdf, setResumePdf] = useState<any>(() => {
    try {
      const saved = localStorage.getItem(RESUME_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [cloudLoaded, setCloudLoaded] = useState(false);

  const [messages, setMessages] = useState<any[]>([]);
  const [skillFilter, setSkillFilter] = useState('all');

  const [projectModal, setProjectModal] = useState<any>(null);
  const [viewer, setViewer] = useState<any>(null);
  const [editingCert, setEditingCert] = useState<any>(null);
  const [toast, setToast] = useState<any>(null);

  const [isOwner, setIsOwner] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showOwnerDashboard, setShowOwnerDashboard] = useState(false);
  const [ownerTab, setOwnerTab] = useState('certs');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [contactFeedback, setContactFeedback] = useState<any>(null);

  const notify = (text: string, kind = 'success') => {
    setToast({ text, kind });
    setTimeout(() => setToast(null), 3800);
  };

  const syncPortfolioStateToCloud = async (nextCerts: any[], nextResume: any) => {
    try {
      localStorage.setItem(CERTS_STORAGE_KEY, JSON.stringify(nextCerts));
    } catch {
      // Ignore localStorage quota error when cloud is active
    }
    try {
      if (nextResume) {
        localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(nextResume));
      } else {
        localStorage.removeItem(RESUME_STORAGE_KEY);
      }
    } catch {
      // Ignore localStorage quota error when cloud is active
    }

    if (!supabase) return;
    const { error } = await supabase.from('portfolio_state').upsert(
      {
        id: PORTFOLIO_STATE_ROW_ID,
        certificates: nextCerts,
        resume_pdf: nextResume,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'id' }
    );
    if (error) {
      notify(`Cloud sync error: ${error.message}`, 'error');
    }
  };

  const uploadFileToSupabaseStorage = async (file: File, folder: string) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const objectPath = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}-${safeName}`;

    if (supabase) {
      const { error: uploadError } = await supabase.storage
        .from(PORTFOLIO_FILES_BUCKET)
        .upload(objectPath, file, { upsert: false });

      if (uploadError) {
        throw new Error(`Storage upload failed: ${uploadError.message}`);
      }

      const { data } = supabase.storage
        .from(PORTFOLIO_FILES_BUCKET)
        .getPublicUrl(objectPath);

      return {
        id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        kind: file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf') ? 'pdf' : 'image',
        dataUrl: data.publicUrl,
        storagePath: objectPath
      };
    }

    return readFileAsDataUrl(file);
  };

  useEffect(() => {
    let active = true;
    const loadFromCloud = async () => {
      if (!supabase) {
        setCloudLoaded(true);
        return;
      }
      const { data, error } = await supabase
        .from('portfolio_state')
        .select('certificates, resume_pdf')
        .eq('id', PORTFOLIO_STATE_ROW_ID)
        .maybeSingle();

      if (!active) return;

      if (error) {
        notify(`Could not load cloud portfolio data: ${error.message}`, 'error');
        setCloudLoaded(true);
        return;
      }

      if (data) {
        if (Array.isArray(data.certificates) && data.certificates.length > 0) {
          setCertificates(data.certificates);
        }
        if (data.resume_pdf) {
          setResumePdf(data.resume_pdf);
        }
      }
      setCloudLoaded(true);
    };

    loadFromCloud();
    return () => {
      active = false;
    };
  }, []);

  const goPage = (nextPage: string) => {
    setPage(nextPage);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const readFileAsDataUrl = (file: File) =>
    new Promise<any>((resolve, reject) => {
      const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
        'application/pdf'
      ];
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      const allowedExt = ['jpg', 'jpeg', 'png', 'webp', 'pdf'];

      if (!allowedTypes.includes(file.type) && !allowedExt.includes(ext)) {
        reject(new Error(`Unsupported file "${file.name}". Use JPG, PNG, WEBP, or PDF.`));
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          kind: file.type === 'application/pdf' || ext === 'pdf' ? 'pdf' : 'image',
          dataUrl: reader.result
        });
      };
      reader.onerror = () => reject(new Error(`Failed to read "${file.name}".`));
      reader.readAsDataURL(file);
    });

  const handleUploadCertFiles = async (certId: string, fileList: File[]) => {
    if (!isOwner) {
      notify('Only the verified owner can upload certificate documents.', 'error');
      return;
    }
    try {
      const parsed = await Promise.all(
        fileList.map((f) => uploadFileToSupabaseStorage(f, `certificates/${certId}`))
      );
      const nextCerts = certificates.map((c) =>
        c.id === certId ? { ...c, files: [...(c.files || []), ...parsed] } : c
      );
      setCertificates(nextCerts);
      await syncPortfolioStateToCloud(nextCerts, resumePdf);
      notify(
        `Uploaded ${parsed.length} document${parsed.length > 1 ? 's' : ''}${
          isSupabaseConfigured ? ' to Supabase' : ' locally'
        }.`
      );
    } catch (err: any) {
      notify(err.message || 'Upload failed.', 'error');
    }
  };

  const handleRemoveCertFile = async (certId: string, fileIndex: number) => {
    if (!isOwner) return;
    const nextCerts = certificates.map((c) => {
      if (c.id !== certId) return c;
      return { ...c, files: (c.files || []).filter((_: any, idx: number) => idx !== fileIndex) };
    });
    setCertificates(nextCerts);
    await syncPortfolioStateToCloud(nextCerts, resumePdf);
    notify('Document removed from slot.');
  };

  const handleAddCertSlot = async () => {
    if (!isOwner) return;
    const newSlot = {
      id: `cert-${Date.now()}`,
      title: 'New Certificate / Credential',
      issuer: 'Issuing Organization',
      credentialId: '',
      date: '2026',
      verificationUrl: '',
      isPublic: true,
      files: []
    };
    const nextCerts = [...certificates, newSlot];
    setCertificates(nextCerts);
    setEditingCert(newSlot);
    await syncPortfolioStateToCloud(nextCerts, resumePdf);
    notify('Added new certificate slot.');
  };

  const handleDeleteCertSlot = async (certId: string) => {
    if (!isOwner) return;
    const nextCerts = certificates.filter((c) => c.id !== certId);
    setCertificates(nextCerts);
    await syncPortfolioStateToCloud(nextCerts, resumePdf);
    notify('Certificate slot deleted.');
  };

  const handleResumeUpload = async (file: File) => {
    if (!isOwner) return;
    try {
      const parsed = await uploadFileToSupabaseStorage(file, 'resume');
      if (parsed.kind !== 'pdf') {
        notify('Please upload a PDF file for your resume.', 'error');
        return;
      }
      const nextResume = {
        name: parsed.name,
        dataUrl: parsed.dataUrl,
        uploadedAt: new Date().toLocaleDateString()
      };
      setResumePdf(nextResume);
      await syncPortfolioStateToCloud(certificates, nextResume);
      notify(
        `Resume PDF uploaded${isSupabaseConfigured ? ' to Supabase' : ' locally'}.`
      );
    } catch (err: any) {
      notify(err.message || 'Resume upload failed.', 'error');
    }
  };

  const openAuthGate = () => {
    setPasswordInput('');
    setAuthError('');
    setShowAuthModal(true);
  };


const handlePasswordLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  const ownerEmail = (import.meta.env.VITE_OWNER_EMAIL || '').trim();

console.log('Supabase configured:', isSupabaseConfigured);
console.log('Supabase client available:', Boolean(supabase));
console.log('Owner email available:', Boolean(ownerEmail));

if (!supabase || !ownerEmail) {
  setAuthError('Login configuration is missing.');
  return;
}


  if (!supabase || !ownerEmail) {
    setAuthError('Login configuration is missing.');
    return;
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: ownerEmail,
    password: passwordInput
  });

  if (error) {
    setAuthError('Incorrect password. Please try again.');
    return;
  }

  setIsOwner(true);
  setShowAuthModal(false);
  setShowOwnerDashboard(true);
  setPasswordInput('');
  setAuthError('');
  notify('Owner login successful. Welcome!');
};
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setContactFeedback({
        ok: false,
        text: 'Please fill in your name, email, and message.'
      });
      return;
    }
    const entry = {
      id: `msg-${Date.now()}`,
      ...contactForm,
      sentAt: new Date().toLocaleString()
    };
    setMessages((prev) => [entry, ...prev]);
    setContactForm({ name: '', email: '', subject: '', message: '' });
    setContactFeedback({
      ok: true,
      text: 'Message added to this browser session. For a direct response, use the email or phone shown here.'
    });
  };

  const visibleSkillGroups = useMemo(() => {
    if (skillFilter === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.id === skillFilter);
  }, [skillFilter]);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'certificates', label: `Certificates (${certificates.length})` },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        dark ? 'bg-slate-950 text-slate-100' : 'shubhx-bg-mesh text-slate-900'
      }`}
    >
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl ${
          dark ? 'border-slate-800/80 bg-slate-950/75' : 'border-white/80 bg-white/75'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => goPage('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white shadow-md shadow-teal-600/25">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <span className="text-base font-extrabold tracking-tight">{profile.brand}</span>
              <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
                {profile.brandTagline}
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goPage(item.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  page === item.id
                    ? 'bg-gradient-to-r from-teal-600 to-teal-600 text-white shadow-sm'
                    : dark
                    ? 'text-slate-300 hover:bg-slate-800'
                    : 'text-slate-600 hover:bg-white/90 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {isOwner ? (
              <>
                <button
                  type="button"
                  onClick={() => setShowOwnerDashboard(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Studio</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOwner(false);
                    setShowOwnerDashboard(false);
                    notify('Signed out of owner session.');
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300/80 bg-white/80 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-white"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Lock</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openAuthGate}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-white/85 px-3 py-1.5 text-xs font-bold text-teal-700 shadow-xs hover:bg-teal-50"
              >
                <Unlock className="h-3.5 w-3.5" />
                <span>Owner Login</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className={`rounded-xl border p-2 transition ${
                dark
                  ? 'border-slate-700 bg-slate-900 text-amber-300 hover:bg-slate-800'
                  : 'border-white bg-white/85 text-slate-700 hover:bg-white'
              }`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenu((m) => !m)}
              aria-label="Toggle menu"
              className="rounded-xl border border-slate-200 bg-white/85 p-2 text-slate-700 lg:hidden"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-slate-200/70 bg-white/95 px-4 py-3 backdrop-blur-xl lg:hidden">
            <div className="flex flex-wrap gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goPage(item.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                    page === item.id
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-fade-up">
          <div
            className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold text-white shadow-xl ${
              toast.kind === 'error' ? 'bg-rose-600' : 'bg-slate-900'
            }`}
          >
            {toast.kind === 'error' ? (
              <AlertCircle className="h-4 w-4 text-rose-200" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            )}
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        {page === 'home' && (
          <div className="animate-fade-up space-y-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/85 px-4 py-1.5 text-xs font-bold text-teal-700 shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  {profile.title} • {profile.location}
                </span>

                <div className="mb-2 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-500 text-lg font-black tracking-wide text-white shadow-lg shadow-teal-700/20">PRR</div>
                <h1 className="text-4xl font-black tracking-tight sm:text-6xl leading-[1.08]">
                  Hi, I&apos;m{' '}
                  <span className="bg-gradient-to-r from-teal-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
                    {profile.name.toUpperCase()}
                  </span>
                </h1>

                <p className="text-base font-semibold italic text-teal-600">
                  &ldquo;{profile.tagline}&rdquo;
                </p>

                <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                  {profile.aboutSummary.split('\n\n')[0]}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => goPage('projects')}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-600/25 transition hover:-translate-y-0.5"
                  >
                    <FolderKanban className="h-4 w-4" />
                    <span>Explore Projects</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => goPage('certificates')}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/90 px-5 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300"
                  >
                    <Award className="h-4 w-4 text-emerald-600" />
                    <span>Certificates ({certificates.length})</span>
                  </button>

                  {resumePdf && (
                    <a
                      href={resumePdf.dataUrl}
                      download={resumePdf.name}
                      className="inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-100"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Resume</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <Hero3DScene dark={dark} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Glass3DCard dark={dark} onClick={() => goPage('experience')} className="cursor-pointer p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-100 text-teal-600">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-extrabold">Resume &amp; Experience</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Building practical skills through coursework and collaborative data projects.
                </p>
              </Glass3DCard>

              <Glass3DCard dark={dark} onClick={() => goPage('skills')} className="cursor-pointer p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-100 text-teal-600">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-extrabold">Data &amp; Technical Skills</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  MS Excel, MS PowerPoint, MS Word, SQL, C Programming, data cleaning, profiling, and visualisation.
                </p>
              </Glass3DCard>

              <Glass3DCard dark={dark} onClick={() => goPage('certificates')} className="cursor-pointer p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <Award className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-extrabold">Certificates ({certificates.length})</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Global AI Summit, GradGuru Innovations, IEEE Week, MISUMI India, and Leadership Development Academy.
                </p>
              </Glass3DCard>
            </div>
          </div>
        )}

        {page === 'about' && (
          <div className="animate-fade-up space-y-10">
            <Glass3DCard dark={dark} className="p-6 sm:p-8">
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                About Me
              </span>
              <h1 className="mt-3 text-3xl font-black sm:text-4xl">{profile.aboutSubheading}</h1>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-500 sm:text-base">
                {profile.aboutSummary.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Glass3DCard>

            <div>
              <div className="mb-5 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-teal-600" />
                <h2 className="text-2xl font-extrabold">Education</h2>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {EDUCATION_ITEMS.map((edu) => (
                  <Glass3DCard key={edu.id} dark={dark} className="p-5">
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-700">
                      {edu.period}
                    </span>
                    <h3 className="mt-3 text-base font-extrabold">{edu.degree}</h3>
                    <p className="mt-1 text-xs font-semibold text-emerald-600">{edu.institution}</p>
                    <p className="mt-3 text-xs font-bold text-slate-500">{edu.grade}</p>
                  </Glass3DCard>
                ))}
              </div>
            </div>
          </div>
        )}

        {page === 'skills' && (
          <div className="animate-fade-up space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black">Skills &amp; Tools</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Technical foundations, data workflows, and collaborative problem solving.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All' },
                  ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.category }))
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSkillFilter(tab.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      skillFilter === tab.id
                        ? 'bg-teal-600 text-white shadow-sm'
                        : dark
                        ? 'bg-slate-900 text-slate-300 border border-slate-800'
                        : 'bg-white/85 text-slate-700 border border-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleSkillGroups.map((group) => (
                <Glass3DCard key={group.id} dark={dark} className="p-6">
                  <div className="mb-4 flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white">
                      {group.id === 'data' ? (
                        <Database className="h-4 w-4" />
                      ) : group.id === 'technical' ? (
                        <Code2 className="h-4 w-4" />
                      ) : (
                        <Brain className="h-4 w-4" />
                      )}
                    </div>
                    <h2 className="text-base font-extrabold">{group.category}</h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-1.5 text-xs font-bold text-teal-900"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Glass3DCard>
              ))}
            </div>
          </div>
        )}

        {page === 'projects' && (
          <div className="animate-fade-up space-y-8">
            <div>
              <h1 className="text-3xl font-black">Projects</h1>
              <p className="mt-1 text-sm text-slate-500">
                A collaborative data analytics application built with a focus on useful insights.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {projects.map((proj) => (
                <Glass3DCard key={proj.id} dark={dark} className="flex flex-col justify-between p-6">
                  <div>
                    <ProjectVisual theme={proj.theme} />
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-teal-600">{proj.category}</span>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                        {proj.status} • {proj.year}
                      </span>
                    </div>
                    <h2 className="mt-2 text-xl font-extrabold">{proj.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {proj.shortDescription}
                    </p>
                    {proj.collaborators?.length > 0 && (
                      <p className="mt-2 text-xs font-semibold text-teal-700">
                        Collaborators: {proj.collaborators.join(' & ')}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 text-[11px] font-bold text-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/60 pt-4">
                    <button
                      type="button"
                      onClick={() => setProjectModal(proj)}
                      className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700"
                    >
                      View Details
                    </button>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </Glass3DCard>
              ))}
            </div>
          </div>
        )}

        {page === 'experience' && (
          <div className="animate-fade-up space-y-8">
            <div>
              <h1 className="text-3xl font-black">Experience</h1>
              <p className="mt-1 text-sm text-slate-500">
                Project-based learning in data analytics and software development.
              </p>
            </div>

            {EXPERIENCE_ITEMS.length === 0 ? (
              <Glass3DCard dark={dark} className="p-6">
                <h2 className="text-lg font-bold">Experience details not added yet</h2>
                <p className="mt-2 text-sm text-slate-500">
                  This section is ready for internships, employment, or practical experience when details are available.
                </p>
              </Glass3DCard>
            ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {EXPERIENCE_ITEMS.map((exp) => (
                <Glass3DCard key={exp.id} dark={dark} className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                      {exp.type}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{exp.period}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-extrabold">{exp.role}</h2>
                  <p className="mt-0.5 text-sm font-bold text-emerald-600">{exp.company}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-500">
                    {exp.responsibilities.map((pt: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Glass3DCard>
              ))}
            </div>
            )}
          </div>
        )}

        {page === 'achievements' && (
          <div className="animate-fade-up space-y-8">
            <div>
              <h1 className="text-3xl font-black">Achievements &amp; Events</h1>
              <p className="mt-1 text-sm text-slate-500">
                Technical events, industry exposure, and professional development.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ACHIEVEMENTS_ITEMS.map((ach) => (
                <Glass3DCard key={ach.id} dark={dark} className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      {ach.tag}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">{ach.date}</span>
                  </div>
                  <h2 className="mt-3 text-lg font-extrabold leading-snug">{ach.title}</h2>
                  <p className="mt-1 text-xs font-semibold text-teal-600">{ach.organizer}</p>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-500">
                    {ach.points.map((p, i) => (
                      <li key={i}>• {p}</li>
                    ))}
                  </ul>
                </Glass3DCard>
              ))}
            </div>
          </div>
        )}

        {page === 'certificates' && (
          <div className="animate-fade-up space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black">Certificates ({certificates.length})</h1>
                <p className="mt-1 text-sm text-slate-500">
                  {isOwner
                    ? 'Owner unlocked: upload JPG, PNG, WEBP, or PDF files into any slot.'
                    : 'View or download certificate documents when they have been uploaded.'}
                </p>
              </div>
              {isOwner ? (
                <button
                  type="button"
                  onClick={handleAddCertSlot}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Certificate Slot</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openAuthGate}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-teal-200 bg-white/90 px-4 py-2.5 text-xs font-bold text-teal-700"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Enter Password to Upload</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((cert, idx) => (
                <CertificateSlotCard
                  key={cert.id}
                  cert={cert}
                  index={idx}
                  dark={dark}
                  isAdmin={isOwner}
                  onOpenViewer={(c: any, fIdx: number) =>
                    setViewer({ cert: c, fileIndex: fIdx, zoom: 1 })
                  }
                  onUploadFiles={handleUploadCertFiles}
                  onRemoveFile={handleRemoveCertFile}
                  onEditSlot={(c: any) => setEditingCert({ ...c })}
                  onDeleteSlot={handleDeleteCertSlot}
                />
              ))}
            </div>
          </div>
        )}

        {page === 'contact' && (
          <div className="animate-fade-up grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <Glass3DCard dark={dark} className="p-6">
                <h1 className="text-2xl font-black">Get in Touch</h1>
                <p className="mt-2 text-sm text-slate-500">
                  Interested in learning opportunities, data analytics, software development, and collaborative projects.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-teal-600" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-teal-600" />
                    <span>{profile.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-teal-600" />
                    <span>{profile.location}</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {profile.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {profile.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              </Glass3DCard>
            </div>

            <div className="lg:col-span-7">
              <Glass3DCard dark={dark} className="p-6 sm:p-8">
                <h2 className="text-xl font-extrabold">Send a Message</h2>
                <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Subject"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none"
                  />
                  <textarea
                    rows={4}
                    placeholder="Your Message..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none"
                  />
                  {contactFeedback && (
                    <p
                      className={`text-xs font-bold ${
                        contactFeedback.ok ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {contactFeedback.text}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-md"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </button>
                </form>
              </Glass3DCard>
            </div>
          </div>
        )}
      </main>

      <footer
        className={`border-t backdrop-blur-xl ${
          dark ? 'border-slate-800 bg-slate-950/80 text-slate-400' : 'border-white/80 bg-white/75 text-slate-600'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs sm:flex-row sm:px-6">
          <p className="font-semibold">
            {profile.name} • {profile.brand} — {profile.brandTagline}
          </p>
          <p>{profile.email}</p>
        </div>
      </footer>

      {projectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-white bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-teal-600">{projectModal.category}</span>
                <h3 className="mt-1 text-xl font-extrabold">{projectModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setProjectModal(null)}
                className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600">{projectModal.shortDescription}</p>
            {projectModal.collaborators?.length > 0 && (
              <p className="mt-2 text-xs font-semibold text-teal-700">
                Collaborative project by {projectModal.collaborators.join(' & ')}
              </p>
            )}
            <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
              {projectModal.features.map((f: string, i: number) => (
                <li key={i}>• {f}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {projectModal.liveUrl && (
                <a
                  href={projectModal.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
                >
                  <span>Open Live App</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {projectModal.githubUrl && (
                <a
                  href={projectModal.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {viewer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 text-white shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-extrabold">{viewer.cert.title}</h3>
                <p className="text-xs text-slate-400">
                  {viewer.cert.files[viewer.fileIndex]?.name || 'Document'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {viewer.cert.files[viewer.fileIndex]?.kind === 'image' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setViewer((v: any) => ({ ...v, zoom: Math.max(0.5, v.zoom - 0.25) }))
                      }
                      className="rounded-lg bg-slate-800 p-1.5 hover:bg-slate-700"
                    >
                      <ZoomOut className="h-4 w-4" />
                    </button>
                    <span className="text-xs font-mono">{Math.round(viewer.zoom * 100)}%</span>
                    <button
                      type="button"
                      onClick={() =>
                        setViewer((v: any) => ({ ...v, zoom: Math.min(2.5, v.zoom + 0.25) }))
                      }
                      className="rounded-lg bg-slate-800 p-1.5 hover:bg-slate-700"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>
                  </>
                )}
                {viewer.cert.files[viewer.fileIndex] && (
                  <a
                    href={viewer.cert.files[viewer.fileIndex].dataUrl}
                    download={viewer.cert.files[viewer.fileIndex].name}
                    className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-bold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setViewer(null)}
                  className="rounded-lg bg-slate-800 p-1.5 hover:bg-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-slate-950 p-4 flex items-center justify-center">
              {viewer.cert.files[viewer.fileIndex]?.kind === 'image' ? (
                <img
                  src={viewer.cert.files[viewer.fileIndex].dataUrl}
                  alt={viewer.cert.title}
                  style={{ transform: `scale(${viewer.zoom})` }}
                  className="max-h-[72vh] object-contain transition-transform"
                />
              ) : (
                <iframe
                  src={viewer.cert.files[viewer.fileIndex]?.dataUrl}
                  title={viewer.cert.title}
                  className="h-[72vh] w-full rounded-xl border-0 bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {editingCert && isOwner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-white bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Edit Certificate Slot</h3>
              <button
                type="button"
                onClick={() => setEditingCert(null)}
                className="rounded-lg bg-slate-100 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <input
                type="text"
                value={editingCert.title}
                onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                placeholder="Certificate Title"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={editingCert.issuer}
                onChange={(e) => setEditingCert({ ...editingCert, issuer: e.target.value })}
                placeholder="Issuer"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={editingCert.date}
                onChange={(e) => setEditingCert({ ...editingCert, date: e.target.value })}
                placeholder="Date"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={editingCert.credentialId || ''}
                onChange={(e) => setEditingCert({ ...editingCert, credentialId: e.target.value })}
                placeholder="Credential ID"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingCert(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const nextCerts = certificates.map((c) =>
                    c.id === editingCert.id ? editingCert : c
                  );
                  setCertificates(nextCerts);
                  setEditingCert(null);
                  await syncPortfolioStateToCloud(nextCerts, resumePdf);
                  notify('Certificate slot updated.');
                }}
                className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-white bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-teal-600" />
                <h3 className="text-lg font-extrabold">Owner Password Login</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="rounded-lg bg-slate-100 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePasswordLogin} className="mt-4 space-y-4">
              <p className="text-xs text-slate-500">
                Enter your owner password to unlock uploads and editing.
              </p>
              <input
                type="password"
                required
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none"
              />
              {authError && <p className="text-xs font-bold text-rose-600">{authError}</p>}
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-teal-700 to-emerald-600 py-2.5 text-xs font-bold text-white shadow-md"
              >
                Enter Studio
              </button>
            </form>
          </div>
        </div>
      )}

      {showOwnerDashboard && isOwner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-extrabold">Puja's Portfolio Studio</h3>
                <p className="text-xs text-slate-500">
                  Manage resume PDF, certificate documents, and visitor messages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowOwnerDashboard(false)}
                className="rounded-xl bg-slate-100 p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { id: 'certs', label: 'Certificates' },
                { id: 'resume', label: 'Resume PDF' },
                { id: 'messages', label: `Messages (${messages.length})` }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setOwnerTab(t.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                    ownerTab === t.id ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {ownerTab === 'certs' && (
              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={handleAddCertSlot}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>New Certificate Slot</span>
                </button>
                {certificates.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold">{c.title}</p>
                      <p className="text-slate-500">
                        {c.issuer} • {(c.files || []).length} file(s)
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="cursor-pointer rounded-lg bg-teal-50 px-2.5 py-1.5 font-bold text-teal-700">
                        Upload
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.webp,.pdf,image/*,application/pdf"
                          multiple
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files?.length) {
                              handleUploadCertFiles(c.id, Array.from(e.target.files));
                              e.target.value = '';
                            }
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setEditingCert({ ...c })}
                        className="rounded-lg bg-slate-100 p-1.5"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {ownerTab === 'resume' && (
              <div className="mt-5 space-y-4">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white">
                  <Upload className="h-4 w-4" />
                  <span>{resumePdf ? 'Replace Resume PDF' : 'Upload Resume PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleResumeUpload(e.target.files[0]);
                        e.target.value = '';
                      }
                    }}
                  />
                </label>
                {resumePdf && (
                  <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs">
                    <span className="font-bold text-emerald-900">{resumePdf.name}</span>
                    <a
                      href={resumePdf.dataUrl}
                      download={resumePdf.name}
                      className="font-bold text-emerald-700 underline"
                    >
                      Download
                    </a>
                  </div>
                )}
              </div>
            )}

            {ownerTab === 'messages' && (
              <div className="mt-5 space-y-3">
                {messages.length === 0 ? (
                  <p className="text-xs text-slate-500">No messages submitted yet.</p>
                ) : (
                  messages.map((m) => (
                    <div key={m.id} className="rounded-2xl border border-slate-200 p-3 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span>
                          {m.name} ({m.email})
                        </span>
                        <span className="text-slate-400">{m.sentAt}</span>
                      </div>
                      {m.subject && <p className="mt-1 font-semibold text-teal-700">{m.subject}</p>}
                      <p className="mt-1 text-slate-600">{m.message}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
