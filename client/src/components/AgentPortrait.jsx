import { useState } from "react";

export default function AgentPortrait({ src = "/agent.cutout.png" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="pointer-events-none absolute bottom-0 right-[6%] hidden h-[96%] w-[38%] items-end justify-center lg:flex">
      {/* big S behind the character */}
      <span className="absolute top-[2%] select-none font-cond text-[30vw] font-extrabold leading-none text-bg/20">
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