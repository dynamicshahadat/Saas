"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import {
  Package,
  Folder,
  Users,
  UsersRound,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Image,
  Globe,
} from "lucide-react";

interface Tab {
  value: string;
  label: string;
}

const tabs: Tab[] = [
  { value: "all", label: "All Brands" },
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

interface Brand {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  isActive: boolean;
  productCount: number;
}

const brands: Brand[] = [
  {
    id: "1",
    name: "TechPlus",
    slug: "techplus",
    description: " premium tech accessories and gadgets",
    logoUrl: "/placeholder-logo.svg",
    seoTitle: "TechPlus - Tech Accessories",
    seoDescription: "High-quality tech accessories and gadgets",
    isActive: true,
    productCount: 15,
  },
  {
    id: "2",
    name: "CableCo",
    slug: "cableco",
    description: "Charging and data cables",
    logoUrl: "/placeholder-logo.svg",
    seoTitle: "CableCo - Cables and Connectivity",
    seoDescription: "Charging cables and data connectivity solutions",
    isActive: true,
    productCount: 8,
  },
  {
    id: "3",
    name: "GamingForce",
    slug: "gamingforce",
    description: "Gaming peripherals and accessories",
    logoUrl: "/placeholder-logo.svg",
    seoTitle: "GamingForce - Gaming Gear",
    seoDescription: "Gaming peripherals, keyboards, and mice",
    isActive: true,
    productCount: 12,
  },
  {
    id: "4",
    name: "ErgoTech",
    slug: "ergotech",
    description: "Ergonomic office equipment",
    logoUrl: "/placeholder-logo.svg",
    seoTitle: "ErgoTech - Ergonomic Solutions",
    seoDescription: "Ergonomic chairs, stands, and accessories",
    isActive: true,
    productCount: 5,
  },
  {
    id: "5",
    name: "ViewMaster",
    slug: "viewmaster",
    description: "Computer monitors and displays",
    logoUrl: "/placeholder-logo.svg",
    seoTitle: "ViewMaster - Displays",
    seoDescription: "Computer monitors and display solutions",
    isActive: true,
    productCount: 6,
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

export default function AdminBrandsPage() {
  const [filter, setFilter] = useState<Filters>(initialFilter);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSearch = (e: Event) => {
    const target = e.target as HTMLInputElement;
    setFilter((prev) => ({ ...prev, search: target.value }));
  };

  const handleStatusChange = (status: keyof typeof statusLabels) => {
    setFilter((prev) => ({ ...prev, status }));
  };

  const filteredBrands = brands.filter((brand) => {
    const matchesSearch =
      brand.name.toLowerCase().includes(filter.search.toLowerCase()) ||
      (brand.description &&
        brand.description.toLowerCase().includes(filter.search.toLowerCase()));
    const matchesStatus =
      filter.status === "all" || (filter.status === "active" ? brand.isActive : !brand.isActive);
    return matchesSearch && matchesStatus;
  });

  const deleteBrand = () => {
    setModalOpen(true);
    // In real app, would delete from DB
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search brands..."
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
        {filteredBrands.map((brand) => (
          <div
            key={brand.id}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            {brand.logoUrl && (
              <div
                className="h-20 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-3"
              >
                <Image className="h-6 w-6 text-zinc-400" />
              </div>
            )}
            <h3 className="text-sm font-medium text-zinc-900 dark:text-white mb-1">
              {brand.name}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Products: {brand.productCount}
            </p>
            <p className={cn("text-xs", statusColors[statusLabels.active])}>
              {brand.isActive ? "Active" : "Inactive"}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between">
        <button className="rounded-lg px-4 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 dark:hover:bg-indigo-400">
          Add Brand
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
              Delete Brand
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6">
              Are you sure you want to delete this brand? This action cannot be undone.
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
