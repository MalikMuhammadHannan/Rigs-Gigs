import { useState } from "react";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import BookASeat from "./BookASeat";

gsap.registerPlugin(ScrollTrigger);

const ImageClipBox = ({ src, clipClass }) => (
  <div className={clipClass}>
    <img src={src} />
  </div>
);

const EVENT_TYPES = [
  "Speaker Packages",
  "PA Systems",
  "Audio Visual",
  "DJ Equipment",
  "Live Music & Backline",
  "Lighting and Effects",
  "Not Sure Yet",
];

const URGENCY_OPTIONS = ["Standard", "Same Day", "Urgent — 2hr Delivery"];

const inputClass =
  "w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 font-robert-regular text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-yellow-300";

const Contact = () => {
  const [urgency, setUrgency] = useState("Standard");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  useGSAP(() => {
    gsap.fromTo(
      ".contact-clip-path-1",
      { opacity: 0, x: -80 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: "#contact", start: "top 70%" },
      }
    );
    gsap.fromTo(
      ".contact-clip-path-2",
      { opacity: 0, x: -120 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        delay: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: "#contact", start: "top 70%" },
      }
    );
    gsap.fromTo(
      ".contact-field",
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: "#contact-form", start: "top 85%" },
      }
    );
  });

  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-black py-24 text-white sm:overflow-hidden">
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/assets/images/contact-1.jpg"
            clipClass="contact-clip-path-1"
          />
          <ImageClipBox
            src="/assets/images/contact-2.jpg"
            clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
          />
        </div>

        <div className="mx-auto flex max-w-2xl flex-col items-center px-5 text-center">
          <p className="mb-10 font-general text-[10px] uppercase text-yellow-300">
            Get In Touch
          </p>

          <AnimatedTitle
            title="Let&#39;s pl<b>a</b>n your <br /> n<b>e</b>xt event"
            className="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9] text-white"
          />

          <p className="mt-6 max-w-lg font-circular-web text-white/60">
            Tell us what you need and we&#39;ll get back to you with a quote
            fast. For anything urgent, call or WhatsApp us directly.
          </p>

          <div className="mt-8 flex flex-col gap-2 font-general text-xs text-white/70 sm:flex-row sm:gap-8">
            <a
              href="tel:08000029605"
              className="flex items-center gap-2 hover:text-yellow-300"
            >
              <FaPhoneAlt className="text-yellow-300" /> 0800 002 9605
            </a>
            <a
              href="https://wa.me/447944194709"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-yellow-300"
            >
              <FaWhatsapp className="text-yellow-300" /> +44 7944 194709
            </a>
            <span className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-yellow-300" /> Gypsy Corner, 12
              Jenner Avenue, Acton, London, W3 6EQ
            </span>
          </div>

          <div id="contact-form" className="mt-10 w-full">
            <BookASeat />
          </div>

          {submitted ? (
            <div className="mt-10 rounded-lg border border-yellow-300/40 bg-yellow-300/10 px-8 py-6 font-circular-web text-yellow-300">
              Thanks — your enquiry has been received. Our team will be in
              touch shortly with your quote.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-10 flex w-full flex-col gap-4 text-left"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="contact-field flex flex-col gap-2">
                  <span className="font-general text-[10px] uppercase text-white/60">
                    Full Name:
                  </span>
                  <input required type="text" className={inputClass} />
                </label>

                <label className="contact-field flex flex-col gap-2">
                  <span className="font-general text-[10px] uppercase text-white/60">
                    Email Address:
                  </span>
                  <input required type="email" className={inputClass} />
                </label>
              </div>

              <label className="contact-field flex flex-col gap-2">
                <span className="font-general text-[10px] uppercase text-white/60">
                  What do you need?
                </span>
                <select required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Select a package
                  </option>
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type} className="text-black">
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <div className="contact-field flex flex-col gap-2">
                <span className="font-general text-[10px] uppercase text-white/60">
                  How urgent is your hire?
                </span>
                <div className="flex flex-wrap gap-2">
                  {URGENCY_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setUrgency(option)}
                      className={clsx(
                        "cursor-pointer rounded-full border px-4 py-2 font-general text-[10px] uppercase transition-colors",
                        urgency === option
                          ? "border-yellow-300 bg-yellow-300 text-black"
                          : "border-white/20 text-white hover:border-yellow-300 hover:text-yellow-300"
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <label className="contact-field flex flex-col gap-2">
                <span className="font-general text-[10px] uppercase text-white/60">
                  Tell us about your event:
                </span>
                <textarea rows={4} className={clsx(inputClass, "resize-none")} />
              </label>

              <Button
                title="Send Enquiry "
                containerClass="contact-field mt-4 self-center bg-yellow-300 cursor-pointer"
              />
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
