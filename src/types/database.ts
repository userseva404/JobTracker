import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "./supabase";

export type Supabase = SupabaseClient<Database>;

export interface Status {
  id: string;
  name: string;
  color: string;
}
