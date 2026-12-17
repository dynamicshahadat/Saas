"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import { Search } from "lucide-react";
import { Download } from "lucide-react";
import { Plus } from "lucide-react";

const statusColors: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-400",
  Shipped: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-400",
  Delivered: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
  Processing: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-400",
  Cancelled: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400",
  New: "bg-zinc-100 text-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400",
  Confirmed: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-400",
};

interface Order {
  id: string;
  customer: string;
  total: string;
  paymentMethod: string;
  status: keyof typeof statusColors;
  date: string;
}

const orders: Order[] = [
  {
    id: "ORD-1241",
    customer: "Rahim Uddin",
    total: "৳ 2,450",
    paymentMethod: "Cash on Delivery",
    status: "Pending",
    date: "Today, 2:30 PM",
  },
  {
    id: "ORD-1240",
    customer: "Sadia Karim",
    total: "৳ 8,900",
    paymentMethod: "Credit Card",
    status: "Shipped",
    date: "Today, 1:15 PM",
  },
  {
    id: "ORD-1239",
    customer: "Fahim Hasan",
    total: "৳ 1,200",
    paymentMethod: "Bank Transfer",
    status: "Delivered",
    date: "Today, 11:40 AM",
  },
  {
    id: "ORD-1238",
    customer: "Mina Rahman",
    total: "৳ 5,600",
    paymentMethod: "Credit Card",
    status: "Processing",
    date: "Yesterday, 8:20 PM",
  },
  {
    id: "ORD-1237",
    customer: "Arif Chowdhury",
    total: "৳ 3,150",
    paymentMethod: "Cash on Delivery",
    status: "Cancelled",
    date: "Yesterday, 4:00 PM",
  },
];

export default function AdminOrdersPage() {
  const [activeTab, setActiveTab] = useState<"all" | keyof typeof statusColors>("all");

  const filteredOrders = activeTab === "all"
    ? orders
    : orders.filter((order) => order.status === activeTab);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Orders</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Manage and track all store orders.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={(e) => setActiveTab(e.target.value as any)}
          >
            <option value="all">All</option>
            <option value="New">New</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Action buttons row */}
      <div className="flex gap-3 mb-4">
        <button
          className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
        >
          <Download className="h-4 w-4" /> Export
        </button>
        <button
          className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
        >
          <Plus className="h-4 w-4" /> Add Note
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 dark:text-zinc-500" />
          <input
            type="text"
            placeholder="Search orders..."
            className="w-full bg-transparent outline-none pl-10"
          />
        </div>
      </div>

      {/* Data table */}
      <div className="overflow-x-auto">
        <table className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <thead>
            <tr className="border-b divide-y divide-zinc-100 dark:divide-zinc-800">
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Order #</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Customer</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Total</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Payment Method</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Status</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id} className="border-b divide-y divide-zinc-100 dark:divide-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                <td className="p-4">{order.id}</td>
                <td className="p-4 font-medium text-zinc-900 dark:text-zinc-100">{order.customer}</td>
                <td className="p-4 text-zinc-700 dark:text-zinc-300">{order.total}</td>
                <td className="p-4 text-zinc-600 dark:text-zinc-400">{order.paymentMethod}</td>
                <td className="p-4">
                  <span className={cn(
                    "inline-block rounded-full px-2 py-0.5 text-[11px] font-medium",
                    statusColors[order.status]
                  )}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4 text-zinc-500 dark:text-zinc-400">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}