import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const items = [
  {
    icon: GraduationCap,
    period: "2022 — Present",
    title: "Higher Secondary Certificate (HSC)",
    place: "Science · Bangladesh",
    body: "Currently completing my HSC while parallel-tracking modern web development. Math and logic feed directly into how I architect software.",
  },
  {
    icon: BookOpen,
    period: "Ongoing",
    title: "Self-Taught Web Development",
    place: "Internet · Documentation · Real Projects",
    body: "Self-taught developer continuously learning modern technologies — from vanilla JS fundamentals to advanced React patterns and full-stack architecture.",
  },
  {
    icon: Award,
    period: "2023 — 2025",
    title: "Certifications & Courses",
    place: "Various platforms",
    body: "Completed courses in JavaScript, React, Next.js, MongoDB and modern UI/UX. Built dozens of practice projects that turned theory into instinct.",
  },
];

export const Education = () => (
  <section id="education" className="relative py-28 sm:py-36">
    <div className="container">
      <SectionTitle
        eyebrow="Education"
        title="A learner's"
        highlight="timeline."
        description="Formal study and self-driven exploration, both pulling in the same direction."
      />

      <div className="relative max-w-3xl mx-auto">
        {/* spine */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent" />

        <div className="space-y-10">
          {items.map((it, i) => {
            const Icon = it.icon;
            const left = i % 2 === 0;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative grid sm:grid-cols-2 gap-6 items-center ${left ? "" : "sm:[&>*:first-child]:order-2"}`}>
                {/* node */}
                <div className="absolute left-4 sm:left-1/2 top-7 -translate-x-1/2 z-10">
                  <span className="relative flex h-4 w-4">
                    <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
                    <span className="relative h-4 w-4 rounded-full bg-gradient-aurora ring-4 ring-background" />
                  </span>
                </div>

                <div
                  className={`pl-12 sm:pl-0 ${left ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                  <div className="text-xs font-medium tracking-widest uppercase text-primary">
                    {it.period}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold">
                    {it.title}
                  </h3>
                  <div className="text-sm text-muted-foreground">
                    {it.place}
                  </div>
                </div>

                <div
                  className={`pl-12 sm:pl-0 ${left ? "sm:pl-10" : "sm:pr-10"}`}>
                  <div className="glass-strong border-aurora rounded-2xl p-5">
                    <div className="flex items-start gap-3">
                      <div className="h-9 w-9 shrink-0 rounded-lg bg-gradient-aurora/20 grid place-items-center">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {it.body}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);
