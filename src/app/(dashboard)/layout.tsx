import Sidebar from "@/components/layout/sidebar";
import MobileNav from "@/components/layout/mobile-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex min-h-screen bg-black text-white">
        <Sidebar />

        <main className="flex-1 p-6 pb-24 md:p-8">
          {children}
        </main>
      </div>

      <MobileNav />
    </>
  );
}