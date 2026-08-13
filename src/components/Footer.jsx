import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaClock } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const whoWeAre = [
  { label: "About Us", href: "#about-us" },
  { label: "Meet the Team", href: "#about-us" },
  { label: "Our Pricing Policy", href: "#packages" },
  { label: "FAQs", href: "#contact" },
  { label: "Delivery & Collection", href: "#ourservices" },
  { label: "Customer Reviews", href: "#testimonials" },
];

const packages = [
  { label: "Speakers", href: "#packages" },
  { label: "PA Systems", href: "#packages" },
  { label: "DJ Equipment", href: "#packages" },
  { label: "Backline", href: "#packages" },
  { label: "Audio Visual & Mics", href: "#packages" },
  { label: "Lighting & Effects", href: "#packages" },
];

const services = [
  { label: "Services", href: "#ourservices" },
  { label: "Hybrid In-Person & Virtual", href: "#packages" },
  { label: "Venue Services", href: "#ourservices" },
  { label: "Request a Quote", href: "#contact" },
  { label: "Request a Call Back", href: "#contact" },
];

const FooterColumn = ({ title, links }) => (
  <div className="footer-column">
    <h3 className="font-general text-xs uppercase text-yellow-300">{title}</h3>
    <ul className="mt-4 flex flex-col gap-3">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            className="font-circular-web text-sm text-white/70 hover:text-yellow-300"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".footer-column",
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: "footer", start: "top 90%" },
      }
    );
  });

  return (
    <footer className="w-screen bg-black text-white">
      <div className="container mx-auto grid gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="footer-column lg:col-span-1">
          <h2 className="special-font font-zentry text-3xl font-black uppercase text-yellow-300">
            R<b>i</b>gs &amp; G<b>i</b>gs
          </h2>
          <p className="mt-4 font-circular-web text-sm text-white/60">
            Event &amp; AV Equipment Hire, London. Speakers, PA systems, DJ
            kit, live sound, lighting and AV production for concerts,
            weddings, corporate events and DJ nights.
          </p>

          <div className="mt-6 flex flex-col gap-2 font-general text-xs text-white/70">
            <div className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-yellow-300" />
              <span>Gypsy Corner, 12 Jenner Avenue, Acton, London, W3 6EQ</span>
            </div>
            <div className="flex items-start gap-2">
              <FaClock className="mt-1 shrink-0 text-yellow-300" />
              <span>Open 24 hours a day, 7 days a week</span>
            </div>
            <a
              href="tel:08000029605"
              className="flex items-start gap-2 hover:text-yellow-300"
            >
              <FaPhoneAlt className="mt-1 shrink-0 text-yellow-300" />
              <span>0800 002 9605</span>
            </a>
            <a
              href="https://wa.me/447944194709"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 hover:text-yellow-300"
            >
              <FaWhatsapp className="mt-1 shrink-0 text-yellow-300" />
              <span>+44 7944 194709 (urgent bookings)</span>
            </a>
          </div>
        </div>

        <FooterColumn title="Who We Are" links={whoWeAre} />
        <FooterColumn title="Packages" links={packages} />
        <FooterColumn title="Services" links={services} />
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 p-6 font-general text-[10px] uppercase text-white/50 md:flex-row lg:px-10">
          <p className="text-center md:text-left">
            © 2026 Rigs &amp; Gigs. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#privacy-policy" className="hover:text-yellow-300">
              Privacy Policy
            </a>
            <a href="#terms-of-service" className="hover:text-yellow-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
