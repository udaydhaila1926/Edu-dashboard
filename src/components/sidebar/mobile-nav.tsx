"use client";

import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

export default function MobileNav() {
  return (
    <nav
      className="
      md:hidden
      fixed
      bottom-0
      left-0
      right-0
      z-50
      border-t
      border-white/10
      bg-black/40
      backdrop-blur-xl
      p-4
    "
    >
      <div className="flex justify-around">
        <Home />
        <BookOpen />
        <BarChart3 />
        <Settings />
      </div>
    </nav>
  );
}