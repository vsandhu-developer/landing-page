"use client"

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b" id="hero">
      <div className="absolute inset-0 -z-10">
        <div className="h-full w-full bg-gradient-to-b from-indigo-100 via-white to-white dark:from-indigo-950/50 dark:via-zinc-900 dark:to-black" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.25),transparent)] dark:bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.2),transparent)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block rounded-none border px-2 py-1 text-xs font-medium tracking-wide text-indigo-600 dark:text-indigo-400">
                CUSTOM SOFTWARE • AI • CLOUD
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="text-4xl font-extrabold leading-tight md:text-6xl"
            >
              We build fast, scalable software that grows your business
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-xl text-muted-foreground"
            >
              From MVP to enterprise, our senior team delivers web, iOS/Android, DevOps, AWS cloud, AI automation, eCommerce, and more. Sharp, modern design. Real impact.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <Button className="rounded-none" asChild>
                <Link href="#contact">Start a Project</Link>
              </Button>
              <Button className="rounded-none" variant="outline" asChild>
                <Link href="#services">Explore Services</Link>
              </Button>
            </motion.div>

            <div className="grid w-full grid-cols-3 gap-4 pt-6 text-sm">
              {[{k:"Avg. NPS",v:"72"},{k:"On-time",v:"96%"},{k:"Senior Devs",v:"100%"}].map((m)=> (
                <motion.div key={m.k} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="rounded-none border p-4">
                  <div className="text-2xl font-bold">{m.v}</div>
                  <div className="text-muted-foreground">{m.k}</div>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-square rounded-none border bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 dark:from-indigo-900 dark:via-violet-900 dark:to-fuchsia-900"></div>
            <div className="absolute inset-0 grid grid-cols-2 gap-4 p-6">
              {["⚡","📱","☁️","🤖"].map((e,i)=> (
                <motion.div
                  key={i}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="grid place-items-center rounded-none border bg-background/80 text-3xl"
                >{e}</motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
