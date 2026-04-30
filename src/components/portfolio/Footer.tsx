"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export const Footer = () => (
  <footer className="relative pt-10 pb-12">
    <div className="container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass border-aurora rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>© 2026 Rakibul Islam. Built with React.</div>
        <div className="flex items-center gap-1.5">
          Crafted with{" "}
          <Heart className="h-3.5 w-3.5 text-secondary fill-secondary animate-pulse" />{" "}
          &amp; lots of coffee
        </div>
      </motion.div>
    </div>
  </footer>
);
