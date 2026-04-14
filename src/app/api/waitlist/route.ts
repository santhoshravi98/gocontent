import { headers } from "next/headers";
import { NextResponse } from "next/server";
import {
  getSupabaseServerClient,
  type WaitlistInsert,
} from "@/lib/supabase";

type WaitlistRequest = {
  email?: string;
  name?: string;
  role?: string;
  country?: string;
  company?: string;
  usage?: string;
  notes?: string;
  earlyBeta?: boolean;
  contactOptIn?: boolean;
  device?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WaitlistRequest;
    const supabase = getSupabaseServerClient();

    const ip = await extractClientIp();
    const geo = await lookupLocation(ip);

    const payload: WaitlistInsert = {
      email: body.email || null,
      name: body.name || "Writer",
      role: body.role || "Script Writer",
      source: body.usage || "feedback",
      device: body.device || "unknown",
      ip,
      country: body.country || geo.country,
      city: geo.city,
      region: geo.region,
      company: body.company || null,
      usage_intent: body.usage || null,
      notes: body.notes || null,
      early_beta:
        typeof body.earlyBeta === "boolean" ? body.earlyBeta : null,
      contact_opt_in:
        typeof body.contactOptIn === "boolean" ? body.contactOptIn : null,
    };

    const { data, error } = await supabase
      .from("waitlist_users")
      .insert(payload)
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error", error);
      return NextResponse.json(
        { error: "Failed to save waitlist entry." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      record: data,
      geo,
    });
  } catch (error) {
    console.error("Waitlist API error", error);

    const message =
      error instanceof Error ? error.message : "Unknown waitlist error.";

    return NextResponse.json(
      { error: message || "Unable to process waitlist request." },
      { status: 500 }
    );
  }
}

async function extractClientIp() {
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for");
  if (forwardedFor) {
    const [first] = forwardedFor.split(",");
    if (first) {
      return first.trim();
    }
  }
  const realIp = headerStore.get("x-real-ip");
  return realIp?.trim() || "0.0.0.0";
}

async function lookupLocation(ip: string) {
  const safeIp =
    ip === "::1" || ip === "127.0.0.1" || ip === "0.0.0.0" ? "" : ip;
  const endpoint = `https://ipapi.co/${safeIp ? `${safeIp}/` : ""}json/`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 60 * 10 },
    });

    if (!response.ok) {
      throw new Error(`ipapi request failed: ${response.statusText}`);
    }

    const data = (await response.json()) as {
      city?: string;
      country_name?: string;
      region?: string;
    };

    return {
      city: data.city ?? "Unknown city",
      country: data.country_name ?? "Unknown country",
      region: data.region ?? "Unknown region",
    };
  } catch (error) {
    console.warn("Location lookup failed", error);
    return {
      city: "Unknown city",
      country: "Unknown country",
      region: "Unknown region",
    };
  }
}
