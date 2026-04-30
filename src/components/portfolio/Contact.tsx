import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Send, Loader2, Check } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { toast } from "sonner";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "rakib.dev1248@gmail.com",
    href: "mailto:rakib.dev1248@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1629-115337",
    href: "tel:+8801629115337",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: "https://wa.me/8801629115337",
  },
];

export const Contact = () => {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    setTimeout(() => {
      setState("sent");
      toast.success("Message sent! I'll get back to you soon.");
      (e.currentTarget as HTMLFormElement).reset();
      setTimeout(() => setState("idle"), 2200);
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="container">
        <SectionTitle
          eyebrow="Contact"
          title="Let's build"
          highlight="something."
          description="Have a project in mind, an idea to validate, or just want to say hi? My inbox is open."
        />

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6 max-w-6xl mx-auto">
          <div className="space-y-3">
            {channels.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.a
                  key={c.label}
                  href={c.href}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 glass-strong border-aurora rounded-2xl p-4 hover:bg-muted/30 transition-colors">
                  <div className="h-11 w-11 grid place-items-center rounded-xl bg-gradient-aurora/20 border border-primary/30">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                      {c.label}
                    </div>
                    <div className="font-medium">{c.value}</div>
                  </div>
                </motion.a>
              );
            })}
          </div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong border-aurora rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground tracking-wider uppercase">
                  Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-xl bg-background/50 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground tracking-wider uppercase">
                  Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="you@email.com"
                  className="mt-1.5 w-full rounded-xl bg-background/50 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground tracking-wider uppercase">
                Message
              </label>
              <textarea
                required
                rows={5}
                placeholder="Tell me about your project or idea..."
                className="mt-1.5 w-full rounded-xl bg-background/50 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={state !== "idle"}
              className="group relative inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-full bg-gradient-aurora px-7 py-3 text-sm font-semibold text-background overflow-hidden hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-90 disabled:scale-100 glow-mint">
              {state === "sending" && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              {state === "sent" && <Check className="h-4 w-4" />}
              {state === "idle" && <Send className="h-4 w-4" />}
              {state === "sending"
                ? "Sending..."
                : state === "sent"
                  ? "Sent!"
                  : "Send Message"}
              <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,hsl(0_0%_100%/0.4)_50%,transparent_70%)] bg-[length:200%_100%] animate-shimmer" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
