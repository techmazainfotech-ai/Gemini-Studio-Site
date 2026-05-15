import { ArrowUpRight } from "lucide-react";

const eyeImg =
  "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800";
const cyclistImg =
  "https://images.unsplash.com/photo-1541625602330-2277a1cd13a1?auto=format&fit=crop&q=80&w=800";

export function About() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-8 inline-flex items-center gap-2 text-sm tracking-widest text-muted-foreground">
              ABOUT US <ArrowUpRight className="h-3.5 w-3.5" />
            </p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-extrabold leading-[1.02] tracking-tight">
              We Power the
              <br />
              World&rsquo;s Fastest
              <br />
              Growing <span className="text-stroke">Startups</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-20">
            <p className="text-xl leading-[1.8] text-muted-foreground">
              <span className="font-bold text-foreground">Resonance Digital</span> is more than a
              design agency; we are a strategic partner for founders who dare to disrupt. We{" "}
              <span className="font-bold text-foreground">combine rapid</span> prototyping with
              world-class engineering to{" "}
              <span className="font-bold text-foreground">turn bold visions</span> into
              market-leading digital products.
            </p>
          </div>
        </div>

        {/* Bento grid */}
        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {/* eye image */}
          <div className="row-span-2 bg-background">
            <img src={eyeImg} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>

          <Cell>
            <Logo />
            <h3 className="mt-12 font-display text-3xl font-semibold">Velocity First</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              We don&rsquo;t just build features; we build solutions. Our process focuses on user
              needs, business goals, and product-market fit from day one.
            </p>
          </Cell>

          <Cell>
            <p className="text-sm tracking-widest text-muted-foreground">PROJECTS DELIVERED</p>
            <p className="mt-4 font-display text-7xl font-bold tracking-tight">168+</p>
            <p className="mt-4 text-sm text-muted-foreground">
              Successful launches across SaaS, fintech, climate tech, and consumer apps.
            </p>
          </Cell>

          <Cell>
            <p className="text-sm tracking-widest text-muted-foreground">USERS REACHED</p>
            <p className="mt-4 font-display text-7xl font-bold tracking-tight">50k+</p>
            <p className="mt-4 text-sm text-muted-foreground">Projects carefully shipped.</p>
          </Cell>

          <Cell>
            <p className="font-display text-7xl font-bold tracking-tight">98%</p>
            <p className="mt-6 text-sm text-muted-foreground">
              Client retention and post-launch growth support.
            </p>
          </Cell>

          <div className="bg-background">
            <img src={cyclistImg} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>

          <Cell>
            <Logo />
            <h3 className="mt-12 font-display text-3xl font-semibold">Scalable Core</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              We architect systems that grow with you. Our tech stack is designed to handle your
              first 1,000 users and your first 1,000,000 just as smoothly.
            </p>
          </Cell>
        </div>
      </div>
    </section>
  );
}

function Cell({ children }: { children: React.ReactNode }) {
  return <div className="bg-background p-8 lg:p-10">{children}</div>;
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-foreground" fill="none">
      <path d="M6 6L26 6L26 26L6 26Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 4L28 16L16 28L4 16Z" fill="currentColor" />
    </svg>
  );
}
