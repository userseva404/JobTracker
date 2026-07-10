import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "./supabase";

export type Supabase = SupabaseClient<Database>;

export interface Status {
  id: string;
  name: string;
  color: string;
}

export interface Application {
  company_name: string;
  created_at: string;
  id: string;
  job_url: string | null;
  notes: string | null;
  position: string;
  poster_url: string | null;
  status_id: string;
  user_id: string;
  status: {
    name: string;
    color: string;
  };
}
