"use client";

import { cn } from "@/shared/lib/utils";
import { Image } from "lucide-react";

export default function StorefrontIndex() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
          Storefront
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          This is the merchant storefront. Products and content load dynamically
          based on the requested hostname.
        </p>
      </div>
    </div>
  );
}
