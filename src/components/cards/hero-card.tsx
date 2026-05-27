"use client";

import { motion } from "framer-motion";
import GlassCard from "../ui/glass-card";
import { Flame } from "lucide-react";

export default function HeroCard() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      whileHover={{
        scale: 1.01,
      }}
      className="col-span-2"
    >
      <GlassCard className="p-8 min-h-[260px]">
        <div
          className="
          absolute
          -top-20
          -right-20
          h-60
          w-60
          rounded-full
          bg-cyan-500/20
          blur-3xl
        "
        />

        <section className="relative z-10 flex h-full flex-col justify-between">
          <div>
            <p className="text-white/60 mb-3">
              Welcome back
            </p>

            <h1
              className="
              text-4xl
              md:text-6xl
              font-bold
              tracking-tight
            "
            >
              Uday 👋
            </h1>
          </div>

          <div
            className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-orange-500/10
            border
            border-orange-400/20
            px-5
            py-4
            w-fit
          "
          >
            <Flame className="text-orange-400" />

            <div>
              <p className="font-semibold">
                12 Day Streak
              </p>

              <p className="text-sm text-white/50">
                Keep learning daily
              </p>
            </div>
          </div>
        </section>
      </GlassCard>
    </motion.div>
  );
}