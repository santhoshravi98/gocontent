import { Check } from "lucide-react";

const placeholderFeatures = [
  "Feature details coming soon",
  "Final perks revealed at launch",
  "Early access bonuses pending",
  "Upgrade roadmap to be announced",
];

const plans = [
  {
    name: "Starter",
    price: "$XYZ",
    description: "Perfect for solo creators validating ideas.",
    features: placeholderFeatures,
  },
  {
    name: "Pro",
    price: "$XYZ",
    description: "Teams and agencies shipping content weekly.",
    features: placeholderFeatures,
    highlighted: true,
  },
  {
    name: "Founder",
    price: "$XYZ",
    description: "Early access to premium features + roadmap perks.",
    features: placeholderFeatures,
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10 md:px-8 md:py-16">
      <section className="space-y-5 text-center px-2">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60 sm:text-sm">Pricing</p>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">Very affordable pricing — built for creators</h1>
        <p className="text-sm text-white/70 sm:text-base md:text-lg">
          Each plan is tuned for fast content teams. Pricing stays low during early access.
        </p>
        <p className="text-sm text-white/60">
          Final pricing & detailed feature lists will go live when GoContent launches publicly.
        </p>
        <p className="text-xs text-white/50">
          Use the single Join button in the header whenever you&apos;re ready.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-[28px] border border-white/10 bg-white/5 p-6 text-white ${
              plan.highlighted ? "shadow-2xl shadow-indigo-500/40" : ""
            }`}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">{plan.name}</p>
            <h2 className="mt-4 text-4xl font-semibold">{plan.price}</h2>
            <p className="text-sm text-white/70">per month</p>
            <p className="mt-3 text-sm text-white/80">{plan.description}</p>
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-300" /> {feature}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-xs text-white/60">
              Full details unlock at launch.
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-[32px] border border-white/10 bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-12 text-center text-white sm:px-8">
        <p className="text-sm uppercase tracking-[0.3em] text-white/80">Get in early</p>
        <h2 className="mt-3 text-3xl font-semibold">Founder plan unlocks lifetime pricing</h2>
        <p className="mt-2 text-white/90">
          Lock in affordable pricing today. Use the header Join button to request access.
        </p>
      </section>
    </div>
  );
}
