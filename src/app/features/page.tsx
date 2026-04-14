import Link from "next/link";
import {
  Bot,
  Globe,
  LayoutTemplate,
  Link2,
  MonitorSmartphone,
  Share2,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const featureSections = [
  {
    title: "AI Powered Creation",
    description: "Generate production-ready scripts, blogs, and documents instantly.",
    benefits: ["Prompt-to-draft in seconds", "Tone + style controls", "Inline rewrite suggestions"],
    icon: Bot,
    preview: "AI editor preview",
  },
  {
    title: "Multi Language Support",
    description: "Translate entire documents with AI and switch languages on demand.",
    benefits: ["40+ languages", "AI translation memory", "Collaborate across regions"],
    icon: Globe,
    preview: "Language switcher",
  },
  {
    title: "Smart Templates",
    description: "Pick from ready-to-use layouts for videos, blogs, docs, and decks.",
    benefits: ["Reusable sections", "Drag & drop blocks", "Creator-friendly presets"],
    icon: LayoutTemplate,
    preview: "Template gallery",
  },
  {
    title: "Shareable Pages",
    description: "Send password-protected links or public previews in one click.",
    benefits: ["Custom viewer modes", "Branded PDF exports", "Track opens & comments"],
    icon: Share2,
    preview: "Share UI",
  },
  {
    title: "Built-in Dashboard",
    description: "Track activity, approvals, and published pages from one view.",
    benefits: ["Waitlist + usage analytics", "Collaboration timeline", "Export-ready reports"],
    icon: MonitorSmartphone,
    preview: "Dashboard view",
  },
  {
    title: "Collaboration & Real-time Editing",
    description: "Invite teammates, co-edit instantly, and watch cursors move live.",
    benefits: ["Role-based access", "Comment & mention system", "Activity log"],
    icon: Users,
    preview: "Team editor UI",
  },
  {
    title: "Save drafts & edit anytime",
    description: "Autosave across devices and reopen drafts in seconds.",
    benefits: ["Cloud autosave", "Version history", "Resume from any device"],
    icon: Link2,
    preview: "Draft history panel",
  },
  {
    title: "Affordable Pricing & Waitlist Access",
    description: "Creator-friendly plans plus exclusive early access perks.",
    benefits: ["Low monthly pricing", "Transparent cohorts", "Limited seats per release"],
    icon: Zap,
    preview: "Early access badge",
  },
];

const roadmapItems = [
  "Custom domains",
  "Deep analytics",
  "API access",
  "Integrations",
  "Advanced templates",
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-10 md:px-8 md:py-16">
      <section className="space-y-5 text-center px-2">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60 sm:text-sm">Features</p>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">
          The full SaaS experience, powered by AI
        </h1>
        <p className="text-sm text-white/70 sm:text-base md:text-lg">
          GoContent is built for script writers, marketers, founders, and teams that need
          a professional workspace — not just a landing page. Every feature is ready for
          launch day.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/join-waitlist">Get Early Access</Link>
          </Button>
          <Button size="lg" variant="secondary" className="border border-white/20" asChild>
            <Link href="/pricing">View Pricing</Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-6">
        {featureSections.map((feature) => (
          <article
            key={feature.title}
            className="grid gap-4 rounded-[28px] border border-white/10 bg-white/5 p-5 text-white/80 backdrop-blur sm:p-6 lg:grid-cols-[1.2fr_0.8fr]"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <feature.icon className="h-6 w-6 text-indigo-300" />
                <h2 className="text-2xl font-semibold">{feature.title}</h2>
              </div>
              <p>{feature.description}</p>
              <ul className="grid gap-2 text-sm text-white/70">
                {feature.benefits.map((benefit) => (
                  <li key={benefit} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 text-center text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">Preview</p>
              <p className="mt-4 text-2xl font-semibold">{feature.preview}</p>
              <p className="mt-2 text-sm text-white/70">
                Mock interface showing how this feature appears inside GoContent.
              </p>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 text-white/80 backdrop-blur sm:p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">More features coming</p>
        <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">On the roadmap</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {roadmapItems.map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-center"
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
