import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import GitHubIcon from './GitHubIcon';

const ACCENT_STYLES = {
  emerald: {
    hoverBorder:
      'hover:border-emerald-400/40 hover:shadow-[0_20px_50px_-15px_rgba(16,185,129,0.32),inset_0_1px_0_0_rgba(255,255,255,0.08)]',
    topLine: 'group-hover:via-emerald-400/60',
    glowOrb: 'bg-emerald-500/[0.06] group-hover:bg-emerald-400/[0.14]',
    categoryText: 'text-emerald-400',
    titleHover: 'group-hover:text-emerald-300',
    pillHover: 'group-hover:border-emerald-400/20',
  },
  cyan: {
    hoverBorder:
      'hover:border-cyan-400/40 hover:shadow-[0_20px_50px_-15px_rgba(6,182,212,0.32),inset_0_1px_0_0_rgba(255,255,255,0.08)]',
    topLine: 'group-hover:via-cyan-400/60',
    glowOrb: 'bg-cyan-500/[0.06] group-hover:bg-cyan-400/[0.14]',
    categoryText: 'text-cyan-400',
    titleHover: 'group-hover:text-cyan-300',
    pillHover: 'group-hover:border-cyan-400/20',
  },
  teal: {
    hoverBorder:
      'hover:border-teal-400/40 hover:shadow-[0_20px_50px_-15px_rgba(20,184,166,0.32),inset_0_1px_0_0_rgba(255,255,255,0.08)]',
    topLine: 'group-hover:via-teal-400/60',
    glowOrb: 'bg-teal-500/[0.06] group-hover:bg-teal-400/[0.14]',
    categoryText: 'text-teal-400',
    titleHover: 'group-hover:text-teal-300',
    pillHover: 'group-hover:border-teal-400/20',
  },
};

/**
 * Sheryians-inspired dark glassmorphism project card with hover lift and border glow.
 */
export default function ProjectCard({ project }) {
  const accent = ACCENT_STYLES[project.accent] ?? ACCENT_STYLES.emerald;

  return (
    <article
      data-project-card
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215]/90 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 sm:p-7 ${accent.hoverBorder}`}
    >
      {/* Top edge light streak */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-60 transition-all duration-500 group-hover:opacity-100 ${accent.topLine}`}
      />

      {/* Ambient corner glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full blur-3xl transition-all duration-500 ${accent.glowOrb}`}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-7">
        {/* Card Header & Copy */}
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="font-display text-xs font-semibold tracking-widest text-zinc-500">
                {project.index}
              </span>
              <span className="h-3 w-px bg-white/10" />
              <span className={`text-xs font-medium tracking-wide ${accent.categoryText}`}>
                {project.category}
              </span>
            </div>

            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-colors duration-300 group-hover:border-white/15 group-hover:text-white">
              <FolderGit2 className="h-4 w-4" />
            </span>
          </div>

          <h3
            className={`break-words font-display text-xl font-bold tracking-tight text-white transition-colors duration-300 ${accent.titleHover}`}
          >
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Pills & Direct GitHub CTA */}
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-xs font-medium text-zinc-300 transition-colors duration-300 ${accent.pillHover}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="border-t border-white/[0.07] pt-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-100 transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500/12 hover:text-emerald-200 hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.55)] sm:text-sm"
            >
              <GitHubIcon className="h-4 w-4 text-zinc-300 transition-colors group-hover/btn:text-emerald-300" />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
