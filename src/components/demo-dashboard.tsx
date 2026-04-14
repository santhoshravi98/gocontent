"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  ImageDown,
  PenLine,
  Share2,
  Users,
  Wand2,
} from "lucide-react";

const sidebarItems = [
  "Dashboard",
  "My Scripts",
  "Drafts",
  "Collaboration",
  "Approvals",
  "Settings",
];

const approvalSteps = [
  { title: "Writer Draft", status: "Done" },
  { title: "Marketing Review", status: "In progress" },
  { title: "Legal Sign-off", status: "Pending" },
];

const rewriteSuggestions = [
  "Tighten hook for the intro scene.",
  "Add CTA after testimonial clip.",
  "Suggest upbeat soundtrack cue.",
];

export function DemoDashboard() {
  return (
    <section
      id="demo"
      className="rounded-[40px] border border-white/10 bg-white shadow-2xl shadow-indigo-500/10"
    >
      <div className="grid gap-0 md:grid-cols-[220px_1fr_280px]">
        <Sidebar />
        <Editor />
        <RightPanel />
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 px-6 py-4 text-sm font-medium">
        <BottomAction icon={<PenLine className="h-4 w-4" />}>
          Convert to PDF
        </BottomAction>
        <BottomAction icon={<Share2 className="h-4 w-4" />}>
          Share Link
        </BottomAction>
        <BottomAction icon={<Users className="h-4 w-4" />}>
          Live Collaboration
        </BottomAction>
      </div>
    </section>
  );
}

function Sidebar() {
  return (
    <div className="hidden flex-col gap-2 border-r border-slate-100 bg-slate-50/60 p-6 md:flex">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
        Workspace
      </p>
      <div className="space-y-1 pt-3 text-sm font-medium text-slate-600">
        {sidebarItems.map((item, index) => (
          <button
            key={item}
            className={`w-full rounded-xl px-3 py-2 text-left transition ${
              index === 1
                ? "bg-white text-slate-900 shadow"
                : "hover:bg-white/50"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function Editor() {
  return (
    <div className="space-y-4 border-r border-slate-100 bg-white/80 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
            Script editor
          </p>
          <h3 className="text-2xl font-semibold text-slate-900">
            Product Launch Video
          </h3>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
          Auto-save on
        </span>
      </div>

      <motion.div
        className="space-y-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm leading-relaxed text-slate-600">
          <span className="rounded-lg bg-indigo-50 px-2 py-1 text-indigo-500">
            Scene 01
          </span>{" "}
          Open on writer desk. GoContent highlights the cluttered screen.
          Add prompt:{" "}
          <strong>&ldquo;Rewrite hook in 120 characters.&rdquo;</strong>
        </p>
        <div className="grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 md:grid-cols-2">
          <p className="flex items-start gap-2">
            <Wand2 className="mt-1 h-4 w-4 text-indigo-500" />
            <span>
              <strong>AI Rewrite:</strong>{" "}
              <span className="text-slate-500">
                &ldquo;Ready to write smarter? Let GoContent polish the perfect intro
                in seconds.&rdquo;
              </span>
            </span>
          </p>
          <p className="flex items-start gap-2">
            <ImageDown className="mt-1 h-4 w-4 text-indigo-500" />
            <span>
              <strong>Inline image:</strong> Generated storyboard still with
              auto-inserted caption.
            </span>
          </p>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          Collaboration cursor: <strong>Jess (Marketing)</strong> is editing the CTA.{" "}
          <span className="rounded-xl bg-amber-50 px-2 py-1 text-amber-600">
            Live
          </span>
        </p>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-slate-100 px-3 py-1">
            Insert Image
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            Save Draft
          </span>
          <span className="rounded-full bg-slate-900 px-3 py-1 text-white">
            Multi-level approvals
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function RightPanel() {
  return (
    <div className="space-y-5 bg-slate-50/60 p-6">
      <PanelCard title="AI Rewrite" subtitle="Rewrite any sentence or paragraph">
        <ul className="space-y-3 text-sm text-slate-600">
          {rewriteSuggestions.map((suggestion) => (
            <li
              key={suggestion}
              className="rounded-2xl border border-slate-100 bg-white px-4 py-3"
            >
              {suggestion}
            </li>
          ))}
        </ul>
        <button className="mt-4 w-full rounded-2xl bg-slate-900 py-2 text-sm font-semibold text-white">
          Apply rewrite
        </button>
      </PanelCard>

      <PanelCard
        title="Image Generator"
        subtitle="Generate inline visuals anywhere"
      >
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-500">
          Drop a prompt or drag an image placeholder
        </div>
        <button className="mt-4 w-full rounded-2xl border border-slate-200 py-2 text-sm font-semibold text-slate-600">
          Generate image
        </button>
      </PanelCard>

      <PanelCard title="Approval Flow" subtitle="Multi-level workflow">
        <div className="space-y-3">
          {approvalSteps.map((step) => (
            <div
              key={step.title}
              className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white px-4 py-3 text-sm text-slate-600"
            >
              <div>
                <p className="font-semibold text-slate-900">{step.title}</p>
                <p className="text-xs text-slate-500">{step.status}</p>
              </div>
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            </div>
          ))}
        </div>
      </PanelCard>
    </div>
  );
}

function PanelCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
          {title}
        </p>
        <p className="text-base text-slate-900">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function BottomAction({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-slate-600">
      {icon}
      {children}
    </span>
  );
}
