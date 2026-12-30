import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { projects } from '../lib/projectsData';
import FadeIn from '../components/portfolio/FadeIn';

function Tag({ children }) {
  return (
    <span
      className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary px-3 py-1.5 rounded-sm border border-white/10 bg-surface-1"
    >
      {children}
    </span>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-5 h-px bg-white/25" />
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">{children}</span>
    </div>
  );
}

function EmptyGalleryNotice({ status }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 px-6 rounded-sm border border-dashed border-white/10 bg-surface-1/50 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary">
        {status === 'In progress' ? 'In Progress — Screenshots Pending' : 'No Published Screenshots Yet'}
      </span>
      <span className="font-body text-xs text-ink-muted max-w-md">
        Visual previews will be added once verified builds or captures are ready.
      </span>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="font-mono text-sm text-ink-secondary mb-6">Project not found.</p>
          <Link to="/#projects" className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver hover:text-white transition-colors duration-200">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Top nav bar */}
      <nav aria-label="Project navigation" className="fixed top-0 left-0 right-0 z-50 bg-black/75 backdrop-blur-[20px] border-b border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <Link
            to="/#projects"
            className="flex items-center gap-2 group"
          >
            <ArrowLeft className="w-4 h-4 text-ink-secondary group-hover:text-white group-hover:-translate-x-1 transition-[color,transform] duration-200" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary group-hover:text-white transition-colors duration-200">
              Projects
            </span>
          </Link>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted truncate max-w-[55%]">
            {project.category}
          </span>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-6 md:px-10 pt-32 md:pt-36 pb-24 md:pb-32">

        {/* Breadcrumb back link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-10"
        >
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-ink-muted group-hover:text-white group-hover:-translate-x-1 transition-[color,transform] duration-200" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted group-hover:text-white transition-colors duration-200">
              Back to Featured Work
            </span>
          </Link>
        </motion.div>

        {/* Hero header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 md:mb-28"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted mb-5">
            {project.category}
          </p>
          <h1
            className="font-heading italic font-light text-white leading-[0.92] mb-6"
            style={{ fontSize: 'clamp(2.75rem, 7.5vw, 7rem)' }}
          >
            {project.name}
          </h1>
          {project.microDescription && (
            <p className="font-body text-base md:text-lg text-ink-secondary max-w-2xl mb-8 leading-relaxed">
              {project.microDescription}
            </p>
          )}
          <div className="flex items-center gap-3 flex-wrap">
            <Tag>{project.status}</Tag>
            {project.technologies.slice(0, 4).map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
          {project.status === 'In progress' && (
            <p className="mt-6 font-mono text-[11px] text-ink-muted border-l border-white/20 pl-4 max-w-2xl">
              Active build: details below reflect verified scope and planned architecture to date.
            </p>
          )}
        </motion.div>

        <div className="hairline mb-24" />

        {/* Overview + Problem — 2 col */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-24 md:mb-32">
          <FadeIn>
            <SectionLabel>Project Overview</SectionLabel>
            <p className="font-body text-base text-white/70 leading-relaxed">{project.overview}</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionLabel>Problem Solved</SectionLabel>
            <p className="font-body text-base text-white/70 leading-relaxed">{project.problem}</p>
          </FadeIn>
        </div>

        {/* Screenshots / Gallery */}
        <FadeIn>
          <SectionLabel>Screenshots / Gallery</SectionLabel>
          {project.images && project.images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-24 md:mb-32">
              {project.images.map((src, idx) => (
                <div
                  key={idx}
                  className="relative overflow-hidden rounded-sm border border-white/10 group aspect-[4/3] bg-white/[0.02]"
                >
                  <img
                    src={src}
                    alt={`${project.name} Screenshot ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="mb-24 md:mb-32">
              <EmptyGalleryNotice status={project.status} />
            </div>
          )}
        </FadeIn>

        {/* Key features */}
        <FadeIn>
          <SectionLabel>Key Features</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-24 md:mb-32">
            {project.features.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-5 px-6 py-5 rounded-sm"
                style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
              >
                <span className="font-mono text-[10px] text-white/25 mt-1 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <p className="font-body text-sm text-white/65 leading-relaxed">{f}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Technologies + Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-24 md:mb-32">
          <FadeIn>
            <SectionLabel>Technologies Used</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionLabel>Development Status</SectionLabel>
            <p
              className="font-heading italic font-light text-white"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)' }}
            >
              {project.status}
            </p>
          </FadeIn>
        </div>

        {/* Challenges + Impact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-24 md:mb-32">
          <FadeIn>
            <SectionLabel>Approach & Challenges</SectionLabel>
            <p className="font-body text-base text-white/70 leading-relaxed">{project.challenges}</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionLabel>Impact / Outcome</SectionLabel>
            <p className="font-body text-base text-white/70 leading-relaxed">{project.impact}</p>
          </FadeIn>
        </div>

        {/* Key Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <FadeIn>
            <SectionLabel>Key Metrics & Impact</SectionLabel>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-24 md:mb-32">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="px-6 py-8 rounded-sm text-center border border-white/10 bg-white/[0.02]"
                >
                  <p className="font-heading italic font-light text-white mb-2" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
                    {metric.value}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        <div className="hairline mb-16" />

        {/* Links */}
        <FadeIn>
          <SectionLabel>Links</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-10 rounded-sm group transition-colors duration-200 hover:bg-white/5 border border-white/10 bg-surface-1"
              >
                <Github className="w-4 h-4 text-ink-secondary group-hover:text-white transition-colors duration-200" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary group-hover:text-white transition-colors duration-200">
                  View Source on GitHub
                </span>
              </a>
            ) : (
              <div
                className="flex items-center justify-center gap-3 py-10 rounded-sm border border-white/[0.06] bg-surface-1/40"
              >
                <Github className="w-4 h-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Repository Private / Not Public
                </span>
              </div>
            )}

            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-10 rounded-sm group transition-colors duration-200 hover:bg-white/5 border border-white/10 bg-surface-1"
              >
                <ExternalLink className="w-4 h-4 text-ink-secondary group-hover:text-white transition-colors duration-200" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary group-hover:text-white transition-colors duration-200">
                  Visit Live Project
                </span>
              </a>
            ) : (
              <div
                className="flex items-center justify-center gap-3 py-10 rounded-sm border border-white/[0.06] bg-surface-1/40"
              >
                <ExternalLink className="w-4 h-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Live Demo Unavailable
                </span>
              </div>
            )}
          </div>
        </FadeIn>

        {/* Back link — bottom */}
        <FadeIn delay={0.1}>
          <div className="mt-24 flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 border-t border-white/[0.08]">
            <Link
              to="/#projects"
              className="flex items-center gap-3 group"
            >
              <ArrowLeft className="w-4 h-4 text-ink-secondary group-hover:text-white group-hover:-translate-x-1 transition-[color,transform] duration-200" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary group-hover:text-white transition-colors duration-200">
                Back to Projects
              </span>
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              {project.name} — {project.category}
            </span>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}