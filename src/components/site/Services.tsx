import { ArrowUpRight, Plus, X } from "lucide-react";
import { useState } from "react";

const deskImg =
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800";

const services = [
  {
    n: "01",
    title: "MVP Development",
    body: "Go from idea to a high-fidelity, functional product in record time. We focus on the core features that prove your concept and win over early adopters.",
    tags: ["PROTOTYPING", "FAST-TRACK DEV", "USER VALIDATION"],
  },
  {
    n: "02",
    title: "Product Design",
    body: "Interface and interaction design that makes complex products feel simple. Research, IA, visual systems, prototyping.",
    tags: ["UX RESEARCH", "DESIGN SYSTEMS", "PROTOTYPING"],
  },
  {
    n: "03",
    title: "Scalable Engineering",
    body: "Architectures and codebases built to outlast the launch. Modern stacks, observability, and zero-downtime growth.",
    tags: ["FULL-STACK", "INFRA", "DEVOPS"],
  },
  {
    n: "04",
    title: "Growth Strategy",
    body: "Acquisition, retention, monetization. We pair data with creative experimentation to compound your gains.",
    tags: ["ANALYTICS", "EXPERIMENTS", "POSITIONING"],
  },
];

export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-6 inline-flex items-center gap-2 text-sm tracking-widest text-muted-foreground">
            SPECIALIZED SERVICES <ArrowUpRight className="h-3.5 w-3.5" />
          </p>
          <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] font-extrabold leading-[1] tracking-tight">
            We Build
            <br />
            Products That
            <br />
            Founde<span className="text-stroke">rs</span>
            <br />
            <span className="text-stroke">Dream Of.</span>
          </h2>

          <a
            href="#contact"
            className="mt-14 inline-flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold transition hover:bg-white/10"
          >
            Get A Free Quote
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-brand-foreground shadow-lg shadow-brand/20">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </a>
        </div>

        <div className="hidden lg:col-span-3 lg:block">
          <img
            src={deskImg}
            alt=""
            loading="lazy"
            className="h-[420px] w-full rounded-2xl object-cover"
          />
        </div>

        <div className="lg:col-span-5">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.n} className="border-b border-border">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-2xl font-semibold lg:text-3xl">
                    {s.n}. {s.title}
                  </span>
                  {isOpen ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </button>
                <div
                  className="grid overflow-hidden transition-[grid-template-rows] duration-300"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="min-h-0">
                    <p className="pb-5 text-muted-foreground">{s.body}</p>
                    <div className="flex flex-wrap gap-2 pb-6">
                      {s.tags.map((t) => (
                        <span key={t} className="pill text-xs tracking-widest">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
