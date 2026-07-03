import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export interface SectionLink {
  id: string;
  label: string;
  index: string;
}

export default function Nav({ sections }: { sections: SectionLink[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(sections[0]?.id);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[150] flex items-center justify-between px-6 py-5 transition-colors duration-300 md:px-14 ${
          scrolled ? "bg-[#f2f1ed]/85 backdrop-blur-md border-b border-black/10" : ""
        }`}
      >
        <button
          data-cursor-hover
          onClick={() => go("hero")}
          className="font-display text-sm font-bold uppercase tracking-[0.2em]"
        >
          Смоленск<span className="text-[#ff4d1c]">Медиа</span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {sections.map((s) => (
            <button
              key={s.id}
              data-cursor-hover
              onClick={() => go(s.id)}
              className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
                activeId === s.id ? "text-[#ff4d1c]" : "text-black/60 hover:text-black"
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <button
          data-cursor-hover
          onClick={() => go("contact")}
          className="hidden rounded-full bg-[#0d0d0d] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#ff4d1c] md:inline-flex"
        >
          Оставить заявку
        </button>

        <button
          data-cursor-hover
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-[#f2f1ed]/80 md:hidden"
          aria-label="Меню"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-[140] flex flex-col justify-center gap-6 bg-[#0d0d0d] px-8 text-[#f2f1ed] md:hidden">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => go(s.id)}
              className="flex items-baseline gap-4 text-left"
            >
              <span className="font-display text-xs text-white/40">{s.index}</span>
              <span className="font-display text-3xl font-bold uppercase">{s.label}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
