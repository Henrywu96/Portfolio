import {
  ArrowRight,
  Mail,
  Star,
  Heart,
  Leaf,
  BookOpen,
  Search,
  PenTool,
  Boxes,
  LayoutGrid,
  MousePointerClick,
  ClipboardCheck,
  Sparkles,
  Sword,
  Shield,
  Zap,
  ScrollText,
  Mouse,
  Coffee,
  BriefcaseBusiness,
  ExternalLink,
  TrainFront,
  SwatchBook,
} from "lucide-react";
import { useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Navbar } from "./Navbar";
import { LegendaryCard } from "./LegendaryCard";
import { ScrollReveal, ScrollXpBar } from "./ScrollFx";
import { CharacterSheet } from "./CharacterSheet";
import { QuestFx, type QuestFxKind } from "./SideQuestFx";
import { SkillCard } from "./SkillCard";
import { PuffyCloud, SkyFooter, Wave } from "./Sky";
import { ART, openContact } from "../assets";
import { IMAGES, VISIBLE_PROJECTS, SKILLS, type Project } from "../data";

const ICONS: Record<string, any> = {
  Heart,
  Leaf,
  BookOpen,
  Search,
  PenTool,
  Boxes,
  LayoutGrid,
  MousePointerClick,
  ClipboardCheck,
};

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-[var(--sky-aqua-50)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--sky-teal-700)] ring-1 ring-[var(--sky-aqua-100)]">
      {children}
    </span>
  );
}

function ProjectRow({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  const Icon = ICONS[project.icon] ?? Heart;
  const rarity = RARITY[project.id] ?? { label: "COMMON", color: "var(--qu-rarity-common-bg)", badge: "qu-badge" };
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={() => onOpen(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex w-full items-center gap-4 overflow-hidden rounded-[28px] bg-white p-4 text-left shadow-[var(--sky-card-shadow)] transition hover:-translate-y-1"
      style={{ boxShadow: `inset 3px 0 0 ${rarity.color}` }}
    >
      {/* Single border overlay — clip-path sweeps from left to right so all four corners always connect */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[28px]"
        style={{
          border: `2px solid ${rarity.color}`,
          clipPath: hovered
            ? "inset(0 0% 0 0 round 28px)"
            : "inset(0 100% 0 0 round 28px)",
          transition: "clip-path 0.38s ease-out",
        }}
      />
      {project.iconImage ? (
        <img
          src={project.iconImage}
          alt={`${project.name} icon`}
          className="size-14 shrink-0 rounded-2xl object-contain"
        />
      ) : (
        <span
          className="grid size-14 shrink-0 place-items-center rounded-xl"
          style={{ backgroundColor: `${project.accent}1a`, color: project.accent }}
        >
          <Icon className="size-6" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="text-[18px] text-[var(--qu-text-heading)] [font-family:var(--font-display)]">
            {project.name}
          </span>
          <span className={rarity.badge}>{rarity.label}</span>
        </span>
        <span className="mt-0.5 block truncate text-[13px] text-[var(--qu-text-body)]">
          {project.tagline}
        </span>
        <span className="mt-2 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </span>
        <span className="mt-2 flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-[var(--qu-text-accent)] opacity-0 transition group-hover:opacity-100">
          <Sword className="size-3" /> ACCEPT QUEST
        </span>
      </span>
      <ImageWithFallback
        src={project.image}
        alt={project.name}
        className={`hidden h-20 w-28 shrink-0 rounded-2xl sm:block ${
          project.iconImage
            ? "bg-gradient-to-br from-[var(--hw-rose-from)] to-[var(--hw-rose-to)] object-contain p-1"
            : "object-cover"
          }`}
      />
      <ArrowRight className="size-5 shrink-0 text-[var(--qu-text-accent)] sm:hidden" />
    </button>
  );
}

type SideQuest = {
  name: string;
  description: string;
  url: string;
  tags: string[];
  icon: typeof Coffee;
  accent: string;
  /** the hover effect drawn behind the card */
  fx: QuestFxKind;
};

function SideQuestCard({ quest }: { quest: SideQuest }) {
  const Icon = quest.icon;

  return (
    <motion.a
      href={quest.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${quest.name} live site`}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      className="group relative flex min-h-44 w-full flex-col overflow-hidden rounded-[28px] bg-white p-6 text-left shadow-[var(--sky-card-shadow)] transition hover:-translate-y-1 hover:shadow-[0_26px_50px_-24px_rgba(20,70,130,0.55)]"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: quest.accent }}
      />
      <QuestFx kind={quest.fx} accent={quest.accent} />
      <span className="flex items-start justify-between gap-4">
        <span
          className="grid size-11 shrink-0 place-items-center rounded-2xl"
          style={{ backgroundColor: `color-mix(in srgb, ${quest.accent} 14%, transparent)`, color: quest.accent }}
        >
          <Icon className="size-5" />
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--sky-aqua-50)] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.16em] text-[var(--sky-teal-700)]">
          LIVE SITE
          <ExternalLink className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
      <span className="mt-4 text-[20px] text-[var(--qu-text-heading)] [font-family:var(--font-display)]">
        {quest.name}
      </span>
      <span className="mt-1.5 text-[13px] leading-relaxed text-[var(--qu-text-body)]">
        {quest.description}
      </span>
      <span className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {quest.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </span>
    </motion.a>
  );
}

export function HomePage({
  onOpenProject,
  onLogo,
}: {
  onOpenProject: (p: Project) => void;
  onLogo: () => void;
}) {
  const bridgly = VISIBLE_PROJECTS[0];

  // Parallax: Motion values follow the scroll directly, so scrolling never re-renders the page
  const { scrollY } = useScroll();
  const farCloudsY = useTransform(scrollY, [0, 600], [0, -50]);
  const midCloudsY = useTransform(scrollY, [0, 600], [0, -110]);
  const sparkY = useTransform(scrollY, [0, 800], [0, 220]);
  const birdsY = useTransform(scrollY, [0, 600], [0, 90]);
  const heroTextY = useTransform(scrollY, [0, 600], [0, -40]);
  const foreCloudLeftY = useTransform(scrollY, [0, 600], [0, -170]);
  const foreCloudRightY = useTransform(scrollY, [0, 600], [0, -210]);
  const particlesY = useTransform(scrollY, [0, 900], [0, -260]);

  // the featured quest grows into place as it comes up the screen

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--sky-page)] text-[var(--qu-text-heading)]">
      <ScrollXpBar />
      <Navbar onLogoClick={onLogo} active="Home" />

      {/* The hero, in the sky theme's rainbow sky: puffy clouds drift and part as you scroll, and at its foot
          a wave rises into the sky-blue band */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: "var(--sky-rainbow)" }}>
          {/* Far clouds (slowest parallax) */}
          <motion.div style={{ y: farCloudsY }} className="absolute inset-0">
            <Cloud className="left-[-3%] top-[13%] w-56 opacity-95" duration={26} />
            <Cloud className="right-[-2%] top-[9%] w-64 opacity-90" duration={32} />
          </motion.div>

          {/* Mid clouds (medium parallax) */}
          <motion.div style={{ y: midCloudsY }} className="absolute inset-0">
            <Cloud className="left-[36%] top-[6%] w-36 opacity-80" duration={30} />
            <Cloud className="left-[-5%] top-[58%] w-48 opacity-90" duration={28} />
          </motion.div>

          {/* Drifting birds (parallax) */}
          <motion.div style={{ y: birdsY }} className="absolute inset-0">
            <Bird className="top-[16%]" delay={0} duration={22} scale={1} />
            <Bird className="top-[30%]" delay={6} duration={28} scale={0.7} />
            <Bird className="top-[22%]" delay={12} duration={25} scale={0.85} />
          </motion.div>

          {/* Floating sparkles (parallax) */}
          <motion.div style={{ y: sparkY }} className="absolute inset-0">
            {SPARKLES.map((s) => (
              <motion.span
                key={s.id}
                className="absolute rounded-full"
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  background: s.color,
                }}
                animate={{ y: [0, -18, 0], opacity: [0.3, 0.8, 0.3] }}
                transition={{
                  repeat: Infinity,
                  duration: s.duration,
                  delay: s.delay,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          {/* Rising magic particles (parallax) */}
          <motion.div style={{ y: particlesY }} className="absolute inset-0">
            {PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                className="absolute rounded-full bg-white"
                style={{ left: p.left, bottom: "-5%", width: p.size, height: p.size }}
                animate={{ y: [0, -p.rise], opacity: [0, 0.9, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: p.duration,
                  delay: p.delay,
                  ease: "easeOut",
                }}
              />
            ))}
          </motion.div>

          {/* The sea of clouds along the foot of the sky, the front ones parting fastest */}
          <motion.div style={{ y: foreCloudLeftY }} className="absolute inset-0">
            <Cloud className="left-[-8%] bottom-[4%] w-[26rem]" duration={33} />
            <Cloud className="left-[22%] bottom-[-2%] w-[22rem]" duration={36} />
          </motion.div>
          <motion.div style={{ y: foreCloudRightY }} className="absolute inset-0">
            <Cloud className="right-[-8%] bottom-[6%] w-[28rem]" duration={38} />
            <Cloud className="right-[24%] bottom-[-3%] w-[20rem]" duration={31} />
          </motion.div>
        </div>

        <div className="relative z-10">
          {/* Hero */}
          <section id="home" className="mx-auto max-w-6xl px-5 pt-28 md:pt-32">
            <div>
            <div className="grid items-center gap-8 md:grid-cols-2">
              <motion.div style={{ y: heroTextY }}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="sky-eyebrow">
                  <Sparkles className="size-3.5" /> PLAYER SELECT
                </p>
                <h1 className="sky-puffy mt-5 text-[60px] font-bold leading-[0.95] md:text-[80px]">
                  HENRY WU
                </h1>
                <h2 className="mt-3 flex flex-wrap items-center gap-2 text-[30px] leading-tight text-[var(--sky-teal-500)] md:text-[36px]">UI/UX DESIGNER<span className="inline-flex items-center gap-1 rounded-full bg-[var(--sky-navy-800)] px-3 py-1 text-[12px] font-extrabold tracking-wider text-white [font-family:var(--font-body)]"> LV. 4<Sword className="size-3.5" /></span></h2>
                <p className="mt-5 max-w-md text-[17px] leading-relaxed text-[var(--qu-text-body)]">
                  UI/UX Design · Web Design · Web Development
                  <br />
                  Crafting simple, engaging, and code-ready digital experiences.
                </p>

                {/* Character stat HUD — de-emphasised easter egg */}
                <div className="mt-5 max-w-md rounded-[20px] bg-white/80 px-4 py-3 shadow-[var(--sky-pill-shadow)] backdrop-blur-md">
                  <div className="mb-2 flex items-center gap-1.5">
                    <Shield className="size-3 text-[var(--qu-text-accent)]" />
                    <span className="text-[10px] font-extrabold tracking-[0.2em] text-[var(--qu-text-body)]">CHARACTER STATS</span>
                  </div>
                  <div className="space-y-1.5">
                    <StatBar label="HP" value={95} color="#ff8fb3" glow="rgba(255,143,179,0.7)" compact />
                    <StatBar label="MP" value={88} color="var(--sky-teal-400)" glow="rgba(61,195,203,0.7)" compact />
                    <StatBar label="XP" value={72} color="var(--sky-yellow-400)" glow="var(--hw-legendary-glow)" compact />
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    onClick={() =>
                      document
                        .getElementById("work")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className="sky-btn sky-btn--primary flex-1 sm:flex-none"
                  >
                    View My Work <ArrowRight className="size-4" />
                  </button>
                  <button
                    onClick={() => openContact("Hello Henry")}
                    className="sky-btn sky-btn--secondary flex-1 sm:flex-none"
                  >
                    Get in Touch <Mail className="size-4" />
                  </button>
                </div>
              </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="relative h-[420px] md:h-[560px]"
              >
                <div className="absolute left-1/2 top-1/2 h-full w-full max-w-[480px] -translate-x-1/2 -translate-y-1/2">

                  {/* Figures — static, no float */}
                  <div className="absolute inset-0">
                    {/* a soft shadow on the cloud under their feet */}
                    <div className="absolute bottom-[5%] left-[14%] h-[7%] w-[78%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(90,120,170,0.28),rgba(90,120,170,0))]" />
                    {/* Henry — larger, no island base */}
                    <img
                      src={ART.henry}
                      alt="Henry Wu character"
                      className="absolute bottom-[8%] left-[35%] h-[82%] -translate-x-1/2 object-contain drop-shadow-2xl"
                    />
                    {/* Hamster companion — larger */}
                    <img
                      src={ART.hamster}
                      alt="Hamster companion"
                      className="absolute bottom-[6%] right-[4%] h-[36%] object-contain drop-shadow-xl"
                    />
                  </div>

                  {/* Spell sparkle particles — above figures */}
                  {BRUSH_SPARKS.map((sp) => (
                    <motion.span
                      key={sp.id}
                      className="absolute z-10 rounded-full"
                      style={{
                        left: sp.x,
                        top: sp.y,
                        width: sp.size,
                        height: sp.size,
                        background: sp.color,
                        boxShadow: `0 0 6px ${sp.color}`,
                      }}
                      animate={{ scale: [0, 1.4, 0], opacity: [0, 1, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: sp.duration,
                        delay: sp.delay,
                        ease: "easeOut",
                      }}
                    />
                  ))}

                  {/* Tool spell badges — topmost layer, never occluded */}
                  {TOOL_SPELLS.map((spell) => (
                    <motion.div
                      key={spell.label}
                      className="absolute z-20 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-extrabold"
                      style={{
                        left: spell.x,
                        top: spell.y,
                        color: "var(--sky-ink)",
                        boxShadow: `0 8px 18px -6px ${spell.color}80, inset 0 0 0 2px ${spell.color}`,
                      }}
                      animate={{
                        y: [0, -10, 0],
                        rotate: [spell.rot, -spell.rot, spell.rot],
                        opacity: [0.92, 1, 0.92],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: spell.duration,
                        ease: "easeInOut",
                        delay: spell.delay,
                      }}
                    >
                      <span aria-hidden className="text-[13px]">{spell.emoji}</span>
                      {spell.label}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Scroll-down indicator */}
            <div className="mt-8 flex flex-col items-center gap-2 text-[var(--qu-text-body)]">
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                className="grid place-items-center rounded-full bg-white p-2.5 text-[var(--qu-text-accent)] shadow-[var(--sky-pill-shadow)]"
              >
                <Mouse className="size-5" />
              </motion.span>
              <span className="text-[11px] font-extrabold tracking-[0.2em]">
                SCROLL TO EXPLORE
              </span>
            </div>
            </div>

            {/* Featured project */}
            <div
              className="relative z-10 mt-10 rounded-[32px] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(20,70,130,0.5)] md:p-7"
            >
              <p className="sky-eyebrow">
                <Star className="size-3.5 fill-[var(--sky-yellow-400)] text-[var(--sky-yellow-500)]" /> FEATURED QUEST · BOSS BATTLE
              </p>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-3">
                    <img
                      src={ART.bridglyIcon2}
                      alt="Bridgly icon"
                      className="size-14 rounded-2xl object-contain"
                    />
                    <h3 className="text-[34px] text-[var(--qu-text-heading)]">Bridgly</h3>
                  </div>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[var(--qu-text-body)]">
                    A long-distance relationship app that helps couples stay
                    connected and feel closer.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {bridgly.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <button
                    onClick={() => onOpenProject(bridgly)}
                    className="sky-btn sky-btn--primary mt-6"
                  >
                    View Case Study <ArrowRight className="size-4" />
                  </button>
                </div>
                <LegendaryCard
                  className="flex items-center justify-center rounded-[24px] bg-gradient-to-br from-[var(--hw-rose-from)] to-[var(--hw-rose-to)] p-3"
                  style={{ height: "100%" }}
                >
                  <motion.img
                    src={ART.bridglyScene2}
                    alt="Bridgly – couple connected across floating islands"
                    className="h-48 w-full object-contain"
                    style={{ z: 24 }}
                  />
                </LegendaryCard>
              </div>
            </div>
          </section>
          <Wave bottom="var(--sky-blue-400)" className="mt-12 md:mt-16" />
        </div>
      </div>

      {/* Projects, on the sky-blue band */}
      <section id="work" className="relative scroll-mt-24 bg-[linear-gradient(180deg,var(--sky-blue-400)_0%,#6ccbff_55%,#86d4ff_100%)] pb-6 pt-6">
        <div className="mx-auto max-w-6xl px-5">
          <ScrollReveal>
            <GameHeading
              eyebrow="CASE STUDY"
              title="Quest Log"
              icon={<ScrollText className="size-4" />}
              onBand
            />
          </ScrollReveal>
          <div className="mt-8 space-y-3">
            {VISIBLE_PROJECTS.map((p, i) => (
              <ScrollReveal key={p.id} lag={Math.min(i * 0.06, 0.2)}>
                <ProjectRow project={p} onOpen={onOpenProject} />
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-3">
            <span className="h-0.5 flex-1 rounded-full bg-white/60" />
            <p className="sky-eyebrow">
              <Sparkles className="size-3.5" />
              SIDE QUESTS · BONUS BUILDS
            </p>
            <span className="h-0.5 flex-1 rounded-full bg-white/60" />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {SIDE_QUESTS.map((quest, i) => (
              <ScrollReveal key={quest.name} lag={(i % 2) * 0.05}>
                <SideQuestCard quest={quest} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <Wave top="#86d4ff" bottom="#f7f9fc" flip />

      {/* Skills, on grid paper */}
      <section className="sky-grid-paper pb-20 pt-10">
        <div className="mx-auto max-w-6xl px-5">
          <ScrollReveal>
            <GameHeading
              eyebrow="ABILITIES UNLOCKED"
              title="Skill Tree"
              icon={<Zap className="size-4" />}
            />
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {SKILLS.map((s, i) => (
              <ScrollReveal key={s.label} lag={(i % 6) * 0.035} distance={40}>
                <SkillCard label={s.label} icon={ICONS[s.icon] ?? Star} number={i + 1} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About, as the sky turns pink */}
      <section id="about" className="scroll-mt-24 bg-[linear-gradient(180deg,#f9fbff_0%,var(--sky-pink-100)_100%)] pb-16 pt-16">
        <div className="mx-auto max-w-6xl px-5">
          <ScrollReveal>
            <GameHeading
              eyebrow="PLAYER PROFILE"
              title="Character Sheet"
              icon={<Shield className="size-4" />}
            />
          </ScrollReveal>
          <ScrollReveal>
            <CharacterSheet image={ART.aboutHenry} />
          </ScrollReveal>
        </div>
      </section>
      <Wave top="var(--sky-pink-100)" bottom="var(--sky-navy-900)" />
      <SkyFooter />
    </div>
  );
}

/* Tool spell badges arc around Henry's head (center ≈ 35% x, 13% y) */
const TOOL_SPELLS = [
  { label: "Figma",   emoji: "🎨", color: "#a259ff", x: "-2%", y: "30%", duration: 3.4, delay: 0,   rot: 3 },
  { label: "Framer",  emoji: "⚡", color: "#0055ff", x: "0%",  y: "14%", duration: 3.9, delay: 0.6, rot: 2 },
  { label: "FigJam",  emoji: "✏️", color: "#ec6a4e", x: "10%", y: "3%",  duration: 3.7, delay: 0.3, rot: 2 },
  { label: "Notion",  emoji: "📝", color: "#374151", x: "28%", y: "-2%", duration: 4.2, delay: 1.1, rot: 4 },
  { label: "Maze",    emoji: "🧩", color: "#ff4f00", x: "48%", y: "3%",  duration: 3.6, delay: 1.7, rot: 3 },
  { label: "Lottie",  emoji: "✨", color: "#00c8c8", x: "58%", y: "16%", duration: 4.0, delay: 0.9, rot: 2 },
  { label: "Spline",  emoji: "🧊", color: "#0f4c8a", x: "66%", y: "30%", duration: 3.8, delay: 1.4, rot: 3 },
];

const SIDE_QUESTS: SideQuest[] = [
  {
    name: "Mini Island",
    description:
      "A playful 3D island experience designed for interactive exploration directly in the browser.",
    url: "https://mini-island.vercel.app/",
    tags: ["3D Design", "Interaction", "Web Experience"],
    icon: Boxes,
    accent: "var(--hw-accent-greenpath)",
    fx: "island",
  },
  {
    name: "Quest UI",
    description:
      "The design system behind this portfolio and Mini Island: shared tokens, CSS components and a contrast check on every build.",
    url: "https://quest-ui-ebon.vercel.app/",
    tags: ["Design System", "Design Tokens", "Accessibility"],
    icon: SwatchBook,
    accent: "var(--qu-navy-900)",
    fx: "tokens",
  },
  {
    name: "Edmonton LRT Live",
    description:
      "A live transit experience for checking Edmonton LRT arrivals and navigating the system at a glance.",
    url: "https://edmonton-lrt-live.vercel.app/",
    tags: ["Web App", "Transit", "Live Data"],
    icon: LayoutGrid,
    accent: "var(--qu-rare-600)",
    fx: "lrt",
  },
  {
    name: "Toronto Transit Live",
    description:
      "A live 3D map of every scheduled train across Toronto, from the TTC subway and streetcars to GO Transit, UP Express and VIA Rail.",
    url: "https://toronto-transit-live.vercel.app/",
    tags: ["Web App", "Transit", "3D Map"],
    icon: TrainFront,
    accent: "var(--qu-gold-500)",
    fx: "subway",
  },
  {
    name: "Arcline Automotive",
    description:
      "A cinematic automotive product landing page focused on visual storytelling and premium presentation.",
    url: "https://arcline-landing-kappa.vercel.app/",
    tags: ["Web Design", "UI Design", "Landing Page"],
    icon: Zap,
    accent: "var(--qu-coral-500)",
    fx: "car",
  },
  {
    name: "Stackyard Warehouse Ops",
    description:
      "A warehouse operations workspace that brings inventory, tasks, and day-to-day logistics into one interface.",
    url: "https://stackyard-warehouse-ops.vercel.app/",
    tags: ["Web App", "Dashboard", "UX UI"],
    icon: BriefcaseBusiness,
    accent: "var(--qu-epic-600)",
    fx: "warehouse",
  },
  {
    name: "Emberline Coffee",
    description:
      "A cinematic coffee product landing page crafted around brand storytelling and an immersive browsing experience.",
    url: "https://emberline-landing.vercel.app/",
    tags: ["Web Design", "UI Design", "Branding"],
    icon: Coffee,
    accent: "var(--hw-accent-studyflow)",
    fx: "coffee",
  },
  {
    name: "Job Tracking Web App",
    description:
      "A focused workspace for organizing job applications and keeping every opportunity moving forward.",
    url: "https://mern-project-job.onrender.com/landing",
    tags: ["Web App", "UX UI", "Development"],
    icon: BriefcaseBusiness,
    accent: "var(--qu-rare-600)",
    fx: "jobs",
  },
];

/* Brush sparks burst from Henry's left-hand paintbrush (≈ 14% x, 44–56% y) */
const BRUSH_SPARKS = [
  { id: 1, x: "14%", y: "36%", size: "7px", color: "var(--sky-yellow-400)", duration: 1.2, delay: 0   },
  { id: 2, x: "18%", y: "32%", size: "5px", color: "#ff9cc0",               duration: 1.5, delay: 0.3 },
  { id: 3, x: "10%", y: "40%", size: "6px", color: "#b9a2ff",               duration: 1.3, delay: 0.6 },
  { id: 4, x: "20%", y: "42%", size: "4px", color: "var(--sky-yellow-400)", duration: 1.6, delay: 0.9 },
  { id: 5, x: "16%", y: "29%", size: "5px", color: "var(--sky-teal-400)",   duration: 1.4, delay: 0.2 },
  { id: 6, x: "12%", y: "45%", size: "6px", color: "#ff9cc0",               duration: 1.7, delay: 0.5 },
  { id: 7, x: "19%", y: "26%", size: "4px", color: "var(--sky-teal-400)",   duration: 1.3, delay: 0.7 },
  { id: 8, x: "8%",  y: "34%", size: "5px", color: "var(--sky-yellow-400)", duration: 1.5, delay: 1.0 },
];

const SPARKLES = [
  { id: 1, left: "12%", top: "22%", size: 10, color: "rgba(255,255,255,0.9)", duration: 5, delay: 0 },
  { id: 2, left: "28%", top: "40%", size: 7, color: "rgba(255,197,61,0.8)", duration: 6, delay: 1 },
  { id: 3, left: "62%", top: "18%", size: 8, color: "rgba(255,255,255,0.85)", duration: 5.5, delay: 0.5 },
  { id: 4, left: "78%", top: "44%", size: 6, color: "rgba(255,156,192,0.85)", duration: 7, delay: 2 },
  { id: 5, left: "48%", top: "60%", size: 9, color: "rgba(255,255,255,0.8)", duration: 6.5, delay: 1.5 },
  { id: 6, left: "88%", top: "62%", size: 7, color: "rgba(185,162,255,0.8)", duration: 5.8, delay: 0.8 },
  { id: 7, left: "20%", top: "72%", size: 8, color: "rgba(255,255,255,0.85)", duration: 6.2, delay: 2.4 },
  { id: 8, left: "70%", top: "80%", size: 6, color: "rgba(61,195,203,0.75)", duration: 7.2, delay: 1.2 },
];

const PARTICLES = [
  { id: 1, left: "8%", size: 5, rise: 520, duration: 9, delay: 0 },
  { id: 2, left: "18%", size: 4, rise: 460, duration: 11, delay: 2 },
  { id: 3, left: "30%", size: 6, rise: 560, duration: 10, delay: 1 },
  { id: 4, left: "44%", size: 4, rise: 500, duration: 12, delay: 3 },
  { id: 5, left: "56%", size: 5, rise: 540, duration: 9.5, delay: 0.5 },
  { id: 6, left: "68%", size: 4, rise: 480, duration: 11.5, delay: 2.5 },
  { id: 7, left: "80%", size: 6, rise: 560, duration: 10.5, delay: 1.5 },
  { id: 8, left: "92%", size: 4, rise: 500, duration: 12.5, delay: 3.5 },
];

function Bird({
  className = "",
  delay = 0,
  duration = 24,
  scale = 1,
}: {
  className?: string;
  delay?: number;
  duration?: number;
  scale?: number;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ x: "-15vw" }}
      animate={{ x: "115vw", y: [0, -14, 0] }}
      transition={{
        x: { repeat: Infinity, duration, ease: "linear", delay },
        y: { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
      }}
      style={{ scale }}
    >
      <svg viewBox="0 0 40 20" className="w-10 opacity-70">
        <path
          d="M2 12 Q10 2 20 11 Q30 2 38 12"
          fill="none"
          stroke="#7f9cc4"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

function Cloud({
  className = "",
  duration = 28,
}: {
  className?: string;
  duration?: number;
}) {
  return (
    <motion.div
      animate={{ x: [0, 24, 0] }}
      transition={{ repeat: Infinity, duration, ease: "easeInOut" }}
      className={`absolute ${className}`}
    >
      <PuffyCloud className="w-full" />
    </motion.div>
  );
}

/* ---------- MMORPG game-UI helpers ---------- */

function StatBar({
  label,
  value,
  color,
  glow,
  compact = false,
}: {
  label: string;
  value: number;
  color: string;
  glow: string;
  compact?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-6 font-bold tracking-wider text-[var(--qu-text-body)] ${compact ? "text-[10px] opacity-80" : "w-8 text-[10px]"}`}>
        {label}
      </span>
      <div className={`relative flex-1 overflow-hidden rounded-full bg-black/10 ${compact ? "h-1.5" : "h-3 ring-1 ring-white/60"}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: color, boxShadow: compact ? "none" : `0 0 10px ${glow}` }}
        />
      </div>
      <span className={`text-right tabular-nums text-[var(--qu-text-heading)] ${compact ? "w-6 text-[10px] opacity-80" : "w-9 text-[10px] font-semibold"}`}>
        {value}
      </span>
    </div>
  );
}

function GameHeading({
  eyebrow,
  title,
  icon,
  onBand = false,
}: {
  eyebrow: string;
  title: string;
  icon: React.ReactNode;
  /** on the sky-blue band: the title in white with a blue edge */
  onBand?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <p className="sky-eyebrow">
        {icon}
        {eyebrow}
      </p>
      <h3
        className={`mt-4 text-[38px] font-bold leading-tight md:text-[48px] ${onBand ? "sky-puffy" : "text-[var(--sky-teal-500)]"}`}
      >
        {title}
      </h3>
    </div>
  );
}

const RARITY: Record<string, { label: string; color: string; badge: string }> = {
  bridgly: { label: "LEGENDARY", color: "var(--qu-rarity-legendary-bg)", badge: "qu-badge qu-badge--legendary" },
  greenpath: { label: "EPIC", color: "var(--qu-rarity-epic-bg)", badge: "qu-badge qu-badge--epic" },
  studyflow: { label: "RARE", color: "var(--qu-rarity-rare-bg)", badge: "qu-badge qu-badge--rare" },
};
