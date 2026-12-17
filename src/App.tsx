import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Mail, MapPin, Zap } from "lucide-react";
import { agents, certs, chapters, earlier, education, foundations, hackathons, products, profile, research, skills, work } from "./data";
import { scroll } from "./scene/state";
import { GitHubIcon, LinkedInIcon, ProjectCard, Reveal, Stat } from "./ui/bits";
import { QuickView } from "./ui/QuickView";

const World = lazy(() => import("./scene/World"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <div className="fallback-bg" /> : this.props.children;
  }
}

/** Turns the page scroll into a chapter number (0..8) that the camera follows. */
function useChapterScroll(onActive: (i: number) => void) {
  useEffect(() => {
    let tops: { top: number; bottom: number }[] = [];
    const measure = () => {
      tops = chapters.map((c) => {
        const el = document.getElementById(c.id)!;
        const top = el.getBoundingClientRect().top + window.scrollY;
        return { top, bottom: top + el.offsetHeight };
      });
      scroll.mobile = window.innerWidth < 768;
    };
    let last = -1;
    const update = () => {
      const vh = window.innerHeight;
      const y = window.scrollY + vh * 0.5;
      const hold = vh * 0.3;
      let v = 0;
      for (let k = 0; k < tops.length; k++) {
        const s = tops[k];
        const holdStart = k === 0 ? -Infinity : s.top + hold;
        const holdEnd = k === tops.length - 1 ? Infinity : s.bottom - hold;
        if (y < holdStart) {
          const prevEnd = tops[k - 1].bottom - hold;
          v = k - 1 + Math.min(1, Math.max(0, (y - prevEnd) / (holdStart - prevEnd)));
          break;
        }
        if (y <= holdEnd) {
          v = k;
          break;
        }
      }
      scroll.target = v;
      const a = Math.round(v);
      if (a !== last) {
        last = a;
        onActive(a);
      }
    };
    const onMove = (e: PointerEvent) => {
      scroll.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scroll.mouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    measure();
    update();
    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
    };
  }, [onActive]);
}

function Section({ id, side, children, wide }: { id: string; side: "left" | "right" | "center"; children: ReactNode; wide?: boolean }) {
  const align = side === "left" ? "md:justify-start" : side === "right" ? "md:justify-end" : "md:justify-center";
  return (
    <section id={id} className={`relative z-10 min-h-svh flex items-end md:items-center justify-center ${align} px-4 md:px-12 lg:px-20 pt-[48svh] pb-16 md:pt-32 md:pb-28`}>
      <div className={`w-full ${wide ? "md:max-w-[640px]" : "md:max-w-[540px]"}`}>{children}</div>
    </section>
  );
}

function Heading({ n, kicker, title, children }: { n: number; kicker: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Reveal>
      <div className="kicker">{String(n).padStart(2, "0")} · {kicker}</div>
      <h2 className="text-[34px] leading-[1.05] md:text-5xl font-bold tracking-tight text-white mt-3 text-balance">{title}</h2>
      {children && <div className="text-slate-300 text-[17px] leading-relaxed mt-4 space-y-3">{children}</div>}
    </Reveal>
  );
}

export default function App() {
  const [active, setActive] = useState(0);
  const [quick, setQuick] = useState(false);
  const [booted, setBooted] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [webgl] = useState(hasWebGL);
  const onActive = useCallback((i: number) => setActive(i), []);
  useChapterScroll(onActive);

  useEffect(() => {
    scroll.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroll.mobile = window.innerWidth < 768;
    document.fonts.ready.then(() => setFontsReady(true));
    const t = setTimeout(() => setBooted(true), 1300);
    return () => clearTimeout(t);
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: scroll.reduced ? "auto" : "smooth" });
  const pct = Math.round((active / (chapters.length - 1)) * 100);
  const featured = useRef(products).current;

  return (
    <>
      {webgl ? (
        <SceneBoundary>
          <Suspense fallback={<div className="fallback-bg" />}>
            <World fontsReady={fontsReady} />
          </Suspense>
        </SceneBoundary>
      ) : (
        <div className="fallback-bg" />
      )}
      <div className="grain" />

      {/* Loader */}
      <div className={`fixed inset-0 z-[60] bg-ink flex items-center justify-center transition-opacity duration-700 ${booted ? "opacity-0 pointer-events-none" : ""}`} aria-hidden={booted}>
        <div className="w-64">
          <div className="font-mono text-xs text-slate-400 flex justify-between"><span>booting neeraj.dev</span><span className="text-lime">ready</span></div>
          <div className="h-px bg-white/10 mt-3 overflow-hidden"><div className="h-full bg-lime origin-left" style={{ animation: "loader-bar 1.1s cubic-bezier(.6,.1,.2,1) forwards" }} /></div>
        </div>
      </div>

      {/* Top bar */}
      <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 md:px-8 py-3 bg-gradient-to-b from-ink via-ink/85 to-transparent backdrop-blur-[6px] [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">
        <button onClick={() => go("hello")} className="flex items-center gap-2.5 group" aria-label="Back to top">
          <span className="size-9 rounded-xl bg-lime text-ink font-black grid place-items-center text-sm tracking-tighter group-hover:rotate-6 transition-transform">NG</span>
          <span className="hidden sm:block font-semibold text-white">Neeraj Gupta</span>
        </button>
        <nav className="flex items-center gap-1.5 md:gap-2">
          <button onClick={() => setQuick(true)} className="btn btn-ghost !px-3.5 !py-2 !text-sm whitespace-nowrap"><Zap size={15} className="text-lime" />Quick view</button>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost !p-2.5" aria-label="GitHub"><GitHubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost !p-2.5" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={`mailto:${profile.email}`} className="btn btn-lime !px-3.5 !py-2 !text-sm hidden md:inline-flex"><Mail size={15} />Hire me</a>
        </nav>
      </header>

      {/* Chapter rail */}
      <nav className="fixed right-4 md:right-7 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-3.5" aria-label="Chapters">
        {chapters.map((c, i) => (
          <button key={c.id} onClick={() => go(c.id)} className="group flex items-center justify-end gap-3" aria-label={c.label} aria-current={active === i}>
            <span className={`font-mono text-[11px] uppercase tracking-widest transition-all ${active === i ? "text-lime opacity-0 group-hover:opacity-100" : "text-slate-400 opacity-0 group-hover:opacity-100"}`}>{c.label}</span>
            <span className={`rounded-full transition-all ${active === i ? "w-6 h-1.5 bg-lime" : "size-1.5 bg-white/35 group-hover:bg-white"}`} />
          </button>
        ))}
      </nav>
      <div className="fixed bottom-0 inset-x-0 h-0.5 z-30 md:hidden bg-white/5"><div className="h-full bg-lime transition-all duration-500" style={{ width: `${pct}%` }} /></div>

      <main>
        {/* 0 · Hello */}
        <section id="hello" className="relative z-10 min-h-svh flex items-end md:items-center px-5 md:px-12 lg:px-20 pt-[44svh] pb-14 md:py-24">
          <div className="max-w-2xl min-w-0 w-full">
            <Reveal>
              <div className="inline-flex items-center gap-2 chip !text-[12px] !py-1.5 !px-3 !whitespace-normal">
                <span className="size-2 rounded-full bg-lime animate-pulse" />
                {profile.status}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="text-[64px] leading-[0.9] sm:text-[88px] md:text-[120px] font-extrabold tracking-[-0.045em] text-white mt-5">
                Neeraj<br /><span className="text-lime">Gupta.</span>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="text-xl md:text-2xl text-slate-200 mt-5 max-w-xl leading-snug">
                I build full-stack products people actually use, and AI agents that <em className="text-lime not-italic">take action</em> instead of just talking.
              </p>
              <p className="text-slate-400 mt-3 flex items-center gap-1.5 font-mono text-sm"><MapPin size={14} />{profile.location} · B.Tech CSE (AI &amp; DS), MIT-WPU '27</p>
            </Reveal>
            <Reveal delay={360}>
              <div className="flex flex-wrap gap-3 mt-7">
                <button onClick={() => go("curious")} className="btn btn-lime">Start the story <ArrowDown size={17} className="hint" /></button>
                <button onClick={() => setQuick(true)} className="btn btn-ghost"><Zap size={16} />60-second quick view</button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 1 · Curiosity */}
        <Section id="curious" side="left">
          <div className="panel p-6 md:p-8">
            <Heading n={1} kicker="Curiosity" title={<>It started with one question: <span className="text-lime">what happens when it meets the real world?</span></>}>
              <p>I study Computer Science (AI &amp; Data Science) at MIT World Peace University in Pune. Lectures explained how models work. I kept wanting to know what happens when they meet real users, messy data and a deadline.</p>
              <p>So I build. Most of my projects start from a problem I've seen up close: contractors arguing over extra work, a message that lands wrong, a city's map with holes in it.</p>
            </Heading>
            <Reveal delay={150}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-7 pt-6 border-t border-white/10">
                <Stat value={education.cgpa} label="CGPA · class of 2027" />
                <Stat value="10+" label="live deployments" color="#38bdf8" />
                <Stat value="900+" label="tests in one ERP" color="#34d399" />
                <Stat value="1" label="IEEE paper accepted" color="#c084fc" />
                <Stat value="2" label="hackathons" color="#fb7185" />
                <Stat value="2×" label="NPTEL Elite" color="#f5a524" />
              </div>
            </Reveal>
          </div>
        </Section>

        {/* 2 · Foundations */}
        <Section id="foundations" side="right" wide>
          <div className="panel p-6 md:p-8">
            <Heading n={2} kicker="Foundations" title="First, learn how models actually learn.">
              <p>Before agents, I put in the reps: regression to CNNs, LSTMs, medical imaging, explainability with SHAP and an MLOps pipeline. And a Spring Boot product with a team of five, where I learned that shipping together is its own skill.</p>
            </Heading>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 mt-3">
            {foundations.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <div className="panel p-4 h-full">
                  <div className="font-mono text-[10.5px] uppercase tracking-widest" style={{ color: p.color }}>{p.kind}</div>
                  <div className="font-semibold text-white mt-1">{p.name}</div>
                  <div className="text-sm text-slate-400 mt-1 leading-snug">{p.story}</div>
                  {p.links[0] && (
                    <a href={p.links[0].href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs mt-2.5 text-slate-300 hover:text-lime">
                      {p.links[0].label} <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 3 · Agents */}
        <Section id="agents" side="left" wide>
          <div className="panel p-6 md:p-8">
            <Heading n={3} kicker="Agents" title={<>Then I made AI that <span className="text-lime">does things.</span></>}>
              <p>Chatbots answer. Agents act, so they need guardrails, explanations and a person who can say no. Every agent I build can be checked: it shows its steps, explains its decisions, or refuses when it isn't sure.</p>
            </Heading>
          </div>
          <div className="space-y-3 mt-3">
            {agents.map((p) => (
              <Reveal key={p.id}><ProjectCard p={p} rich /></Reveal>
            ))}
          </div>
        </Section>

        {/* 4 · PlanetU */}
        <Section id="planetu" side="right" wide>
          <div className="panel p-6 md:p-8">
            <Heading n={4} kicker="First real users" title={<>{work.role} at <span className="text-lime">{work.company}</span></>}>
              <p className="font-mono text-sm text-slate-400 !mt-2">{work.when} · {work.where}</p>
              <p>{work.intro}</p>
            </Heading>
            <div className="space-y-6 mt-6">
              {work.builds.map((b, i) => (
                <Reveal key={b.name} delay={i * 100}>
                  <div className="border-t border-white/10 pt-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-2xl font-bold text-white">{b.name}</h3>
                      {"stat" in b && b.stat && <span className="font-mono text-lime text-sm whitespace-nowrap">{b.stat.value} {b.stat.label}</span>}
                    </div>
                    <p className="text-slate-400 mt-1">{b.what}</p>
                    <ul className="mt-3 space-y-2">
                      {b.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5 text-[15px] text-slate-300 leading-snug">
                          <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-lime" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-6">
              {["Node.js", "Express", "React", "PostgreSQL", "Row Level Security", "JWT", "Razorpay", "Capacitor", "Render", "900+ tests"].map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
            <Reveal>
              <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">Before that</div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 mt-1">
                  <div className="text-white font-semibold">{earlier.role} · {earlier.company}</div>
                  <div className="font-mono text-xs text-slate-400">{earlier.when} · {earlier.where}</div>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {earlier.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm text-slate-300 leading-snug">
                      <span className="mt-[6px] size-1.5 shrink-0 rounded-full bg-sky" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* 5 · Research */}
        <Section id="research" side="left">
          <div className="panel p-6 md:p-8">
            <Heading n={5} kicker="Research" title="Then writing it down, properly.">
              <p>A working demo shows it runs. A paper makes me prove why. I publish the ideas behind my projects, with my team and professors.</p>
            </Heading>
            <div className="mt-6 space-y-4">
              {research.map((r, i) => (
                <Reveal key={r.title} delay={i * 90}>
                  <div className="border-l-2 pl-4" style={{ borderColor: i === 0 ? "#c084fc" : "rgba(255,255,255,.15)" }}>
                    <div className={`font-mono text-[11px] uppercase tracking-widest ${i === 0 ? "text-purple-300" : "text-slate-400"}`}>{r.status}</div>
                    <div className="text-white font-semibold leading-snug mt-1">{r.title}</div>
                    <div className="text-sm text-slate-400 mt-1">{r.venue}</div>
                    <div className="text-sm text-slate-500 mt-0.5">{r.note}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {/* 6 · Shipped */}
        <Section id="shipped" side="right" wide>
          <div className="panel p-6 md:p-8">
            <Heading n={6} kicker="Shipped" title={<>Four products, <span className="text-lime">live right now.</span></>}>
              <p>Real accounts, real databases, rate limits, privacy and tests, deployed on Vercel and Render. Open any of them and try it.</p>
            </Heading>
          </div>
          <div className="space-y-3 mt-3">
            {featured.map((p, i) => (
              <Reveal key={p.id}><ProjectCard p={p} index={i} rich /></Reveal>
            ))}
          </div>
        </Section>

        {/* 7 · Stack */}
        <Section id="stack" side="left" wide>
          <div className="panel p-6 md:p-8">
            <Heading n={7} kicker="Stack" title="The tools I reach for.">
              <p>TypeScript and Python end to end, Postgres underneath, agents on top, and Docker plus CI so it actually deploys.</p>
            </Heading>
            <div className="mt-6 space-y-4">
              {skills.map((s, i) => (
                <Reveal key={s.group} delay={i * 60}>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-2">{s.group}</div>
                  <div className="flex flex-wrap gap-1.5">{s.items.map((x) => <span key={x} className="chip !text-[12.5px] !text-slate-200">{x}</span>)}</div>
                </Reveal>
              ))}
            </div>
            <div className="mt-7 pt-6 border-t border-white/10">
              <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">Hackathons</div>
              <div className="mt-3 space-y-3">
                {hackathons.map((h, i) => (
                  <Reveal key={h.name} delay={i * 80}>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="text-white font-semibold">{h.name}</div>
                      <div className="font-mono text-xs text-slate-400 mt-0.5">{h.round}</div>
                      <div className="text-sm text-slate-300 mt-2"><span className="text-lime font-semibold">{h.project}</span> · {h.what}</div>
                      <div className="flex flex-wrap gap-1.5 mt-2.5">{h.stack.map((x) => <span key={x} className="chip">{x}</span>)}</div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal>
              <div className="mt-7">
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">Education</div>
                <div className="text-white font-semibold mt-1">{education.degree}</div>
                <div className="text-sm text-slate-400">{education.school} · {education.when} · CGPA {education.cgpa}</div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mt-5">Certificates</div>
                <ul className="mt-2 space-y-1">{certs.map((c) => <li key={c} className="text-sm text-slate-300">{c}</li>)}</ul>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* 8 · Next */}
        <section id="next" className="relative z-10 min-h-svh flex items-end md:items-center justify-center px-5 pt-[40svh] pb-20 md:py-24 text-center">
          <div className="max-w-xl">
            <Reveal>
              <div className="kicker">08 · What's next</div>
              <h2 className="text-[40px] leading-[1] md:text-6xl font-extrabold tracking-tight text-white mt-3">Let's build<br />something <span className="text-lime">real.</span></h2>
              <p className="text-slate-300 text-lg mt-5">I'm looking for a 6-month internship from January to June 2027 where I can ship full-stack features and AI to real users. Remote suits me: everything on this page was built that way.</p>
            </Reveal>
            <Reveal delay={150}>
              <div className="flex flex-wrap justify-center gap-3 mt-8">
                <a href={`mailto:${profile.email}`} className="btn btn-lime"><Mail size={17} />{profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost"><LinkedInIcon />LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><GitHubIcon />GitHub</a>
              </div>
            </Reveal>
          </div>
        </section>

        <footer className="relative z-10 text-center pb-8 font-mono text-xs text-slate-500">
          © 2027 Neeraj Gupta · Built with React, Three.js and TypeScript ·{" "}
          <a className="link-u hover:text-lime" href="https://github.com/NeerajGupta18/portfolio" target="_blank" rel="noreferrer">source</a>
        </footer>
      </main>

      {quick && <QuickView onClose={() => setQuick(false)} />}
    </>
  );
}
