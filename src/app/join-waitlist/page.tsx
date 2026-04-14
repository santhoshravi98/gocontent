"use client";

import { Check } from "lucide-react";
import { WaitlistForm } from "@/components/waitlist-form";

const joinBenefits = [
  "Private walkthrough with the GoContent team",
  "Early access to AI templates + translation",
  "Lifetime affordable pricing",
  "We review every submission carefully",
];

export default function JoinWaitlistPage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-10 md:px-8 md:py-16">
      <section className="space-y-4 text-center px-2">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60 sm:text-sm">
          Join Waitlist / Share Feedback
        </p>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">Help us shape GoContent</h1>
        <p className="text-sm text-white/70 sm:text-base md:text-lg">
          There are no fake counters or hype metrics here. We&apos;re building in the open and
          listening to every creator who shares their story with us. Use the form below to join the
          waitlist or simply tell us what you need.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <WaitlistForm />
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 text-white/80 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.3em] text-white/60">Why fill this out?</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Your input directs the roadmap</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {joinBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 text-emerald-300" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
