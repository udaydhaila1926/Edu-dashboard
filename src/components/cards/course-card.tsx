"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";

import GlassCard from "../ui/glass-card";

interface Props {
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseCard({
  title,
  progress,
  icon_name,
}: Props) {
  const LucideIcon =
    (Icons as any)[icon_name] || Icons.BookOpen;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
    >
      <GlassCard className="p-6 min-h-[220px]">
        <div
          className="
          absolute inset-0
          bg-gradient-to-br
          from-cyan-500/10
          to-blue-500/5
        "
        />

        <div className="relative z-10">
          <div
            className="
            w-14 h-14
            rounded-2xl
            bg-white/10
            flex items-center justify-center
            mb-8
          "
          >
            <LucideIcon size={28} />
          </div>

          <h3 className="text-xl font-semibold mb-8">
            {title}
          </h3>

          <div>
            <div className="flex justify-between mb-3">
              <span className="text-sm text-white/60">
                Progress
              </span>

              <span className="text-sm">
                {progress}%
              </span>
            </div>

            <div
              className="
              h-3
              rounded-full
              bg-white/10
              overflow-hidden
            "
            >
              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
                className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                to-blue-500
              "
              />
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}