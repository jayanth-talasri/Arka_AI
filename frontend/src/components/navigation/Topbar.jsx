
import { Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Topbar = ({ onMenuClick }) => {
  const { user } = useAuth();

  const displayName = user?.name || "User";
  const initial = displayName.trim().charAt(0).toUpperCase() || "U";

  return (
    <header className="mb-4 flex min-w-0 items-center justify-between gap-3 rounded-xl bg-white px-3 py-3 shadow sm:mb-6 sm:px-6 sm:py-4">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-400 lg:hidden"
        >
          <Menu size={24} />
        </button>

        <h1 className="truncate text-lg font-bold text-slate-900 sm:text-2xl">
          Welcome, {displayName} 👋
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <input
          type="search"
          placeholder="Search..."
          aria-label="Search"
          className="hidden w-40 rounded-lg border px-3 py-2 text-sm outline-none focus:border-amber-500 md:block lg:w-56"
        />

        <div
          className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-white sm:h-10 sm:w-10"
          title={displayName}
        >
          {initial}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
