"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Baby,
  BookHeart,
  CarFront,
  Code2,
  Drum,
  Flower2,
  Gamepad2,
  Music,
  Palette,
  Rocket,
  Sparkles,
  Target,
  Tv,
  UtensilsCrossed,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const enrichment = [
  { title: "Culinary Classes", icon: UtensilsCrossed, accent: "bg-pink-soft text-pink-strong dark:bg-pink/10 dark:text-pink" },
  { title: "Sports", icon: Target, accent: "bg-mint/25 text-emerald-800 dark:bg-mint/10 dark:text-mint" },
  { title: "Robotics", icon: Rocket, accent: "bg-yellow/25 text-amber-800 dark:bg-yellow/10 dark:text-yellow" },
  { title: "LEGO", icon: Gamepad2, accent: "bg-sky/10 text-sky dark:bg-sky/10 dark:text-emerald-300" },
  { title: "Bible Programme", icon: BookHeart, accent: "bg-yellow/25 text-amber-800 dark:bg-yellow/10 dark:text-yellow" },
  { title: "TV Programme", icon: Tv, accent: "bg-pink-soft text-pink-strong dark:bg-pink/10 dark:text-pink" },
  { title: "Music", icon: Music, accent: "bg-sky/10 text-sky dark:bg-sky/10 dark:text-emerald-300" },
  { title: "Dance & Movement", icon: Baby, accent: "bg-pink-soft text-pink-strong dark:bg-pink/10 dark:text-pink" },
  { title: "Instrumental Skills", icon: Drum, accent: "bg-mint/25 text-emerald-800 dark:bg-mint/10 dark:text-mint" },
  { title: "Arts & Crafts", icon: Palette, accent: "bg-yellow/25 text-amber-800 dark:bg-yellow/10 dark:text-yellow" },
  { title: "Construction", icon: CarFront, accent: "bg-mint/25 text-emerald-800 dark:bg-mint/10 dark:text-mint" },
  { title: "Engineering", icon: Code2, accent: "bg-sky/10 text-sky dark:bg-sky/10 dark:text-emerald-300" },
  { title: "Science", icon: Sparkles, accent: "bg-sky/10 text-sky dark:bg-sky/10 dark:text-emerald-300" },
  { title: "Computer Classes", icon: Code2, accent: "bg-pink-soft text-pink-strong dark:bg-pink/10 dark:text-pink" },
  { title: "Soccer", icon: Target, accent: "bg-mint/25 text-emerald-800 dark:bg-mint/10 dark:text-mint" },
  { title: "Drama", icon: Music, accent: "bg-yellow/25 text-amber-800 dark:bg-yellow/10 dark:text-yellow" },
  { title: "Gardening", icon: Flower2, accent: "bg-mint/25 text-emerald-800 dark:bg-mint/10 dark:text-mint" },
];

export function Enrichment() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-yellow/10 py-20 dark:bg-yellow/5 sm:py-24">
      <Container>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <SectionHeading
            eyebrow="Curriculum Enrichment"
            title="A rich programme that inspires curiosity"
            description="We blend creativity, movement, technology and practical learning so children can explore their interests in meaningful ways."
          />
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {enrichment.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/70"
              >
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${item.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-extrabold text-navy dark:text-cream">{item.title}</h3>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
