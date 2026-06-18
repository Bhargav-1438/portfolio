import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function ProjectCard({ project, index }) {
  const navigate = useNavigate();
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer flex flex-col items-center text-center py-12 px-6 rounded-sm transition-all duration-500 hover:bg-white/[0.01]"
      onClick={() => navigate(`/projects/${project.id}`)}
    >
      {/* Logo centerpiece with generous whitespace */}
      <div className="h-28 w-full flex items-center justify-center mb-6 relative select-none">
        {project.logo && !logoError ? (
          <motion.img
            src={project.logo}
            alt={`${project.name} logo`}
            className="max-h-16 max-w-[80%] object-contain"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onError={() => setLogoError(true)}
          />
        ) : (
          // Typography fallback for logo
          <motion.span
            className="font-heading italic font-light text-white/40 tracking-wider"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            {project.shortName || project.name[0]}
          </motion.span>
        )}
      </div>

      {/* Project name & category */}
      <div className="space-y-1.5 flex flex-col items-center">
        <h3 
          className="font-heading italic font-light text-white/80 group-hover:text-white transition-colors duration-300 leading-none flex items-center gap-1.5"
          style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2rem)' }}
        >
          {project.name}
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-0 group-hover:translate-x-0.5 text-white/50 inline-block font-body text-xs">
            →
          </span>
        </h3>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30">
          {project.category}
        </p>
      </div>
    </motion.div>
  );
}