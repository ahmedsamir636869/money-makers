"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

let hasHydratedOnce = false;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldAnimate = hasHydratedOnce;

  useEffect(() => {
    hasHydratedOnce = true;
  }, []);

  return (
    <motion.div
      key={pathname}
      initial={shouldAnimate ? { opacity: 0.25, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
