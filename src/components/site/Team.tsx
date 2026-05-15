import * as React from "react";
import { ArrowUpRight } from "lucide-react";

export function Team() {
  return (
    <section className="py-24 bg-background">
      <div className="container-x">
        <div className="mb-14">
          <p className="mb-6 inline-flex items-center gap-2 text-sm tracking-widest text-muted-foreground uppercase">
            OUR TEAM <ArrowUpRight className="h-3.5 w-3.5" />
          </p>
          <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] font-extrabold leading-[1] tracking-tight">
            The Creative Minds
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group">
              <div className="aspect-[3/4] bg-muted rounded-3xl mb-6 overflow-hidden">
                <div className="w-full h-full bg-surface-2 group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="text-xl font-bold">Team Member {i}</h3>
              <p className="text-muted-foreground">Expert Digital Creator</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
