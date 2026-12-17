"use client";

import { useState } from "react";
import {
  Search,
  Download,
  Users,
  UserPlus,
  UserCheck,
  ChevronDown,
  Filter,
  MoreHorizontal,
  Phone,
  Mail,
  ShoppingBag,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  totalOrders: number;
  totalSpending: string;
  lastOrder: string;
  status: "VIP" | "Regular" | "Inactive";
}

const customers: Customer[] = [
  {
    id: "CUST-001",
    name: "Tanvir Ahmed",
    email: "tanvir.ahmed@gmail.com",
    phone: "+880 1712-345678",
    avatar: "TA",
    totalOrders: 28,
    totalSpending: "৳ 74,500",
    lastOrder: "Today, 3:15 PM",
    status: "VIP",
  },
  {
    id: "CUST-002",
    name: "Nusrat Jahan",
    email: "nusrat.jahan@yahoo.com",
    phone: "+880 1819-876543",
    avatar: "NJ",
    totalOrders: 14,
    totalSpending: "৳ 32,800",
    lastOrder: "Yesterday, 1:20 PM",
    status: "Regular",
  },
  {
    id: "CUST-003",
    name: "Rakibul Islam",
    email: "rakib.islam@outlook.com",
    phone: "+880 1923-456789",
    avatar: "RI",
    totalOrders: 3,
    totalSpending: "৳ 6,200",
    lastOrder: "3 days ago",
    status: "Regular",
  },
  {
    id: "CUST-004",
    name: "Taslima Nasrin",
    email: "taslima.n@gmail.com",
    phone: "+880 1675-112233",
    avatar: "TN",
    totalOrders: 42,
    totalSpending: "৳ 1,45,200",
    lastOrder: "Today, 10:05 AM",
    status: "VIP",
  },
  {
    id: "CUST-005",
    name: "Imran Hossain",
    email: "imran.h@hotmail.com",
    phone: "+880 1534-998877",
    avatar: "IH",
    totalOrders: 0,
    totalSpending: "৳ 0",
    lastOrder: "Never",
    status: "Inactive",
  },
];

const statusStyles: Record<string, string> = {
  VIP: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-400",
  Regular: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400",
  Inactive: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400",
};

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery);
    const matchesStatus =
      statusFilter === "All" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Customers
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Manage your customer base and interactions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors">
            <UserPlus className="h-4 w-4" />
            Add Customer
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600">
              <Users className="h-4 w-4" />
            </span>
            <span className="text-xs font-medium text-emerald-600">+12% this month</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Total Customers</p>
          <p className="mt-0.5 text-xl font-bold text-zinc-900 dark:text-white">1,247</p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600">
              <UserPlus className="h-4 w-4" />
            </span>
            <span className="text-xs font-medium text-emerald-600">+8.4%</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">New This Month</p>
          <p className="mt-0.5 text-xl font-bold text-zinc-900 dark:text-white">86</p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600">
              <UserCheck className="h-4 w-4" />
            </span>
            <span className="text-xs font-medium text-blue-600">Active</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Active This Week</p>
          <p className="mt-0.5 text-xl font-bold text-zinc-900 dark:text-white">243</p>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search customers by name, email or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 pl-9 pr-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300">
            <Filter className="h-4 w-4 text-zinc-400" />
            <span className="text-xs text-zinc-500">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
            >
              <option value="All">All</option>
              <option value="VIP">VIP</option>
              <option value="Regular">Regular</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/50 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Contact Info</th>
                <th className="py-3 px-4">Total Orders</th>
                <th className="py-3 px-4">Total Spending</th>
                <th className="py-3 px-4">Last Order</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-sm">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-zinc-500">
                    No customers found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold text-xs">
                          {customer.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-zinc-900 dark:text-white">
                            {customer.name}
                          </p>
                          <p className="text-xs text-zinc-500">{customer.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                          <Mail className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                          <span>{customer.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                          <Phone className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                          <span>{customer.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-zinc-700 dark:text-zinc-300 font-medium">
                      {customer.totalOrders}
                    </td>
                    <td className="py-3 px-4 font-semibold text-zinc-900 dark:text-white">
                      {customer.totalSpending}
                    </td>
                    <td className="py-3 px-4 text-xs text-zinc-500">
                      {customer.lastOrder}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={cn(
                          "inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                          statusStyles[customer.status]
                        )}
                      >
                        {customer.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button className="rounded-lg p-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-500">
          <span>Showing {filteredCustomers.length} of {customers.length} customers</span>
          <div className="flex items-center gap-1">
            <button className="rounded border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-50" disabled>
              Previous
            </button>
            <button className="rounded border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 hover:bg-zinc-50 dark:hover:bg-zinc-800">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
