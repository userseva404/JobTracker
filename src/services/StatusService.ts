import { Supabase } from "types/database";


export class StatusService {
  static async getStatuses(supabase: Supabase) {
    return await supabase.from("statuses").select("*");
  }
}
