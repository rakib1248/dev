import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,

  X,
  ExternalLink,
  Lightbulb,
  AlertTriangle,
} from "lucide-react";
import { StaticImageData } from "next/image";
import { SectionTitle } from "./SectionTitle";
import chatbotImg from "@/assets/project-chatbot.png";
import contestImg from "@/assets/project-contest.png";
import shopImg from "@/assets/project-shop.png";
import { BsGithub } from "react-icons/bs";

type Project = {
  title: string;
  short: string;
  long: string;
  image: string | StaticImageData;
  stack: string[];
  live: string;
  github: string;
  challenges: string;
  future: string;
};

const projects: Project[] = [
  {
    title: "AI Powered Chatbot",
    short:
      "Conversational AI assistant with streaming responses, context memory and a polished glass UI.",
    long: "A modern AI chatbot built with React and the OpenAI API. Streams responses token-by-token, maintains conversation context, and supports markdown rendering, code highlighting and theme switching. Designed for low-latency interactions with optimistic UI.",
    image: chatbotImg,
    stack: ["React", "TypeScript", "Tailwind", "OpenAI API", "Node.js"],
    live: "#",
    github: "#",
    challenges:
      "Handling streaming token responses while keeping the UI smooth was tricky — solved with React 18 transitions and custom buffering. Also worked through context length and rate limit edge cases.",
    future:
      "Add multimodal input (images), persistent chat history with auth, and per-user fine-tuned personas.",
  },
  {
    title: "Firebase Real-time Contest App",
    short:
      "Live contest platform with real-time leaderboard, submissions and instant scoring.",
    long: "A real-time competitive programming / quiz contest platform. Users join contests, submit answers and watch the leaderboard update live for everyone. Built with Firebase Firestore listeners, optimistic updates and a server-validated scoring engine.",
    image: contestImg,
    stack: ["Next.js", "Firebase", "Firestore", "Tailwind", "TypeScript"],
    live: "#",
    github: "#",
    challenges:
      "Keeping the leaderboard accurate under heavy concurrent writes required careful Firestore transactions and denormalized aggregates. Also designed offline-tolerant submission queues.",
    future:
      "Team contests, replay mode, and an admin dashboard with deep analytics on participant behavior.",
  },
  {
    title: "Mini E-Commerce Store",
    short:
      "Full-stack storefront with cart, checkout, auth and an admin product dashboard.",
    long: "A MERN-stack e-commerce starter with product catalog, cart, secure checkout flow, JWT-based authentication and an admin panel for managing products and orders. Designed mobile-first with a focus on clean UX and conversion.",
    image: shopImg,
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    live: "#",
    github: "#",
    challenges:
      "Building a robust cart that survives auth state changes and merges guest carts on login. Also wired Stripe webhooks for reliable order fulfillment.",
    future:
      "Wishlist, product reviews with photo uploads, and a recommendation engine based on browsing history.",
  },
];

const ProjectCard = ({
  p,
  i,
  onOpen,
}: {
  p: Project;
  i: number;
  onOpen: (p: Project) => void;
}) => (
  <motion.button
    type="button"
    onClick={() => onOpen(p)}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -10 }}
    className="group relative text-left glass-strong border-aurora rounded-3xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
    <div className="relative aspect-[16/10] overflow-hidden">
      <motion.img
        src={typeof p.image === 'string' ? p.image : p.image.src}
        alt={p.title}
        loading="lazy"
        width={1280}
        height={832}
        className="h-full w-full object-cover"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
      <div className="absolute top-4 right-4 h-10 w-10 grid place-items-center rounded-full glass border-aurora opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
        <ArrowUpRight className="h-4 w-4" />
      </div>
    </div>

    <div className="p-6">
      <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-aurora transition-colors">
        {p.title}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {p.short}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {p.stack.slice(0, 4).map((s) => (
          <span
            key={s}
            className="text-[11px] px-2.5 py-1 rounded-full glass border border-border/50 text-muted-foreground">
            {s}
          </span>
        ))}
        {p.stack.length > 4 && (
          <span className="text-[11px] px-2.5 py-1 rounded-full text-muted-foreground">
            +{p.stack.length - 4}
          </span>
        )}
      </div>
    </div>
  </motion.button>
);

export const Projects = () => {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="container">
        <SectionTitle
          eyebrow="Projects"
          title="Selected"
          highlight="work."
          description="A handful of projects I'm proud of — each solving a real problem with modern tools."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} onOpen={setOpen} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setOpen(null)}>
            <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative glass-strong border-aurora rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 h-10 w-10 grid place-items-center rounded-full glass hover:bg-muted transition-colors">
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] overflow-hidden rounded-t-3xl">
                <img
                  src={typeof open.image === 'string' ? open.image : open.image.src}
                  alt={open.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  {open.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {open.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-3 py-1 rounded-full bg-gradient-aurora/15 border border-primary/30 text-foreground">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-muted-foreground leading-relaxed">
                  {open.long}
                </p>

                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  <div className="glass rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold mb-1.5">
                      <AlertTriangle className="h-4 w-4 text-secondary" />{" "}
                      Challenges
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {open.challenges}
                    </p>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold mb-1.5">
                      <Lightbulb className="h-4 w-4 text-primary" /> Future
                      improvements
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {open.future}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={open.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-aurora px-5 py-2.5 text-sm font-semibold text-background hover:scale-[1.03] transition-transform">
                    <ExternalLink className="h-4 w-4" /> Live Project
                  </a>
                  <a
                    href={open.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full glass border-aurora px-5 py-2.5 text-sm font-semibold hover:bg-muted/40 transition-colors">
                    <BsGithub className="h-4 w-4" /> GitHub Repo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
