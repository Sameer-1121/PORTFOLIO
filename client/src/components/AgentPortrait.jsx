import { useState } from "react";

export default function AgentPortrait({ src = "/agent.cutout.png" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="pointer-events-none relative order-2 mx-auto mt-8 flex h-[430px] w-full max-w-sm items-end justify-center lg:absolute lg:bottom-0 lg:right-[6%] lg:mx-0 lg:mt-0 lg:h-[96%] lg:w-[38%] lg:max-w-none">
      {/* big S behind the character */}
      <span className="absolute top-0 select-none font-cond text-[55vw] font-extrabold leading-none text-bg/20 sm:text-[320px] lg:top-[2%] lg:text-[30vw]">
        S
      </span>

      {!failed ? (
        <img
          src={src}
          alt="Sameer"
          onError={() => setFailed(true)}
          className="relative h-full object-contain object-bottom drop-shadow-[12px_12px_0_rgba(15,25,35,.35)]"
        />
      ) : (
        <svg viewBox="0 0 300 420" className="relative h-full" aria-hidden="true">
          <polygon points="150,30 192,64 186,122 150,152 114,122 108,64" fill="#0f1923" />
          <polygon points="40,420 70,236 122,172 178,172 230,236 260,420" fill="#0f1923" />
          <polygon points="150,190 176,420 124,420" fill="#ece8e1" />
        </svg>
      )}
    </div>
  );
}