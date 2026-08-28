import storefrontNight from "../assets/storefront-night.png";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <img
        src={storefrontNight}
        alt="MEDAD Café storefront at night, glowing sign above the entrance"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/70 via-espresso-950/60 to-espresso-950/80" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-sand-50">
        <p className="mb-5 text-sm uppercase tracking-[0.5em] text-sand-200">Est. in Al Olaisha</p>
        <h1 className="font-display text-6xl font-semibold leading-none sm:text-8xl">MEDAD</h1>
        <p className="mt-3 font-display text-3xl italic text-sand-200">مداد</p>
        <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-sand-100 sm:text-lg">
          A quiet corner for specialty coffee, fresh desserts, and unhurried conversation.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#menu"
            className="rounded-full bg-pine-600 px-8 py-3 text-sm uppercase tracking-[0.2em] text-sand-50 transition-colors hover:bg-pine-500"
          >
            View Menu
          </a>
          <a
            href="#visit"
            className="rounded-full border border-sand-50 px-8 py-3 text-sm uppercase tracking-[0.2em] text-sand-50 transition-colors hover:bg-sand-50 hover:text-espresso-900"
          >
            Visit Us
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-sand-50"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 4v15M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
