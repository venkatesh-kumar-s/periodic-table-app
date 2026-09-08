import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";

const facts = [
  {
    title: "Platinum is 30× rarer than gold!",
    description:
      "It is one of the rarest metals in Earth's crust, making it extremely valuable.",
    image:
      "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Platinum survives extreme corrosion",
    description:
      "It resists corrosion even in aqua regia, a powerful acid mixture.",
    image:
      "https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Used in catalytic converters",
    description:
      "Platinum helps reduce harmful emissions in modern automobiles.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Excellent electrical conductor",
    description: "Widely used in precision electronics and laboratory devices.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Highly valued in jewelry",
    description:
      "Its shine and durability make it one of the most premium jewelry metals.",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function DidYouKnowCard() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % facts.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? facts.length - 1 : prev - 1));
  };

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full rounded-2xl border border-cyan-500/20 p-1 shadow-[0_0_30px_rgba(0,180,255,0.08)]">
      {/* Header */}
      <div className="p-3 flex justify-between">
        <div className="flex items-center gap-2">
          <Lightbulb size={18} className="text-yellow-400" />

          <h3 className="text-sm tracking-wide text-[#8AA8D6]">
            Did You Know?
          </h3>
        </div>

        {/* Dots */}
        <div className="flex items-center gap-1">
          {facts.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeIndex === index ? "w-4 bg-cyan-400" : "w-1 bg-[#3A4B65]"
              }`}
            />
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="border border-cyan-500/20 p-2 h-1/5 rounded-md shadow-2xl ">
        <p className="text-md text-yellow-300"> {facts[activeIndex].title}</p>
        <div className="relative transition duration-300">
          <p className="text-xs text-[#8AA8D6] mt-2 mb-2">
            {facts[activeIndex].description}
          </p>
          <img
            src={facts[activeIndex].image}
            alt={facts[activeIndex].title}
            className="w-full h-28 rounded-md absolute shadow-lg object-cover"
          />
          <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl" />
        </div>
      </div>
    </div>
  );
}
