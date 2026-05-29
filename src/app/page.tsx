import Sidebar from "@/components/layout/sidebar";
import MobileNav from "@/components/layout/mobile-nav";
import CourseLoader from "@/components/dashboard/course-loader";
import Loading from "./loading";

import { Suspense } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <div className="flex relative">
        <Sidebar />

        <section className="flex-1 p-6 pb-24 md:p-8">
          <Suspense fallback={<Loading />}>
            <CourseLoader />
          </Suspense>
        </section>
      </div>

      <MobileNav />
    </main>
  );
}