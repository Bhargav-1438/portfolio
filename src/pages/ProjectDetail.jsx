import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, Globe } from 'lucide-react';
import { projects } from '../lib/projectsData';
import FadeIn from '../components/portfolio/FadeIn';

function Tag({ children }) {
  return (
    <span
      className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 px-3 py-1.5 rounded-sm"
      style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}
    >
      {children}
    </span>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-5 h-px bg-white/25" />
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">{children}</span>
    </div>
  );
}

function PlaceholderBox({ label, IconComponent }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-14 rounded-sm cursor-pointer group"
      style={{ border: '1px dashed rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.015)' }}
    >
      {IconComponent && <IconComponent className="w-5 h-5 text-white/20 group-hover:text-white/40 transition-colors duration-300" strokeWidth={1.5} />}
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/25 group-hover:text-white/40 transition-colors duration-300">
        {label}
      </span>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="font-mono text-sm text-white/40 mb-6">Project not found.</p>
          <button onClick={() => navigate('/')} className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors duration-300">
            ← Back to portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Top nav bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-[20px] border-b border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 group"
          >
            <ArrowLeft className="w-4 h-4 text-white/40 group-hover:text-white transition-colors duration-300 group-hover:-translate-x-1 transition-transform" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 group-hover:text-white transition-colors duration-300">
              Portfolio
            </span>
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/25">
            {project.category}
          </span>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pt-36 pb-32">

        {/* Breadcrumb back link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <button
            onClick={() => navigate('/#projects')}
            className="flex items-center gap-2 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-white/25 group-hover:text-white/70 group-hover:-translate-x-1 transition-all duration-300" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/25 group-hover:text-white/70 transition-colors duration-300">
              Back to Featured Work
            </span>
          </button>
        </motion.div>

        {/* Hero header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24 md:mb-32"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/30 mb-6">
            {project.category}
          </p>
          <h1
            className="font-heading italic font-light text-white leading-[0.9] mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}
          >
            {project.name}
          </h1>
          <div className="flex items-center gap-4 flex-wrap">
            <Tag>{project.status}</Tag>
            {project.technologies.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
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
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="mb-24 md:mb-32">
              <PlaceholderBox label="Screenshots Gallery Coming Soon" IconComponent={null} />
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
            <SectionLabel>Challenges Faced</SectionLabel>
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
                className="flex items-center justify-center gap-3 py-10 rounded-sm group transition-all duration-300 hover:bg-white/5 border border-white/10 bg-white/[0.02]"
              >
                <Github className="w-4 h-4 text-white/50 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 group-hover:text-white transition-colors duration-300">
                  View Source on GitHub
                </span>
              </a>
            ) : (
              <div
                className="flex items-center justify-center gap-3 py-10 rounded-sm border border-white/5 bg-white/[0.01] opacity-50 cursor-not-allowed"
              >
                <Github className="w-4 h-4 text-white/20" strokeWidth={1.5} />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/20">
                  GitHub Code — Coming Soon
                </span>
              </div>
            )}

            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-10 rounded-sm group transition-all duration-300 hover:bg-white/5 border border-white/10 bg-white/[0.02]"
              >
                <ExternalLink className="w-4 h-4 text-white/50 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 group-hover:text-white transition-colors duration-300">
                  Visit Live Project
                </span>
              </a>
            ) : (
              <div
                className="flex items-center justify-center gap-3 py-10 rounded-sm border border-white/5 bg-white/[0.01] opacity-50 cursor-not-allowed"
              >
                <ExternalLink className="w-4 h-4 text-white/20" strokeWidth={1.5} />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/20">
                  Live Demo — Coming Soon
                </span>
              </div>
            )}
          </div>
        </FadeIn>

        {/* Back link — bottom */}
        <FadeIn delay={0.1}>
          <div className="mt-24 flex flex-col sm:flex-row items-center justify-between gap-6 pt-12"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-3 group"
            >
              <ArrowLeft className="w-4 h-4 text-white/30 group-hover:text-white group-hover:-translate-x-1 transition-all duration-300" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/30 group-hover:text-white transition-colors duration-300">
                ← Back to Portfolio
              </span>
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/15">
              {project.name} — {project.category}
            </span>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}