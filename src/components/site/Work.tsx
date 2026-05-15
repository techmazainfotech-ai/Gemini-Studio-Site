import { ArrowUpRight } from "lucide-react";

const w1 =
  "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800";
const w2 =
  "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800";

const items = [
  { tag: "BRANDING / SAAS", title: "Lumen — Identity for an AI workspace", img: w1 },
  { tag: "PRODUCT / WEB", title: "Northwind — Booking platform redesign", img: w2 },
];

export function Work() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 text-sm tracking-widest text-muted-foreground">
              SELECTED WORK <ArrowUpRight className="h-3.5 w-3.5" />
            </p>
            <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] font-extrabold leading-[1] tracking-tight">
              Recent products,
              <br />
              shipped with intent.
            </h2>
          </div>
          <a href="#" className="pill px-8 py-4 text-sm font-semibold">
            View all projects <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {items.map((it) => (
            <a key={it.title} href="#" className="group relative block overflow-hidden rounded-3xl">
              <img
                src={it.img}
                alt=""
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition duration-1000 ease-in-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-10 lg:p-12">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">{it.tag}</p>
                  <h3 className="mt-4 max-w-sm font-display text-3xl font-extrabold text-white lg:text-4xl lg:leading-[1.1]">
                    {it.title}
                  </h3>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] bg-brand text-brand-foreground shadow-xl transition group-hover:bg-white group-hover:text-brand">
                  <ArrowUpRight className="h-6 w-6" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
