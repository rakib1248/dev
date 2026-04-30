import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export const SectionTitle = ({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className={`mb-14 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
    <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1 text-[11px] tracking-[0.2em] uppercase text-muted-foreground font-medium">
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-aurora" /> {eyebrow}
    </span>
    <h2 className="mt-5 font-display font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
      {title} {highlight && <span className="text-aurora">{highlight}</span>}
    </h2>
    {description && (
      <p className="mt-5 text-muted-foreground text-base sm:text-lg">
        {description}
      </p>
    )}
  </motion.div>
);
