import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';

function FlagshipVisual({ project }) {
  if (project.id === 'accessibility-gap-analyzer' && project.images?.length > 0) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-surface-1">
        <img
          src={project.images[0]}
          alt={`${project.name} dashboard preview`}
          className="w-full h-full object-cover object-left-top grayscale-[25%] contrast-105 group-hover:grayscale-0 group-hover:scale-[1.02] transition-[filter,transform] duration-500"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
            OSMnx · NetworkX · P-Median
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
            50 Cities
          </span>
        </div>
      </div>
    );
  }

  if (project.id === 'code-rag') {
    const stages = [
      { step: '01', label: 'AST Chunking', detail: 'Tree-sitter + deterministic split' },
      { step: '02', label: 'Vector Index', detail: 'BAAI/bge-small-en-v1.5 · ChromaDB' },
      { step: '03', label: 'Rerank & Cite', detail: 'bge-reranker-base · POST /query' },
    ];
    return (
      <div className="relative aspect-[16/10] w-full border border-white/10 bg-surface-1 p-5 md:p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            Conceptual Pipeline
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
            Local CPU · FastAPI
          </span>
        </div>
        <div className="space-y-3 my-auto py-3">
          {stages.map((s) => (
            <div
              key={s.step}
              className="flex items-center justify-between gap-4 border border-white/[0.06] bg-surface-2/80 px-3.5 py-2.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[10px] text-ink-muted shrink-0">{s.step}</span>
                <span className="font-body text-xs font-medium text-ink-primary truncate">{s.label}</span>
              </div>
              <span className="font-mono text-[10px] text-ink-secondary truncate">{s.detail}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
          <span className="font-mono text-[10px] text-ink-muted">Output: Grounded Answer + Source Citations</span>
        </div>
      </div>
    );
  }

  if (project.id === 'saathi') {
    const modules = [
      { name: 'Academic Planner', role: 'Tasks & Deadlines' },
      { name: 'Overload Mode', role: 'Guided Triage' },
      { name: 'Calm Center', role: 'Grounding Flows' },
      { name: 'Support Drafter', role: 'Trusted Outreach' },
    ];
    return (
      <div className="relative aspect-[16/10] w-full border border-white/10 bg-surface-1 p-5 md:p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            Conceptual Architecture
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
            Local-First Hybrid
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 my-auto py-3">
          {modules.map((m) => (
            <div
              key={m.name}
              className="border border-white/[0.06] bg-surface-2/70 p-3 flex flex-col gap-1"
            >
              <span className="font-body text-xs font-medium text-ink-primary">{m.name}</span>
              <span className="font-mono text-[10px] text-ink-muted">{m.role}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
          <span className="font-mono text-[10px] text-ink-muted">Core Local Engine · Optional Gemini Assist</span>
        </div>
      </div>
    );
  }

  // PRJ-005: Intelligent Document Summarisation
  const layers = [
    { layer: 'Frontend', tech: 'React' },
    { layer: 'API Gateway', tech: 'GraphQL' },
    { layer: 'AI / ML Service', tech: 'Python · gRPC' },
    { layer: 'Persistence', tech: 'PostgreSQL' },
  ];
  return (
    <div className="relative aspect-[16/10] w-full border border-white/10 bg-surface-1 p-5 md:p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
          Planned System Topology
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
          PRJ-005 · In Progress
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 my-auto py-3">
        {layers.map((item, idx) => (
          <div
            key={item.layer}
            className="border border-dashed border-white/[0.1] bg-surface-2/50 p-3 flex flex-col gap-1"
          >
            <span className="font-mono text-[10px] text-ink-muted">
              L{idx + 1} · {item.layer}
            </span>
            <span className="font-body text-xs font-medium text-ink-primary">{item.tech}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
        <span className="font-mono text-[10px] text-ink-muted">Proposed Service Boundaries · DEZINET / CIKSHA</span>
      </div>
    </div>
  );
}

export default function FlagshipProjectCard({ project, index }) {
  const isReversed = index % 2 === 1;

  return (
    <FadeIn delay={index * 0.06}>
      <Link
        to={`/projects/${project.id}`}
        className="group block border border-white/[0.08] bg-surface-1/60 hover:bg-surface-1 hover:border-white/25 transition-colors duration-300 p-6 md:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
            <FlagshipVisual project={project} />
          </div>

          <div className={`lg:col-span-5 space-y-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted tabular-nums">
                {String(index + 1).padStart(2, '0')} · {project.category}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver border border-white/15 px-2.5 py-0.5">
                {project.status}
              </span>
            </div>

            <div>
              <h3
                className="font-heading italic font-light text-ink-primary group-hover:text-white transition-colors duration-200 leading-[1.05]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}
              >
                {project.name}
              </h3>
              <p className="font-body text-sm text-ink-secondary mt-3 leading-relaxed">
                {project.microDescription}
              </p>
            </div>

            <p className="font-body text-xs text-ink-secondary/90 leading-relaxed line-clamp-3">
              {project.overview}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary border border-white/[0.08] bg-surface-2/60 px-2.5 py-1"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-silver group-hover:text-white transition-colors duration-200">
              <span>Inspect Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
            </div>
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}
