import * as React from "react";

export function ImageStrip() {
  return (
    <section className="py-12 bg-background overflow-hidden">
      <div className="flex gap-4 animate-marquee whitespace-nowrap">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-64 w-96 flex-shrink-0 bg-muted rounded-2xl" />
        ))}
      </div>
    </section>
  );
}
