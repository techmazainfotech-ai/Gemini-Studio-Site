import { ArrowUpRight, Plus } from "lucide-react";

const founder =
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800";

const features = [
  "Research insights summary",
  "Clear problem statements",
  "Opportunity mapping",
  "Prioritized initiatives",
];

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={founder}
              alt=""
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <p className="mb-5 inline-flex items-center gap-2 text-sm tracking-widest text-muted-foreground">
            READY TO BUILD THE FUTURE? <ArrowUpRight className="h-3.5 w-3.5" />
          </p>

          <p className="font-display text-[clamp(1.75rem,3.2vw,3rem)] font-extrabold leading-[1.1] tracking-tight">
            Stop dreaming, start executing. Whether you&rsquo;re at the &ldquo;napkin sketch&rdquo;
            stage or ready to scale, we&rsquo;re here to ignite your journey.
          </p>

          <ul className="mt-12 grid grid-cols-1 gap-y-4 sm:grid-cols-2">
            {features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-3 text-lg font-medium text-muted-foreground"
              >
                <Plus className="h-5 w-5 text-brand" />
                {f}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="mt-12 inline-flex items-center gap-4 rounded-[12px] bg-brand px-8 py-3.5 text-sm font-bold text-brand-foreground transition hover:opacity-90"
          >
            Launch Your Project <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
