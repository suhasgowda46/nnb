"use client"

import { motion } from "framer-motion"

interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
}

export default function SectionHeading({ title, subtitle, centered }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={centered ? "text-center" : ""}
    >
      <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#1E293B]">{title}</h2>
      {subtitle && <p className="text-gray-500 mt-3 max-w-2xl mx-auto">{subtitle}</p>}
    </motion.div>
  )
}
