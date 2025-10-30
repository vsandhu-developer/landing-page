"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section id="contact" className="border-b">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid items-center gap-6 rounded-none border bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold">Ready to build something great?</h3>
            <p className="mt-1 text-white/90">Tell us about your idea — we’ll reply in one business day.</p>
          </div>
          <div className="flex items-center justify-end gap-3">
            <Button asChild variant="outline" className="rounded-none border-white/40 text-white hover:bg-white/10">
              <Link href="#contact-form">Our Availability</Link>
            </Button>
            <Button asChild className="rounded-none bg-white text-indigo-700 hover:bg-white/90">
              <Link href="#contact-form">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
