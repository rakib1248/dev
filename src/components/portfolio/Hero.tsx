/* eslint-disable react/no-unescaped-entities */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ArrowDown, Download, FolderGit2, Mail, Sparkles } from "lucide-react";
import avatar from "@/assets/avatar.png";

export const Hero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    const words = titleRef.current.querySelectorAll(".w");
    gsap.fromTo(
      words,
      { y: 80, opacity: 0, rotateX: -40 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: "power4.out",
        delay: 0.2,
      },
    );
  }, []);

  const handleResume = () => {
    // Placeholder: resume file not present yet. If user adds /resume.pdf to public/, this works.
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Rakibul-Islam-Resume.pdf";
    link.click();
  };

  const titleWords = ["Crafting", "premium", "digital", "experiences"];
  const roles = ["Frontend Developer", "Web Developer", "Full Stack Developer"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center">
      <div className="container relative">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                <span className="relative rounded-full bg-primary h-2 w-2" />
              </span>
              Available for new opportunities
            </motion.div>

            <h1
              ref={titleRef}
              className="font-display font-bold tracking-tight text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95]"
              style={{ perspective: 800 }}>
              {titleWords.map((w, i) => (
                <span
                  key={i}
                  className="inline-block overflow-hidden pr-3 lg:pr-5 align-top">
                  <span
                    className={`w inline-block ${w === "premium" || w === "experiences" ? "text-aurora" : ""}`}>
                    {w}
                  </span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-3 text-lg sm:text-xl text-muted-foreground flex items-center gap-2">
              <Sparkles className="inline h-4 w-4 text-primary shrink-0" />
              <span className="shrink-0">I'm a</span>
              <span className="relative inline-flex h-[1.5em] w-[250px] items-center overflow-hidden">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={currentRoleIndex}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "backOut" }}
                    className="absolute left-0 text-foreground font-semibold whitespace-nowrap"
                  >
                    {roles[currentRoleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground/90 leading-relaxed">
              I'm{" "}
              <span className="text-foreground font-medium">Rakibul Islam</span>{" "}
              — a passionate web developer crafting modern, scalable and
              visually engaging digital experiences with React, Next.js and the
              MERN stack.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="mt-9 flex flex-wrap gap-3">
              <button
                onClick={handleResume}
                className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-aurora px-6 py-3 text-sm font-semibold text-background overflow-hidden hover:scale-[1.03] active:scale-95 transition-transform glow-mint">
                <Download className="h-4 w-4" /> Download Resume
                <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,hsl(0_0%_100%/0.4)_50%,transparent_70%)] bg-[length:200%_100%] animate-shimmer" />
              </button>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full glass border-aurora px-6 py-3 text-sm font-semibold hover:bg-muted/40 transition-colors">
                <FolderGit2 className="h-4 w-4" /> View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="h-4 w-4" /> Contact Me
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 1 }}
              className="mt-14 flex items-center gap-6 text-sm text-muted-foreground">
              <div>
                <div className="font-display text-2xl font-bold text-foreground">
                  3+
                </div>
                <div>Years coding</div>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <div className="font-display text-2xl font-bold text-foreground">
                  15+
                </div>
                <div>Projects shipped</div>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <div className="font-display text-2xl font-bold text-foreground">
                  ∞
                </div>
                <div>Curiosity</div>
              </div>
            </motion.div>
          </div>

          {/* Avatar card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 bg-gradient-aurora rounded-[2rem] blur-2xl opacity-50 animate-pulse-glow" />
            <div className="relative glass-strong border-aurora rounded-[2rem] p-3 animate-float">
              <div className="relative overflow-hidden rounded-[1.6rem] aspect-[4/5]">
                <Image
                  src={avatar}
                  alt="Stylized portrait of Rakibul Islam, frontend developer"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 glass rounded-2xl p-3 flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-medium">
                    Currently building cool things
                  </span>
                </div>
              </div>
            </div>
            {/* floating mini chips */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-12 glass rounded-2xl px-4 py-2 text-xs font-semibold hidden sm:block">
              ⚛️ React · Next.js
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -right-4 bottom-20 glass rounded-2xl px-4 py-2 text-xs font-semibold hidden sm:block">
              🟢 Node · MongoDB
            </motion.div>
          </motion.div>
        </div>

        <a
          href="#about"
          className="absolute left-1/2 -translate-x-1/2 bottom-2 flex flex-col items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <span>Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
