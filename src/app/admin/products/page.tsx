"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import { Search, Plus, Package } from "lucide-react";

const statusColors: Record<string, string> = {
  Published: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
  Draft: "bg-zinc-100 text-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400",
  "Out of Stock": "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400",
  LowStock: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-400",
};

interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  status: "Published" | "Draft" | "Out of Stock" | "Low Stock";
  image: string;
}

const products: Product[] = [
  {
    id: "PROD-001",
    name: "Organic Cotton T-Shirt",
    sku: "SKU-001",
    price: 29.99,
    stock: 47,
    status: "Published",
    image: "/placeholder-product.jpg",
  },
  {
    id: "PROD-002",
    name: "Stainless Steel Water Bottle",
    sku: "SKU-002",
    price: 34.5,
    stock: 0,
    status: "Out of Stock",
    image: "/placeholder-product.jpg",
  },
  {
    id: "PROD-003",
    name: "Wooden Smartwatch",
    sku: "SKU-003",
    price: 129.99,
    stock: 12,
    status: "Low Stock",
    image: "/placeholder-product.jpg",
  },
  {
    id: "PROD-004",
    name: "Leather Handbag",
    sku: "SKU-004",
    price: 89.5,
    stock: 34,
    status: "Published",
    image: "/placeholder-product.jpg",
  },
  {
    id: "PROD-005",
    name: "Noise Cancelling Headphones",
    sku: "SKU-005",
    price: 249.99,
    stock: 8,
    status: "Low Stock",
    image: "/placeholder-product.jpg",
  },
];

const StatusBadge = ({
  text,
  variant,
}: {
  text: string;
  variant: keyof typeof statusColors;
}) => {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-medium",
        statusColors[variant]
      )}
    >
      {text}
    </span>
  );
};

export default function AdminProductsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "published" | "draft" | "outofstock" | "lowstock">(
    "all"
  );

  const filteredProducts = activeTab === "all"
    ? products
    : products.filter(
        (product) =>
          product.status ===
          {
            published: "Published",
            draft: "Draft",
            outofstock: "Out of Stock",
            lowstock: "Low Stock",
          }[activeTab as keyof typeof activeTab]
      );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Products
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Manage your store catalog.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="outofstock">Out of Stock</option>
            <option value="lowstock">Low Stock</option>
          </select>
        </div>
      </div>

      {/* Add Product button */}
      <div className="flex gap-2 mb-4">
        <a
          href="/admin/products/new"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <Plus className="h-4 w-4" /> Add Product
        </a>
      </div>

      {/* Search and filter */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 dark:text-zinc-500" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-transparent outline-none pl-10"
          />
        </div>
      </div>

      {/* Data table */}
      <div className="overflow-x-auto">
        <table className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <thead>
            <tr className="border-b divide-y divide-zinc-100 dark:divide-zinc-800">
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Product
              </th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Name</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">SKU</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Price</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Stock</th>
              <th className="text-left p-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr
                key={product.id}
                className="border-b divide-y divide-zinc-100 dark:divide-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
              >
                <td className="p-4">
                  <div className="w-8 h-8 rounded bg-zinc-100 flex items-center justify-center">
                    <Package className="h-4 w-4 text-zinc-400" />
                  </div>
                </td>
                <td className="p-4 font-medium text-zinc-900 dark:text-zinc-100">
                  {product.name}
                </td>
                <td className="p-4 text-zinc-600 dark:text-zinc-400">{product.sku}</td>
                <td className="p-4 text-zinc-700 dark:text-zinc-300">{product.price} ৳</td>
                <td className="p-4">
                  {product.stock === 0 ? (
                    <span className="text-red-600 dark:text-red-400">0</span>
                  ) : (
                    <span className="text-zinc-700 dark:text-zinc-300">{product.stock}</span>
                  )}
                </td>
                <td className="p-4">
                  <StatusBadge
                    text={product.status}
                    variant={product.status as keyof typeof statusColors}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}