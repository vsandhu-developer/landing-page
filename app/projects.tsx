"use client"

import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const projects = [
  { title: "NovaPay", desc: "Fintech web app with real‑time ledgers and fraud checks.", tags: ["Next.js", "Postgres", "Kafka"], color: "from-emerald-200 to-teal-300 dark:from-emerald-900 dark:to-teal-900" },
  { title: "PulseHealth", desc: "HIPAA‑ready mobile app for remote patient monitoring.", tags: ["iOS", "Android", "GraphQL"], color: "from-indigo-200 to-violet-300 dark:from-indigo-900 dark:to-violet-900" },
  { title: "ShopSpark", desc: "Headless eCommerce with A/B testing and personalization.", tags: ["Edge", "Remix", "CMS"], color: "from-amber-200 to-orange-300 dark:from-amber-900 dark:to-orange-900" },
  { title: "FleetIQ", desc: "IoT telemetry, dashboards, and alerting at scale.", tags: ["AWS", "IoT", "TimeSeries"], color: "from-sky-200 to-cyan-300 dark:from-sky-900 dark:to-cyan-900" },
  { title: "BeaconAI", desc: "AI agents that automate support triage and routing.", tags: ["LLM", "Embeddings", "RAG"], color: "from-pink-200 to-fuchsia-300 dark:from-pink-900 dark:to-fuchsia-900" },
  { title: "ContentPro", desc: "WordPress plugin suite with SaaS billing.", tags: ["PHP", "Stripe", "WP"], color: "from-zinc-200 to-slate-300 dark:from-zinc-800 dark:to-slate-800" },
];

export function Projects() {
  return (
    <section id="projects" className="border-b">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Selected work</h2>
            <p className="text-muted-foreground">A few things we shipped recently.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-none border"
            >
              <div className={`h-36 w-full bg-gradient-to-br ${p.color}`} />
              <div className="p-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="outline" className="rounded-none">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
