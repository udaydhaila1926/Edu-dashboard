"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

const items = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    icon: BookOpen,
    label: "Courses",
  },
  {
    icon: BarChart3,
    label: "Analytics",
  },
  {
    icon: Settings,
    label: "Settings",
  },
];

export default function Sidebar() {
  return (
    <nav
      className="
      hidden md:flex
      flex-col
      justify-between
      w-24 xl:w-72
      min-h-screen
      border-r
      border-white/10
      bg-black/20
      backdrop-blur-xl
      p-4
    "
    >
      <div>
        <div className="mb-10">
          <h1
            className="
            hidden xl:block
            text-2xl
            font-bold
            bg-gradient-to-r
            from-cyan-400
            to-blue-500
            bg-clip-text
            text-transparent
          "
          >
            LearnX
          </h1>
        </div>

        <div className="space-y-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <motion.button
                key={item.label}
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                className="
                flex
                items-center
                gap-4
                w-full
                rounded-2xl
                p-4
                text-white/70
                hover:text-white
                hover:bg-white/10
                transition-colors
              "
              >
                <Icon size={22} />

                <span className="hidden xl:block">
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="hidden xl:block text-sm text-white/40">
        Next Gen Dashboard
      </div>
    </nav>
  );
}