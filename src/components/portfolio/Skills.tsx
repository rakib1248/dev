import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";

type Skill = { name: string; level: number };
type Group = { title: string; tone: "mint" | "violet"; skills: Skill[] };

const groups: Group[] = [
  {
    title: "Frontend",
    tone: "mint",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 92 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "React", level: 92 },
      { name: "Next.js", level: 86 },
      { name: "Tailwind CSS", level: 94 },
    ],
  },
  {
    title: "Backend",
    tone: "violet",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "Firebase", level: 84 },
      { name: "MongoDB", level: 80 },
      { name: "NestJS", level: 90 },
    ],
  },
  {
    title: "Tools",
    tone: "mint",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 92 },
      { name: "Figma", level: 78 },
      { name: "VS Code", level: 96 },
      { name: "Docker", level: 94 },
    ],
  },
];

const Bar = ({
  skill,
  tone,
  delay,
}: {
  skill: Skill;
  tone: Group["tone"];
  delay: number;
}) => (
  <div>
    <div className="flex justify-between text-sm mb-2">
      <span className="font-medium">{skill.name}</span>
      <span className="text-muted-foreground tabular-nums">{skill.level}%</span>
    </div>
    <div className="relative h-2 rounded-full bg-muted/60 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute inset-y-0 left-0 rounded-full ${
          tone === "mint"
            ? "bg-gradient-to-r from-primary to-primary-glow"
            : "bg-gradient-to-r from-secondary to-secondary-glow"
        }`}>
        <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,hsl(0_0%_100%/0.5)_50%,transparent_70%)] bg-[length:200%_100%] animate-shimmer" />
      </motion.div>
    </div>
  </div>
);

export const Skills = () => (
  <section id="skills" className="relative py-28 sm:py-36">
    <div className="container">
      <SectionTitle
        eyebrow="Skills"
        title="Tools I use to"
        highlight="build the web."
        description="A snapshot of the technologies I reach for every day — from pixel-perfect interfaces to scalable APIs."
      />

      <div className="grid lg:grid-cols-3 gap-6">
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: gi * 0.1 }}
            className="glass-strong border-aurora rounded-3xl p-7 hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-semibold">{g.title}</h3>
              <span
                className={`h-2 w-2 rounded-full ${g.tone === "mint" ? "bg-primary" : "bg-secondary"} animate-pulse`}
              />
            </div>
            <div className="space-y-5">
              {g.skills.map((s, i) => (
                <Bar key={s.name} skill={s} tone={g.tone} delay={i * 0.05} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
