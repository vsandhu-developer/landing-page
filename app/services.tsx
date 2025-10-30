"use client"

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Code2Icon, SmartphoneIcon, ServerIcon, CloudIcon, BotIcon, ShoppingCartIcon, LayersIcon, UsersIcon, RocketIcon, CpuIcon } from "lucide-react";

const services = [
  { title: "Web Development", desc: "Next.js, React, Node.js, GraphQL – pixel-perfect, blazing fast.", icon: Code2Icon },
  { title: "Mobile Apps", desc: "iOS & Android with Swift/Kotlin or cross‑platform stacks.", icon: SmartphoneIcon },
  { title: "Android Development", desc: "Native Kotlin apps optimized for performance and UX.", icon: SmartphoneIcon },
  { title: "iOS Development", desc: "Swift/SwiftUI craftsmanship for delightful Apple experiences.", icon: SmartphoneIcon },
  { title: "DevOps & CI/CD", desc: "Pipelines, observability, and reliability by design.", icon: ServerIcon },
  { title: "AWS & Cloud", desc: "Serverless, containers, and cost‑efficient architectures.", icon: CloudIcon },
  { title: "Flutter", desc: "One codebase, stunning UI, near‑native performance.", icon: RocketIcon },
  { title: "React Native", desc: "Ship cross‑platform apps with native feel.", icon: LayersIcon },
  { title: "AI Automation", desc: "Workflows, agents, LLMs, and data pipelines.", icon: BotIcon },
  { title: "Staff Augmentation", desc: "Trusted senior engineers embedded in your team.", icon: UsersIcon },
  { title: "eCommerce", desc: "Headless storefronts that convert on every device.", icon: ShoppingCartIcon },
  { title: "WordPress", desc: "High‑performance sites and custom plugin development.", icon: Code2Icon },
  { title: "SaaS Products", desc: "Design, build, and scale subscription platforms.", icon: CpuIcon },
];

export function Services() {
  return (
    <section id="services" className="border-b">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Services</h2>
            <p className="text-muted-foreground">Everything you need to build, ship, and scale.</p>
          </div>
          <div className="hidden md:block">
            <Badge className="rounded-none">Sharp, modern delivery</Badge>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              key={s.title}
              className="group rounded-none border p-6 transition-colors hover:bg-accent/40"
            >
              <div className="mb-4 flex items-center gap-3">
                <s.icon className="size-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-lg font-semibold">{s.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
