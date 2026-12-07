import { useId, type CSSProperties } from "react";
import { Linkedin, Mail } from "lucide-react";
import { ART, LINKEDIN_URL, openContact } from "../assets";

/*
 * The sky theme's shared pieces (src/styles/sky.css): puffy clay clouds, the waves between sections and the
 * navy footer, after Taipei's social-housing sign-up site.
 */

/** a puffy cloud that looks moulded: each puff lit from the top left, with a soft blue shadow under it */
export function PuffyCloud({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const id = useId().replace(/:/g, "");
  const fill = `url(#${id}-puff)`;
  return (
    <svg viewBox="0 0 240 124" className={className} style={style} aria-hidden>
      <defs>
        <radialGradient id={`${id}-puff`} cx="38%" cy="28%" r="78%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f8fbff" />
          <stop offset="1" stopColor="#d9e5f4" />
        </radialGradient>
        <filter id={`${id}-drop`} x="-20%" y="-30%" width="140%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#7b9cc9" floodOpacity="0.28" />
        </filter>
      </defs>
      <g filter={`url(#${id}-drop)`}>
        <rect x="40" y="66" width="164" height="44" rx="22" fill={fill} />
        <circle cx="72" cy="72" r="38" fill={fill} />
        <circle cx="124" cy="54" r="48" fill={fill} />
        <circle cx="176" cy="76" r="34" fill={fill} />
      </g>
    </svg>
  );
}

/**
 * Two soft waves from one section into the next, as the reference's sections meet: `top` shows behind them
 * (the section above), `bottom` is the colour they rise into (the section below); the back wave is paler.
 */
export function Wave({ top = "transparent", bottom, flip = false, className = "" }: { top?: string; bottom: string; flip?: boolean; className?: string }) {
  return (
    <div aria-hidden className={`relative ${className}`} style={{ background: top }}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[64px] w-full md:h-[104px]"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <path d="M0 58 C 220 6 460 8 720 46 S 1210 112 1440 44 V120 H0 Z" fill={bottom} opacity="0.4" />
        <path d="M0 84 C 250 40 520 42 770 74 S 1230 118 1440 76 V120 H0 Z" fill={bottom} />
      </svg>
    </div>
  );
}

/** the deep navy footer: who, how to reach him, and the copyright */
export function SkyFooter() {
  return (
    <footer className="relative bg-gradient-to-b from-[var(--sky-navy-900)] to-[var(--sky-navy-800)] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <img src={ART.shield} alt="" className="size-14 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]" />
          <div>
            <p className="text-[24px] leading-tight [font-family:var(--font-display)]">HENRY WU</p>
            <p className="mt-1 text-[12px] font-bold tracking-[0.18em] text-[var(--sky-teal-200)]">UI/UX DESIGNER</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => openContact("Hello Henry")} className="sky-btn sky-btn--primary sky-btn--sm">
            Get in Touch <Mail className="size-4" />
          </button>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sky-btn sky-btn--sm bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20"
          >
            LinkedIn <Linkedin className="size-4" />
          </a>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-[12px] tracking-[0.12em] text-white/75">
        © {new Date().getFullYear()} Henry Wu. All rights reserved.
      </p>
    </footer>
  );
}
