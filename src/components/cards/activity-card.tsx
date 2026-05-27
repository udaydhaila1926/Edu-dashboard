"use client";

import { motion } from "framer-motion";
import GlassCard from "../ui/glass-card";

export default function ActivityCard() {
  const bars = [40, 70, 55, 90, 65, 45, 80];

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
        delay: 0.2,
      }}
      whileHover={{
        scale: 1.02,
      }}
    >
      <GlassCard className="p-6 h-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold">
            Activity
          </h2>

          <p className="text-sm text-white/40">
            Weekly
          </p>
        </div>

        <div className="flex items-end gap-3 h-40">
          {bars.map((height, index) => (
            <motion.div
              key={index}
              initial={{
                height: 0,
              }}
              animate={{
                height,
              }}
              transition={{
                delay: index * 0.05,
                type: "spring",
              }}
              className="
              flex-1
              rounded-full
              bg-gradient-to-t
              from-cyan-500
              to-blue-400
            "
            />
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}