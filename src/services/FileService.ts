import { Supabase } from "types/database";

export class FileService {
  static saveUserFile(supabase: Supabase, file: File, userId: string) {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${userId}/${fileName}`;
    return supabase.storage.from("posters").upload(filePath, file);
  }

  static async deleteUserFile(supabase: Supabase, filePath: string) {
    return await supabase.storage.from("posters").remove([filePath]);
  }
}
