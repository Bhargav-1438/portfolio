import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';

export default function ProjectCard({ project, index }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <FadeIn delay={index * 0.05}>
      <Link
        to={`/projects/${project.id}`}
        className="group h-full flex flex-col justify-between border border-white/[0.07] bg-surface-1/40 hover:bg-surface-1 hover:border-white/20 transition-colors duration-300 p-6"
      >
        <div>
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="h-10 w-10 flex items-center justify-center border border-white/10 bg-surface-2/60 p-1.5 shrink-0">
              {project.logo && !logoError ? (
                <img
                  src={project.logo}
                  alt=""
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="font-heading italic text-sm text-ink-secondary">
                  {project.shortName || project.name[0]}
                </span>
              )}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {project.status}
            </span>
          </div>

          <h4 className="font-heading italic font-light text-ink-primary group-hover:text-white transition-colors duration-200 text-2xl leading-tight mb-2">
            {project.name}
          </h4>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-3">
            {project.category}
          </p>
          <p className="font-body text-xs text-ink-secondary leading-relaxed">
            {project.microDescription}
          </p>
        </div>

        <div className="flex items-center justify-between pt-5 mt-6 border-t border-white/[0.06]">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {project.technologies.slice(0, 3).join(' · ')}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform] duration-200 shrink-0" aria-hidden="true" />
        </div>
      </Link>
    </FadeIn>
  );
}
