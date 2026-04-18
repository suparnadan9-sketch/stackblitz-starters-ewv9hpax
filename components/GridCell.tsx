"use client";
import { motion } from "framer-motion";

export const GridCell = ({ children, className = "" }) => (
  <motion.div 
    initial={{ clipPath: "inset(100% 0 0 0)" }}
    whileInView={{ clipPath: "inset(0% 0 0 0)" }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className={`grid-cell ${className}`}
  >
    {children}
  </motion.div>
);