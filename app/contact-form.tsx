"use client"

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email.includes("@") || message.length < 10) return;
    setSubmitted(true);
  };

  return (
    <form onSubmit={onSubmit} className="rounded-none border p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Name</label>
          <Input className="rounded-none" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <Input type="email" className="rounded-none" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium">Project details</label>
          <Textarea className="rounded-none" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
          <p className="mt-1 text-xs text-muted-foreground">Include goals, timeline, and budget range if possible.</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <Button className="rounded-none" type="submit">Request Proposal</Button>
        {submitted && <span className="text-sm text-green-600 dark:text-green-400">Thanks! We will reach out within 24 hours.</span>}
      </div>
    </form>
  );
}
