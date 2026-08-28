import icedCoffeeBeads from "../assets/iced-coffee-beads.png";
import interiorSeatingWarm from "../assets/interior-seating-warm.png";
import coffeeCheesecake from "../assets/coffee-cheesecake.png";
import interiorDaylight from "../assets/interior-daylight.png";
import storefrontDay from "../assets/storefront-day.png";
import plaqueOlaisha from "../assets/plaque-olaisha.png";

const IMAGES = [
  { src: interiorSeatingWarm, alt: "Warm seating area with white chairs and wooden tables", span: "sm:col-span-2" },
  { src: icedCoffeeBeads, alt: "Iced coffee beside prayer beads and a wooden tic-tac-toe board", span: "" },
  { src: coffeeCheesecake, alt: "Iced coffee and cheesecake slice served on a wooden tray", span: "" },
  { src: interiorDaylight, alt: "Bright daylight view of the café seating area", span: "sm:col-span-2" },
  { src: storefrontDay, alt: "MEDAD Café storefront during the day with greenery", span: "" },
  { src: plaqueOlaisha, alt: "MEDAD Olaisha signage plaque", span: "" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-sand-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-pine-600">A Look Inside</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">Gallery</h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {IMAGES.map((image) => (
            <div key={image.src} className={`group overflow-hidden rounded-sm ${image.span}`}>
              <img
                src={image.src}
                alt={image.alt}
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
