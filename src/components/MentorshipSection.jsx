import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Send,
  Star,
  Users,
  Award,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import mentorImage480 from "../assets/juan-image-480.webp";
import mentorImage800 from "../assets/juan-image-800.webp";

const benefits = [
  {
    icon: Users,
    title: "Troca prática",
    description: "Conversas objetivas baseadas em contexto real de produto, engenharia e operação.",
  },
  {
    icon: Award,
    title: "Casos reais",
    description: "Aprendizado com sistemas em produção, automações, integrações e decisões técnicas de negócio.",
  },
  {
    icon: Sparkles,
    title: "Clareza de execução",
    description: "Direcionamento para reduzir ruído, priorizar melhor e sair com próximos passos concretos.",
  },
];

const features = [
  "Desenvolvimento de produtos digitais",
  "Full Stack Development",
  "IA aplicada e automação",
  "Arquitetura de software",
  "Cloud e integrações",
  "Mobile e experiência do usuário",
  "Carreira em tecnologia",
];
const schedulingLink = "https://calendar.app.google/wHsGVKKCMrzWTFGk7";
const mentorshipContactLink = "https://api.whatsapp.com/send?phone=5511980461548&text=Oi%20Juan!%20Vim%20pelo%20seu%20site%20e%20tenho%20interesse%20em%20mentoria.";

const MentorshipSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="mentorship"
      ref={sectionRef}
      className="deferred-section relative w-full overflow-hidden bg-background px-6 py-28 lg:px-8 lg:py-36"
    >
      <motion.div
        className="mx-auto w-full max-w-6xl"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.header
          className="mb-20 grid gap-8 border-b border-border pb-12 lg:grid-cols-[0.72fr_2fr] lg:items-end"
          variants={itemVariants}
        >
          <span className="flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            <Star className="h-4 w-4" />
            Mentoria
          </span>
          <div>
            <h2 className="max-w-4xl font-display text-4xl font-medium leading-[0.95] tracking-[-0.035em] sm:text-5xl lg:text-7xl">
              Mentoria prática para decisões reais
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Compartilho experiência prática em produto, engenharia, IA aplicada, automação e carreira para ajudar profissionais a evoluírem com mais clareza e execução.
            </p>
          </div>
        </motion.header>

        <div className="grid items-start gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <motion.div variants={itemVariants}>
            <h3 className="font-body text-2xl font-semibold tracking-tight">Como contribuo</h3>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Uma frente complementar para compartilhar repertório prático sobre construção de produtos digitais, decisões técnicas e evolução profissional.
            </p>

            <div className="mt-10 border-t border-border">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="grid grid-cols-[auto_1fr] gap-5 border-b border-border py-6"
                  >
                    <span className="grid size-10 place-items-center border border-border text-primary">
                      <benefit.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="font-body font-semibold">{benefit.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
            </div>

            <div className="mt-10">
              <h4 className="font-body text-sm font-semibold uppercase tracking-[0.18em]">
                Áreas de especialização
              </h4>
              <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <Button size="lg" className="group w-full sm:w-auto" asChild>
                <a href={schedulingLink} target="_blank" rel="noopener noreferrer">
                  Agendar sessão
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.figure className="relative lg:sticky lg:top-24" variants={itemVariants}>
            <div className="relative overflow-hidden border border-border bg-muted">
              <img
                src={mentorImage800}
                srcSet={`${mentorImage480} 480w, ${mentorImage800} 800w`}
                alt="Juan Souza"
                className="aspect-[4/5] w-full object-cover object-top grayscale contrast-[1.06]"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 52vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-white sm:p-8">
                <div>
                  <p className="font-body text-2xl font-semibold">Juan Souza</p>
                  <p className="mt-1 text-sm text-white/70">Software Engineer</p>
                </div>
                <span className="border border-white/30 px-3 py-1 text-xs uppercase tracking-[0.14em] text-white/80">
                  +4 anos
                </span>
              </figcaption>
            </div>
          </motion.figure>
        </div>

        <motion.div
          variants={itemVariants}
          className="mt-24 grid gap-8 border-y border-border py-12 lg:grid-cols-[1.5fr_1fr] lg:items-center"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Próximo passo
            </p>
            <h3 className="mt-4 max-w-3xl font-display text-3xl font-medium leading-tight sm:text-4xl">
              Pronto para construir soluções digitais mais inteligentes, estáveis e conectadas ao negócio?
            </h3>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Button variant="outline" size="lg" className="group" asChild>
              <a href="#portfolio">
                Ver projetos
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button size="lg" className="group" asChild>
              <a href={mentorshipContactLink} target="_blank" rel="noopener noreferrer">
                Entrar em contato
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default MentorshipSection;
