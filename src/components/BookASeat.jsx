import { useState } from "react";
import { FiCalendar, FiClock, FiArrowRight } from "react-icons/fi";
import Button from "./Button";

const BookASeat = () => {
  const [eventDate, setEventDate] = useState(
    () => new Date().toISOString().split("T")[0]
  );
  const [deliveryTime, setDeliveryTime] = useState("10:00");
  const [hireDuration, setHireDuration] = useState("1 day");

  const handleCheckAvailability = () => {
    document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-2xl border border-black/10 bg-white p-6 shadow-lg shadow-black/5">
      <h3 className="font-general text-sm uppercase text-black">
        Get a quick quote
      </h3>

      <div className="mt-4 flex flex-wrap items-stretch gap-3">
        <label className="flex min-w-44 flex-1 items-center gap-3 rounded-xl bg-yellow-50 px-4 py-3">
          <FiCalendar className="text-lg text-black/50" />
          <span className="flex flex-col text-left">
            <span className="font-general text-[10px] uppercase text-black/40">
              Event Date
            </span>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="bg-transparent font-robert-regular text-black outline-none"
            />
          </span>
        </label>

        <label className="flex min-w-36 flex-1 items-center gap-3 rounded-xl bg-yellow-50 px-4 py-3">
          <FiArrowRight className="text-lg text-black/50" />
          <span className="flex flex-col text-left">
            <span className="font-general text-[10px] uppercase text-black/40">
              Delivery Time
            </span>
            <input
              type="time"
              value={deliveryTime}
              onChange={(e) => setDeliveryTime(e.target.value)}
              className="bg-transparent font-robert-regular text-black outline-none"
            />
          </span>
        </label>

        <label className="flex min-w-36 flex-1 items-center gap-3 rounded-xl bg-yellow-50 px-4 py-3">
          <FiClock className="text-lg text-black/50" />
          <span className="flex flex-col text-left">
            <span className="font-general text-[10px] uppercase text-black/40">
              Hire Duration
            </span>
            <select
              value={hireDuration}
              onChange={(e) => setHireDuration(e.target.value)}
              className="bg-transparent font-robert-regular text-black outline-none"
            >
              <option>4 hours</option>
              <option>1 day</option>
              <option>Weekend</option>
              <option>1 week</option>
            </select>
          </span>
        </label>

        <Button
          onClick={handleCheckAvailability}
          title={"Check availability"}
          containerClass="text-[10px]"
        />
      </div>
    </div>
  );
};

export default BookASeat;
