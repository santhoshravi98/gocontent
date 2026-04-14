"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Loader2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type WaitlistFormProps = {
  onJoinClick?: () => void;
  onSuccess?: (location?: string) => void;
};

const roles = [
  "Content Creator",
  "Script Writer",
  "Screenplay Writer",
  "Filmmaker",
  "YouTuber",
  "Video Creator",
  "Blogger",
  "Copywriter",
  "Technical Writer",
  "Product Manager",
  "Founder",
  "Indie Hacker",
  "Marketer",
  "Social Media Manager",
  "Startup Team",
  "Agency",
  "Designer",
  "Developer",
  "Student",
  "Educator",
  "Documentation Team",
  "Content Team",
  "Marketing Team",
  "Media Production Team",
  "Freelancer",
  "Business Owner",
  "Journalist",
  "Podcaster",
  "Author",
  "Other",
];

const usageOptions = [
  "Script Writing",
  "Content Writing",
  "Documentation",
  "Team Collaboration",
  "Blog Creation",
  "Video Scripts",
  "Marketing Content",
  "Internal Docs",
  "Client Content",
  "Multi Language Content",
  "Other",
];

const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Australia",
  "India",
  "Singapore",
  "United Arab Emirates",
  "Brazil",
  "Mexico",
  "Japan",
  "South Korea",
  "South Africa",
  "Spain",
  "Italy",
  "Netherlands",
  "Sweden",
  "Norway",
  "New Zealand",
  "Other",
];

export function WaitlistForm({ onJoinClick, onSuccess }: WaitlistFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(roles[0]);
  const [otherRole, setOtherRole] = useState("");
  const [country, setCountry] = useState("");
  const [company, setCompany] = useState("");
  const [usage, setUsage] = useState("");
  const [notes, setNotes] = useState("");
  const [earlyBeta, setEarlyBeta] = useState(false);
  const [contactOptIn, setContactOptIn] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");
  const [deviceInfo, setDeviceInfo] = useState("unknown");

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setDeviceInfo(navigator.userAgent);
    }
  }, []);

  const resolvedRole = useMemo(() => {
    return role === "Other" ? otherRole.trim() || "Other" : role;
  }, [role, otherRole]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    onJoinClick?.();

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          role: resolvedRole,
          country,
          company,
          usage,
          notes,
          earlyBeta,
          contactOptIn,
          device: deviceInfo,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || "Failed to submit feedback.");
      }

      setStatus("success");
      setMessage("Thank you so much for supporting GoContent.");
      setName("");
      setEmail("");
      setRole(roles[0]);
      setOtherRole("");
      setCountry("");
      setCompany("");
      setUsage("");
      setNotes("");
      setEarlyBeta(false);
      setContactOptIn(false);
      setShowMore(false);

      const location = [payload?.geo?.city, payload?.geo?.country]
        .filter(Boolean)
        .join(", ");
      onSuccess?.(location || undefined);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unable to submit feedback.";
      setStatus("error");
      setMessage(errorMessage);
    }
  };

  const isSubmitting = status === "submitting";

  if (status === "success") {
    return (
      <Card className="rounded-[28px] bg-slate-900/80 p-0 text-white shadow-2xl">
        <div className="space-y-6 px-4 py-10 text-center sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-sm text-white/70">
            Thank You for Supporting GoContent <Heart className="h-4 w-4 text-rose-300" />
          </div>
          <div className="space-y-4">
            <p className="text-2xl font-semibold">
              We truly appreciate you taking the time to share your feedback.
            </p>
            <p className="text-sm text-white/80">
              Your input means a lot to us and helps shape the future of GoContent. We&apos;re
              building this product for creators like you. If you requested early access, we&apos;ll
              reach out soon.
            </p>
            <p className="text-sm text-white/70">
              Thank you again for your support — it genuinely means a lot.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="min-w-[180px]">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button
              type="button"
              size="lg"
              variant="secondary"
              className="min-w-[200px] border border-white/30"
              onClick={() => {
                const shareData = {
                  title: "GoContent",
                  text: "I just supported GoContent, an AI content workspace.",
                  url: typeof window !== "undefined" ? window.location.origin : "",
                };
                if (navigator.share) {
                  navigator.share(shareData).catch(() => {});
                } else if (navigator.clipboard && shareData.url) {
                  navigator.clipboard.writeText(shareData.url).catch(() => {});
                }
              }}
            >
              <Share2 className="mr-2 h-4 w-4" />
              Share with friends
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="rounded-[28px] bg-slate-900/80 p-0 text-white shadow-2xl">
      <form onSubmit={handleSubmit} className="relative grid gap-8 px-4 py-8 sm:px-8 sm:py-10">
        <CardHeader className="space-y-3 p-0 text-center">
          <CardTitle className="text-3xl text-white">
            Join Waitlist / Share Feedback — GoContent
          </CardTitle>
          <CardDescription className="text-white/80">
            Help us shape GoContent. Join early access and share your feedback, pain points, or
            feature requests.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 p-0">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Jordan Lee"
              required
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@email.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select
              id="role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              {roles.map((roleOption) => (
                <option key={roleOption} value={roleOption}>
                  {roleOption}
                </option>
              ))}
            </Select>
            {role === "Other" && (
              <Input
                className="mt-2"
                placeholder="Tell us your role"
                value={otherRole}
                onChange={(event) => setOtherRole(event.target.value)}
              />
            )}
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <button
              type="button"
              className="flex w-full items-center justify-between text-sm font-semibold text-white"
              onClick={() => setShowMore((prev) => !prev)}
            >
              More details (optional)
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition",
                  showMore ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <AnimatePresence initial={false}>
              {showMore && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label htmlFor="country">Country (optional)</Label>
                    <Input
                      id="country"
                      list="countries"
                      placeholder="Select or type your country"
                      value={country}
                      onChange={(event) => setCountry(event.target.value)}
                    />
                    <datalist id="countries">
                      {countries.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <Label htmlFor="company">Company / Team Name (optional)</Label>
                    <Input
                      id="company"
                      placeholder="GoContent Studios"
                      value={company}
                      onChange={(event) => setCompany(event.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="usage">How will you use GoContent? (optional)</Label>
                    <Select
                      id="usage"
                      value={usage}
                      onChange={(event) => setUsage(event.target.value)}
                    >
                      <option value="">Select an option</option>
                      {usageOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="notes">
                      Additional feature request / pain point (optional)
                    </Label>
                    <textarea
                      id="notes"
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      rows={4}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="Tell us what you expect from GoContent, your current pain points, or any feature request."
                    />
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-white/80">
                    <label className="inline-flex items-center gap-2">
                      <Switch
                        checked={earlyBeta}
                        onCheckedChange={setEarlyBeta}
                        aria-label="Toggle early beta access"
                      />
                      Would you like early beta access? (optional)
                    </label>
                    <label className="inline-flex items-center gap-2">
                      <Switch
                        checked={contactOptIn}
                        onCheckedChange={setContactOptIn}
                        aria-label="Toggle feedback contact"
                      />
                      Want us to contact you for feedback? (optional)
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
              </>
            ) : (
              "Submit"
            )}
          </Button>

          <AnimatePresence mode="wait">
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              >
                {message}
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </form>
      <div className="border-t border-white/10 px-8 py-6 text-sm text-white/80">
        We sincerely thank you for visiting GoContent. Your feedback is extremely valuable to us.
        Please feel free to fill this form — we carefully review every submission and use it to shape
        the product. Your inputs help us build something meaningful for creators and teams.
      </div>
    </Card>
  );
}
