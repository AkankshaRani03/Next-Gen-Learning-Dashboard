import DashboardGrid from "./dashboard-grid";
import { getCourses } from "@/lib/get-courses";

export default async function CourseLoader() {
  const courses = await getCourses();

  return <DashboardGrid courses={courses} />;
}