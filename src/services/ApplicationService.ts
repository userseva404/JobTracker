import { ICreateApplicationModalForm } from "@/components/layout/CreateApplicationModal";
import { Supabase } from "types/database";

export type IDBApplicationPayload = Omit<
  ICreateApplicationModalForm,
  "poster_file"
> & {
  user_id: string;
  poster_url?: string | null;
};

export class ApplicationService {
  static async create(supabase: Supabase, formData: IDBApplicationPayload) {
    return supabase.from("applications").insert(formData).select();
  }

  // Get all, by name, by company, by status, by date in amount of 20 with pagination by user_id
  static async getApplications(
    supabase: Supabase,
    userId: string,
    searchQuery?: string,
    page: number = 1, // Add page parameter (1-indexed)
    limit: number = 20, // Add limit parameter
  ) {
    // Calculate the 0-indexed range for Supabase
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    let query = supabase
      .from("applications")
      .select(
        `
        *,
        status:statuses (
          name,
          color
        )
      `,
        { count: "exact" }, // <-- This tells Supabase to return the total count
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .range(from, to); // <-- Replaces .limit() for actual pagination

    if (searchQuery) {
      query = query.or(
        `company_name.ilike.%${searchQuery}%,position.ilike.%${searchQuery}%`,
      );
    }

    // Await the query to extract data, error, and count
    return query;
  }

  static async deleteApplication(supabase: Supabase, appId: string) {
    return supabase.from("applications").delete().eq("id", appId);
  }

  static async updateApplication(
    supabase: Supabase,
    appId: string,
    formData: IDBApplicationPayload,
  ) {
    return supabase
      .from("applications")
      .update(formData)
      .eq("id", appId)
      .select();
  }
}
