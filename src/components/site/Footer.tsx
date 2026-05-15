import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-background py-20">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight">
              Let&rsquo;s build
              <br />
              something <span className="text-brand">unforgettable.</span>
            </h2>
            <a
              href="mailto:hello@resonancedigital.in"
              className="mt-12 inline-flex items-center gap-4 rounded-[12px] bg-brand px-8 py-3.5 text-sm font-bold text-brand-foreground transition hover:opacity-90"
            >
              hello@resonancedigital.in <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-6">
            <div>
              <p className="mb-3 text-xs tracking-widest text-muted-foreground">CHICAGO</p>
              <p className="text-sm leading-relaxed">
                500 N State Street
                <br />
                Chicago, 60601, USA
                <br />
                <span className="text-muted-foreground">Phone:</span> (123) 456-7890
                <br />
                <span className="text-muted-foreground">Email:</span> hello@resonancedigital.in
              </p>
            </div>
            <div>
              <p className="mb-3 text-xs tracking-widest text-muted-foreground">MUMBAI</p>
              <p className="text-sm leading-relaxed">
                Resonance Digital Studios
                <br />
                Andheri West, Mumbai 400053, IN
                <br />
                <span className="text-muted-foreground">Phone:</span> +91 22 5555 7398
                <br />
                <span className="text-muted-foreground">Email:</span> hello@resonancedigital.in
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Resonance Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Dribbble</a>
            <a href="#">X</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
