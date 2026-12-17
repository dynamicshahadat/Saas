"use client";

import {
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  Package,
  Users,
  DollarSign,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface Stat {
  label: string;
  value: string;
  change: number;
  icon: React.ElementType;
  color: string;
}

const stats: Stat[] = [
  {
    label: "Total Sales",
    value: "৳ 1,24,530",
    change: 12.5,
    icon: DollarSign,
    color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40",
  },
  {
    label: "Total Orders",
    value: "342",
    change: 8.2,
    icon: ShoppingBag,
    color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40",
  },
  {
    label: "Completed",
    value: "287",
    change: 5.1,
    icon: CheckCircle,
    color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40",
  },
  {
    label: "Active",
    value: "41",
    change: -2.3,
    icon: Clock,
    color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
  },
  {
    label: "Cancelled",
    value: "14",
    change: 0,
    icon: XCircle,
    color: "text-red-600 bg-red-50 dark:bg-red-950/40",
  },
];

const recentOrders = [
  {
    id: "ORD-1241",
    customer: "Rahim Uddin",
    total: "৳ 2,450",
    status: "Pending",
    date: "Today, 2:30 PM",
  },
  {
    id: "ORD-1240",
    customer: "Sadia Karim",
    total: "৳ 8,900",
    status: "Shipped",
    date: "Today, 1:15 PM",
  },
  {
    id: "ORD-1239",
    customer: "Fahim Hasan",
    total: "৳ 1,200",
    status: "Delivered",
    date: "Today, 11:40 AM",
  },
  {
    id: "ORD-1238",
    customer: "Mina Rahman",
    total: "৳ 5,600",
    status: "Processing",
    date: "Yesterday, 8:20 PM",
  },
  {
    id: "ORD-1237",
    customer: "Arif Chowdhury",
    total: "৳ 3,150",
    status: "Cancelled",
    date: "Yesterday, 4:00 PM",
  },
];

const statusColors: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-400",
  Shipped: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-400",
  Delivered: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
  Processing: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-400",
  Cancelled: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Welcome back. Here&apos;s what&apos;s happening with your store today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This month</option>
            <option>This year</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", stat.color)}>
                <stat.icon className="h-4.5 w-4.5" />
              </div>
              {stat.change !== 0 && (
                <span className={cn("flex items-center gap-0.5 text-xs font-medium", stat.change > 0 ? "text-emerald-600" : "text-red-600")}>
                  {stat.change > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {Math.abs(stat.change)}%
                </span>
              )}
            </div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{stat.label}</p>
            <p className="mt-0.5 text-xl font-bold text-zinc-900 dark:text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Sales Overview</h3>
              <p className="text-xs text-zinc-500">Last 30 days</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Revenue
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Orders
              </span>
            </div>
          </div>
          <div className="h-[200px] flex items-end gap-1">
            {[35, 45, 40, 55, 50, 60, 55, 70, 65, 80, 75, 90, 85, 95, 90, 85, 100, 95, 110, 105, 120, 115, 130, 125, 140, 135, 150, 145, 160, 155].map(
              (val, i) => (
                <div key={i} className="flex-1 flex items-end gap-0.5">
                  <div className="w-full rounded-t-sm bg-indigo-500/80 hover:bg-indigo-600 transition-colors" style={{ height: `${val}%` }} />
                  <div className="w-full rounded-t-sm bg-emerald-500/60" style={{ height: `${val * 0.7}%` }} />
                </div>
              )
            )}
          </div>
          <div className="flex justify-between mt-2 text-xs text-zinc-400">
            <span>Jan 1</span>
            <span>Jan 15</span>
            <span>Feb 1</span>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-4">Orders by Status</h3>
          <div className="space-y-3">
            {[
              { label: "Delivered", count: 287, pct: 84, color: "bg-emerald-500" },
              { label: "Active", count: 41, pct: 12, color: "bg-amber-500" },
              { label: "Cancelled", count: 14, pct: 4, color: "bg-red-500" },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-zinc-600 dark:text-zinc-400">{s.label}</span>
                  <span className="font-medium text-zinc-900 dark:text-white">{s.count}</span>
                </div>
                <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div className={cn("h-2 rounded-full", s.color)} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Recent Orders</h3>
            <a href="/admin/orders" className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline">
              View all
            </a>
          </div>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between px-5 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                <div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{order.id}</p>
                  <p className="text-xs text-zinc-500">{order.customer} · {order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">{order.total}</p>
                  <span className={cn("inline-block rounded-full px-2 py-0.5 text-[11px] font-medium", statusColors[order.status])}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Add Product", icon: Package },
                { label: "New Order", icon: ShoppingBag },
                { label: "New Customer", icon: Users },
                { label: "Export Report", icon: TrendingUp },
              ].map(({ label, icon: Icon }) => (
                <button key={label} className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 px-3 py-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                  <Icon className="h-4 w-4 text-zinc-400" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-3">Low Stock Items</h3>
            <div className="space-y-2.5">
              {[
                { name: "Wireless Mouse", stock: 3 },
                { name: "USB-C Cable 2m", stock: 5 },
                { name: "Laptop Stand", stock: 8 },
              ].map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-700 dark:text-zinc-300">{item.name}</span>
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", item.stock <= 5 ? "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400")}>
                    {item.stock} left
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
