import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-sand-50/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          className={`font-display text-2xl font-semibold tracking-wide transition-colors ${
            scrolled ? "text-espresso-900" : "text-sand-50"
          }`}
        >
          MEDAD <span className="align-middle text-sm font-body font-light">مداد</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-[0.15em] transition-colors hover:text-pine-500 ${
                scrolled ? "text-espresso-800" : "text-sand-50"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            className={`rounded-full border px-5 py-2 text-sm uppercase tracking-[0.15em] transition-colors ${
              scrolled
                ? "border-espresso-800 text-espresso-800 hover:bg-espresso-800 hover:text-sand-50"
                : "border-sand-50 text-sand-50 hover:bg-sand-50 hover:text-espresso-900"
            }`}
          >
            Find Us
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
          className={`flex flex-col gap-1.5 md:hidden ${scrolled ? "text-espresso-900" : "text-sand-50"}`}
        >
          <span className={`block h-px w-6 bg-current transition-transform ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-transform ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 bg-sand-50 px-6 pb-6 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-sm font-medium uppercase tracking-[0.15em] text-espresso-800"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
