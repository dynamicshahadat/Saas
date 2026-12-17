"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  Users,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Flag,
  Shield,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  source: "Facebook" | "Instagram" | "Referral" | "Direct" | "Cold Call";
  status: "New" | "Contacted" | "Qualified" | "Nurturing" | "Won" | "Lost";
  assignedTo: string;
  daysSinceCreated: number;
}

const leads: Record<string, Lead[]> = {
  New: [
    {
      id: "L-001",
      name: "Abdul Karim",
      phone: "+880 1712-345678",
      email: "abdul.karim@gmail.com",
      source: "Facebook",
      status: "New",
      assignedTo: "Tanvir Ahmed",
      daysSinceCreated: 2,
    },
    {
      id: "L-002",
      name: "Sadia Begum",
      phone: "+880 1819-876543",
      email: "sadia.b@yahoo.com",
      source: "Instagram",
      status: "New",
      assignedTo: "Nusrat Jahan",
      daysSinceCreated: 1,
    },
    {
      id: "L-003",
      name: "Rakib Hossain",
      phone: "+880 1923-456789",
      email: "rakib.hossain@outlook.com",
      source: "Referral",
      status: "New",
      assignedTo: "Imran Hossain",
      daysSinceCreated: 3,
    },
  ],
  Contacted: [
    {
      id: "L-004",
      name: "Mst Akter",
      phone: "+880 1675-112233",
      email: "akter.mst@gmail.com",
      source: "Direct",
      status: "Contacted",
      assignedTo: "Sadia Karim",
      daysSinceCreated: 7,
    },
    {
      id: "L-005",
      name: "Fahim Uddin",
      phone: "+880 1534-998877",
      email: "fahimuddin@hotmail.com",
      source: "Facebook",
      status: "Contacted",
      assignedTo: "Tanvir Ahmed",
      daysSinceCreated: 5,
    },
    {
      id: "L-006",
      name: "Tohura Khatun",
      phone: "+880 1786-554433",
      email: "tohura.k@yahoo.com",
      source: "Instagram",
      status: "Contacted",
      assignedTo: "Nusrat Jahan",
      daysSinceCreated: 4,
    },
  ],
  Qualified: [
    {
      id: "L-007",
      name: "Jannat Ara",
      phone: "+880 1945-667788",
      email: "jannat.ara@gmail.com",
      source: "Direct",
      status: "Qualified",
      assignedTo: "Imran Hossain",
      daysSinceCreated: 12,
    },
    {
      id: "L-008",
      name: "Mizanur Rahman",
      phone: "+880 1855-778899",
      email: "mizan.rahman@yahoo.com",
      source: "Referral",
      status: "Qualified",
      assignedTo: "Sadia Karim",
      daysSinceCreated: 10,
    },
  ],
  Nurturing: [
    {
      id: "L-009",
      name: "Shirin Akter",
      phone: "+880 1755-889900",
      email: "shirin.akter@gmail.com",
      source: "Facebook",
      status: "Nurturing",
      assignedTo: "Tanvir Ahmed",
      daysSinceCreated: 21,
    },
    {
      id: "L-010",
      name: "Khaled Hossain",
      phone: "+880 1688-776655",
      email: "khaled.h@hotmail.com",
      source: "Instagram",
      status: "Nurturing",
      assignedTo: "Nusrat Jahan",
      daysSinceCreated: 18,
    },
  ],
  Won: [
    {
      id: "L-011",
      name: "Mst Rokia",
      phone: "+880 1722-334455",
      email: "mst.rokia@gmail.com",
      source: "Referral",
      status: "Won",
      assignedTo: "Imran Hossain",
      daysSinceCreated: 45,
    },
    {
      id: "L-012",
      name: "Lutfun Nahar",
      phone: "+880 1933-445566",
      email: "lutfun.nahar@yahoo.com",
      source: "Direct",
      status: "Won",
      assignedTo: "Sadia Karim",
      daysSinceCreated: 38,
    },
  ],
  Lost: [
    {
      id: "L-013",
      name: "Rashedul Islam",
      phone: "+880 1811-223344",
      email: "rashedul.i@gmail.com",
      source: "Facebook",
      status: "Lost",
      assignedTo: "Tanvir Ahmed",
      daysSinceCreated: 30,
    },
    {
      id: "L-014",
      name: "Mst Hosne Ara",
      phone: "+880 1766-778899",
      email: "hosne.a@hotmail.com",
      source: "Instagram",
      status: "Lost",
      assignedTo: "Nusrat Jahan",
      daysSinceCreated: 25,
    },
    {
      id: "L-015",
      name: "Rahat Alom",
      phone: "+880 1999-887766",
      email: "rahat.alom@gmail.com",
      source: "Direct",
      status: "Lost",
      assignedTo: "Imran Hossain",
      daysSinceCreated: 33,
    },
  ],
};

const columnColors: Record<string, string> = {
  New: "border-zinc-400",
  Contacted: "border-blue-500",
  Qualified: "border-indigo-500",
  Nurturing: "border-amber-500",
  Won: "border-emerald-500",
  Lost: "border-red-500",
};

const columnNames: Record<string, string> = {
  New: "New",
  Contacted: "Contacted",
  Qualified: "Qualified",
  Nurturing: "Nurturing",
  Won: "Won",
  Lost: "Lost",
};

const sourceColors: Record<string, string> = {
  Facebook: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  Instagram: "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300",
  Referral: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
  Direct: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300",
  "Cold Call": "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
};

export default function CRMPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const allLeads = Object.values(leads).flat();

  const filteredLeads = allLeads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery) ||
      lead.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columnHeaders = [
    { name: "New", count: (leads.New || []).length },
    { name: "Contacted", count: (leads.Contacted || []).length },
    { name: "Qualified", count: (leads.Qualified || []).length },
    { name: "Nurturing", count: (leads.Nurturing || []).length },
    { name: "Won", count: (leads.Won || []).length },
    { name: "Lost", count: (leads.Lost || []).length },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Leads Pipeline
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Track and manage your sales leads.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors">
            <Search className="h-4 w-4" />
            Search Leads
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300">
          <Filter className="h-4 w-4 text-zinc-400" />
          <span className="text-xs text-zinc-500">Source:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
          >
            <option value="All">All Sources</option>
            <option value="Facebook">Facebook</option>
            <option value="Instagram">Instagram</option>
            <option value="Referral">Referral</option>
            <option value="Direct">Direct</option>
          </select>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="overflow-x-auto">
        <div className="min-w-[1200px] flex space-x-2">
          {columnHeaders.map((col) => (
            <div
              key={col.name}
              className={`w-56 shrink-0 rounded-t-lg ${columnColors[col.name]} dark:border-zinc-700/50`}
              style={{ borderColor: columnColors[col.name] }}
            >
              <div className="flex flex-col h-14 border-y border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
                <div className="flex items-center justify-between px-3 py-2 font-medium text-sm text-zinc-900 dark:text-white">
                  <span>{col.name}</span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 badge">{col.count}</span>
                </div>

                <div className="flex-1 flex flex-col space-y-2 overflow-y-auto px-1 pt-1">
                  {filteredLeads
                    .filter((lead) => lead.status === col.name)
                    .map((lead) => {
                      const assignedInitials =
                        lead.assignedTo.split(" ").reduce(
                          (init, word) => init + word[0],
                          ""
                        ) || "?";
                      return (
                        <div
                          key={lead.id}
                          className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-3 space-y-1"
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`flex h-8 w-8 items-center justify-center rounded-full font-medium text-[11px] ${lead.status === "Won" ? "bg-emerald-500 text-white" : lead.status === "Lost" ? "bg-red-500 text-white" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"}`}
                            >
                              {assignedInitials}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-zinc-900 dark:text-white truncate-line">
                                {lead.name}
                              </p>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate-line">
                                {lead.phone}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-xs">
                            <span
                              className={cn(
                                "inline-flex h-6 w-6 rounded-full px-1.5 py-0.5",
                                sourceColors[lead.source]
                              )}
                            >
                              {lead.source}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Total Leads</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">20</span>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Contacted</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">4</span>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Qualified</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">2</span>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Won</span>
            <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">2</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper to fix text truncation overflow
const truncateLine = {
  className: "truncate",
};