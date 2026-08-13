import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { FaBolt } from "react-icons/fa";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const BULLETS = [
  "A reputation for fantastic service",
  "We will deliver beyond your expectations",
  "Read our reviews to see what our customers have to say",
  "You can trust us to deliver on point for your event",
  "Our friendly, skilled team are ready to help you",
];

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation
      .to(
        ".about-caption",
        {
          opacity: 0,
          y: -16,
          duration: 0.3,
          ease: "power1.out",
        },
        0
      )
      .to(
        ".mask-clip-path",
        {
          width: "100vw",
          height: "100vh",
          borderRadius: 0,
          ease: "power2.inOut",
        },
        0
      );

    gsap.from(".about-bullet", {
      opacity: 0,
      y: 24,
      duration: 0.8,
      ease: "power2.out",
      stagger: 0.12,
      scrollTrigger: {
        trigger: ".about-bullets",
        start: "top 85%",
      },
    });
  });

  return (
    <div id="about-us" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase text-yellow-500 md:text-[10px]">
          Small Business // Big Heart
        </p>

        <AnimatedTitle
          title="We are a small b<b>u</b>siness <br /> with a b<b>i</b>g heart"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p>
            Rigs &amp; Gigs supplies speakers, PA systems, DJ equipment,
            live sound, lighting and AV production for concerts, weddings,
            corporate events and DJ nights across London.
          </p>
          <p className="text-gray-500">
            Nobody beats us on price. Nobody — and our friendly team of
            event production experts and sound engineers is ready to help.
          </p>
        </div>

        <ul className="about-bullets mt-8 flex w-full max-w-2xl flex-col gap-3 px-5 sm:px-10">
          {BULLETS.map((bullet) => (
            <li
              key={bullet}
              className="about-bullet flex items-center gap-3 rounded-lg border border-black/10 bg-white/60 px-4 py-3 font-circular-web text-sm text-black/80 shadow-sm"
            >
              <FaBolt className="shrink-0 text-violet-300" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <video
            src="https://res.cloudinary.com/npnyplwu/video/upload/f_auto,q_auto/16510380-hd_1920_1080_60fps.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>

        <p className="about-caption absolute inset-x-0 top-[62vh] mx-auto max-w-md px-5 text-center font-circular-web text-sm text-black/70 sm:top-[66vh] sm:text-base">
          Full-service AV production — from a single DJ booth to a
          festival-scale rig — delivered and set up by our own crew.
        </p>
      </div>
    </div>
  );
};

export default About;
