import { ArrowUpRight } from "lucide-react";

const s1 =
  "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&q=80&w=800";
const s2 =
  "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&q=80&w=800";
const s3 =
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800";
const s4 =
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800";

const steps = [
  {
    n: "01",
    title: "Discovery & MVP Strategy",
    body: "Defining product-market fit by identifying core features that deliver maximum user value with minimum time-to-market.",
    img: s1,
  },
  {
    n: "02",
    title: "Rapid Prototyping",
    body: "Transforming strategy into interactive prototypes to validate your vision before moving into full-scale engineering.",
    img: s2,
  },
  {
    n: "03",
    title: "Agile Development",
    body: "Building a scalable, high-performance core using modern tech stacks that founders and investors can lean on.",
    img: s3,
  },
  {
    n: "04",
    title: "Launch & Scale",
    body: "Deploying, refining, and architecting the technical support needed to grow from your first user to your first million.",
    img: s4,
  },
];

const chips = [
  "Discovery & MVP Strategy",
  "Rapid Prototyping",
  "Agile Development",
  "Launch & Scale",
];

export function Process() {
  return (
    <section className="bg-background py-32 lg:py-48">
      <div className="container-x">
        <div className="mb-24 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-8 inline-flex items-center gap-2 font-display text-sm tracking-widest text-foreground">
              THE GROWTH ENGINE <ArrowUpRight className="h-4 w-4" />
            </p>
            <h2 className="font-display text-[clamp(4rem,10vw,11rem)] font-extrabold leading-[0.85] tracking-[-0.04em] text-foreground">
              The Process
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-right font-display text-lg font-medium leading-[1.6] text-foreground md:text-xl">
              Honest strategies for ambitious founders. How we take your vision from a bold concept
              to a market-ready digital product.
            </p>
          </div>
        </div>

        {/* Staggered process steps as seen in image */}
        <div className="mb-32 hidden flex-col gap-6 lg:flex">
          {chips.map((c, i) => (
            <div
              key={c}
              className="flex h-[52px] items-center bg-[#f5f5f5] px-8 text-xs font-bold uppercase tracking-widest text-black"
              style={{
                marginLeft: `${i * 22.4}%`,
                width: "28%",
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              }}
            >
              {c}
            </div>
          ))}
          <div className="mt-8 self-end" style={{ marginRight: "4%" }}>
            <div className="h-4 w-4 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <article
              key={s.n}
              className="group flex flex-col rounded-[10px] border border-white/5 bg-[#0a0a0a] p-12 transition-all duration-500 hover:border-brand/20 hover:shadow-2xl hover:shadow-brand/5"
            >
              <div className="mb-10 flex flex-col gap-8">
                <p className="font-display text-2xl font-bold text-white/5">[{s.n}]</p>
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-extrabold leading-tight text-foreground lg:text-[1.5rem]">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground/70">{s.body}</p>
                </div>
              </div>
              <div className="mt-auto overflow-hidden rounded-[10px]">
                <img
                  src={s.img}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-1000 ease-in-out group-hover:scale-110"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
