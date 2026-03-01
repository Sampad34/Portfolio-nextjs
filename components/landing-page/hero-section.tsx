"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  EyeIcon,
  RocketIcon,
  SparklesIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import StatsCard from "./stats-card";
import { motion, Variants } from "framer-motion"; // ✅ FIXED

const LiveBadge = () => {
  return (
    <Badge
      variant="outline"
      className="px-4 py-2 mb-8 text-sm backdrop-blur-sm"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
      </span>
      <span className="text-muted-foreground">
        Join thousands of creators sharing this work
      </span>
    </Badge>
  );
};

const statsData = [
  {
    icon: RocketIcon,
    value: "2.5K+",
    label: "Projects Shared",
  },
  {
    icon: UsersIcon,
    value: "10K+",
    label: "Active Creators",
    hasBorder: true,
  },
  {
    icon: EyeIcon,
    value: "50K+",
    label: "Monthly Visitors",
  },
];

/* ✅ Properly typed variants */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center justify-center lg:py-24 py-12 text-center"
      >
        <motion.div variants={itemVariants}>
          <LiveBadge />
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-5xl"
        >
          Share what you&apos;ve created, what we&apos;re building
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed"
        >
          A community platform for creators to showcase their apps, AI
          tools, SAAS products, and creative projects. authentic launches,
          real builders, genuine feedbacks
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 mb-16"
        >
          <Button
            asChild
            size="lg"
            className="text-base px-8 shadow-lg hover:scale-105 transition-transform duration-200"
          >
            <Link href="/submit">
              <SparklesIcon className="size-5" />
              Share your project
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="text-base px-8 shadow-lg hover:scale-105 transition-transform duration-200"
          >
            <Link href="/explore">
              <SparklesIcon className="size-5" />
              Explore projects <ArrowRightIcon className="size-5" />
            </Link>
          </Button>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-2xl w-full"
        >
          {statsData.map((stat) => (
            <motion.div key={stat.label} variants={itemVariants}>
              <StatsCard {...stat} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;