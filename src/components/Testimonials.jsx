import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { TiStarFullOutline } from "react-icons/ti";

import AnimatedTitle from "./AnimatedTitle";

const REVIEWS = [
  {
    name: "Sarah M.",
    event: "Wedding, Acton",
    quote:
      "Rigs & Gigs saved our wedding reception. The PA and lighting package looked incredible and the team set everything up without us lifting a finger.",
  },
  {
    name: "James K.",
    event: "Corporate Conference",
    quote:
      "Needed an LED wall and full AV for a hybrid conference with two days' notice. They delivered, rigged it and had an engineer on-site all day. Faultless.",
  },
  {
    name: "Priya R.",
    event: "DJ Night, Shoreditch",
    quote:
      "Booked Pioneer CDJs and a DJ booth last minute — delivered in under two hours, exactly as promised. Nobody in London beats their prices.",
  },
  {
    name: "Tom H.",
    event: "Live Band, Festival Stage",
    quote:
      "Backline, staging and lighting for our outdoor stage was spot on. Friendly crew, proper gear, and they stayed until the last band left the stage.",
  },
  {
    name: "Aisha B.",
    event: "Private Party",
    quote:
      "Small business with a genuinely big heart. They bent over backwards to fit our budget and the sound quality was better than venues twice the price.",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  useGSAP(
    () => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power2.inOut" }
      );
    },
    { dependencies: [activeIndex] }
  );

  const active = REVIEWS[activeIndex];

  return (
    <section
      id="testimonials"
      className="bg-black py-24 text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto px-5 md:px-10">
        <div className="mb-14 flex flex-col items-center gap-4 text-center">
          <p className="font-general text-sm uppercase text-yellow-300 md:text-[10px]">
            Reviews
          </p>
          <AnimatedTitle
            title="What custom<b>e</b>rs say <br /> ab<b>o</b>ut us"
            containerClass="!text-white"
          />
        </div>

        <div className="mx-auto max-w-2xl">
          <div
            ref={cardRef}
            className="rounded-2xl border border-yellow-300/20 bg-white/5 p-8 text-center shadow-[0_0_30px_rgba(123,63,228,0.25)] sm:p-10"
          >
            <div className="mb-4 flex justify-center gap-1 text-yellow-300">
              {[1, 2, 3, 4, 5].map((star) => (
                <TiStarFullOutline key={star} />
              ))}
            </div>

            <p className="font-circular-web text-lg text-white/90 sm:text-xl">
              &ldquo;{active.quote}&rdquo;
            </p>

            <div className="mt-6 font-general text-xs uppercase text-white/50">
              {active.name} &mdash; {active.event}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {REVIEWS.map((review, index) => (
              <button
                key={review.name}
                aria-label={`Show review from ${review.name}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-8 bg-yellow-300"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
