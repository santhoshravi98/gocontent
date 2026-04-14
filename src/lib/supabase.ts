import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type Database = {
  public: {
    Tables: {
      waitlist_users: {
        Row: {
          id: number;
          email: string | null;
          name: string | null;
          role: string | null;
          country: string | null;
          city: string | null;
          region: string | null;
          ip: string | null;
          device: string | null;
          source: string | null;
          company: string | null;
          usage_intent: string | null;
          notes: string | null;
          early_beta: boolean | null;
          contact_opt_in: boolean | null;
          created_at: string | null;
        };
        Insert: {
          id?: number;
          email?: string | null;
          name?: string | null;
          role?: string | null;
          country?: string | null;
          city?: string | null;
          region?: string | null;
          ip?: string | null;
          device?: string | null;
          source?: string | null;
          company?: string | null;
          usage_intent?: string | null;
          notes?: string | null;
          early_beta?: boolean | null;
          contact_opt_in?: boolean | null;
          created_at?: string | null;
        };
        Update: {
          id?: number;
          email?: string | null;
          name?: string | null;
          role?: string | null;
          country?: string | null;
          city?: string | null;
          region?: string | null;
          ip?: string | null;
          device?: string | null;
          source?: string | null;
          company?: string | null;
          usage_intent?: string | null;
          notes?: string | null;
          early_beta?: boolean | null;
          contact_opt_in?: boolean | null;
          created_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type WaitlistInsert =
  Database["public"]["Tables"]["waitlist_users"]["Insert"];

let supabaseServerClient: SupabaseClient<Database> | null = null;

export function getSupabaseServerClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRole) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables."
    );
  }

  if (!supabaseServerClient) {
    supabaseServerClient = createClient<Database>(url, serviceRole, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }

  return supabaseServerClient;
}
