"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import {
  Package,
  Users,
  UsersRound,
  CheckCircle,
  XCircle,
  Calendar,
  CalendarClock,
  TrendingUp,
  TrendingDown,
  Image,
  Mail,
} from "lucide-react";

interface Tab {
  value: string;
  label: string;
}

const tabs: Tab[] = [
  { value: "all", label: "All Purchase Orders" },
  { value: "draft", label: "Draft" },
  { value: "sent", label: "Sent" },
  { value: "received", label: "Received" },
  { value: "cancelled", label: "Cancelled" },
];

const statusLabels: Record<string, string> = {
  draft: "Draft",
  sent: "Sent",
  received: "Received",
  cancelled: "Cancelled",
};

const statusColors: Record<string, string> = {
  draft: "bg-zinc-100 text-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400",
  sent: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-400",
  received: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400",
};

interface PurchaseOrderItem {
  id: string;
  productName: string;
  sku: string;
  quantity: number;
  unitCost: string;
  total: string;
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierName: string;
  status: keyof typeof statusLabels;
  total: string;
  items: PurchaseOrderItem[];
  createdAt: string;
  notes?: string;
}

const purchaseOrders: PurchaseOrder[] = [
  {
    id: "1",
    poNumber: "PO-001",
    supplierName: "Pathao",
    status: "sent",
    total: "15,200",
    items: [
      { id: "1", productName: "Wireless Mouse", sku: "WM-001", quantity: 10, unitCost: "1,200", total: "12,000" },
      { id: "2", productName: "USB-C Cable", sku: "UC-002", quantity: 20, unitCost: "850", total: "17,000" },
    ],
    createdAt: "2024-01-10",
    notes: "Primary order for Q1",
  },
  {
    id: "2",
    poNumber: "PO-002",
    supplierName: "Steadfast",
    status: "received",
    total: "8,500",
    items: [
      { id: "3", productName: "Mechanical Keyboard", sku: "KB-003", quantity: 5, unitCost: "1,500", total: "7,500" },
    ],
    createdAt: "2024-01-12",
    notes: "Received on 2024-01-15",
  },
  {
    id: "3",
    poNumber: "PO-003",
    supplierName: "CarryBee",
    status: "draft",
    total: "4,200",
    items: [
      { id: "4", productName: "Laptop Stand", sku: "LS-004", quantity: 8, unitCost: "450", total: "3,600" },
    ],
    createdAt: "2024-01-14",
  },
];

const initialFilter = {
  search: "",
  status: "all" as keyof typeof statusLabels,
};

interface Filters {
  search: string;
  status: keyof typeof statusLabels;
}

export default function AdminPurchasesPage() {
  const [filter, setFilter] = useState<Filters>(initialFilter);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter((prev) => ({ ...prev, search: e.target.value }));
  };

  const handleStatusChange = (status: keyof typeof statusLabels) => {
    setFilter((prev) => ({ ...prev, status }));
  };

  const filteredPurchases = purchaseOrders.filter((po) => {
    const matchesSearch =
      po.poNumber.toLowerCase().includes(filter.search.toLowerCase()) ||
      (po.notes && po.notes.toLowerCase().includes(filter.search.toLowerCase())) ||
      (po.supplierName && po.supplierName.toLowerCase().includes(filter.search.toLowerCase()));
    const matchesStatus =
      filter.status === "all" || po.status === filter.status;
    return matchesSearch && matchesStatus;
  });

  const deletePurchase = () => {
    setModalOpen(true);
    // In real app, would delete from DB
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search purchase orders..."
            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={handleSearch}
            value={filter.search}
          />
        </div>
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => handleStatusChange(tab.value)}
              className={cn(
                "rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800",
                filter.status === tab.value
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                  : ""
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPurchases.map((po) => (
          <div
            key={po.id}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-medium text-zinc-900 dark:text-white">
                  {po.poNumber}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {po.supplierName}
                </p>
              </div>
              <span className={cn("inline-block rounded-full px-2 py-0.5 text-[10px] font-medium", statusColors[po.status])}>
                {statusLabels[po.status]}
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Total: {po.total}
            </p>
            <p className="text-xs text-zinc-400 dark:text-zinc-400">
              Items: {po.items.length}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Created: {po.createdAt}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between">
        <button className="rounded-lg px-4 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 dark:hover:bg-indigo-400">
          Create PO
        </button>
        <button className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800">
          Import
        </button>
      </div>

      {/* Delete confirmation */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Delete Purchase Order
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6">
              Are you sure you want to delete this purchase order? This action cannot be undone.
            </p>
            <div className="flex gap-3 pt-4">
              <button
                className="flex-1 rounded-lg px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="flex-1 rounded-lg px-3 py-2 text-sm font-medium bg-red-600 text-white hover:bg-red-700 dark:hover:bg-red-800"
                onClick={() => setModalOpen(false)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
