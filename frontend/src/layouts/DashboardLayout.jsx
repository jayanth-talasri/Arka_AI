
import { useState } from "react";
import Sidebar from "../components/navigation/Sidebar";
import Topbar from "../components/navigation/Topbar";
import GlobalDatePicker from "../components/common/GlobalDatePicker";

const DashboardLayout = ({ children, showPeriodDropdown = false }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-gray-100 lg:flex">
      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 lg:block xl:w-72">
        <Sidebar />
      </aside>

      {/* Mobile sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 bg-black/50"
          />

          <aside className="absolute left-0 top-0 h-full w-[min(82vw,300px)] shadow-xl">
            <Sidebar closeSidebar={closeMobileMenu} />
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="min-w-0 flex-1 p-3 sm:p-5 lg:ml-64 lg:p-6 xl:ml-72">
        <Topbar onMenuClick={() => setMobileMenuOpen(true)} />
        <GlobalDatePicker showPeriodDropdown={showPeriodDropdown} />
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
