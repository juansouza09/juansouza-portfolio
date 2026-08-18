import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, GraduationCap } from "lucide-react";

const education = [
  {
    institution: "Faculdade Impacta Tecnologia",
    degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    period: "Fev/2023 - Dez/2025",
    status: "Concluído",
  },
  {
    institution: "Etec Abdias do Nascimento",
    degree: "Ensino médio com habilitação técnica em Desenvolvimento de Sistemas",
    period: "Fev/2020 - Dez/2022",
    status: "Concluído",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

const EducationSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });

  return (
    <section
      id="education"
      ref={sectionRef}
      className="deferred-section relative w-full overflow-hidden border-y border-border bg-muted/20 px-6 py-20 lg:px-8 lg:py-24"
    >
      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,2fr)] lg:gap-14"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.header variants={itemVariants}>
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-primary">
            <GraduationCap className="h-4 w-4" />
            Educação
          </span>
          <h2 className="mt-5 max-w-sm font-display text-4xl font-medium leading-tight lg:text-5xl">
            Formação acadêmica
          </h2>
        </motion.header>

        <motion.div className="border-t border-border" variants={containerVariants}>
          {education.map((edu, index) => (
            <motion.article
              key={`${edu.institution}-${edu.period}`}
              variants={itemVariants}
              className="grid gap-5 border-b border-border py-8 sm:grid-cols-[56px_minmax(0,1fr)_auto] sm:items-start sm:gap-7"
            >
              <span className="text-xs font-semibold tabular-nums tracking-[0.2em] text-muted-foreground/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-body text-xl font-semibold tracking-tight text-foreground">
                  {edu.institution}
                </h3>
                <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-foreground/80 sm:text-base">
                  {edu.degree}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="size-3.5" />
                  <span>{edu.period}</span>
                </div>
              </div>
              <span className="w-fit rounded-full border border-border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {edu.status}
              </span>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default EducationSection;
