import { ArrowUpRight, MapPin } from "lucide-react";

const helmet =
  "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800";

export function Mission() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="mb-6 inline-flex items-center gap-2 text-sm tracking-widest text-muted-foreground">
            OUR MISSION <ArrowUpRight className="h-3.5 w-3.5" />
          </p>
          <div className="overflow-hidden rounded-2xl">
            <img src={helmet} alt="" loading="lazy" className="h-[420px] w-full object-cover" />
          </div>
        </div>

        <div className="lg:col-span-9 lg:pl-10">
          <h2 className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-extrabold leading-[1.05] tracking-tight">
            More than an agency, we act as your startup partner, delivering{" "}
            <span className="text-stroke">intelligent, user-focused</span> solutions that drive
            growth and impact.
          </h2>

          <a
            href="#contact"
            className="mt-12 inline-flex items-center gap-4 rounded-full bg-brand px-8 py-5 text-sm font-bold text-brand-foreground transition hover:opacity-90"
          >
            Join our Team <ArrowUpRight className="h-5 w-5" />
          </a>

          <div className="mt-14 grid gap-10 border-t border-border pt-10 md:grid-cols-2">
            <Location
              city="Chicago"
              line1="205 North Michigan Avenue, Suite 810"
              line2="Chicago, 60601, USA"
              phone="(123) 456-7890"
              email="hello@resonancedigital.in"
            />
            <Location
              city="New York"
              line1="245 Fifth Avenue, Suite 1800"
              line2="New York, NY 10016, USA"
              phone="(212) 555-7398"
              email="sale@resonancedigital.in"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Location({
  city,
  line1,
  line2,
  phone,
  email,
}: {
  city: string;
  line1: string;
  line2: string;
  phone: string;
  email: string;
}) {
  return (
    <div className="flex gap-5">
      <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-full border border-border text-brand">
        <MapPin className="h-5 w-5" />
      </span>
      <div>
        <h3 className="mb-3 font-display text-lg font-semibold">{city}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {line1}
          <br />
          {line2}
        </p>
        <p className="mt-3 text-sm">
          <span className="text-muted-foreground">Phone: </span>
          <span className="font-medium">{phone}</span>
        </p>
        <p className="text-sm">
          <span className="text-muted-foreground">Email: </span>
          <a href={`mailto:${email}`} className="font-medium underline-offset-4 hover:underline">
            {email}
          </a>
        </p>
      </div>
    </div>
  );
}
