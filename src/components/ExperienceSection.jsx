import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Brevia",
    role: "Software Engineer",
    location: "Brasil",
    period: "Set 2024 - Atual",
    description:
      "Atuo como Software Engineer na Brevia, participando da criação, evolução e sustentação de soluções digitais para clientes de diferentes segmentos. Minha atuação combina desenvolvimento web, mobile, automações, integrações, infraestrutura e IA aplicada para resolver problemas reais de operação, presença digital e continuidade técnica.",
    tags: [
      "Web",
      "Full Stack",
      "IA aplicada",
      "Automação",
      "WhatsApp API",
      "Cloud",
      "Integrações",
      "Manutenção",
      "Operação",
    ],
    highlights: [
      "Evolução de soluções digitais para diferentes clientes e segmentos.",
      "Atuação no ecossistema digital do Clube Rincão, incluindo site, QR Code, app de validação, WhatsApp/e-mail e bot com IA.",
      "Manutenção e evolução dos projetos BPH, Santa Rocha, Abiquifi e Dicionário.",
      "Sustentação de sistemas em produção com foco em estabilidade, continuidade e melhoria técnica.",
      "Apoio em integrações, hospedagem, infraestrutura, automações e modernização de sistemas.",
    ],
  },
  {
    company: "Questione.ai",
    role: "Software Engineer",
    location: "São Paulo, Brasil",
    period: "Jun 2023 - Dez 2024",
    description:
      "Atuei como Software Engineer na Questione.ai, uma startup de educação com IA, contribuindo para a construção e evolução de produtos digitais voltados para aprendizado, automação, análise de dados e experiência do usuário.",
    tags: [
      "Flutter",
      "OpenAI",
      "Firebase",
      "WebSocket",
      "React.js",
      "Express.js",
      "Azure",
      "Produto",
      "IA aplicada",
    ],
    highlights: [
      "Desenvolvimento do Morf, assistente de estudos com IA generativa da OpenAI.",
      "Desenvolvimento mobile com Flutter, Bloc, Firebase Auth, Firestore, Storage, Remote Config e Analytics.",
      "Implementação de comunicação em tempo real com WebSocket.",
      "Desenvolvimento de CRM interno e sistemas web com React.js, HTML, CSS, JavaScript, Node.js e Express.",
      "Desenvolvimento do Oráculo, solução de análise de dados com backend Node.js/Express e microsserviços no Azure App Service.",
      "Configuração e manutenção de pipelines CI/CD com Codemagic.",
      "Evolução contínua de produtos reais em produção, com foco em experiência, estabilidade e valor para o usuário.",
    ],
  },
  {
    company: "CI&T / Premiere",
    role: "Desenvolvedor Android",
    location: "São Paulo, Brasil",
    period: "Jan 2022 - Mar 2023",
    description:
      "Base corporativa em app Android com foco em qualidade, previsibilidade e evolução de features em contexto profissional.",
    tags: ["Android Kotlin", "MVVM", "CI/CD"],
    highlights: [
      "Desenvolvimento de features em aplicativo modularizado com Kotlin.",
      "Uso de arquitetura MVVM e integração contínua no fluxo de entrega.",
      "Consolidação da base técnica em mobile dentro de um ambiente estruturado.",
    ],
  },
  {
    company: "Dextra",
    role: "Desenvolvedor Android",
    location: "São Paulo, Brasil",
    period: "Set 2021 - Dez 2021",
    description:
      "Primeiro ciclo profissional, com entrada prática em desenvolvimento e aceleração da base em Android e experimentação com web.",
    tags: ["Flutter Web", "Android Kotlin"],
    highlights: [
      "Participação em desafio utilizando Flutter Web.",
      "Início da trilha em desenvolvimento Android com Kotlin.",
    ],
  },
];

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

const ExperienceSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="deferred-section relative w-full overflow-hidden bg-background px-6 py-28 lg:px-8 lg:py-36"
    >
      <motion.div
        className="relative z-10 mx-auto w-full max-w-6xl"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.header
          className="mb-16 grid gap-8 lg:mb-24 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,2fr)] lg:items-end"
          variants={itemVariants}
        >
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-primary">
            <Briefcase className="h-4 w-4" />
            Experiência
          </span>
          <h2 className="max-w-3xl font-display text-4xl font-medium leading-[0.98] sm:text-5xl lg:text-7xl">
            Trajetória profissional
          </h2>
        </motion.header>

        <motion.div className="border-t border-border" variants={containerVariants}>
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.period}`}
              variants={itemVariants}
              className="group grid gap-8 border-b border-border py-10 sm:py-12 lg:grid-cols-[minmax(200px,0.72fr)_minmax(0,2fr)] lg:gap-14"
            >
              <div className="lg:pr-8">
                <span className="mb-8 block text-xs font-semibold tabular-nums tracking-[0.2em] text-muted-foreground/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-body text-2xl font-semibold tracking-tight text-foreground">
                  {exp.company}
                </h3>
                <p className="mt-1 text-base font-medium text-foreground/80">{exp.role}</p>
                <div className="mt-5 space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-3.5" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="size-3.5" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                  {exp.description}
                </p>

                <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                  {exp.highlights.map((highlight) => (
                    <li
                      key={`${exp.company}-${highlight}`}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/75"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-foreground/55" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-y-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {exp.tags.map((tag, tagIndex) => (
                    <span
                      key={`${exp.company}-${tag}`}
                      className={tagIndex < exp.tags.length - 1 ? "mr-3 border-r border-border pr-3" : undefined}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ExperienceSection;
