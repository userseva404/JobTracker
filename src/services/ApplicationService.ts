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
    return await supabase.from("applications").insert(formData);
  }

  // Get all, by name, by company, by status, by date in amount of 20 with pagination by user_id
  static async getApplications(supabase: Supabase, userId: string) {
    return await supabase
      .from("applications")
      .select(
        `
        *,
        status:statuses (
          name,
          color
        )
      `,
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(20);
  }

  static async deleteApplication(supabase: Supabase, appId: string) {
    return await supabase.from("applications").delete().eq("id", appId);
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
