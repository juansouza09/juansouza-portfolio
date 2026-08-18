/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Sparkles } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import clubeRincaoCarousel from "../assets/clube-rincao-carousel-optimized.webp";
import santaRochaImg from "../assets/santa-rocha-optimized.webp";
import bphCarousel from "../assets/bph-carousel-optimized.webp";
import janoCarousel from "../assets/jano-carousel-optimized.webp";
import morfCarousel from "../assets/morf-carousel-optimized.webp";

const AUTOPLAY_SPEED = 42;
const HOVER_SPEED = 10;

const glowVariants = cva("absolute inset-x-0 w-full pointer-events-none", {
  variants: {
    variant: {
      above: "-top-28",
      below: "-bottom-28",
    },
  },
  defaultVariants: {
    variant: "above",
  },
});

const Glow = ({ className, variant = "above" }) => {
  return (
    <div className={cn(glowVariants({ variant }), className)}>
      <div className="absolute left-1/2 h-64 w-2/3 -translate-x-1/2 rounded-full bg-primary/20 blur-xl md:blur-3xl" />
      <div className="absolute left-1/2 top-12 h-32 w-1/2 -translate-x-1/2 rounded-full bg-primary/15 blur-lg md:blur-2xl" />
    </div>
  );
};

const ProjectCard = ({
  imgSrc,
  title,
  tags,
  description,
  link,
  linkText,
  isDuplicate,
  instanceId,
  projectNumber,
}) => {
  const titleId = `${instanceId}-title`;
  const descriptionId = `${instanceId}-description`;
  const sharedClasses = cn(
    "portfolio-project-card group relative block shrink-0 overflow-hidden rounded-3xl border border-border/70 bg-card text-card-foreground shadow-sm",
    link &&
      "portfolio-project-card--linked transition-[transform,border-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background md:shadow-[0_16px_36px_rgba(17,17,17,0.08)]",
  );

  const content = (
    <>
      <div className="aspect-[16/10] overflow-hidden rounded-[calc(1.5rem-1px)] bg-muted">
        <img
          src={imgSrc}
          alt={title}
          className={cn(
            "h-full w-full object-cover saturate-[0.88] contrast-[1.04]",
            link &&
              "transition-transform duration-300 ease-in-out md:duration-700 md:group-hover:scale-105 md:group-focus-visible:scale-105",
          )}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 768px) clamp(280px, 30vw, 420px), calc(100vw - 5.5rem)"
        />
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 grid size-9 place-items-center rounded-full border border-white/25 bg-black/25 text-[11px] font-semibold tabular-nums text-white/80 backdrop-blur-sm sm:left-6 sm:top-6"
      >
        {projectNumber}
      </span>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex min-h-[62%] items-end bg-gradient-to-t from-black/95 via-black/65 to-transparent p-5 text-white sm:p-6">
        <div className="flex w-full items-end justify-between gap-4">
          <div className="min-w-0">
            <h3 id={titleId} className="font-display text-xl font-semibold leading-tight sm:text-2xl">
              {title}
            </h3>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/65">
              {linkText.replace(" ↗", "")}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden="true">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={`${title}-${tag}`}
                  className="rounded-full border border-white/25 bg-black/20 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {link ? (
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 text-lg text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-black group-focus-visible:bg-white group-focus-visible:text-black"
            >
              ↗
            </span>
          ) : null}
        </div>
      </div>

      <p id={descriptionId} className="sr-only">
        {description} Tecnologias: {tags.join(", ")}. {linkText}
      </p>
    </>
  );

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isDuplicate ? -1 : undefined}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className={sharedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <article aria-labelledby={titleId} aria-describedby={descriptionId} className={sharedClasses}>
      {content}
    </article>
  );
};

const projects = [
  {
    imgSrc: clubeRincaoCarousel,
    title: "Clube Rincão",
    tags: ["Operação", "QR Code", "WhatsApp", "IA"],
    description:
      "Ecossistema digital para operação de parque, com site, QR Code para acesso, app de validação de ingressos, automações via WhatsApp/e-mail e inteligência aplicada ao atendimento.",
    link: "https://www.cluberincao.com.br/",
    linkText: "Acesso + operação ↗",
  },
  {
    imgSrc: santaRochaImg,
    title: "Santa Rocha",
    tags: ["Web", "Design", "Presença digital"],
    description:
      "Site com posicionamento premium para arquitetura e design, destacando materiais exclusivos, apresentação visual de alto padrão e experiência digital alinhada à marca.",
    link: "https://santarocha.design/",
    linkText: "Presença digital ↗",
  },
  {
    imgSrc: bphCarousel,
    title: "BPH",
    tags: ["Institucional", "Health", "Web"],
    description:
      "Site institucional da Brazilian Pharma & Health com foco em programas, dados setoriais, presença internacional e comunicação institucional.",
    link: "https://bph.org.br/",
    linkText: "Presença internacional ↗",
  },
  {
    imgSrc: janoCarousel,
    title: "Jano",
    tags: ["Projeto pessoal", "IA"],
    description:
      "Assistente financeiro com IA para acompanhar transações, metas, contas conectadas e simular decisões financeiras, explorando produto, automação e inteligência aplicada à vida financeira.",
    link: "https://jano-web.vercel.app/",
    linkText: "Exploração de produto ↗",
  },
  {
    imgSrc: morfCarousel,
    title: "Morf",
    tags: ["OpenAI", "Produto"],
    description:
      "Assistente de estudos com IA generativa da OpenAI, criado para tornar o aprendizado mais acessível, interativo e personalizado.",
    linkText: "Case de IA ↗",
  },
];

const ProjectGroup = ({ groupRef, isDuplicate = false }) => (
  <div
    ref={groupRef}
    className="portfolio-carousel-group"
    aria-hidden={isDuplicate ? "true" : undefined}
  >
    {projects.map((project, index) => (
      <ProjectCard
        key={project.title}
        {...project}
        isDuplicate={isDuplicate}
        instanceId={`portfolio-${isDuplicate ? "duplicate" : "primary"}-${index}`}
        projectNumber={String(index + 1).padStart(2, "0")}
      />
    ))}
  </div>
);

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateMatch = (event) => setIsMobile(event.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateMatch);

    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  return isMobile;
};

const PortfolioSection = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const firstGroupRef = useRef(null);
  const loopWidthRef = useRef(0);
  const currentSpeedRef = useRef(AUTOPLAY_SPEED);
  const isHoveredRef = useRef(false);
  const hasFocusRef = useRef(false);
  const x = useMotionValue(0);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const isAutoplayEnabled = !isMobile && !shouldReduceMotion;

  useEffect(() => {
    const firstGroup = firstGroupRef.current;
    const track = trackRef.current;

    if (!firstGroup || !track) return undefined;

    const measureLoop = () => {
      const trackStyles = window.getComputedStyle(track);
      const trackGap = Number.parseFloat(trackStyles.columnGap || trackStyles.gap) || 0;
      const nextLoopWidth = firstGroup.getBoundingClientRect().width + trackGap;

      loopWidthRef.current = nextLoopWidth;

      if (nextLoopWidth > 0) {
        const normalizedOffset = ((-x.get() % nextLoopWidth) + nextLoopWidth) % nextLoopWidth;
        x.set(-normalizedOffset);
      }
    };

    const resizeObserver = new ResizeObserver(measureLoop);
    resizeObserver.observe(firstGroup);
    measureLoop();

    return () => resizeObserver.disconnect();
  }, [x]);

  useEffect(() => {
    x.set(0);
    currentSpeedRef.current = AUTOPLAY_SPEED;
  }, [isAutoplayEnabled, x]);

  useAnimationFrame((_, delta) => {
    const loopWidth = loopWidthRef.current;

    if (!isAutoplayEnabled || loopWidth <= 0) return;

    const targetSpeed = hasFocusRef.current
      ? 0
      : isHoveredRef.current
        ? HOVER_SPEED
        : AUTOPLAY_SPEED;
    const safeDelta = Math.min(delta, 64);
    const easing = 1 - Math.exp(-safeDelta / 360);

    currentSpeedRef.current += (targetSpeed - currentSpeedRef.current) * easing;

    let nextX = x.get() - (currentSpeedRef.current * safeDelta) / 1000;

    if (nextX <= -loopWidth) nextX += loopWidth;

    x.set(nextX);
  });

  const containerVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : {
            staggerChildren: 0.14,
            delayChildren: 0.15,
          },
    },
  };

  const itemVariants = {
    hidden: { y: shouldReduceMotion ? 0 : 30, opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" },
    },
  };

  const handleBlurCapture = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) hasFocusRef.current = false;
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="deferred-section relative overflow-hidden bg-background py-24"
    >
      <div className="absolute left-10 top-20 h-64 w-64 rounded-full bg-primary/5 blur-xl md:blur-3xl" />
      <div className="absolute bottom-20 right-10 h-80 w-80 rounded-full bg-primary/10 blur-xl md:blur-3xl" />

      <motion.div
        className="relative z-10"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div
          className="mx-auto mb-12 flex w-full max-w-6xl flex-col items-center px-6 text-center lg:px-8"
          variants={itemVariants}
        >
          <span className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-primary">
            <Sparkles className="size-4" />
            Portfólio
          </span>
          <h2 className="font-display text-3xl font-medium leading-tight lg:text-5xl">
            Projetos em destaque
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground lg:text-base">
            Projetos que mostram minha atuação em produtos digitais, presença online, operação, integrações e soluções conectadas ao dia a dia do negócio.
          </p>
          <motion.div
            className="mt-5 h-1 bg-primary"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.8, delay: shouldReduceMotion ? 0 : 0.3 }}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <div
            className={cn(
              "portfolio-carousel-viewport",
              !isAutoplayEnabled && "portfolio-carousel-viewport--manual",
            )}
            role="region"
            aria-label="Projetos em destaque"
            onPointerEnter={() => {
              isHoveredRef.current = true;
            }}
            onPointerLeave={() => {
              isHoveredRef.current = false;
            }}
            onFocusCapture={() => {
              hasFocusRef.current = true;
            }}
            onBlurCapture={handleBlurCapture}
          >
            <motion.div ref={trackRef} className="portfolio-carousel-track" style={{ x }}>
              <ProjectGroup groupRef={firstGroupRef} />
              {isAutoplayEnabled ? <ProjectGroup isDuplicate /> : null}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <Glow variant="above" className="opacity-30" />
    </section>
  );
};

export default PortfolioSection;
