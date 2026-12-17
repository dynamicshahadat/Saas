"use client";

import { useState, useRef, useEffect } from "react";
import {
  Search,
  Bell,
  Sun,
  Moon,
  LogOut,
  User,
  Settings,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { usePathname } from "next/navigation";

interface TopbarProps {
  userName: string;
  userEmail: string;
  userRole: string;
  tenantName: string;
  onMenuToggle: () => void;
}

export function Topbar({
  userName,
  userEmail,
  userRole,
  tenantName,
  onMenuToggle,
}: TopbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        setSearchOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node))
        setNotificationsOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node))
        setProfileOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("theme") as "light" | "dark" | null;
    if (saved === "dark") setDarkMode(true);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm px-4 sm:px-6">
      {/* Mobile menu */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden rounded-md p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Global search */}
      <div ref={searchRef} className="relative flex-1 max-w-md hidden sm:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
        <input
          type="text"
          placeholder="Search orders, products, customers..."
          className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 py-2 pl-9 pr-4 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      <div className="flex items-center gap-1 ml-auto">
        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="rounded-lg p-2 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          {darkMode ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative rounded-lg p-2 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              3
            </span>
          </button>
          {notificationsOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl p-2">
              <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Notifications
              </p>
              <div className="space-y-1">
                <button className="w-full text-left rounded-lg px-3 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800">
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    New order #ORD-1241
                  </p>
                  <p className="text-xs text-zinc-500">2 minutes ago</p>
                </button>
                <button className="w-full text-left rounded-lg px-3 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800">
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    Low stock: Wireless Mouse
                  </p>
                  <p className="text-xs text-zinc-500">1 hour ago</p>
                </button>
                <button className="w-full text-left rounded-lg px-3 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800">
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    New customer inquiry
                  </p>
                  <p className="text-xs text-zinc-500">3 hours ago</p>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <div className="h-8 w-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-medium text-sm">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-tight">
                {userName}
              </p>
              <p className="text-xs text-zinc-500 capitalize">{userRole}</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {userEmail}
                </p>
                <p className="text-xs text-zinc-500">{tenantName}</p>
              </div>
              <div className="p-2 space-y-0.5">
                <button className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <User className="h-4 w-4 text-zinc-400" />
                  Profile
                </button>
                <button className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <Settings className="h-4 w-4 text-zinc-400" />
                  Settings
                </button>
                <hr className="border-zinc-200 dark:border-zinc-700 my-1" />
                <button className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950">
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
