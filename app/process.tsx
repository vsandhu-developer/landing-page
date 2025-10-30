"use client"

import { motion } from "framer-motion";

const steps = [
  { k: "01", t: "Discover", d: "Goals, constraints, and success metrics." },
  { k: "02", t: "Design", d: "Sharp UI/UX and robust architecture." },
  { k: "03", t: "Build", d: "Quality code, reviews, CI/CD, and testing." },
  { k: "04", t: "Launch", d: "Secure rollout, monitoring, and analytics." },
  { k: "05", t: "Grow", d: "Roadmap, iterations, and performance." },
];

export function Process() {
  return (
    <section id="process" className="border-b">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Our process</h2>
            <p className="text-muted-foreground">Transparent, collaborative, outcome‑driven.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-none border p-6"
            >
              <div className="text-xs text-muted-foreground">{s.k}</div>
              <div className="mt-1 text-lg font-semibold">{s.t}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.d}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
