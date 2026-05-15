import * as React from "react";

const brands = [
  "MARVEL",
  "NETFLIX",
  "DISNEY",
  "HBO",
  "SONY",
  "WARNER BROS",
  "PARAMOUNT",
  "UNIVERSAL",
];

export function Marquee() {
  return (
    <section className="border-y border-border bg-background overflow-hidden py-20">
      <div className="marquee-mask relative">
        <div className="flex animate-marquee whitespace-nowrap gap-20 py-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-20">
              {brands.map((b) => (
                <span
                  key={b}
                  className="font-display text-4xl font-extrabold opacity-20 transition-opacity hover:opacity-50 lg:text-7xl"
                >
                  {b}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
