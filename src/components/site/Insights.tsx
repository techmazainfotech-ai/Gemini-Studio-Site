import { ArrowUpRight } from "lucide-react";

const i1 =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800";
const i2 =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800";
const i3 =
  "https://images.unsplash.com/photo-1553481187-be93c21490a9?auto=format&fit=crop&q=80&w=800";
const i4 =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800";

const posts = [
  {
    title: "The MVP Roadmap: How to Ship Faster Without Losing Quality",
    author: "Olivia",
    date: "July 3, 2026",
    img: i1,
  },
  {
    title: "Scalable Architecture: Building Systems That Grow with Your Users",
    author: "Daniel",
    date: "July 8, 2026",
    img: i2,
  },
  {
    title: "Fundraising Design: Crafting Pitch Decks That Close Seed Rounds",
    author: "Emma",
    date: "July 12, 2026",
    img: i3,
  },
  {
    title: "Product-Market Fit: Why User Validation is Your Strongest Asset",
    author: "Lucas",
    date: "July 17, 2026",
    img: i4,
  },
];

export function Insights() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container-x">
        <div className="mb-14 grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mb-6 inline-flex items-center gap-2 text-sm tracking-widest text-muted-foreground">
              INSIDE STARTUP <ArrowUpRight className="h-3.5 w-3.5" />
            </p>
            <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] font-extrabold leading-[1] tracking-tight">
              Insights for
              <br />
              Founders
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-muted-foreground lg:max-w-xs">
              Explore expert perspectives on product scaling, venture capital, and the engineering
              behind the world&rsquo;s most successful digital products.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a href="#" className="pill px-8 py-4 text-sm font-semibold">
              All insights <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p) => (
            <a key={p.title} href="#" className="group block">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={p.img}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition duration-1000 ease-in-out group-hover:scale-105"
                />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold leading-[1.2] transition group-hover:text-brand">
                {p.title}
              </h3>
              <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">
                By <span className="text-foreground">{p.author}</span> · {p.date}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
