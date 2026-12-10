import React, { useEffect, useState } from 'react';
import { X, Download, ExternalLink, FileText, Mail, Github, Phone, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/downloadResume';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'pdf' | 'summary'>('pdf');
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setDownloading(true);
    setDownloadError(null);
    try {
      await downloadResumePdf();
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : 'Unable to download PDF.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl my-6 bg-[#0B0F19] border border-white/15 rounded-2xl shadow-2xl overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#0f1422] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>Resume PDF Preview</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400 normal-case">{PORTFOLIO_DATA.profile.resumeFileName}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">{PORTFOLIO_DATA.profile.name}</h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* View Mode Switcher */}
            <div className="flex items-center gap-1 p-1 bg-[#070A12] border border-white/10 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                PDF Document
              </button>
              <button
                type="button"
                onClick={() => setViewMode('summary')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'summary'
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ATS Text View
              </button>
            </div>

            <a
              href={PORTFOLIO_DATA.profile.resumeUrl}
              download={PORTFOLIO_DATA.profile.resumeFileName}
              onClick={handleDownload}
              className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#4b8eff] hover:to-[#3572f0] rounded-lg transition-all flex items-center gap-1.5 shadow-sm shadow-[#3B82F6]/30 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? 'Downloading...' : 'Download Resume'}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors cursor-pointer"
              aria-label="Close resume preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {downloadError && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
            {downloadError}
          </div>
        )}

        {/* Modal Body */}
        {viewMode === 'pdf' ? (
          <div className="p-4 sm:p-6 bg-[#070A12]">
            <object
              data={`${PORTFOLIO_DATA.profile.resumeUrl}#view=FitH`}
              type="application/pdf"
              className="w-full h-[70vh] rounded-xl border border-white/10 bg-white"
              aria-label="Monisha B S Resume PDF"
            >
              <iframe
                src={`${PORTFOLIO_DATA.profile.resumeUrl}#toolbar=1&navpanes=0&view=FitH`}
                title="Monisha B S Resume PDF"
                className="w-full h-[70vh] rounded-xl border border-white/10 bg-white"
              />
            </object>
          </div>
        ) : (
          <div className="p-6 sm:p-8 space-y-6 max-h-[72vh] overflow-y-auto text-slate-300 text-xs sm:text-sm leading-relaxed">
            {/* Header Block */}
            <div className="pb-4 border-b border-white/[0.08] space-y-1.5">
              <div className="text-lg sm:text-xl font-bold text-white">MONISHA B S</div>
              <div className="text-xs sm:text-sm font-medium text-[#93C5FD]">
                AI &amp; Machine Learning Engineering Student | REVA University
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono pt-1">
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.profile.email}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 8904120472</span>
                </span>
                <a
                  href={PORTFOLIO_DATA.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>github.com/monishashivanna153-dev</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Bengaluru, Karnataka, India</span>
                </span>
              </div>
            </div>

            {/* Career Objective */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                Career Objective
              </h4>
              <p className="text-xs sm:text-sm text-slate-300">
                Motivated B.Tech Artificial Intelligence &amp; Machine Learning student at REVA University with a strong foundation in C, Python, SQL, and web development. Passionate about building intelligent, scalable, and ethical software systems that solve real-world problems through data and algorithmic reasoning.
              </p>
            </div>

            {/* Education */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                Education
              </h4>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm text-white font-semibold">
                  Bachelor of Technology (B.Tech) in Artificial Intelligence and Machine Learning
                </span>
                <span className="text-xs font-mono text-[#06B6D4]">2025 - 2029 (Expected)</span>
              </div>
              <div className="text-xs text-slate-400">
                REVA University, Bengaluru | Current Semester: 3rd Semester
              </div>
              <p className="text-xs text-slate-300">
                Coursework: Python Programming, C Programming, SQL, Data Structures, Discrete Mathematics, introductory Machine Learning, and Computer Systems.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                Technical Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[#070A12] border border-white/[0.06]">
                  <span className="text-white font-semibold">Programming Languages:</span>{' '}
                  <span className="text-slate-300">C, Python, JavaScript</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#070A12] border border-white/[0.06]">
                  <span className="text-white font-semibold">Web Technologies:</span>{' '}
                  <span className="text-slate-300">HTML5, CSS3, Responsive UI Design</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#070A12] border border-white/[0.06]">
                  <span className="text-white font-semibold">Databases &amp; Tools:</span>{' '}
                  <span className="text-slate-300">SQL, MySQL, GitHub</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#070A12] border border-white/[0.06]">
                  <span className="text-white font-semibold">Core Areas:</span>{' '}
                  <span className="text-slate-300">Data Structures &amp; Algorithms, AI &amp; Machine Learning Foundations</span>
                </div>
              </div>
            </div>

            {/* Academic & Technical Projects */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                Academic &amp; Technical Projects
              </h4>

              <div className="p-4 rounded-xl bg-[#070A12] border border-white/[0.06] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-white text-sm">1. IPL Ticket Booking System</div>
                  <span className="text-[11px] font-mono text-[#06B6D4]">HTML, CSS, JavaScript, MySQL</span>
                </div>
                <p className="text-xs text-slate-300">
                  Interactive match ticket reservation flow with stadium tier selection, seat availability checks, dynamic pricing calculation, and structured booking confirmation records.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#070A12] border border-white/[0.06] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-white text-sm">2. Library Management System</div>
                  <span className="text-[11px] font-mono text-[#06B6D4]">C / Python, SQL, MySQL</span>
                </div>
                <p className="text-xs text-slate-300">
                  Database-backed catalog and circulation system supporting book indexing, member records, issue/return workflows, due-date tracking, and fast SQL search queries.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#070A12] border border-white/[0.06] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-white text-sm">3. SatQuery AI</div>
                  <span className="text-[11px] font-mono text-[#06B6D4]">Python, AI/ML, SQL, NLP</span>
                </div>
                <p className="text-xs text-slate-300">
                  AI-assisted natural language query interface designed to translate user prompts into structured queries and readable analytical summaries for satellite and geospatial data.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#070A12] border border-[#3B82F6]/30 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-white text-sm">
                    4. SpaceSlot (Web Development Project)
                  </div>
                  <span className="text-[11px] font-mono text-[#06B6D4]">
                    React, TypeScript, Tailwind CSS, Express, Supabase
                  </span>
                </div>
                <div className="text-xs font-mono text-[#93C5FD]">
                  Live Project:{' '}
                  <a
                    href="https://spaceslot.onrender.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-white inline-flex items-center gap-1"
                  >
                    https://spaceslot.onrender.com/
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
                  <li>
                    Full-stack university classroom, lab, and seminar hall availability finder for SVB &amp; SMVB blocks with Student, Faculty, and OTP-verified Admin portals, Smart Room Finder, and conflict audit.
                  </li>
                  <li>
                    Engineered PDF/CSV/JSON timetable parsing, Weekly/Daily/Monthly schedule views, Campus Analytics metrics, and CSV / RFC 5545 .ics calendar exports backed by PostgreSQL.
                  </li>
                </ul>
              </div>
            </div>

            {/* Currently Learning */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                Currently Learning
              </h4>
              <p className="text-xs text-slate-300">
                Python Programming | C Programming | SQL | Data Structures &amp; Algorithms | AI &amp; Machine Learning
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-6 py-4 bg-[#0B0F19] border-t border-white/[0.08] flex items-center justify-between flex-wrap gap-3">
          <span className="text-xs text-slate-400 font-mono">
            File: {PORTFOLIO_DATA.profile.resumeFileName}
          </span>
          <div className="flex items-center gap-3">
            <a
              href={PORTFOLIO_DATA.profile.resumeUrl}
              download={PORTFOLIO_DATA.profile.resumeFileName}
              onClick={handleDownload}
              className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#4b8eff] hover:to-[#3572f0] rounded-lg transition-all flex items-center gap-1.5 shadow-sm shadow-[#3B82F6]/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? 'Downloading...' : 'Download Resume (PDF)'}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
