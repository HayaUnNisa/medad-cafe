import { useState } from "react";
import { menuCategories } from "../data/menu";

export default function Menu() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const active = menuCategories.find((c) => c.id === activeId) ?? menuCategories[0];

  return (
    <section id="menu" className="bg-espresso-900 py-24 text-sand-50">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-pine-300">What We Serve</p>
          <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">Our Menu</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-sand-200">
            A preview of what's on offer — full menu and prices available in-café.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveId(category.id)}
              className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.15em] transition-colors ${
                activeId === category.id
                  ? "border-pine-400 bg-pine-600 text-sand-50"
                  : "border-espresso-700 text-sand-200 hover:border-pine-400"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
          {active.items.map((item) => (
            <div key={item.name} className="flex items-start justify-between gap-4 border-b border-espresso-700 pb-5">
              <div>
                <h3 className="font-display text-xl font-medium text-sand-50">{item.name}</h3>
                <p className="mt-1 text-sm text-sand-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
