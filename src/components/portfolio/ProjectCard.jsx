import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index, featured = false }) {
  const navigate = useNavigate();
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer flex flex-col"
      onClick={() => navigate(`/projects/${project.id}`)}
    >
      {/* Visual block */}
      <motion.div
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden w-full mb-5 rounded-sm"
        style={{
          aspectRatio: featured ? '4/3' : '1/1',
          backgroundColor: project.bg,
          border: featured
            ? '1px solid rgba(255,255,255,0.12)'
            : '1px solid rgba(255,255,255,0.06)',
          boxShadow: featured
            ? '0 0 0 1px rgba(255,255,255,0.06), 0 8px 40px rgba(0,0,0,0.6)'
            : '0 0 0 1px rgba(255,255,255,0.03)',
        }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
          style={{ boxShadow: 'inset 0 0 60px rgba(255,255,255,0.04)' }}
        />

        {/* Project content inside block */}
        <div className="w-full h-full flex flex-col items-center justify-center p-6">
          {project.logo && !logoError ? (
            <div className="flex flex-col items-center justify-center gap-4 w-full">
              {/* Logo centerpiece */}
              <div className="h-16 w-full flex items-center justify-center">
                <img
                  src={project.logo}
                  alt={`${project.name} logo`}
                  className="max-h-full max-w-[60%] object-contain"
                  onError={() => setLogoError(true)}
                />
              </div>
              {/* Text metadata */}
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className="font-heading italic font-light text-center transition-transform duration-500 group-hover:scale-105 leading-tight"
                  style={{
                    fontSize: featured ? 'clamp(1.2rem, 2.5vw, 2.2rem)' : 'clamp(0.95rem, 1.8vw, 1.4rem)',
                    color: 'rgba(255,255,255,0.85)',
                  }}
                >
                  {project.name}
                </span>
                {project.microDescription && (
                  <span
                    className="font-mono uppercase tracking-[0.12em] text-center leading-snug"
                    style={{
                      fontSize: featured ? '9px' : '8px',
                      color: 'rgba(255,255,255,0.35)',
                    }}
                  >
                    {project.microDescription}
                  </span>
                )}
              </div>
            </div>
          ) : (
            // Typography-only fallback layout (original)
            <div className="flex flex-col items-center gap-2">
              <span
                className="font-heading italic font-light text-center transition-transform duration-500 group-hover:scale-105 leading-tight"
                style={{
                  fontSize: featured ? 'clamp(1.4rem, 3vw, 2.6rem)' : 'clamp(1rem, 2vw, 1.6rem)',
                  color: 'rgba(255,255,255,0.80)',
                }}
              >
                {project.name}
              </span>
              {project.microDescription && (
                <span
                  className="font-mono uppercase tracking-[0.12em] text-center leading-snug"
                  style={{
                    fontSize: featured ? '10px' : '9px',
                    color: 'rgba(255,255,255,0.28)',
                  }}
                >
                  {project.microDescription}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Featured badge */}
        {featured && (
          <div className="absolute top-4 left-4">
            <span
              className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30 px-2 py-1"
              style={{ border: '1px solid rgba(255,255,255,0.1)' }}
            >
              Featured
            </span>
          </div>
        )}
      </motion.div>

      {/* Category */}
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30 mb-4 leading-snug">
        {project.category}
      </p>

      {/* Explore link */}
      <button
        className="flex items-center gap-2 self-start group/btn mt-auto"
        onClick={(e) => { e.stopPropagation(); navigate(`/projects/${project.id}`); }}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35 group-hover/btn:text-white transition-colors duration-300">
          Explore
        </span>
        <ArrowUpRight className="w-3 h-3 text-white/25 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-300" />
      </button>
    </motion.div>
  );
}