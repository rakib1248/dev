/* eslint-disable react/no-unescaped-entities */
import { motion } from "framer-motion";
import { BsFacebook, BsGithub, BsLinkedin, BsTwitter } from "react-icons/bs";


const socials = [
  { icon: BsGithub, label: "GitHub", href: "#" },
  { icon: BsLinkedin, label: "LinkedIn", href: "#" },
  { icon: BsFacebook, label: "Facebook", href: "#" },
  { icon: BsTwitter, label: "Twitter / X", href: "#" },
];

export const Social = () => (
  <section className="relative py-12">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-strong border-aurora rounded-3xl px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <h3 className="font-display text-xl font-semibold">Find me online</h3>
          <p className="text-sm text-muted-foreground mt-1">
            I'm always up for a chat — or to share what I'm building next.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {socials.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ transitionDelay: `${i * 60}ms` }}
                className="group relative h-12 w-12 grid place-items-center rounded-2xl glass border-aurora hover:bg-gradient-aurora/20 transition-colors">
                <Icon className="h-5 w-5 text-foreground group-hover:text-aurora transition-colors" />
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </div>
  </section>
);
