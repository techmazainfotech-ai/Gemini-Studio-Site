import { useState } from "react";
import { MessageSquare, Phone, Plus, Youtube, Linkedin, Instagram } from "lucide-react";

const channels = [
  { label: "AI inquiry", href: "#contact", Icon: MessageSquare },
  { label: "Call", href: "tel:+919999999999", Icon: Phone },
  { label: "YouTube", href: "https://youtube.com", Icon: Youtube },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
];

export function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* expanded items */}
      <div
        className={`flex flex-col items-end gap-2.5 transition-all duration-300 ${
          open
            ? "pointer-events-auto scale-100 opacity-100 translate-y-0"
            : "pointer-events-none scale-95 opacity-0 translate-y-4"
        }`}
      >
        {channels.map(({ label, href, Icon }, i) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={label}
            className="group flex items-center gap-3"
            style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
          >
            <span className="rounded-[4px] border border-white/10 bg-background/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-foreground/70 opacity-0 shadow-sm backdrop-blur-md transition group-hover:opacity-100">
              {label}
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-[12px] border border-white/10 bg-background/80 text-foreground shadow-sm backdrop-blur-md transition hover:border-brand hover:bg-brand hover:text-brand-foreground">
              <Icon className="h-4 w-4" />
            </span>
          </a>
        ))}
      </div>

      {/* trigger */}
      <div className="relative">
        {/* Pulse effect for "chat icon" vibe */}
        {!open && <span className="absolute inset-0 animate-ping rounded-[12px] bg-brand/40" />}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close contact menu" : "Open contact menu"}
          aria-expanded={open}
          className={`relative grid h-12 w-12 place-items-center rounded-[12px] shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 ${
            open
              ? "border border-white/10 bg-background text-foreground"
              : "bg-brand text-brand-foreground"
          }`}
        >
          {open ? (
            <Plus className="h-6 w-6 rotate-45" />
          ) : (
            <MessageSquare className="h-6 w-6 fill-current" />
          )}
        </button>
      </div>
    </div>
  );
}
