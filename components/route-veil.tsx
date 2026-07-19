"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/language-provider";

export function RouteVeil() {
  const pathname = usePathname();
  const { direction } = useLanguage();

  return (
    <motion.div key={pathname} className="route-veil" aria-hidden="true" initial="closed" animate="open">
      {Array.from({ length: 12 }, (_, index) => (
        <motion.i
          key={index}
          variants={{ closed: { scaleY: 1 }, open: { scaleY: 0 } }}
          transition={{ duration: 0.72, delay: index * 0.025, ease: [0.76, 0, 0.24, 1] }}
          style={{ transformOrigin: direction === "rtl" ? "top" : "bottom" }}
        />
      ))}
    </motion.div>
  );
}
