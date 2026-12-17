import { useEffect } from "react";
import { X, Mail, MapPin } from "lucide-react";
import { agents, certs, earlier, education, foundations, hackathons, products, profile, research, skills, work } from "../data";
import { GitHubIcon, LinkedInIcon, LinkPills } from "./bits";

/** A flat, one-screen summary for recruiters who want everything without the story. */
export function QuickView({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const H = ({ children }: { children: string }) => <h3 className="kicker mt-8 mb-3">{children}</h3>;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-center overflow-y-auto" onClick={onClose} role="dialog" aria-modal aria-label="Quick view">
      <div className="panel w-full max-w-3xl my-0 md:my-10 p-6 md:p-10 rounded-none md:rounded-[22px] h-fit" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="kicker">Quick view</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-1 text-white">{profile.name}</h2>
            <p className="text-slate-300">{profile.role}</p>
            <p className="text-sm text-slate-400 mt-1 flex items-center gap-1.5"><MapPin size={14} />{profile.location} · {profile.status}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10" aria-label="Close"><X /></button>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <a className="btn btn-lime !py-2 !text-sm" href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a>
          <a className="btn btn-ghost !py-2 !text-sm" href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon size={16} />GitHub</a>
          <a className="btn btn-ghost !py-2 !text-sm" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon size={16} />LinkedIn</a>
        </div>

        <H>Experience</H>
        <div className="font-semibold text-white">{work.role} · {work.company}</div>
        <div className="text-sm text-slate-400 font-mono">{work.when} · {work.where}</div>
        {work.builds.map((b) => (
          <div key={b.name} className="mt-3">
            <div className="text-slate-200 font-medium">{b.name}: <span className="text-slate-400 font-normal">{b.what}</span></div>
            <ul className="mt-1 space-y-1">
              {b.points.map((p) => <li key={p} className="text-sm text-slate-300 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-lime">{p}</li>)}
            </ul>
          </div>
        ))}

        <div className="mt-4 font-semibold text-white">{earlier.role} · {earlier.company}</div>
        <div className="text-sm text-slate-400 font-mono">{earlier.when} · {earlier.where}</div>
        <ul className="mt-1 space-y-1">
          {earlier.points.map((p) => <li key={p} className="text-sm text-slate-300 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-sky">{p}</li>)}
        </ul>

        <H>Live products</H>
        <div className="space-y-4">
          {products.map((p) => (
            <div key={p.id}>
              <div className="flex flex-wrap items-baseline gap-x-2"><span className="font-semibold text-white">{p.name}</span><span className="text-sm text-slate-400">{p.tagline}</span></div>
              <div className="text-xs font-mono text-slate-500 mt-0.5">{p.stack.join(" · ")}</div>
              <div className="mt-1.5"><LinkPills links={p.links} small /></div>
            </div>
          ))}
        </div>

        <H>More projects</H>
        <div className="grid sm:grid-cols-2 gap-3">
          {[...agents, ...foundations].map((p) => (
            <div key={p.id} className="rounded-xl border border-white/8 p-3">
              <div className="font-semibold text-white text-[15px]">{p.name}</div>
              <div className="text-sm text-slate-400">{p.tagline}</div>
              {p.stat && <div className="text-xs font-mono mt-1" style={{ color: p.color }}>{p.stat.value} {p.stat.label}</div>}
              <div className="mt-2"><LinkPills links={p.links} small /></div>
            </div>
          ))}
        </div>

        <H>Research</H>
        {research.map((r) => (
          <div key={r.title} className="mb-2 text-sm"><span className="text-white">{r.title}</span> <span className="text-slate-400">· {r.venue} · {r.status}</span></div>
        ))}

        <H>Hackathons</H>
        {hackathons.map((h) => (
          <div key={h.name} className="mb-2 text-sm"><span className="text-white">{h.name}</span> <span className="text-slate-400">· {h.round} · built {h.project}</span></div>
        ))}

        <H>Education</H>
        <div className="text-white">{education.degree}</div>
        <div className="text-sm text-slate-400">{education.school} · {education.when} · CGPA {education.cgpa}</div>
        <ul className="mt-2 text-sm text-slate-300 space-y-0.5">{certs.map((c) => <li key={c}>{c}</li>)}</ul>

        <H>Skills</H>
        <div className="space-y-1.5">
          {skills.map((s) => (
            <div key={s.group} className="text-sm"><span className="text-slate-400 font-mono">{s.group}: </span><span className="text-slate-200">{s.items.join(", ")}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}
