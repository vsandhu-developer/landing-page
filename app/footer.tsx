"use client"

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="grid size-8 place-items-center bg-indigo-600 text-white font-bold rounded-none">⚙️</div>
              <span className="text-lg font-semibold">ForgeLabs</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Custom software, mobile, cloud, and AI — delivered with sharp execution.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Web Development",
                "Mobile Apps",
                "Android / iOS",
                "DevOps & AWS",
                "AI Automation",
                "eCommerce & WordPress",
                "SaaS Products",
              ].map((i) => (
                <li key={i}><Link href="#services" className="hover:text-foreground">{i}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                { l: "Projects", h: "#projects" },
                { l: "Testimonials", h: "#testimonials" },
                { l: "Process", h: "#process" },
                { l: "FAQ", h: "#faq" },
              ].map((i) => (
                <li key={i.l}><Link href={i.h} className="hover:text-foreground">{i.l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Stay in the loop</h4>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Email address"
                className="rounded-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button className="rounded-none" onClick={() => setDone(true)} disabled={!email.includes("@") || done}>
                {done ? "Joined" : "Join"}
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Monthly updates. No spam.</p>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} ForgeLabs LLC. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
