import { ArrowUpRight, Play, ArrowUp, ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const reels = [
  {
    src: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-flowing-slowly-4252-large.mp4",
    eyebrow: "VFX · SHOWREEL 01",
    headline: "We bend\nlight, time\n& reality.",
    sub: "Resonance Digital crafts cinematic visual effects for film, brands and immersive experiences.",
  },
  {
    src: "https://assets.mixkit.co/videos/preview/mixkit-abstract-motion-of-white-particles-2252-large.mp4",
    eyebrow: "MOTION · SHOWREEL 02",
    headline: "Where pixels\nmeet poetry.",
    sub: "From hero shots to title sequences — every frame engineered, art-directed and finished in-house at Resonance Digital.",
  },
  {
    src: "https://assets.mixkit.co/videos/preview/mixkit-tunnel-of-white-and-blue-lights-2253-large.mp4",
    eyebrow: "WORLD-BUILDING · 03",
    headline: "Worlds you\nfeel before\nyou see.",
    sub: "Real-time virtual production, environment design and CG that resonates long after the credits roll.",
  },
  {
    src: "https://assets.mixkit.co/videos/preview/mixkit-liquid-ink-effect-swirling-in-water-43305-large.mp4",
    eyebrow: "IMMERSIVE · 04",
    headline: "Dreams\nrendered in\nreal-time.",
    sub: "Pushing the boundaries of what's possible with high-end VFX and interactive digital experiences.",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % reels.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    });
  }, [active]);

  const reel = reels[active];
  const go = (dir: number) => setActive((i) => (i + dir + reels.length) % reels.length);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-background">
      {/* Video stack — crossfade */}
      <div className="absolute inset-0">
        {reels.map((r, i) => (
          <video
            key={r.src}
            ref={(el) => {
              refs.current[i] = el;
            }}
            src={r.src}
            muted
            playsInline
            loop
            preload="auto"
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${
              i === active ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
        ))}
      </div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-end pb-24 pt-32 lg:items-center lg:pb-0">
        <div className="container-x w-full">
          <div className="max-w-[1424.8px]">
            <p
              key={`eb-${active}`}
              className="mb-6 inline-flex animate-fade-in items-center gap-3 text-xs tracking-[0.32em] text-brand"
            >
              <span className="h-px w-10 bg-brand" />
              {reel.eyebrow}
            </p>
            <h1
              key={`h-${active}`}
              className="animate-fade-in font-display text-[clamp(3.4rem,8.5vw,8.925rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-foreground"
            >
              {reel.headline.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p
              key={`s-${active}`}
              className="animate-fade-in mt-10 max-w-2xl text-lg leading-[1.8] text-muted-foreground md:text-2xl lg:max-w-3xl"
            >
              {reel.sub}
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-[12px] bg-brand px-7 py-3 text-sm font-medium text-brand-foreground transition hover:opacity-90"
              >
                Start a project <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-3 rounded-[12px] border border-white/20 bg-white/5 px-6 py-3 text-sm text-foreground backdrop-blur-md transition hover:bg-white/10"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-brand-foreground">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                Watch the showreel
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Creative vertical arrow controls */}
      <div className="absolute right-6 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-6 md:right-10">
        <div className="flex flex-col items-center gap-2 font-display text-[10px] uppercase tracking-[0.2em] tabular-nums text-foreground/40">
          <span className="text-sm font-bold text-foreground">
            {String(active + 1).padStart(2, "0")}
          </span>
          <div className="h-8 w-px bg-white/10" />
          <span>{String(reels.length).padStart(2, "0")}</span>
        </div>

        <div className="flex flex-col items-center rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md shadow-2xl">
          <button
            onClick={() => go(-1)}
            aria-label="Previous reel"
            className="grid h-10 w-10 place-items-center rounded-full text-foreground/40 transition hover:bg-white/10 hover:text-brand"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
          <div className="h-px w-5 bg-white/10" />
          <button
            onClick={() => go(1)}
            aria-label="Next reel"
            className="grid h-10 w-10 place-items-center rounded-full text-foreground/40 transition hover:bg-white/10 hover:text-brand"
          >
            <ArrowDown className="h-5 w-5" />
          </button>
        </div>

        {/* Visual indicators for slides */}
        <div className="flex flex-col gap-3 pt-4">
          {reels.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                i === active ? "h-6 bg-brand" : "bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
