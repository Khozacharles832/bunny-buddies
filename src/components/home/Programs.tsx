"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpenText, Clock3, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const programs = [
  {
    title: "Preschool & Early Childhood",
    age: "Ages 1–6",
    description: "Play, exploration and discovery build language, early literacy, numeracy, creativity and social confidence at each child’s pace.",
    image: "/images/community/outdoor-adventure.webp",
    imageAlt: "Children exploring an outdoor learning space with their teachers",
    icon: BookOpenText,
    accent: "bg-pink/10 text-pink dark:bg-pink/15 dark:text-pink-strong",
  },
  {
    title: "School Readiness",
    age: "A confident start to Grade R",
    description: "Guided activities strengthen early reading, number concepts, listening, pre-writing, cooperation and independence for the transition to formal schooling.",
    image: "/images/community/creative-learning.webp",
    imageAlt: "Creative learning materials supporting early literacy and numeracy",
    icon: Sparkles,
    accent: "bg-yellow/20 text-amber-700 dark:bg-yellow/15 dark:text-yellow",
  },
  {
    title: "Aftercare",
    age: "Ages 3–12",
    description: "A caring, supportive space for children to unwind after school, enjoy meaningful play and feel part of a welcoming community.",
    image: "/images/community/our-team.webp",
    imageAlt: "Bunny Buddies educators welcoming families to the school",
    icon: Clock3,
    accent: "bg-sky/15 text-sky dark:bg-sky/10 dark:text-emerald-300",
  },
];

export function Programs() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="programs" className="py-20 sm:py-24">
      <Container>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="Our Programs"
            title="Nurturing care, purposeful learning"
            description="Each programme is designed to support children as they grow in confidence, curiosity and capability."
          />
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.article
                key={program.title}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={reduceMotion ? undefined : { y: -8 }}
                className="soft-card group relative overflow-hidden rounded-[28px] p-4 sm:p-5"
              >
                <div className="relative mb-5 h-48 overflow-hidden rounded-[20px] bg-slate-100 dark:bg-slate-800 sm:h-52">
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-navy shadow-sm dark:border-white/10 dark:bg-slate-950/80 dark:text-cream">
                    {program.age}
                  </span>
                </div>
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${program.accent}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mb-3 h-1.5 w-16 rounded-full bg-gradient-to-r from-pink via-sky to-mint" />
                <h3 className="text-2xl font-extrabold text-navy dark:text-cream">{program.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{program.description}</p>
                <Link
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-pink transition group-hover:translate-x-1 dark:text-pink-strong"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
