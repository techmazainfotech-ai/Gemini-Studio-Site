import * as React from "react";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 text-sm tracking-widest text-muted-foreground uppercase">
              CONTACT US <ArrowUpRight className="h-3.5 w-3.5" />
            </p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-extrabold leading-[1] tracking-tight">
              Let&apos;s talk about your vision
            </h2>
            <p className="mt-8 max-w-md text-lg text-muted-foreground">
              Whether you have a fully-formed brief or just the spark of an idea, we&apos;re ready
              to help you bring it to life.
            </p>
          </div>
          <form className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Name"
                className="w-full rounded-xl border border-border bg-surface px-6 py-4 transition-colors outline-none focus:border-brand"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-xl border border-border bg-surface px-6 py-4 transition-colors outline-none focus:border-brand"
              />
            </div>
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full resize-none rounded-xl border border-border bg-surface px-6 py-4 transition-colors outline-none focus:border-brand"
            />
            <button className="w-full rounded-xl bg-brand py-4 font-bold text-brand-foreground transition-opacity hover:opacity-90">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
