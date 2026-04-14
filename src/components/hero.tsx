"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

type HeroProps = {
  onJoinWaitlist: () => void;
  waitlistCount: number;
};

export function Hero({ onJoinWaitlist, waitlistCount }: HeroProps) {
  const stats = [
    { label: "Writers & teams on waitlist", value: `${waitlistCount}+` },
    { label: "Average scripting speed boost", value: "3x faster" },
  ];

  return (
    <section className="relative isolate overflow-hidden rounded-[40px] bg-gradient-to-br from-[#070B34] via-[#241D4F] to-[#43125F] px-8 py-16 text-white shadow-2xl">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.4),_transparent_60%)]" />
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-white/20 to-transparent" />
      </div>

      <div className="relative flex flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm font-medium">
            <Sparkles className="h-4 w-4 text-amber-300" />
            Loved by filmmakers, marketers & educators
          </span>
          <div className="max-w-3xl space-y-5">
            <motion.h1
              className="text-4xl font-semibold leading-snug text-white md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              GoContent: From Idea to Content / Scripts - Instantly
            </motion.h1>
            <motion.p
              className="text-lg text-white/80 md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Write scripts and content faster with AI across movie scripts, short
              films, YouTube videos, blog posts, documents, and more. Rewrite any line,
              generate visuals inline, collaborate live, manage approvals, share drafts,
              and export polished PDFs in one workspace.
            </motion.p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" onClick={onJoinWaitlist}>
              Join Waitlist
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="border border-white/30"
              asChild
            >
              <a href="#demo">View Demo</a>
            </Button>
          </div>
          <p className="text-sm text-white/70">
            {waitlistCount} writers & collaborators joined waitlist | Instant access
            for early adopters
          </p>
        </motion.div>

        <div className="grid gap-4 text-sm sm:grid-cols-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 shadow-lg"
            >
              <p className="text-2xl font-semibold">{stat.value}</p>
              <p className="text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
