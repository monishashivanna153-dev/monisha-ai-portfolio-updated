import React, { useState } from 'react';
import {
  ArrowRight,
  Github,
  ExternalLink,
  Code,
  Database,
  Cpu,
  Terminal,
  Building2,
  CheckCircle2
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { SpaceSlotPreview } from './SpaceSlotPreview';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = PORTFOLIO_DATA.projects.filter((p) => p.featured);
  const standardProjects = PORTFOLIO_DATA.projects.filter((p) => !p.featured);

  const getProjectIcon = (id: string) => {
    switch (id) {
      case 'spaceslot':
        return <Building2 className="w-5 h-5 text-[#3B82F6]" />;
      case 'ipl-ticket-booking':
        return <Terminal className="w-5 h-5 text-[#3B82F6]" />;
      case 'library-management':
        return <Database className="w-5 h-5 text-[#06B6D4]" />;
      case 'satquery-ai':
        return <Cpu className="w-5 h-5 text-[#8B5CF6]" />;
      default:
        return <Code className="w-5 h-5 text-[#3B82F6]" />;
    }
  };

  return (
    <section id="projects" className="py-24 relative border-t border-white/[0.06] bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3B82F6] mb-3">
              <span>Selected Works</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400 normal-case font-normal">Personal Projects &amp; Technical Prototypes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Projects built with engineering discipline.
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Full-stack web applications and engineering prototypes demonstrating real-time space availability, concurrency handling, relational database integrity, and exploratory AI/ML pipelines.
            </p>
          </div>

          <a
            href={PORTFOLIO_DATA.profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors py-2 px-4 rounded-lg bg-white/[0.03] border border-white/10 hover:border-[#3B82F6]/40 shrink-0"
          >
            <Github className="w-4 h-4 text-slate-400" />
            <span>Browse GitHub Repositories</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </a>
        </div>

        {/* Featured Web Development Project Showcase (SpaceSlot) */}
        {featuredProjects.map((proj) => (
          <div
            key={proj.id}
            className="glass-card rounded-2xl p-6 sm:p-8 border border-white/[0.1] hover:border-[#3B82F6]/45 transition-all duration-300 mb-10 group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Project Details */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
                      <span>Featured</span>
                      <span className="text-slate-600">·</span>
                      <span>{proj.category}</span>
                    </div>
                    <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                      {getProjectIcon(proj.id)}
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#93C5FD] transition-colors leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#06B6D4] font-medium mt-1">
                    {proj.subtitle}
                  </p>
                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                {/* Key Features */}
                <div className="space-y-2 pt-2">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Key Features
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    {proj.features.slice(0, 4).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Technologies Used
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300 font-mono">
                    {proj.techStack.map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        <span className="text-[#93C5FD]">{tech}</span>
                        {tIdx < proj.techStack.length - 1 && <span className="text-slate-600">·</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#4b8eff] hover:to-[#3572f0] rounded-lg shadow-md shadow-[#3B82F6]/30 transition-all duration-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#3B82F6]/40 rounded-lg transition-all duration-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <span>View Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg text-slate-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 transition-colors"
                      title="View repository on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: SpaceSlot Visual Preview */}
              <div className="lg:col-span-5">
                <SpaceSlotPreview />
              </div>
            </div>
          </div>
        ))}

        {/* Existing 3-Column Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {standardProjects.map((proj, idx) => (
            <div
              key={proj.id}
              className="glass-card rounded-2xl p-7 border border-white/[0.08] hover:border-[#3B82F6]/40 flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                {/* Header & Kicker */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
                    <span>0{idx + 1}</span>
                    <span className="text-slate-600">·</span>
                    <span>{proj.category}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                    {getProjectIcon(proj.id)}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-bold text-white group-hover:text-[#93C5FD] transition-colors leading-snug">
                  {proj.title}
                </h3>
                <p className="text-xs text-[#06B6D4] font-medium mt-1">
                  {proj.subtitle}
                </p>

                {/* Description */}
                <p className="mt-4 text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {proj.description}
                </p>

                {/* Tech Stack: Unboxed text with separators */}
                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Technologies
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300 font-mono">
                    {proj.techStack.map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        <span className="text-[#93C5FD]">{tech}</span>
                        {tIdx < proj.techStack.length - 1 && <span className="text-slate-600">·</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="text-xs font-semibold text-[#3B82F6] hover:text-[#93C5FD] transition-colors flex items-center gap-1.5 group-hover:translate-x-0.5 duration-200"
                >
                  <span>View Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg text-slate-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 transition-colors"
                    title="View repository on GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deep-dive Project Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
