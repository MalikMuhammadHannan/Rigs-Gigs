import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import {
  FaClock,
  FaTags,
  FaHeadphonesAlt,
  FaBolt,
  FaShippingFast,
  FaStar,
} from "react-icons/fa";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    icon: FaClock,
    title: "Open 24/7",
    description: "Open when you need us, 24 hours a day, 7 days a week.",
  },
  {
    icon: FaTags,
    title: "Price Match Promise",
    description: "Nobody beats us on price. Nobody.",
  },
  {
    icon: FaHeadphonesAlt,
    title: "AV Production Experts",
    description:
      "A friendly and responsive team of event production experts and sound engineers, ready to help.",
  },
  {
    icon: FaBolt,
    title: "Responsive Service",
    description:
      "We can cater for all, from complex hires to complex events. Our service is flexible, and we cover all hours. We'll bend over backwards to get what you need, when you need it.",
  },
  {
    icon: FaShippingFast,
    title: "Last Minute Requests",
    description:
      "Quick turn around service, urgent items delivered in 2 hours. For urgent hires, call/WhatsApp +447944194709.",
  },
  {
    icon: FaStar,
    title: "Customer Always First",
    description:
      "We're a small business with a big heart, and a reputation for top service. Don't take our word for it. Check our Google star ratings.",
  },
];

const WhyChooseUs = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".reason-card",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".reasons-grid",
          start: "top 85%",
        },
      }
    );
  });

  return (
    <section id="ourservices" className="bg-blue-200 py-24">
      <div className="container mx-auto px-5 md:px-10">
        <div className="mb-14 flex flex-col items-center gap-4 text-center">
          <p className="font-general text-sm uppercase text-yellow-300 md:text-[10px]">
            Why Book With Us
          </p>
          <AnimatedTitle
            title="Why cho<b>o</b>se <br /> R<b>i</b>gs &amp; G<b>i</b>gs"
            containerClass="!text-white"
          />
        </div>

        <div className="reasons-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="reason-card group relative flex flex-col gap-4 rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-300 ease-[cubic-bezier(0.65,0.05,0.36,1)] hover:-translate-y-1 hover:border-yellow-300/60 hover:bg-white/10"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-violet-300 text-white transition-shadow duration-300 group-hover:shadow-[0_0_22px_rgba(255,210,0,0.7)]">
                  <Icon size={18} />
                </span>

                <span className="flex items-end gap-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {[1, 2, 3, 4].map((bar) => (
                    <span
                      key={bar}
                      className="equalizer-bar h-4"
                      style={{ animationDelay: `${bar * 0.08}s` }}
                    />
                  ))}
                </span>
              </div>

              <h3 className="font-zentry text-lg font-black uppercase text-white">
                {title}
              </h3>
              <p className="font-circular-web text-sm text-white/70">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
