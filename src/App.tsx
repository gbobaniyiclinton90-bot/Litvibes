import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Clapperboard,
  ChevronUp,
  Instagram,
  LoaderCircle,
  Mail,
  Menu,
  Play,
  Send,
  X,
} from "lucide-react";

type ProjectType = "wedding" | "event" | "brand";
type PortfolioFilter = "all" | ProjectType;

interface Project {
  title: string;
  category: string;
  videoId: string;
  image?: string;
}

interface Highlight extends Project {
  type: string;
  description: string;
}

interface Service {
  title: string;
  image: string;
  description: string;
  bullets: string[];
}

interface ContactFormValues {
  name: string;
  email: string;
  service: string;
  message: string;
}

type SubmissionStatus =
  | { type: "success" | "error"; message: string }
  | { type: "validation"; message: string; fieldName: string };

interface FormSubmitResponse {
  success?: unknown;
  message?: unknown;
  error?: unknown;
}

function isFormSubmitResponse(value: unknown): value is FormSubmitResponse {
  return typeof value === "object" && value !== null;
}

const image = (id: string, width = 1000): string =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const contactEmail = "lvedits542@gmail.com";
const youtubeChannel = "https://youtube.com/@lveditsss";
const contactEndpoint = `https://formsubmit.co/ajax/${contactEmail}`;
const emptyContactForm: ContactFormValues = {
  name: "",
  email: "",
  service: "",
  message: "",
};

const portfolioFilters: Array<{ label: string; value: PortfolioFilter }> = [
  { label: "All work", value: "all" },
  { label: "Weddings", value: "wedding" },
  { label: "Brand films", value: "brand" },
  { label: "Events", value: "event" },
];

function getProjectType(category: string): ProjectType {
  if (category.startsWith("WEDDING")) return "wedding";
  if (category === "EVENT FILM") return "event";
  return "brand";
}

const highlights: Highlight[] = [
  {
    title: "A LOVE STORY WORTH REMEMBERING",
    type: "Wedding film",
    category: "WEDDING FILM",
    videoId: "xjXr1-c1FpI",
    description:
      "A recent wedding film from the LV Edits channel, shaped around the moments that matter.",
  },
  {
    title: "EVENT RECAP",
    type: "Event film",
    category: "EVENT FILM",
    videoId: "EBx5vSseYZI",
    description:
      "A highlight edit capturing the atmosphere, energy, and standout moments of an event.",
  },
  {
    title: "COMMERCIAL EDIT",
    type: "Commercial",
    category: "COMMERCIAL",
    videoId: "fyzxCp5Xfqg",
    description:
      "A brand-focused commercial edit from the LV Edits portfolio.",
  },
];

const featuredProject: Project = {
  title: "WEDDING HIGHLIGHT",
  category: "WEDDING HIGHLIGHT",
  videoId: "GJn0_B6m40o",
};

const projects: Project[] = [
  { title: "A LOVE STORY WORTH REMEMBERING", category: "WEDDING FILM", videoId: "xjXr1-c1FpI" },
  { title: "WEDDING TEASER", category: "WEDDING TEASER", videoId: "FTfLTpohJqY" },
  { title: "A BEAUTIFUL WEDDING FILM", category: "WEDDING FILM", videoId: "eCxVPlCmISY" },
  { title: "CINEMATIC WEDDING FILMS", category: "WEDDING FILM", videoId: "akaSWDPE65Y" },
  { title: "EVENT RECAP", category: "EVENT FILM", videoId: "EBx5vSseYZI" },
  { title: "EXCLUSIVE WEDDING TRAILER", category: "WEDDING TRAILER", videoId: "3-3ZXCNV7HY" },
  { title: "COMMERCIAL EDIT", category: "COMMERCIAL", videoId: "fyzxCp5Xfqg" },
  { title: "WHERE CREATIVITY MEETS STRATEGY", category: "BRAND FILM", videoId: "UiQdDDann08" },
  { title: "NIKA & JORDAN TEASER", category: "WEDDING TEASER", videoId: "FmITMEck8vM" },
  { title: "LUXURY LIVING", category: "BRAND FILM", videoId: "tGbtuAQslfA" },
  { title: "A BEAUTIFUL UNION", category: "WEDDING TRAILER", videoId: "V2gcElGwyNY" },
  { title: "OPULENT WEDDING TRAILER", category: "WEDDING TRAILER", videoId: "IsetOq3d-WE" },
  { title: "LUXURY WEDDING TRAILER", category: "WEDDING TRAILER", videoId: "dUoIrOXESw8" },
];

const services: Service[] = [
  {
    title: "CREATOR STORYTELLING",
    image: "photo-1492619375914-88005aa9e8fb",
    description: "A polished, personal edit that makes your voice and story the focus.",
    bullets: ["Story structure", "Sound design", "Motion graphics", "Color finishing"],
  },
  {
    title: "AUTOMOTIVE FILMS",
    image: "photo-1503376780353-7e6692767b70",
    description: "Precision cuts, punchy sound, and visual pace for machines in motion.",
    bullets: ["Speed ramps", "Engine sound", "Dynamic transitions", "Color matching"],
  },
  {
    title: "SHORT-FORM CONTENT",
    image: "photo-1492691527719-9d1e07e534b4",
    description: "Scroll-stopping vertical edits made for Reels, Shorts, and TikTok.",
    bullets: ["Caption styling", "B-roll edit", "Fast-paced cuts", "Platform formats"],
  },
  {
    title: "BRAND & COMMERCIAL",
    image: "photo-1521737711867-e3b97375f902",
    description: "Clear, confident brand films that bring your product and purpose to life.",
    bullets: ["Product storytelling", "Voice-over sync", "Motion titles", "Delivery versions"],
  },
  {
    title: "EVENT FILMS",
    image: "photo-1511795409834-ef04bbd61622",
    description: "From the big moments to the small details, captured in a lasting cut.",
    bullets: ["Multi-camera edit", "Audio cleanup", "Highlight film", "Social cutdowns"],
  },
  {
    title: "VFX & FINISHING",
    image: "photo-1485846234645-a62644f84728",
    description: "A refined final pass that makes every frame feel intentional.",
    bullets: ["Clean-up & masking", "Screen replacement", "Compositing", "Final polish"],
  },
];

const stats = [
  ["20", "Videos on YouTube"],
  ["Wedding", "Films & trailers"],
  ["Brand", "Commercial edits"],
  ["Events", "Highlights & recaps"],
];

function BrandMark() {
  return (
    <a className="group flex items-center gap-3 text-white" href="#home" aria-label="LV Edits home">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-coral text-[13px] font-extrabold tracking-[-.08em] text-black transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105">
        LV
      </span>
      <span className="font-display text-[15px] font-bold tracking-[-.03em]">LV Edits</span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const links: Array<[string, string]> = [
    ["Home", "#home"],
    ["Gallery", "#portfolio"],
    ["Services", "#services"],
    ["Contact", "#contact"],
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector(href))
      .filter((section): section is Element => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[.07] bg-ink/90 backdrop-blur-xl">
      <nav className="section-wrap flex h-[76px] items-center justify-between" aria-label="Main navigation">
        <BrandMark />
        <div className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={activeSection === href.slice(1) ? "location" : undefined}
              className={`relative py-2 text-[13px] font-medium transition hover:text-white after:absolute after:inset-x-0 after:-bottom-[2px] after:h-px after:origin-left after:bg-coral after:transition-transform after:duration-300 ${
                activeSection === href.slice(1) ? "text-white after:scale-x-100" : "text-zinc-400 after:scale-x-0"
              }`}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-md border border-white/15 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.13em] transition duration-200 hover:-translate-y-0.5 hover:border-coral hover:text-coral active:translate-y-0"
          >
            Start a project
          </a>
        </div>
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="grid h-10 w-10 place-items-center rounded-md border border-white/10 transition duration-200 hover:border-coral hover:text-coral active:scale-95 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu-enter border-t border-white/[.08] bg-ink px-5 py-3 md:hidden">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              aria-current={activeSection === href.slice(1) ? "location" : undefined}
              className={`block border-b border-white/[.07] py-4 text-sm transition duration-200 hover:translate-x-1 last:border-0 ${
                activeSection === href.slice(1) ? "text-coral" : "text-zinc-300"
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
}

function SectionHeading({ eyebrow, title, description, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "mx-auto max-w-[650px] text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {description && <p className="mt-4 text-[15px] leading-7 text-zinc-400">{description}</p>}
    </div>
  );
}

interface ProjectSelectProps {
  onSelect: (project: Project) => void;
}

interface AnimatedLettersProps {
  text: string;
  delayOffset?: number;
  stagger?: number;
  className?: string;
}

function AnimatedLetters({ text, delayOffset = 0, stagger = 30, className = "" }: AnimatedLettersProps) {
  let letterOffset = 0;
  const segments = text.split(/(\s+)/);

  return (
    <span className={className}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {segments.map((segment, segmentIndex) => {
            if (/^\s+$/.test(segment)) {
              return <span key={`space-${segmentIndex}`}>{segment}</span>;
            }

            const segmentOffset = letterOffset;
            const letters = Array.from(segment);
            letterOffset += letters.length;
            return (
              <span key={`word-${segmentIndex}`} className="inline-block whitespace-nowrap">
                {letters.map((letter, index) => (
                  <span
                    key={`${letter}-${index}`}
                    className="hero-letter"
                    style={{ animationDelay: `${delayOffset + (segmentOffset + index) * stagger}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            );
          })}
        </span>
    </span>
  );
}

function Hero({ onSelect }: ProjectSelectProps) {
  return (
    <section id="home" data-reveal className="relative overflow-hidden border-b border-white/[.06]">
      <div aria-hidden="true" className="hero-aurora pointer-events-none absolute -left-40 -top-32 h-[560px] w-[760px] opacity-70" />
      <div className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[540px] opacity-60" />
      <div className="section-wrap relative grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-[1.03fr_.97fr] lg:gap-16 lg:py-20">
        <div className="hero-copy order-2 lg:order-1">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-coral/25 bg-coral/[.07] px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            <span className="text-[10px] font-bold uppercase tracking-[.18em] text-coral">
              <AnimatedLetters text="Independent post-production studio" stagger={7} />
            </span>
          </div>
          <h1 className="max-w-[620px] font-display text-[clamp(3.2rem,7vw,5.9rem)] font-extrabold leading-[.99] tracking-[-.075em]">
            <AnimatedLetters text="Make every" />
            <br />
            <AnimatedLetters text="frame " delayOffset={330} />
            <AnimatedLetters text="count." delayOffset={510} className="text-coral" />
          </h1>
          <p className="mt-7 max-w-[510px] text-[16px] leading-7 text-zinc-400">
            <AnimatedLetters text="Cinematic edits for creators, brands, and the moments that matter. Bring us the footage — we’ll shape the story." delayOffset={160} stagger={6} />
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#portfolio" className="group inline-flex items-center gap-3 rounded-md bg-coral px-6 py-4 text-[11px] font-extrabold uppercase tracking-[.13em] text-black transition duration-200 hover:-translate-y-0.5 hover:bg-[#ff8078] active:translate-y-0">
              <AnimatedLetters text="Explore our work" delayOffset={240} stagger={12} />
              <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" size={16} />
            </a>
            <a href="#services" className="group inline-flex items-center gap-2 px-4 py-4 text-[11px] font-bold uppercase tracking-[.13em] text-zinc-300 transition hover:text-white">
              <AnimatedLetters text="What we do" delayOffset={300} stagger={12} />
              <ArrowDown className="transition-transform duration-200 group-hover:translate-y-1" size={14} />
            </a>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/[.09] pt-7 sm:grid-cols-4">
            {stats.map(([value, label], index) => (
              <div key={label}>
                <p className="font-display text-[25px] font-extrabold tracking-[-.05em] text-white">
                  <AnimatedLetters text={value} delayOffset={520 + index * 60} stagger={18} />
                </p>
                <p className="mt-1 text-[10px] leading-4 text-zinc-500">
                  <AnimatedLetters text={label} delayOffset={560 + index * 60} stagger={5} />
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-feature-enter group order-1 relative mx-auto w-full max-w-[560px] lg:order-2">
          <div className="absolute -inset-4 rounded-2xl border border-white/[.07]" />
          <div className="relative aspect-[1.16/1] overflow-hidden rounded-xl border border-white/10">
            <img
              src={`https://i.ytimg.com/vi/${featuredProject.videoId}/hqdefault.jpg`}
              alt={`${featuredProject.title} video thumbnail`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
            <button
              type="button"
              onClick={() => onSelect(featuredProject)}
              aria-label={`Play ${featuredProject.title}`}
              className="group/featured absolute inset-x-5 bottom-5 flex items-end justify-between text-left sm:inset-x-7 sm:bottom-7"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-coral">
                  <AnimatedLetters text={`Featured work · ${featuredProject.category}`} delayOffset={260} stagger={7} />
                </p>
                <p className="mt-2 font-display text-[19px] font-bold tracking-[-.03em]">
                  <AnimatedLetters text={featuredProject.title} delayOffset={380} stagger={14} />
                </p>
              </div>
              <span className="play-indicator grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 backdrop-blur-sm transition duration-200 group-hover/featured:scale-110 group-hover/featured:bg-coral group-hover/featured:text-black">
                <Play size={16} fill="currentColor" />
              </span>
            </button>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-lg border border-white/10 bg-[#151515] px-4 py-3 shadow-xl sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-coral/10 text-coral"><Clapperboard size={17} /></span>
            <div>
              <p className="text-xs font-bold"><AnimatedLetters text="Story-led editing" delayOffset={460} stagger={12} /></p>
              <p className="mt-1 text-[10px] text-zinc-500"><AnimatedLetters text="Intentional in every frame" delayOffset={540} stagger={6} /></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Highlights({ onSelect }: ProjectSelectProps) {
  return (
    <section data-reveal className="section-wrap py-24 lg:py-28">
      <SectionHeading
        eyebrow="A few things we do well"
        title="Stories that stay with you."
        description="A sharp edit has a point of view. Here are a few of the worlds we love to bring to life."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {highlights.map((item, index) => (
          <button
            type="button"
            key={item.title}
            onClick={() => onSelect(item)}
            aria-label={`Play ${item.title}`}
            className="interactive-card group overflow-hidden rounded-xl border border-white/[.08] bg-[#101010] text-left"
          >
            <div className="relative aspect-[1.62/1] overflow-hidden">
              <img src={`https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="image-overlay absolute inset-0" />
              <span className="absolute bottom-4 left-5 text-[10px] font-bold uppercase tracking-[.16em] text-white/85">{item.type}</span>
              <span className="absolute right-4 top-4 text-xs font-semibold text-white/60">0{index + 1}</span>
              <span className="absolute inset-0 grid place-items-center text-white opacity-0 transition group-hover:opacity-100">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/50 bg-black/35 backdrop-blur transition duration-300 group-hover:scale-110 group-hover:border-coral group-hover:bg-coral group-hover:text-black"><Play size={16} fill="currentColor" /></span>
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-[15px] font-extrabold tracking-[.02em]">{item.title}</h3>
              <p className="mt-2 text-[12px] leading-5 text-zinc-500">{item.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function Portfolio({ onSelect }: ProjectSelectProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("all");
  const visibleProjects = projects.filter(
    (project) => activeFilter === "all" || getProjectType(project.category) === activeFilter,
  );

  return (
    <section id="portfolio" data-reveal className="border-y border-white/[.06] bg-[#0d0d0d] py-24 lg:py-28">
      <div className="section-wrap">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[650px]">
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="section-title">A gallery of good stories.</h2>
            <p className="mt-4 text-[15px] leading-7 text-zinc-400">
              Real projects from the LV Edits YouTube channel. Press play to watch.
            </p>
          </div>
          <a
            href={youtubeChannel}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-white/15 px-4 py-3 text-[10px] font-bold uppercase tracking-[.13em] text-zinc-300 transition hover:border-coral hover:text-coral"
          >
            Visit YouTube channel <ArrowRight size={14} />
          </a>
        </div>
        <div className="mb-7 flex flex-wrap items-center gap-2" role="group" aria-label="Filter portfolio">
          {portfolioFilters.map((filter) => (
            <button
              type="button"
              key={filter.value}
              aria-pressed={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[.12em] transition duration-200 hover:scale-[1.04] active:scale-[.96] ${
                activeFilter === filter.value
                  ? "border-coral bg-coral text-black"
                  : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          ))}
          <span className="ml-auto text-[11px] text-zinc-600" aria-live="polite">
            {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
          </span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visibleProjects.map((project, index) => (
            <button
              type="button"
              key={project.title}
              data-reveal
              onClick={() => onSelect(project)}
              className="portfolio-card-enter interactive-card group relative aspect-[1.48/1] overflow-hidden rounded-xl border border-white/[.08] text-left"
              aria-label={`Preview ${project.title}`}
              style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
            >
              <img
                src={`https://i.ytimg.com/vi/${project.videoId}/hqdefault.jpg`}
                alt=""
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/10 opacity-90 transition group-hover:opacity-100" />
              <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[9px] font-bold tracking-[.16em] text-white/90 backdrop-blur-sm">{project.category}</span>
              <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 transition duration-300 group-hover:scale-110 group-hover:opacity-100">
                <Play size={13} fill="currentColor" />
              </span>
              <div className="absolute inset-x-5 bottom-5">
                <h3 className="font-display text-[16px] font-extrabold tracking-[.02em]">{project.title}</h3>
                <p className="mt-1 text-[11px] text-zinc-300">View project <ArrowRight className="ml-1 inline" size={12} /></p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" data-reveal className="section-wrap py-24 lg:py-28">
      <SectionHeading
        eyebrow="What we offer"
        title="The details make the story."
        description="Thoughtful post-production from first assembly to final delivery — shaped around your vision and your audience."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <article data-reveal key={service.title} className="interactive-card group overflow-hidden rounded-xl border border-white/[.08] bg-[#101010]">
            <div className="relative h-[170px] overflow-hidden">
              <img src={image(service.image, 800)} alt="" className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
              <div className="image-overlay absolute inset-0" />
              <span className="absolute bottom-4 left-5 font-display text-[11px] font-extrabold tracking-[.17em] text-white">{String(index + 1).padStart(2, "0")} / 06</span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-[14px] font-extrabold tracking-[.04em]">{service.title}</h3>
              <p className="mt-2 min-h-[42px] text-[12px] leading-5 text-zinc-500">{service.description}</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-white/[.07] pt-4">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2 text-[10px] text-zinc-400"><Check size={12} className="shrink-0 text-coral" />{bullet}</li>
                ))}
              </ul>
              <a href="#contact" className="group mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-zinc-300 transition hover:text-coral">
                Discuss your project <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" size={13} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-xl border border-white/[.08] bg-[#101010] px-6 py-7 text-center sm:flex-row sm:px-8 sm:text-left">
        <div>
          <h3 className="font-display text-[16px] font-extrabold">Have a different kind of project?</h3>
          <p className="mt-1 text-[12px] text-zinc-500">Tell us what you’re making and we’ll find the right approach.</p>
        </div>
        <a href="#contact" className="inline-flex shrink-0 items-center gap-2 rounded-md border border-coral/50 px-5 py-3 text-[10px] font-bold uppercase tracking-[.14em] text-coral transition hover:bg-coral hover:text-black">
          Get a custom quote <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
}

function Contact() {
  const [formValues, setFormValues] = useState<ContactFormValues>(emptyContactForm);
  const [status, setStatus] = useState<SubmissionStatus | null>(null);
  const [isSending, setIsSending] = useState(false);
  const closeStatus = useCallback(() => setStatus(null), []);

  function updateFormValue(field: keyof ContactFormValues, value: string) {
    setFormValues((currentValues) => ({ ...currentValues, [field]: value }));
    if (status?.type === "validation") setStatus(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const invalidField = form.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(":invalid");
    if (invalidField) {
      const fieldMessages: Record<string, string> = {
        name: "Please enter your name so LV Edits knows who to reply to.",
        email: invalidField.validity.typeMismatch
          ? "Please enter a valid email address so LV Edits can get back to you."
          : "Please enter your email address.",
        service: "Please choose the kind of project you have in mind.",
        message: invalidField.validity.tooShort
          ? "Please add a little more detail about your project (at least 10 characters)."
          : "Please tell us a little about your project.",
      };

      invalidField.focus();
      setStatus({
        type: "validation",
        fieldName: invalidField.name,
        message: fieldMessages[invalidField.name] ?? "Please check the form and complete the required details.",
      });
      return;
    }

    const formData = new FormData(form);
    formData.set("name", formValues.name);
    formData.set("email", formValues.email);
    formData.set("service", formValues.service);
    formData.set("message", formValues.message);
    formData.set("_subject", `New project enquiry from ${formData.get("name")}`);
    formData.set("_template", "table");
    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const responseBody: unknown = await response.json();
      const result = isFormSubmitResponse(responseBody) ? responseBody : {};
      const accepted = result.success === true || result.success === "true";

      if (!response.ok || !accepted) {
        const providerMessage =
          typeof result.message === "string" && result.message.trim()
            ? result.message.trim()
            : typeof result.error === "string" && result.error.trim()
              ? result.error.trim()
              : `FormSubmit returned HTTP ${response.status}.`;
        throw new Error(providerMessage);
      }

      setFormValues(emptyContactForm);
      setStatus({
        type: "success",
        message:
          "Thanks for reaching out. Your enquiry has been submitted to LV Edits. If this is the first submission, the inbox owner must confirm FormSubmit’s activation email before delivery.",
      });
    } catch (error) {
      console.error("Unable to submit project enquiry:", error);
      const details = error instanceof Error ? error.message : "";
      let message = "We couldn't send your enquiry just now. Please try again or email LV Edits directly.";

      if (/activation|verify|confirm|not active/i.test(details)) {
        message = `FormSubmit says this inbox needs activation. Check ${contactEmail} (including spam) for its confirmation email, confirm it, then try again.`;
      } else if (error instanceof TypeError) {
        message = "The browser couldn't reach the email service. Check your connection or privacy/ad-block settings, then try again.";
      } else if (error instanceof SyntaxError) {
        message = "The email service returned an unreadable response. Please try again or email LV Edits directly.";
      } else if (details) {
        message = `FormSubmit couldn't accept the enquiry: ${details}`;
      }

      setStatus({
        type: "error",
        message,
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section id="contact" data-reveal className="border-t border-white/[.06] bg-[#0d0d0d] py-24 lg:py-28">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Let’s work together"
          title="Have a story in mind?"
        description="A wedding film, a brand story, or something still taking shape — tell us about it and we’ll take it from there."
        />
        <div className="grid overflow-hidden rounded-xl border border-white/[.09] bg-[#111] lg:grid-cols-[.8fr_1.2fr]">
          <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden p-7 sm:p-9">
            <img src={image("photo-1492619375914-88005aa9e8fb", 1000)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 to-black/95" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.07] px-3 py-2 text-[10px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Available for new projects
              </span>
              <h3 className="mt-8 font-display text-2xl font-extrabold tracking-[-.04em]">Every good film starts with a conversation.</h3>
              <p className="mt-3 max-w-[330px] text-[13px] leading-6 text-zinc-400">Tell us what you’re planning, what matters most, and when you need it. We’ll reply personally with a clear next step.</p>
            </div>
            <div className="relative mt-12 border-t border-white/10 pt-5">
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-zinc-500">Prefer email?</p>
              <a href={`mailto:${contactEmail}`} className="mt-2 inline-flex items-center gap-2 text-sm text-white transition hover:text-coral"><Mail size={15} /> {contactEmail}</a>
            </div>
          </div>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 p-6 sm:p-9"
          >
            <input name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400">
                Your name
                <input required name="name" autoComplete="name" placeholder="Name" value={formValues.name} onChange={(event) => updateFormValue("name", event.currentTarget.value)} aria-invalid={status?.type === "validation" && status.fieldName === "name" || undefined} className="mt-2 block h-12 w-full rounded-md border border-white/[.1] bg-[#191919] px-4 text-sm normal-case tracking-normal text-white outline-none transition placeholder:text-zinc-600 focus:border-coral/70" />
              </label>
              <label className="text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400">
                Email address
                <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" value={formValues.email} onChange={(event) => updateFormValue("email", event.currentTarget.value)} aria-invalid={status?.type === "validation" && status.fieldName === "email" || undefined} className="mt-2 block h-12 w-full rounded-md border border-white/[.1] bg-[#191919] px-4 text-sm normal-case tracking-normal text-white outline-none transition placeholder:text-zinc-600 focus:border-coral/70" />
              </label>
            </div>
            <label className="text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400">
              What kind of project?
              <select name="service" value={formValues.service} onChange={(event) => updateFormValue("service", event.currentTarget.value)} required aria-invalid={status?.type === "validation" && status.fieldName === "service" || undefined} className="mt-2 block h-12 w-full rounded-md border border-white/[.1] bg-[#191919] px-4 text-sm normal-case tracking-normal text-white outline-none transition focus:border-coral/70">
                <option value="" disabled>Select a service</option>
                <option>Wedding film</option>
                <option>Event highlight</option>
                <option>Brand or commercial</option>
                <option>Creator or social content</option>
                <option>Other / not sure yet</option>
              </select>
            </label>
            <label className="text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400">
              Tell us about it
              <textarea required name="message" minLength={10} maxLength={3000} rows={5} placeholder="What are you making, when do you need it, and what should it feel like?" value={formValues.message} onChange={(event) => updateFormValue("message", event.currentTarget.value)} aria-invalid={status?.type === "validation" && status.fieldName === "message" || undefined} className="mt-2 block w-full resize-y rounded-md border border-white/[.1] bg-[#191919] px-4 py-3 text-sm normal-case tracking-normal text-white outline-none transition placeholder:text-zinc-600 focus:border-coral/70" />
            </label>
            <button disabled={isSending} type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-coral px-6 text-[10px] font-extrabold uppercase tracking-[.16em] text-black transition hover:bg-[#ff8078] disabled:cursor-wait disabled:opacity-70">
              {isSending ? <>Sending your enquiry <LoaderCircle size={15} className="animate-spin" /></> : <>Send your enquiry <Send size={14} /></>}
            </button>
            <p className="text-center text-[10px] leading-5 text-zinc-600">
              Enquiries are sent to LV Edits through FormSubmit. First, the inbox owner must confirm the one-time activation email sent to {contactEmail}.
            </p>
          </form>
        </div>
      </div>
      <SubmissionDialog status={status} onClose={closeStatus} />
    </section>
  );
}

interface SubmissionDialogProps {
  status: SubmissionStatus | null;
  onClose: () => void;
}

function SubmissionDialog({ status, onClose }: SubmissionDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!status) return undefined;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusableElements = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"),
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [status, onClose]);

  if (!status) return null;

  const isSuccess = status.type === "success";
  const isValidation = status.type === "validation";
  return createPortal(
    <div
      className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md sm:p-6"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role={isSuccess ? "dialog" : "alertdialog"}
        aria-modal="true"
        aria-labelledby="submission-dialog-title"
        aria-describedby="submission-dialog-message"
        className="submission-dialog-enter relative my-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#121212] shadow-[0_30px_100px_rgba(0,0,0,.65)]"
      >
        <div className={`h-1 w-full ${isSuccess ? "bg-emerald-400" : "bg-coral"}`} />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close message"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[.04] text-zinc-400 transition hover:border-white/20 hover:bg-white/[.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral"
        >
          <X size={17} />
        </button>

        <div className="p-7 pt-8 sm:p-9">
          <div className={`grid h-14 w-14 place-items-center rounded-2xl border ${
            isSuccess
              ? "border-emerald-300/20 bg-emerald-300/[.08] text-emerald-300"
              : "border-coral/20 bg-coral/[.08] text-coral"
          }`}>
            {isSuccess ? <CheckCircle2 size={27} strokeWidth={1.7} /> : <AlertCircle size={27} strokeWidth={1.7} />}
          </div>

          <p className="mt-7 text-[10px] font-bold uppercase tracking-[.2em] text-zinc-500">
            LV Edits <span className="mx-1.5 text-coral">/</span> Project enquiry
          </p>
          <h2 id="submission-dialog-title" className="mt-2 pr-7 font-display text-2xl font-extrabold tracking-[-.04em] text-white sm:text-[28px]">
            {isSuccess
              ? "Your message is on its way."
              : isValidation
                ? "A couple of details first."
                : "Let’s get your message through."}
          </h2>
          <p id="submission-dialog-message" className="mt-3 text-sm leading-6 text-zinc-400">
            {status.message}
          </p>

          <div className={`mt-7 flex flex-col gap-3 ${isSuccess ? "" : "sm:flex-row"}`}>
            {isSuccess ? (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-coral px-5 text-xs font-extrabold uppercase tracking-[.12em] text-black transition hover:bg-[#ff8078]"
              >
                Back to the site <ArrowRight size={15} />
              </button>
            ) : isValidation ? (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-coral px-5 text-xs font-extrabold uppercase tracking-[.12em] text-black transition hover:bg-[#ff8078]"
              >
                Review your details
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg border border-white/10 bg-white/[.04] px-4 text-xs font-bold text-white transition hover:bg-white/[.08]"
                >
                  Close and try again
                </button>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-coral px-4 text-xs font-extrabold uppercase tracking-[.1em] text-black transition hover:bg-[#ff8078]"
                >
                  <Mail size={15} /> Email LV Edits
                </a>
              </>
            )}
          </div>
          <p className="mt-5 text-center text-[10px] leading-5 text-zinc-600">
            {isSuccess
              ? "Thanks for considering LV Edits for your project."
              : isValidation
                ? "Your message hasn’t been sent yet. Complete this detail to continue."
                : "Your message hasn’t been sent yet. You can try again or email us directly."}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[.07]">
      <div className="section-wrap flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-left">
        <BrandMark />
        <p className="text-[11px] text-zinc-600">© {new Date().getFullYear()} LV Edits. All rights reserved.</p>
        <div className="flex items-center gap-4 text-zinc-500">
          <a href="https://www.instagram.com/lvedits2025" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-coral"><Instagram size={17} /></a>
          <a href={`mailto:${contactEmail}`} aria-label="Email" className="transition hover:text-coral"><Mail size={17} /></a>
        </div>
      </div>
    </footer>
  );
}

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return undefined;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusableElements = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])'),
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <div className="project-backdrop-enter fixed inset-0 z-50 grid place-items-center bg-black/85 p-4 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="project-title" tabIndex={-1} className="project-dialog-enter relative w-full max-w-2xl overflow-hidden rounded-xl border border-white/15 bg-[#111] shadow-2xl">
        <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close preview" className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/40 text-white"><X size={17} /></button>
        {project.videoId ? (
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube-nocookie.com/embed/${project.videoId}?autoplay=1&rel=0`}
            title={project.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : project.image ? (
          <img src={image(project.image, 1400)} alt="" className="aspect-video w-full object-cover" />
        ) : null}
        <div className="p-6 sm:p-8">
          <p className="eyebrow">{project.category} · PROJECT PREVIEW</p>
          <h2 id="project-title" className="mt-3 font-display text-2xl font-extrabold tracking-[-.04em]">{project.title}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Watch this project, hosted directly on the LV Edits YouTube channel.
          </p>
          <a
            href={`https://www.youtube.com/watch?v=${project.videoId}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-coral transition hover:text-white"
          >
            Open video on YouTube <ArrowRight size={13} />
          </a>
          <a href="#contact" onClick={onClose} className="mt-6 inline-flex items-center gap-2 rounded-md bg-coral px-5 py-3 text-[10px] font-extrabold uppercase tracking-[.14em] text-black">Start a similar project <ArrowRight size={14} /></a>
        </div>
      </div>
    </div>
  );
}

interface PageControlsProps {
  progress: number;
  showBackToTop: boolean;
}

function PageControls({ progress, showBackToTop }: PageControlsProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-coral"
        style={{ transform: `scaleX(${progress})` }}
      />
      {showBackToTop && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            })
          }
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#171717]/90 text-white shadow-xl backdrop-blur transition duration-200 hover:-translate-y-1 hover:rotate-6 hover:border-coral hover:text-coral active:translate-y-0"
        >
          <ChevronUp size={19} />
        </button>
      )}
    </>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    let frameId = 0;
    const updateScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollTop = window.scrollY;
        setScrollProgress(scrollableHeight > 0 ? Math.min(scrollTop / scrollableHeight, 1) : 0);
        setShowBackToTop(scrollTop > 600);
        frameId = 0;
      });
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.setAttribute("data-visible", "true"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );
    revealElements.forEach((element) => {
      element.setAttribute("data-reveal-ready", "true");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageControls progress={scrollProgress} showBackToTop={showBackToTop} />
      <Header />
      <main>
        <Hero onSelect={setSelectedProject} />
        <Highlights onSelect={setSelectedProject} />
        <Portfolio onSelect={setSelectedProject} />
        <Services />
        <Contact />
      </main>
      <Footer />
      <ProjectDialog project={selectedProject} onClose={closeProject} />
    </>
  );
}
