import FadeIn from './FadeIn';
import FlagshipProjectCard from './FlagshipProjectCard';
import ProjectCard from './ProjectCard';
import { projects, initiative } from '../../lib/projectsData';
import { Globe } from 'lucide-react';

const FLAGSHIP_IDS = new Set([
  'accessibility-gap-analyzer',
  'code-rag',
  'saathi',
  'intelligent-document-summarisation',
]);

export default function ProjectsSection() {
  const flagshipProjects = projects.filter((p) => FLAGSHIP_IDS.has(p.id));
  const archiveProjects = projects.filter((p) => !FLAGSHIP_IDS.has(p.id));

  return (
    <>
      {/* ── Featured Work ── */}
      <section id="projects" className="relative bg-black py-20 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:pl-32">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-white/30" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-muted">Featured Work</span>
            </div>
            <h2
              className="font-heading italic font-light text-white mb-10 md:mb-16"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Projects <span className="text-white/25">/</span>
            </h2>
          </FadeIn>

          {/* Tier 1: Flagship Case Studies */}
          <div className="space-y-8 md:space-y-10">
            {flagshipProjects.map((project, i) => (
              <FlagshipProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          {/* Tier 2: Quieter Archive */}
          <div className="mt-20 md:mt-24 pt-12 border-t border-white/[0.08]">
            <FadeIn>
              <div className="flex items-center justify-between gap-4 mb-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                  Earlier & Community Builds
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted tabular-nums">
                  {archiveProjects.length} Archived Projects
                </span>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {archiveProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 hairline" />
      </section>

      {/* ── Initiatives & Communities ── */}
      <section id="initiatives" className="relative bg-black py-[12vh] md:py-[16vh]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:pl-32">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-white/30" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">Initiatives & Communities</span>
            </div>
            <h2
              className="font-heading italic font-light text-white mb-16 md:mb-20"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Beyond Code <span className="text-white/25">/</span>
            </h2>
          </FadeIn>

          {/* WizBo initiative card */}
          <FadeIn delay={0.1}>
            <div
              className="group relative overflow-hidden rounded-sm p-10 md:p-14 cursor-default"
              style={{
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.02)',
              }}
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.03) 0%, transparent 60%)' }}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 relative z-10">
                {/* Left */}
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <Globe className="w-4 h-4 text-white/30" strokeWidth={1.5} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                      Initiative — Not a Product
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    {initiative.logo && (
                      <div className="h-10 w-10 shrink-0 flex items-center justify-center border border-white/10 rounded-sm bg-white/[0.02] p-1.5">
                        <img
                          src={initiative.logo}
                          alt={`${initiative.name} logo`}
                          className="max-h-full max-w-full object-contain"
                          onError={(e) => e.currentTarget.style.display = 'none'}
                        />
                      </div>
                    )}
                    <h3
                      className="font-heading italic font-light text-white"
                      style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
                    >
                      {initiative.name}
                    </h3>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40 mb-8">
                    {initiative.category}
                  </p>
                  <p className="font-body text-sm text-white/60 leading-relaxed max-w-md">
                    {initiative.description}
                  </p>
                  {initiative.impact && (
                    <p className="font-body text-xs text-white/40 leading-relaxed max-w-md mt-4">
                      {initiative.impact}
                    </p>
                  )}
                  {initiative.metrics && initiative.metrics.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/[0.06] max-w-md">
                      {initiative.metrics.map((metric, idx) => (
                        <div key={idx} className="flex flex-col">
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30 mb-0.5">
                            {metric.label}
                          </span>
                          <span className="font-heading italic font-light text-white text-base animate-pulse-once">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: highlights */}
                <div className="flex flex-col justify-center">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-6">
                    {initiative.highlightsLabel || "Key Activities"}
                  </p>
                  <ul className="space-y-4">
                    {initiative.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="font-mono text-[10px] text-white/25 mt-1 shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-body text-sm text-white/65 leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom tag line */}
              <div className="absolute bottom-6 right-8">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/15">
                  Community · Education · Impact
                </span>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="absolute bottom-0 left-0 right-0 hairline" />
      </section>

      {/* Leadership & experience */}
      <section id="experience" className="relative bg-black py-[12vh] md:py-[16vh]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:pl-32">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-white/30" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">Leadership & Experience</span>
            </div>
            <h2
              className="font-heading italic font-light text-white mb-12 md:mb-16"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Beyond the build <span className="text-white/25">/</span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                role: 'Founder & Leader',
                organization: 'WizBo Initiative',
                period: 'May 2025 — Present',
                detail: 'Founded a student-led AI education initiative. Led workshops and online sessions covering AI tools, prompt engineering, LLMs and project building; trained 100+ learners.',
              },
              {
                role: 'Unit Leader',
                organization: 'National Service Scheme · VVIT',
                period: '2026 — Present',
                detail: 'Progressed from NSS volunteer to Unit Leader, coordinating volunteer activities and student participation in community service and awareness programmes.',
              },
              {
                role: 'Campus Ambassador',
                organization: 'SmartBridge',
                period: 'Nov 2026 — Present',
                detail: 'Promote student programmes and learning opportunities on campus; reached approximately 300 students through a webinar.',
              },
            ].map((item, index) => (
              <FadeIn key={item.organization} delay={index * 0.08}>
                <article className="h-full border border-white/[0.08] bg-white/[0.015] p-7 md:p-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">{item.period}</span>
                  <h3 className="font-heading italic text-white text-2xl mt-5 mb-1">{item.role}</h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mb-6">{item.organization}</p>
                  <p className="font-body text-sm text-white/60 leading-relaxed">{item.detail}</p>
                </article>
              </FadeIn>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-white/[0.07]">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 mb-6">Selected certifications & programmes</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5">
              {[
                ['L4G', 'Generative AI — Certificate of Completion'],
                ['CodeChef', 'Problem Solving, Python, Java, Git/GitHub, Deep Learning & AI (6 certificates)'],
                ['LinkedIn Learning', 'Introduction to Artificial Intelligence'],
                ['Deloitte · Forage', 'Technology Job Simulation — Coding & Development'],
                ['PromptWars × Creative Community VVITU', 'Vibe-coding hackathon — Participation'],
              ].map(([issuer, award]) => (
                <div key={issuer} className="border-l border-white/15 pl-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55 mb-1">{issuer}</p>
                  <p className="font-body text-xs text-white/40 leading-relaxed">{award}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 hairline" />
      </section>
    </>
  );
}