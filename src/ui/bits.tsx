import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Link, Project } from "../data";

export function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** Fades children in the first time they scroll into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function LinkPills({ links, small }: { links: Link[]; small?: boolean }) {
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-lime hover:text-lime transition-colors ${small ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm"} font-medium`}
        >
          {l.label === "Code" ? <GitHubIcon size={small ? 12 : 14} /> : <span className="size-1.5 rounded-full bg-lime animate-pulse" />}
          {l.label}
          <ArrowUpRight size={small ? 12 : 14} className="opacity-60" />
        </a>
      ))}
    </div>
  );
}

export function Stat({ value, label, color = "#c8f560" }: { value: string; label: string; color?: string }) {
  return (
    <div>
      <div className="text-2xl md:text-3xl font-bold tracking-tight" style={{ color }}>
        {value}
      </div>
      <div className="text-xs text-slate-400 mt-0.5 font-mono">{label}</div>
    </div>
  );
}

export function ProjectCard({ p, index, rich }: { p: Project; index?: number; rich?: boolean }) {
  return (
    <article className="panel p-5 md:p-6 relative overflow-hidden group">
      <div className="absolute -right-16 -top-16 size-48 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity" style={{ background: p.color }} />
      <div className="flex items-start justify-between gap-3 relative">
        <div>
          <div className="font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color: p.color }}>
            {index !== undefined ? `0${index + 1} · ` : ""}
            {p.kind} · {p.year}
          </div>
          <h3 className="text-2xl md:text-[28px] font-bold tracking-tight mt-1.5 text-white">{p.name}</h3>
          <p className="text-slate-300 mt-0.5">{p.tagline}</p>
        </div>
        {p.stat && (
          <div className="text-right shrink-0 hidden sm:block">
            <div className="font-bold text-lg" style={{ color: p.color }}>{p.stat.value}</div>
            <div className="text-[11px] text-slate-500 font-mono max-w-32 leading-tight">{p.stat.label}</div>
          </div>
        )}
      </div>
      <p className="text-slate-400 text-[15px] leading-relaxed mt-3 relative">{p.story}</p>
      {rich && p.points.length > 0 && (
        <ul className="mt-3 space-y-1.5 relative">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-2.5 text-[14.5px] text-slate-300 leading-snug">
              <span className="mt-[7px] size-1.5 shrink-0 rounded-full" style={{ background: p.color }} />
              {pt}
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-1.5 mt-4 relative">
        {p.stack.map((s) => (
          <span key={s} className="chip">{s}</span>
        ))}
      </div>
      {p.links.length > 0 && (
        <div className="mt-4 relative">
          <LinkPills links={p.links} />
        </div>
      )}
    </article>
  );
}
