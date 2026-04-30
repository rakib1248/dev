import { motion } from "framer-motion";
import { Code2, Gamepad2, Lightbulb, Rocket } from "lucide-react";
import { SectionTitle } from "./SectionTitle";


const items = [
  {
    icon: Code2,
    title: "The Spark",
    body: "I started coding out of pure curiosity — a single HTML file that said hello to the world. That tiny win turned into late nights, side projects, and a lifelong obsession with building things on the web.",
  },
  {
    icon: Rocket,
    title: "What I Love Building",
    body: "Modern UIs, interactive web apps and real-time systems. I care about typography, motion, performance and the small details that make a product feel alive.",
  },
  {
    icon: Lightbulb,
    title: "How I Think",
    body: "I treat code like craft — clean architecture, scalable patterns, and design systems that hold up as products grow. Always learning, always iterating.",
  },
  {
    icon: Gamepad2,
    title: "Off The Keyboard",
    body: "Gaming, exploring new tech, and solving puzzles & DSA problems. I find the same joy in landing a clutch as I do in shipping a tricky feature.",
  },
];

export const About = () => (
  <section id="about" className="relative py-28 sm:py-36">
    <div className="container">
      <SectionTitle
        eyebrow="About"
        title="A developer with"
        highlight="taste & curiosity."
        description="I build modern, scalable web experiences — and I genuinely love every part of the process."
      />

      <div className="grid sm:grid-cols-2 gap-5 max-w-5xl mx-auto">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative glass-strong border-aurora rounded-3xl p-7 overflow-hidden">
              <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-aurora opacity-0 group-hover:opacity-30 blur-3xl transition-opacity duration-700" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-aurora/20 border border-primary/30 mb-5">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  {it.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-[0.95rem]">
                  {it.body}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
