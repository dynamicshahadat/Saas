"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import {
  Package,
  Search,
  ShieldCheck,
  Users,
  Circle,
  LogOut,
  Plus,
} from "lucide-react";

const Badge = ({ text, variant }: { text: string; variant: "primary" | "secondary" | "success" | "danger" }) => {
  const variants: Record<string, string> = {
    primary: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300",
    secondary: "bg-zinc-100 text-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400",
    success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
    danger: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", variants[variant])}>
      {text}
    </span>
  );
};

interface StockMovement {
  date: string;
  product: string;
  type: "In" | "Out" | "Adjustment";
  qty: number;
  reference: string;
  updatedBy: string;
}

interface LowStockItem {
  name: string;
  stock: number;
}

const lowStockItems: LowStockItem[] = [
  { name: "Wireless Mouse", stock: 3 },
  { name: "USB-C Cable 2m", stock: 5 },
  { name: "Laptop Stand", stock: 8 },
  { name: "Mechanical Keyboard", stock: 2 },
];

const stockMovements: StockMovement[] = [
  { date: "Today, 10:00 AM", product: "Wireless Mouse", type: "Out", qty: 5, reference: "ORD-1241", updatedBy: "Admin" },
  { date: "Yesterday, 4:30 PM", product: "USB-C Cable 2m", type: "In", qty: 20, reference: "PO-456", updatedBy: "Admin" },
  { date: "Yesterday, 2:15 PM", product: "Laptop Stand", type: "Adjustment", qty: -3, reference: "INV-789", updatedBy: "Admin" },
  { date: "2 days ago", product: "Wireless Mouse", type: "Out", qty: 3, reference: "ORD-1237", updatedBy: "Admin" },
  { date: "3 days ago", product: "USB-C Cable 2m", type: "In", qty: 15, reference: "PO-455", updatedBy: "User" },
  { date: "4 days ago", product: "Laptop Stand", type: "Adjustment", qty: 2, reference: "INV-788", updatedBy: "User" },
];

type Filter = "all" | "incoming" | "outgoing" | "adjustment";

export default function AdminInventoryPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const filteredMovements = stockMovements.filter((movement) => {
    if (filter === "all") return true;
    if (filter === "incoming") return movement.type === "In";
    if (filter === "outgoing") return movement.type === "Out";
    if (filter === "adjustment") return movement.type === "Adjustment";
    return true;
  });

  const typeBadges: Record<string, string> = {
    In: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
    Out: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400",
    Adjustment: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-400",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Inventory
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Monitor stock levels and track movements.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Total SKUs</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">1,842</span>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Low Stock Items</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">23</span>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Out of Stock</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">7</span>
          </div>
        </div>
      </div>

      {/* Section 1 - Low Stock Alerts */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-4">Low Stock Alerts</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {lowStockItems.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <span className="text-sm text-zinc-700 dark:text-zinc-300">{item.name}</span>
              <Badge
                text={item.stock === 0 ? "Out of Stock" : item.stock < 10 ? "Low Stock" : "In Stock"}
                variant={item.stock === 0 ? "danger" : item.stock < 10 ? "warning" : "secondary"}
              />
              <button className="rounded border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors">
                Restock
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2 - Stock Movements */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
        <div className="flex items-center gap-3 mb-4">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search movements..."
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 flex-1"
          />
        </div>

        <div className="flex items-center gap-3 mb-4">
          <select
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All</option>
            <option value="incoming">Incoming</option>
            <option value="outgoing">Outgoing</option>
            <option value="adjustment">Adjustment</option>
          </select>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800 overflow-x-auto">
          <div className="text-sm font-medium text-zinc-900 dark:text-white">
            <div className="px-3 py-1">Date</div>
            <div className="px-3 py-1">Product</div>
            <div className="px-3 py-1">Type</div>
            <div className="px-3 py-1">Qty</div>
            <div className="px-3 py-1">Reference</div>
            <div className="px-3 py-1">Updated By</div>
          </div>
          {filteredMovements.map((movement) => (
            <div key={movement.date} className="text-sm">
              <div className="px-3 py-1">
                {movement.date}
              </div>
              <div className="px-3 py-1">
                {movement.product}
              </div>
              <span className={cn("inline-block rounded-full px-2 py-0.5 text-xs font-medium", typeBadges[movement.type])}>
                {movement.type}
              </span>
              <div className="px-3 py-1">
                {movement.type === "In" ? `+${movement.qty}` : movement.type === "Out" ? `-${movement.qty}` : `${movement.qty >= 0 ? "+" : ""}${movement.qty}`}
              </div>
              <div className="px-3 py-1">
                {movement.reference}
              </div>
              <div className="px-3 py-1">
                {movement.updatedBy}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}