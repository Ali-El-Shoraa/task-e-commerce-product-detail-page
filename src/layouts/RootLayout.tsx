// routes/RootLayout.tsx
import { Outlet } from "react-router-dom";
import Header from "@/components/header-components/Header";
import Footer from "@/components/footer-components/Footer";
import TopHeader from "@/components/TopHeader";
import { AdvancedBreadcrumb } from "@/components/BreadcrumbDemo";
import { breadcrumbItems } from "@/constant/data";

export default function RootLayout() {
  return (
    <>
      <TopHeader />
      <div className="min-h-screen flex flex-col max-w-[1200px] mx-auto">
        <Header />

        <AdvancedBreadcrumb items={breadcrumbItems} />

        <main className="flex-1 mx-auto px-4 py-8 w-full">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
}
