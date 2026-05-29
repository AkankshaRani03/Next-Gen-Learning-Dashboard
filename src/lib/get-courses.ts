// src/lib/get-courses.ts
import { createSupabaseServerClient } from "@/lib/supabase";
import { Course } from "@/types/course";

export async function getCourses(): Promise<Course[]> {
  try {
    const supabase = await createSupabaseServerClient();
    
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Supabase Error:", error.message);
      return [];
    }

    console.log("✅ Courses fetched:", data?.length || 0); // For debugging
    return data as Course[] || [];
  } catch (err) {
    console.error("Failed to connect to Supabase:", err);
    return [];
  }
}