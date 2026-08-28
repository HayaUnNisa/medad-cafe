import interiorShelves from "../assets/interior-shelves.png";
import counterTreats from "../assets/counter-treats.png";

export default function About() {
  return (
    <section id="about" className="bg-sand-50 py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        <div className="relative">
          <img
            src={interiorShelves}
            alt="MEDAD Café interior with wooden shelving and a communal table"
            className="w-full rounded-sm object-cover shadow-xl"
          />
          <img
            src={counterTreats}
            alt="Coffee counter with pastries at MEDAD Café"
            className="absolute -bottom-10 -right-6 hidden w-56 rounded-sm border-4 border-sand-50 object-cover shadow-xl sm:block"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-pine-600">Our Story</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
            A space made for slowing down
          </h2>
          <p className="mt-6 text-base leading-relaxed text-espresso-700">
            MEDAD began with a simple idea: coffee should be an invitation to pause. Every cup is
            crafted with care, from bean to brew, and served in a room designed to feel like an
            extension of home — warm wood, soft light, and quiet corners for reading, working, or
            catching up with friends.
          </p>
          <p className="mt-4 text-base leading-relaxed text-espresso-700">
            Our name, مداد — meaning "ink" — reflects what we hope this place inspires: stories
            written over a slow cup of coffee.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-espresso-200 pt-8">
            <div>
              <p className="font-display text-3xl font-semibold text-pine-600">100%</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-espresso-600">Specialty Beans</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-pine-600">Daily</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-espresso-600">Fresh Bakes</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-pine-600">7</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-espresso-600">Days a Week</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
