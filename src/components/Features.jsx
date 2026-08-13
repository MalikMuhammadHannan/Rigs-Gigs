import { useState } from "react";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import {
  FaVolumeUp,
  FaMicrophoneAlt,
  FaDesktop,
  FaCompactDisc,
  FaMusic,
  FaLightbulb,
} from "react-icons/fa";

import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    key: "speakers",
    category: "speakers",
    video: "https://res.cloudinary.com/npnyplwu/video/upload/f_auto,q_auto/feature-1.mp4",
    icon: FaVolumeUp,
    stationsLabel: "Active & Passive // Indoor & Outdoor",
    subtitle: "Speaker Packages",
    title: "Speaker Packages",
    description:
      "Speaker packages, active and passive options, with or without a mixing desk, suitable for small indoor or large outdoor events.",
    tags: ["Active", "Passive", "Mixing Desk Optional"],
    buttons: ["Specs ", "Request a Quote "],
  },
  {
    key: "pa",
    category: "pa",
    video: "https://res.cloudinary.com/npnyplwu/video/upload/f_auto,q_auto/feature-2.mp4",
    icon: FaMicrophoneAlt,
    stationsLabel: "Speakers // Mixers // Microphones",
    subtitle: "PA Systems",
    title: "PA System Packages",
    description:
      "PA system packages includes Speakers, Mixers and Microphones, with or without a sound engineer.",
    tags: ["Sound Engineer Optional", "Wired & Wireless Mics"],
    buttons: ["Specs ", "Request a Quote "],
  },
  {
    key: "av",
    category: "av",
    video: "https://res.cloudinary.com/npnyplwu/video/upload/f_auto,q_auto/feature-3.mp4",
    icon: FaDesktop,
    stationsLabel: "TVs // LED Walls // Projectors",
    subtitle: "Audio Visual",
    title: "Audio Visual",
    description:
      "AV rental Microphones, TVs, LED Walls, Projectors, Screens, Staging & Video for Hybrid and In-Person Events.",
    tags: ["Hybrid Events", "LED Walls", "Staging & Video"],
    buttons: ["Specs ", "Request a Quote "],
  },
  {
    key: "dj",
    category: "dj",
    video: "https://res.cloudinary.com/npnyplwu/video/upload/f_auto,q_auto/feature-4.mp4",
    icon: FaCompactDisc,
    stationsLabel: "Pioneer // Technics // Controllers",
    subtitle: "DJ Equipment",
    title: "DJ Equipment",
    description:
      "DJ kit hire Pioneer DJ Mixers, CDJ Decks, DJ Controllers, Technics 1210 Record Decks, DJ Tables & Booths.",
    tags: ["Pioneer CDJs", "Technics 1210", "DJ Booths"],
    buttons: ["Specs ", "Request a Quote "],
  },
  {
    key: "live",
    category: "live",
    video: "https://res.cloudinary.com/npnyplwu/video/upload/f_auto,q_auto/feature-5.mp4",
    icon: FaMusic,
    stationsLabel: "Backline // Staging // Lighting",
    subtitle: "Live Music & Backline",
    title: "Live Music & Backline",
    description:
      "Sound, Backline, Microphones, Instruments, Staging & Lighting for all your Live performances.",
    tags: ["Backline", "Staging", "Instruments"],
    buttons: ["Specs ", "Request a Quote "],
  },
  {
    key: "lighting",
    category: "lighting",
    video: "https://res.cloudinary.com/npnyplwu/video/upload/f_auto,q_auto/feature-6.mp4",
    icon: FaLightbulb,
    stationsLabel: "Effects // Smoke // Conferences & Parties",
    subtitle: "Lighting and Effects",
    title: "Lighting and Effects",
    description:
      "Lighting hire, special effects and smoke machines for conferences, parties and live performances, perfect for indoors or outdoor events in London. We stock effects for hire.",
    tags: ["Smoke Machines", "Stage Lighting", "Special Effects"],
    buttons: ["Specs ", "Request a Quote "],
  },
];

const FILTERS = [
  { key: "all", label: "All Packages" },
  { key: "speakers", label: "Speakers" },
  { key: "pa", label: "PA Systems" },
  { key: "av", label: "Audio Visual" },
  { key: "dj", label: "DJ Equipment" },
  { key: "live", label: "Live Music" },
  { key: "lighting", label: "Lighting" },
];

const ServiceCard = ({ service }) => {
  const Icon = service.icon;

  return (
    <div className="package-card stage-glow-hover flex flex-col overflow-hidden rounded-lg border border-yellow-300/20 bg-yellow-50 text-black">
      <div className="relative h-40 w-full overflow-hidden">
        <video
          src={service.video}
          loop
          muted
          autoPlay
          playsInline
          className="size-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
        <p className="absolute left-4 top-4 font-general text-[10px] uppercase text-yellow-300">
          {service.stationsLabel}
        </p>
        <div className="package-icon absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-yellow-300 text-black transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,210,0,0.8)]">
          <Icon size={16} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="font-general text-[10px] uppercase text-black/50">
            {service.subtitle}
          </p>
          <h3 className="font-zentry text-xl font-black uppercase leading-tight">
            {service.title}
          </h3>
        </div>

        <p className="font-circular-web text-sm text-black/70">
          {service.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-black px-3 py-1 font-general text-[9px] uppercase text-yellow-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex gap-3 pt-4">
          <Button
            title={service.buttons[0]}
            containerClass="!bg-black !text-yellow-300 px-5 py-2 text-[10px]"
          />
          <Button
            title={service.buttons[1]}
            containerClass="bg-yellow-300 px-5 py-2 text-[10px]"
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
          />
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleServices =
    activeFilter === "all"
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  useGSAP(
    () => {
      gsap.fromTo(
        ".package-card",
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".packages-grid",
            start: "top 85%",
          },
        }
      );
    },
    { dependencies: [activeFilter] }
  );

  return (
    <section id="packages" className="bg-black pb-32 pt-20">
      <div className="container mx-auto px-3 md:px-10">
        <div className="mb-4 flex flex-col items-center gap-2 text-center">
          <p className="font-general text-sm uppercase text-yellow-500 md:text-[10px]">
            Popular Hire Packages
          </p>
          <h2 className="font-zentry text-3xl font-black uppercase text-white md:text-5xl">
            Everything your event needs
          </h2>
        </div>

        <div className="mb-10 mt-8 flex flex-wrap justify-center gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={clsx(
                "cursor-pointer rounded-full border px-5 py-2 font-general text-xs uppercase transition-colors",
                activeFilter === filter.key
                  ? "border-yellow-300 bg-yellow-300 text-black"
                  : "border-white/20 text-white hover:border-yellow-300 hover:text-yellow-300"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="packages-grid grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {visibleServices.map((service) => (
            <ServiceCard key={service.key} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
