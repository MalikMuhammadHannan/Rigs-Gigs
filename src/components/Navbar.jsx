import clsx from "clsx";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { useWindowScroll } from "react-use";
import { TiLocationArrow } from "react-icons/ti";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

import Button from "./Button";
import { useSound } from "../context/SoundContext";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "Hire Packages", href: "#packages" },
  { label: "About", href: "#about-us" },
  { label: "Services", href: "#ourservices" },
  { label: "Contact", href: "#contact" },
];

const NavBar = () => {
  const { muted, toggleMute } = useSound();

  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      navContainerRef.current.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true);
      navContainerRef.current.classList.add("floating-nav");
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.3,
      ease: "power2.inOut",
    });
  }, [isNavVisible]);

  return (
    <>
      {/* <div className="urgent-banner fixed inset-x-0 top-0 z-[70] flex h-9 items-center justify-center gap-2 bg-violet-300 px-4 text-center font-general text-[10px] uppercase tracking-wide text-white sm:text-xs">
        <span className="urgent-glow font-black text-yellow-300">
          For urgent bookings call{" "}
          <a href="tel:08000029605" className="underline-offset-2 hover:underline">
            0800 002 9605
          </a>
        </span>
        <span className="hidden text-white/50 sm:inline">|</span>
        <a
          href="https://wa.me/447944194709"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1 text-white/90 hover:text-yellow-300 sm:inline-flex"
        >
          <FaWhatsapp /> WhatsApp us
        </a>
      </div> */}

      <div
        ref={navContainerRef}
        className="fixed inset-x-0 top-2 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
      >
        <header className="absolute top-1/2 w-full -translate-y-1/2">
          <nav className="flex size-full items-center justify-between p-4">
            <div className="flex items-center gap-7">
              <a href="#hero" className="flex items-center gap-2">
                <img
                  src="/img/logo.png"
                  alt="Rigs & Gigs — Event & AV Equipment Hire, London"
                  className="w-10"
                />
                <span className="special-font hidden font-zentry text-lg font-black uppercase text-white sm:block">
                  R<b>i</b>gs &amp; G<b>i</b>gs
                </span>
              </a>

              <Button
                href="tel:08000029605"
                title="0800 002 9605"
                leftIcon={<FaPhoneAlt />}
                containerClass="bg-yellow-300 md:flex hidden items-center justify-center gap-2"
              />
            </div>

            <div className="flex h-full items-center">
              <div className="hidden md:block">
                {navItems.map((item) => (
                  <a key={item.label} href={item.href} className="nav-hover-btn">
                    {item.label}
                  </a>
                ))}
              </div>

              <button
                onClick={toggleMute}
                aria-label={muted ? "Unmute ambient sound" : "Mute ambient sound"}
                className="ml-10 flex items-center space-x-0.5"
              >
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className={clsx("indicator-line", { active: !muted })}
                    style={{ animationDelay: `${bar * 0.1}s` }}
                  />
                ))}
              </button>

              <Button
                title="Get a Quote"
                rightIcon={<TiLocationArrow />}
                containerClass="ml-6 bg-yellow-300 hidden md:flex items-center gap-1"
                onClick={() =>
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                }
              />
            </div>
          </nav>
        </header>
      </div>
    </>
  );
};

export default NavBar;
