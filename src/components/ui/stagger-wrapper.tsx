"use client";

import { motion } from "framer-motion";

export default function StaggerWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.12,
          },
        },
      }}
      className="
      grid
      grid-cols-1
      lg:grid-cols-3
      gap-6
    "
    >
      {children}
    </motion.div>
  );
}