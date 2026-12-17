"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  UserPlus,
  Settings,
  Globe,
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
  FileText,
  Truck,
  CreditCard,
  Search,
  X,
  Menu,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";

const navItems = [
  {
    label: "Overview",
    items: [{ icon: LayoutDashboard, label: "Dashboard", href: "/admin" }],
  },
  {
    label: "Orders",
    items: [
      { icon: ShoppingCart, label: "All Orders", href: "/admin/orders" },
      { icon: Truck, label: "Shipping", href: "/admin/orders/shipping" },
    ],
  },
  {
    label: "Products",
    items: [
      { icon: Package, label: "Products", href: "/admin/products" },
      { icon: Package, label: "Categories", href: "/admin/products/categories" },
      { icon: Package, label: "Brands", href: "/admin/products/brands" },
      { icon: Package, label: "Inventory", href: "/admin/inventory" },
      { icon: FileText, label: "Purchases", href: "/admin/purchases" },
    ],
  },
  {
    label: "Customers",
    items: [
      { icon: Users, label: "All Customers", href: "/admin/customers" },
      { icon: UserPlus, label: "CRM / Leads", href: "/admin/crm" },
    ],
  },
  {
    label: "Marketing",
    items: [
      { icon: BarChart3, label: "Marketing", href: "/admin/marketing" },
      { icon: Globe, label: "SEO", href: "/admin/seo" },
    ],
  },
  {
    label: "Settings",
    items: [
      { icon: Settings, label: "Store Settings", href: "/admin/settings" },
      { icon: CreditCard, label: "Payments", href: "/admin/settings/payments" },
      { icon: Truck, label: "Delivery", href: "/admin/settings/delivery" },
      { icon: Truck, label: "Couriers", href: "/admin/settings/couriers" },
      { icon: Users, label: "Employees", href: "/admin/settings/employees" },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  currentPath: string;
}

export function Sidebar({ collapsed, onToggle, currentPath }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-full flex flex-col bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transition-all duration-300",
        collapsed ? "w-[72px]" : "w-[256px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="h-9 w-9 shrink-0 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
            M
          </div>
          {!collapsed && (
            <div className="whitespace-nowrap">
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                Merchant
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Admin Panel
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-4">
        {navItems.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="px-3 mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = currentPath === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300"
                        : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800",
                      collapsed && "justify-center px-0"
                    )}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-zinc-400 dark:text-zinc-500"
                      )}
                    />
                    {!collapsed && <span>{item.label}</span>}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Toggle */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 p-3">
        <button
          onClick={onToggle}
          className="flex items-center justify-center w-full rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!collapsed && <span className="ml-2">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
