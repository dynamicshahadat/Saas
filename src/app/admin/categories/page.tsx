"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import {
  Folder,
  Package,
  Users,
  UsersRound,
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
  { value: "all", label: "All Categories" },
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

interface Category {
  id: string;
  name: string;
  slug: string;
  parentId?: string;
  description?: string;
  imageUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  sortOrder: number;
  isActive: boolean;
  productCount: number;
}

const categories: Category[] = [
  {
    id: "1",
    name: "Accessories",
    slug: "accessories",
    parentId: undefined,
    description: "Mobile accessories and add-ons",
    imageUrl: "/placeholder-category.jpg",
    seoTitle: "Accessories - Merchant Store",
    seoDescription: "Mobile phone accessories and gadgets",
    sortOrder: 1,
    isActive: true,
    productCount: 12,
  },
  {
    id: "2",
    name: "Peripherals",
    slug: "peripherals",
    parentId: undefined,
    description: "Keyboards, mice, and input devices",
    imageUrl: "/placeholder-category.jpg",
    seoTitle: "Peripherals - Merchant Store",
    seoDescription: "Computer peripherals and gaming accessories",
    sortOrder: 2,
    isActive: true,
    productCount: 8,
  },
  {
    id: "3",
    name: "Displays",
    slug: "displays",
    parentId: undefined,
    description: "Monitors and screens",
    imageUrl: "/placeholder-category.jpg",
    seoTitle: "Displays - Merchant Store",
    seoDescription: "Computer monitors and display solutions",
    sortOrder: 3,
    isActive: true,
    productCount: 5,
  },
  {
    id: "4",
    name: "Cables",
    slug: "cables",
    parentId: "accessories",
    description: "Charging and data cables",
    imageUrl: "/placeholder-category.jpg",
    seoTitle: "Cables - Merchant Store",
    seoDescription: "Charging cables and connectivity solutions",
    sortOrder: 4,
    isActive: true,
    productCount: 3,
  },
  {
    id: "5",
    name: "Software",
    slug: "software",
    parentId: "accessories",
    description: "Digital software and licenses",
    imageUrl: "/placeholder-category.jpg",
    seoTitle: "Software - Merchant Store",
    seoDescription: "Software licenses and digital products",
    sortOrder: 5,
    isActive: true,
    productCount: 7,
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

export default function AdminCategoriesPage() {
  const [filter, setFilter] = useState<Filters>(initialFilter);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSearch = (e: Event) => {
    const target = e.target as HTMLInputElement;
    setFilter((prev) => ({ ...prev, search: target.value }));
  };

  const handleStatusChange = (status: keyof typeof statusLabels) => {
    setFilter((prev) => ({ ...prev, status }));
  };

  const filteredCategories = categories.filter((cat) => {
    const matchesSearch =
      cat.name.toLowerCase().includes(filter.search.toLowerCase()) ||
      (cat.description && cat.description.toLowerCase().includes(filter.search.toLowerCase()));
    const matchesStatus =
      filter.status === "all" || (filter.status === "active" ? cat.isActive : !cat.isActive);
    return matchesSearch && matchesStatus;
  });

  const deleteCategory = (id: string) => {
    setModalOpen(true);
    // In real app, would delete from DB
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search categories..."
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
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            <div className="h-20 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-3">
              <Image className="h-6 w-6 text-zinc-400" />
            </div>
            <h3 className="text-sm font-medium text-zinc-900 dark:text-white mb-1">
              {category.name}
            </h3>
            {category.parentId && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Parent: {categories.find((c) => c.id === category.parentId)?.name ?? "Unknown"}
              </p>
            )}
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Products: {category.productCount}
            </p>
            <p className={cn("text-xs", statusColors[statusLabels.active])}>
              {category.isActive ? "Active" : "Inactive"}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-between">
        <button className="rounded-lg px-4 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 dark:hover:bg-indigo-400">
          Add Category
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
              Delete Category
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6">
              Are you sure you want to delete this category? This action cannot be undone.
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
                onClick={() => {
                  setModalOpen(false);
                }}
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
