import clsx from "clsx";

import { useSound } from "../context/SoundContext";

const Button = ({ id, title, rightIcon, leftIcon, containerClass, onClick, href }) => {
  const { playClick } = useSound();

  const handleClick = (event) => {
    playClick();
    onClick?.(event);
  };

  const sharedProps = {
    id,
    onClick: handleClick,
    className: clsx(
      "group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-yellow-300 px-7 py-3 text-black transition-transform duration-300 ease-[cubic-bezier(0.65,0.05,0.36,1)] hover:scale-105 hover:shadow-[0_0_25px_rgba(123,63,228,0.55)]",
      containerClass
    ),
  };

  const content = (
    <>
      {leftIcon}

      <span className="relative inline-flex overflow-hidden font-general text-xs uppercase">
        <div className="translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-12">
          {title}
        </div>
        <div className="absolute translate-y-[164%] skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
          {title}
        </div>
      </span>

      {rightIcon}
    </>
  );

  if (href) {
    return (
      <a {...sharedProps} href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <button {...sharedProps}>{content}</button>;
};

export default Button;
