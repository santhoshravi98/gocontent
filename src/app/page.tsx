import Link from "next/link";
import { PenTool, Rocket, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const quickActions = [
  {
    title: "Write with AI",
    description: "Movie scripts, short films, blogs, docs, and more.",
    icon: Sparkles,
  },
  {
    title: "Rewrite instantly",
    description: "Tone controls with inline AI script editor.",
    icon: PenTool,
  },
  {
    title: "Save & resume",
    description: "Autosave drafts and pick up from any device.",
    icon: Users,
  },
  {
    title: "Collaborate live",
    description: "Invite teammates, comment, and share feedback.",
    icon: Rocket,
  },
  {
    title: "Multi-language support",
    description: "Translate and localize content on the fly.",
    icon: Users,
  },
  {
    title: "Smart templates & pricing",
    description: "Built-in dashboard, branded PDFs, affordable plans.",
    icon: PenTool,
  },
];

const featureHighlights = [
  "AI powered workspace",
  "Multi-language support",
  "Shareable pages with stakeholders",
  "Built-in dashboard to manage content",
  "Save drafts & resume anytime",
  "Collaboration support",
  "Smart templates for faster creation",
  "Branded PDF exports",
];

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-10 md:px-8 md:py-16">
      <HeroSection />
      <WhatItDoes />
      <DashboardPreview />
      <PricingTeaser />
      <FinalCta />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#070B34] via-[#241D4F] to-[#43125F] px-6 py-12 text-white shadow-2xl sm:px-8 sm:py-16">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-6 text-center lg:max-w-xl lg:text-left">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
            AI Powered Content OS
          </p>
          <div className="space-y-4">
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              GoContent
            </h1>
            <p className="text-base text-white/80 sm:text-lg">
              From idea to content / scripts — instantly. Draft, rewrite, collaborate, and
              publish across every channel in one workspace.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/join-waitlist">Join Waitlist</Link>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="w-full border border-white/30 sm:w-auto"
              asChild
            >
              <Link href="/features">View Features</Link>
            </Button>
          </div>
          <p className="text-xs text-white/70 sm:text-sm">
            No vanity metrics — just honest updates and transparent progress.
          </p>
        </div>
        <div className="rounded-3xl border border-white/20 bg-white/10 p-4 text-sm text-white/80 sm:p-6 lg:w-[360px]">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60 sm:text-sm">
            Built for modern teams
          </p>
          <p className="mt-3 text-sm sm:text-base">
            Create once and reuse everywhere. GoContent brings AI writing, collaboration, sharing,
            and publishing into a single adaptive workspace.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhatItDoes() {
  return (
    <section className="space-y-6">
      <div className="space-y-3 text-center sm:text-left">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60 sm:text-sm">
          What you can do with GoContent
        </p>
        <h2 className="text-2xl font-semibold text-white sm:text-3xl">
          Everything in one workspace
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {quickActions.map((action) => (
          <div
            key={action.title}
            className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 text-white/80"
          >
            <action.icon className="h-5 w-5 text-indigo-300" />
            <div>
              <p className="text-lg font-semibold text-white">{action.title}</p>
              <p className="text-sm">{action.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5 text-white/80">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60 sm:text-sm">
          Who is it for?
        </p>
        <p className="text-sm sm:text-base">
          Anyone with a story to tell — especially content creators, script writers, filmmakers,
          YouTubers, bloggers, marketers, founders, agencies, educators, documentation teams, and
          marketing squads who want AI-powered creation, collaboration, and publishing in one place.
        </p>
      </div>
    </section>
  );
}

function DashboardPreview() {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2 text-center md:text-left">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/60 sm:text-sm">
            Dashboard preview
          </p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Control the full workflow
          </h2>
        </div>
        <span className="text-xs text-white/60 sm:text-sm">
          More features coming soon
        </span>
      </div>
      <div className="grid gap-6 rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-lg lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 rounded-3xl bg-white/90 p-6 text-slate-900 shadow-inner">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Live workspace
          </p>
          <h3 className="text-2xl font-semibold">Launch Video Script</h3>
          <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm">
            Scene 01: Hook the viewer in 12 seconds. Highlight the AI-powered editor and mention
            live collaboration with your team.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm">
              Workspace status:{" "}
              <span className="font-semibold">Private updates shared with members</span>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm">
              Content drafts: <span className="font-semibold">Track edits in one view</span>
            </div>
          </div>
          <ul className="grid gap-2 text-sm text-slate-600">
            {featureHighlights.map((item) => (
              <li key={item} className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-2">
                {item}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-6 text-sm text-slate-500">
            Share link preview: gocontent.app/launch-video — copy, collaborate, convert to PDF.
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/80">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">
              Content preview
            </p>
            <p className="mt-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              AI outline ready · CTA suggestions added · Visual slots inserted
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/80">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">
              Share link
            </p>
            <p className="mt-2 text-white">
              Copy, comment, collaborate instantly with stakeholders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingTeaser() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 text-center backdrop-blur sm:p-8">
      <div className="space-y-3 md:flex md:items-center md:justify-between md:text-left">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60 sm:text-sm">
            Pricing teaser
          </p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Affordable pricing for creators and teams
          </h2>
          <p className="text-white/70">
            Built to be accessible. Lower pricing tiers for indie creators and production teams.
          </p>
        </div>
        <div className="mt-4 flex justify-center md:mt-0 md:justify-end">
          <Button size="lg" asChild>
            <Link href="/pricing">View Pricing</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="rounded-[40px] border border-white/10 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6 py-16 text-white shadow-2xl sm:px-8">
      <div className="space-y-5 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-white/80">
          Join early access
        </p>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Be among the first GoContent users
        </h2>
        <p className="text-white/90">
          Limited seats every week. Get AI-powered creation, multi-language support, and
          real-time collaboration before anyone else.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" asChild className="min-w-[180px] bg-white text-indigo-600">
            <Link href="/join-waitlist">Join Waitlist</Link>
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="border border-white/40"
            asChild
          >
            <Link href="/features">See Features</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
