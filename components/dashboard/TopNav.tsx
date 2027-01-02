"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/analytics", label: "Analytics" },
  { href: "/dashboard/projects", label: "Projects" },
];

export function TopNav() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-full bg-white px-5 py-2.5 shadow-sm ring-1 ring-slate-200/70">
      {/* Brand */}
      <Link href="/" className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] text-white shadow-xs">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-current"
            aria-hidden="true"
          >
            <path d="M12 2L20 12L12 22L4 12L12 2Z" />
          </svg>
        </span>
        <span className="text-sm font-extrabold tracking-tight text-slate-900">
          STREAMLINE
        </span>
      </Link>

      {/* Center pill nav */}
      <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-3">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                isActive
                  ? "rounded-full bg-[#2563eb] px-5 py-2 text-xs font-semibold text-white shadow-xs transition"
                  : "rounded-full px-4 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              }
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Right actions + profile */}
      <div className="flex items-center gap-3">
        {searchOpen && (
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search metrics..."
            aria-label="Search metrics"
            className="w-36 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-[#2563eb] sm:w-44"
          />
        )}
        <button
          type="button"
          onClick={() => setSearchOpen((prev) => !prev)}
          aria-label="Toggle search"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2563eb] text-white transition hover:bg-[#1d4ed8]"
        >
          <Search className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 pl-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
            JR
          </div>
          <div className="leading-tight">
            <p className="text-[11px] text-slate-500">Hello!</p>
            <p className="text-xs font-bold text-slate-900">Jack Rowe</p>
          </div>
        </div>
      </div>
    </header>
  );
}