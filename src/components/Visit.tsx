const HOURS = [
  { day: "Saturday – Wednesday", time: "7:00 AM – 11:00 PM" },
  { day: "Thursday – Friday", time: "7:00 AM – 12:00 AM" },
];

export default function Visit() {
  return (
    <section id="visit" className="bg-pine-900 py-24 text-sand-50">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-pine-300">Come See Us</p>
          <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">Visit MEDAD</h2>

          <div className="mt-10 space-y-8">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-pine-300">Location</h3>
              <p className="mt-2 text-lg">Al Olaisha, Riyadh, Saudi Arabia</p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-pine-300">Hours</h3>
              <div className="mt-2 space-y-1">
                {HOURS.map((row) => (
                  <div key={row.day} className="flex justify-between gap-8 text-lg">
                    <span>{row.day}</span>
                    <span className="text-sand-200">{row.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-pine-300">Contact</h3>
              <p className="mt-2 text-lg">+966 XX XXX XXXX</p>
              <p className="text-lg">hello@medadcafe.com</p>
            </div>

            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="rounded-full border border-sand-50 px-6 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-sand-50 hover:text-pine-900"
              >
                Instagram
              </a>
              <a
                href="#"
                className="rounded-full border border-sand-50 px-6 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-sand-50 hover:text-pine-900"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>

        <div className="h-80 w-full overflow-hidden rounded-sm lg:h-full">
          <iframe
            title="MEDAD Café location map"
            src="https://maps.google.com/maps?q=Al%20Olaisha%2C%20Riyadh%2C%20Saudi%20Arabia&t=&z=14&ie=UTF8&iwloc=&output=embed"
            className="h-full w-full grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
