import { useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { ART, LINKEDIN_URL, openContact } from "../assets";

const NAV: { label: string; target: string }[] = [
  { label: "Home", target: "home" },
  { label: "Work", target: "work" },
  { label: "About", target: "about" },
  { label: "Contact", target: "contact" },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el)
    el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar({
  onLogoClick,
  active = "Home",
}: {
  onLogoClick?: () => void;
  active?: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (item: {
    label: string;
    target: string;
  }) => {
    if (item.label === "Contact") {
      openContact("Hello Henry");
    } else {
      scrollToSection(item.target);
    }
  };

  return (
    // a white pill floating over the page, as the sky theme's reference site has it
    <header className="fixed inset-x-0 top-3 z-40 px-3 md:top-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/90 py-2 pl-3 pr-2 shadow-[0_10px_30px_-12px_rgba(30,70,130,0.35)] ring-1 ring-white backdrop-blur-md md:pl-4">
        <button
          onClick={onLogoClick}
          className="flex items-center gap-3 text-left"
        >
          <img
            src={ART.shield}
            alt="Henry Wu crest"
            className="size-9 object-contain drop-shadow-sm"
          />
          <span className="leading-tight">
            <span className="block text-[16px] tracking-wide text-[var(--sky-teal-700)] [font-family:var(--font-display)]">
              HENRY WU
            </span>
            <span className="block text-[10px] font-bold tracking-[0.18em] text-[var(--qu-text-body)]">
              UI/UX DESIGNER
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) =>
            item.label === "Contact" ? (
              // Contact as the teal pill at the end, like the reference's sign-in
              <button
                key={item.label}
                onClick={() => handleNav(item)}
                className="sky-btn sky-btn--teal sky-btn--sm"
              >
                {item.label}
              </button>
            ) : (
              <button
                key={item.label}
                onClick={() => handleNav(item)}
                className="group inline-flex items-center gap-0.5 text-[15px] font-bold text-[#595c5f] transition-colors hover:text-[var(--qu-text-accent)]"
              >
                {item.label}
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="grid size-9 place-items-center overflow-hidden rounded-full transition hover:opacity-80"
          >
            <svg viewBox="0 0 36 36" className="size-9" xmlns="http://www.w3.org/2000/svg">
              <rect width="36" height="36" rx="18" fill="#0A66C2" />
              <path fill="#fff" d="M13.2 14.4h-3.6V26h3.6V14.4zm-1.8-5.4a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2zm12.9 5.1c-1.8 0-3 .9-3.6 1.8v-1.5H16.5V26h3.6v-6.3c0-1.5.3-3 1.95-3 1.65 0 1.65 1.8 1.65 3.15V26H27.5v-6.75c0-3.15-.6-5.1-3.2-5.1z" />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="grid size-9 place-items-center rounded-full text-[var(--qu-text-heading)] transition hover:bg-[var(--sky-aqua-50)] hover:text-[var(--qu-text-accent)] md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-[24px] bg-white/95 px-5 py-2 shadow-[0_18px_40px_-20px_rgba(30,70,130,0.45)] backdrop-blur-md md:hidden">
          {NAV.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                handleNav(item);
              }}
              className="block w-full py-3 text-left text-[16px] font-bold text-[var(--qu-text-heading)] transition-colors hover:text-[var(--qu-text-accent)]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
