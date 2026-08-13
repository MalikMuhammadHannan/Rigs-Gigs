import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";
import { FaWhatsapp } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";

import Button from "./Button";
import VideoPreview from "./VideoPreview";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);

  const totalVideos = 4;
  const nextVdRef = useRef(null);
  const heroContentRef = useRef(null);

  const handleVideoLoad = () => {
    setLoadedVideos((prev) => prev + 1);
  };

  useEffect(() => {
    if (loadedVideos === totalVideos - 1) {
      setLoading(false);
    }
  }, [loadedVideos]);

  const handleMiniVdClick = () => {
    setHasClicked(true);

    setCurrentIndex((prevIndex) => (prevIndex % totalVideos) + 1);
  };

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1.1,
          ease: "power2.inOut",
          onStart: () => nextVdRef.current.play(),
        });
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.6,
          ease: "power2.inOut",
        });
      }
    },
    {
      dependencies: [currentIndex],
      revertOnUpdate: true,
    }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });

    // Stage-lights sweeping in: subtle parallax zoom + drift on the
    // background video and a fade on the copy as the section scrolls away.
    gsap.to("#hero-bg-video", {
      scale: 1.18,
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.to(heroContentRef.current, {
      yPercent: -35,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  // Stage-lights-coming-up entrance: ticker, headline, subtext and CTAs
  // fade + slide in with a staggered delay once the hero video is ready.
  useGSAP(
    () => {
      if (loading) return;

      gsap.fromTo(
        [".hero-ticker", ".hero-tag", ".hero-headline", ".hero-subtext", ".hero-ctas"],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.16,
          delay: 0.2,
        }
      );
    },
    { dependencies: [loading] }
  );

  const getVideoSrc = (index) => `
  https://res.cloudinary.com/npnyplwu/video/upload/f_auto,q_auto/hero-${index}.mp4
  `;

  return (
    <div id="hero" className="relative h-dvh w-screen overflow-x-hidden">
      {loading && (
        <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-yellow-50">
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}

      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-yellow-50"
      >
        <div className="absolute left-0 top-0 size-full overflow-hidden">
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <VideoPreview>
              <div
                onClick={handleMiniVdClick}
                className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
              >
                <video
                  ref={nextVdRef}
                  src={getVideoSrc((currentIndex % totalVideos) + 1)}
                  loop
                  muted
                  playsInline
                  id="current-video"
                  className="size-64 origin-center scale-150 object-cover object-center"
                  onLoadedData={handleVideoLoad}
                />
              </div>
            </VideoPreview>
          </div>

          <video
            ref={nextVdRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            playsInline
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
          <video
            id="hero-bg-video"
            src={getVideoSrc(
              currentIndex === totalVideos - 1 ? 1 : currentIndex
            )}
            autoPlay
            loop
            muted
            playsInline
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />
        </div>

        <h1 className="special-font hero-heading pointer-events-none absolute bottom-5 right-5 z-40 text-yellow-50">
          R<b>I</b>GS
        </h1>

        <div
          ref={heroContentRef}
          className="absolute left-0 top-0 z-40 size-full"
        >
          <div className="hero-ticker flex w-full flex-wrap items-center gap-x-4 gap-y-1 px-5 pt-28 font-general text-[10px] uppercase text-yellow-300 sm:px-10 sm:pt-32 md:text-xs">
            <span>London // Open 24 Hours a Day, 7 Days a Week</span>
            <span className="text-white/30">|</span>
            <span className="text-white">Speakers // PA // DJ // AV // Lighting</span>
            <span className="text-white/30">|</span>
            <span className="text-white">Delivered in Under 2 Hours</span>
          </div>

          <div className="mt-8 px-5 sm:px-10">
            <p className="hero-tag font-general text-sm uppercase tracking-wide text-yellow-300 md:text-base">
              Event &amp; AV Equipment Hire // London
            </p>

            <h1 className="hero-headline mt-3 max-w-3xl font-zentry text-4xl font-black uppercase leading-[0.95] text-white sm:text-5xl md:text-6xl lg:text-7xl">
              We c<b>a</b>n deliver <br /> in <b>u</b>nder 2 hours
            </h1>

            <p className="hero-subtext mb-6 mt-4 max-w-md font-robert-regular text-white/80 md:text-lg">
              Need help fast? No problem. Open when you need us — 24 hours a
              day, 7 days a week. Speakers, PA systems, DJ kit, live sound,
              lighting &amp; AV for concerts, weddings and corporate events
              across London.
            </p>

            <div className="hero-ctas flex flex-wrap gap-4">
              <Button
                id="get-quote"
                title="Get a Free Quote"
                leftIcon={<TiLocationArrow />}
                containerClass="bg-yellow-300 flex-center gap-1"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              />
              <Button
                id="whatsapp-hero"
                href="https://wa.me/447944194709"
                title="WhatsApp Us Now"
                leftIcon={<FaWhatsapp />}
                containerClass="!bg-transparent border border-yellow-300 !text-yellow-300 flex items-center gap-2"
              />
            </div>
          </div>
        </div>
      </div>

      <h1 className="special-font hero-heading pointer-events-none absolute bottom-5 right-5 text-black">
        R<b>I</b>GS
      </h1>
    </div>
  );
};

export default Hero;
