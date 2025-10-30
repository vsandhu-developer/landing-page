"use client"

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  { name: "Ava Thompson", role: "COO, Retail SaaS", quote: "ForgeLabs delivered our MVP in 8 weeks and hit every milestone. The code quality and communication were top‑tier." },
  { name: "Ravi Patel", role: "CTO, HealthTech", quote: "Their DevOps and AWS expertise cut our infra costs by 40% while improving reliability." },
  { name: "Lucas Meyer", role: "Founder, Fintech", quote: "The team felt like our own. Senior engineers, pragmatic decisions, and a real partner mindset." },
  { name: "Sofia Martinez", role: "Head of Product", quote: "We shipped iOS and Android simultaneously with React Native. Users love the performance and UX." },
  { name: "Noah Kim", role: "VP Engineering", quote: "Our WordPress plugin rewrite slashed support tickets by 60% and boosted reviews." },
  { name: "Emma Wilson", role: "CEO, D2C Brand", quote: "eCommerce revamp lifted conversion by 28% in the first month. Rock‑solid analytics too." },
];

export function Testimonials() {
  const controls = useAnimation();
  const [paused, setPaused] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const start = async () => {
      await controls.start({ x: "-50%", transition: { duration: 30, ease: "linear", repeat: Infinity } });
    };
    if (!paused) start();
    else controls.stop();
  }, [controls, paused]);

  return (
    <section id="testimonials" className="border-b">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">What clients say</h2>
            <p className="text-muted-foreground">Autoscrolling wall of love.</p>
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-none border"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />

          <motion.div ref={rowRef} animate={controls} className="flex min-w-[200%] gap-4 whitespace-nowrap">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="w-[420px] shrink-0 rounded-none border bg-card p-6">
                <p className="text-sm leading-relaxed">“{t.quote}”</p>
                <div className="mt-4 text-sm font-medium">
                  {t.name}
                  <span className="text-muted-foreground"> — {t.role}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
