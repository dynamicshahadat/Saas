"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import {
  Users,
  UsersRound,
  Phone,
  MapPin,
  Mail,
  Package,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Image,
} from "lucide-react";

interface Tab {
  value: string;
  label: string;
}

const tabs: Tab[] = [
  { value: "all", label: "All Suppliers" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

const statusLabels: Record<string, string> = {
  active: "Active",
  inactive: "Inactive",
};

const statusColors: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
  inactive: "bg-zinc-400 dark:bg-zinc-700 text-zinc-300",
};

interface Supplier {
  id: string;
  name: string;
  slug: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  notes?: string;
  isActive: boolean;
  productCount: number;
}

const suppliers: Supplier[] = [
  {
    id: "1",
    name: "Pathao",
    slug: "pathao",
    contactPerson: "Rahim Uddin",
    email: "sales@pathao.com",
    phone: "+8801712345678",
    address: "Pathao Center, Dhaka, Bangladesh",
    notes: "Primary logistics partner",
    isActive: true,
    productCount: 0,
  },
  {
    id: "2",
    name: "Steadfast",
    slug: "steadfast",
    contactPerson: "Karim Ahmed",
    email: "contact@steadfast.com",
    phone: "+8801787654321",
    address: "Steadfast Ltd., Chittagong, Bangladesh",
    notes: "Electronics supplier",
    isActive: true,
    productCount: 0,
  },
  {
    id: "3",
    name: "CarryBee",
    slug: "carrybee",
    contactPerson: "Sadia Begum",
    email: "hello@carrybee.com",
    phone: "+8801998765432",
    address: "CarryBee Logistics, Rajshahi, Bangladesh",
    notes: "Local delivery partner",
    isActive: true,
    productCount: 0,
  },
  {
    id: "4",
    name: "Symphony",
    slug: "symphony",
    contactPerson: "Mosharraf Hossain",
    email: "info@symphony.com.bd",
    phone: "+8801876543210",
    address: "Symphany House, Dhaka, Bangladesh",
    notes: "Appliances supplier",
    isActive: false,
    productCount: 0,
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

export default function AdminSuppliersPage() {
  const [filter, setFilter] = useState<Filters>(initialFilter);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target;
    setFilter((prev) => ({ ...prev, search: target.value }));
  };

  const handleStatusChange = (status: keyof typeof statusLabels) => {
    setFilter((prev) => ({ ...prev, status }));
  };

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch =
      supplier.name.toLowerCase().includes(filter.search.toLowerCase()) ||
      (supplier.notes && supplier.notes.toLowerCase().includes(filter.search.toLowerCase())) ||
      (supplier.contactPerson && supplier.contactPerson.toLowerCase().includes(filter.search.toLowerCase()));
    const matchesStatus =
      filter.status === "all" || (filter.status === "active" ? supplier.isActive : !supplier.isActive);
    return matchesSearch && matchesStatus;
  });

  const deleteSupplier = () => {
    setModalOpen(true);
    // In real app, would delete from DB
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search suppliers..."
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
        {filteredSuppliers.map((supplier) => (
          <div
            key={supplier.id}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            {supplier.isActive && (
              <Image
                className="h-8 w-8 rounded bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3"
              />
            )}
            <h3 className="text-sm font-medium text-zinc-900 dark:text-white mb-1">
              {supplier.name}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Products: {supplier.productCount}
            </p>
            <div className="space-y-1">
              <p className={cn("text-xs", statusColors[statusLabels.active])}>
                {supplier.isActive ? "Active" : "Inactive"}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Contact: {supplier.contactPerson}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Email: {supplier.email}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Phone: {supplier.phone}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between">
        <button className="rounded-lg px-4 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 dark:hover:bg-indigo-400">
          Add Supplier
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
              Delete Supplier
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6">
              Are you sure you want to delete this supplier? This action cannot be undone.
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
