"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import {
  Check,
  Eye,
  EyeOff,
  ShoppingCart,
  Heart,
  Package,
  Video,
  FileText,
  Image,
} from "lucide-react";

interface SectionProps {
  title: string;
  subtitle?: string;
  className?: string;
}

function SectionCard({ title, subtitle, className }: SectionProps) {
  return (
    <div className={cn(
      "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5",
      className
    )}>
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-3">
        {title}
      </h3>
      {subtitle && <p className="text-xs text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
    </div>
  );
}

interface ConfigField {
  label: string;
  value: string;
  type: "text" | "password" | "select";
  options?: { value: string; label: string }[];
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  helper?: string;
  iconLeft?: React.ReactNode;
}

interface ToggleState {
  isOn: boolean;
  onToggle: () => void;
}

function ConfigField({
  label,
  value,
  type,
  options,
  onChange,
  placeholder,
  rows,
  helper,
}: ConfigField) {
  if (type === "select") {
    return (
      <div className="mb-4">
        <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
          {label}
        </label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="mb-4">
      <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
        {label}
      </label>
      <div className="relative w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 overflow-hidden">
        {iconLeft && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">
            {iconLeft}
          </div>
        )}
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows || 1}
          className={cn(
            "w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-10 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500",
            rows ? "resize-y" : ""
          )}
        >
          {value}
        </textarea>
      </div>
      {helper && (
        <p className="text-xs text-zinc-400 mt-1">{helper}</p>
      )}
    </div>
  );
}

function Toggle({ isOn, onToggle }: ToggleState) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "w-11 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800 relative cursor-pointer transition-colors",
          isOn ? "bg-indigo-600" : ""
        )}
      >
        <div
          className={cn(
            "w-5 h-5 rounded-full bg-white dark:bg-zinc-900 absolute left-0.5 top-0.5 transition-transform duration-200",
            isOn ? "translate-x-5" : ""
          )}
        />
      </div>
      <span
        className={cn(
          "text-xs font-medium text-zinc-700 dark:text-zinc-300",
          isOn ? "text-indigo-600" : ""
        )}
      >
        {isOn ? "On" : "Off"}
      </span>
    </div>
  );
}

export default function SeoSettingsPage() {
  // Basic SEO state
  const [basicFields, setBasicFields] = useState({
    metaTitle: "",
    metaDescription: "",
    canonicalUrl: "",
  });

  // Open Graph state
  const [ogFields, setOgFields] = useState({
    ogTitle: "",
    ogDescription: "",
    ogImageUrl: "",
  });

  // Twitter Cards state
  const [twitterFields, setTwitterFields] = useState({
    twitterCardType: "summary",
    twitterSiteHandle: "",
    twitterDescription: "",
  });

  // Advanced state
  const [advancedState, setAdvancedState] = useState({
    generateSitemap: false,
  });

  const handleTestConnection = () => {
    console.log("Testing connection...");
  };

  const handleSave = () => {
    console.log("Saving SEO settings...");
    // Implement actual save logic here
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">SEO Settings</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Configure your store's search engine optimization.
        </p>
      </div>

      {/* Section 1: Basic SEO */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SectionCard title="Basic SEO">
          <ConfigField
            label="Meta Title"
            value={basicFields.metaTitle}
            type="text"
            onChange={(v) => setBasicFields((prev) => ({ ...prev, metaTitle: v }))}
            placeholder="Enter meta title"
            rows={1}
            helper="Recommended: 50-60 characters"
          />
          <ConfigField
            label="Meta Description"
            value={basicFields.metaDescription}
            type="textarea"
            onChange={(v) => setBasicFields((prev) => ({ ...prev, metaDescription: v }))}
            rows={3}
            helper="Recommended: 150-160 characters"
          />
          <ConfigField
            label="Canonical URL"
            value={basicFields.canonicalUrl}
            type="text"
            onChange={(v) => setBasicFields((prev) => ({ ...prev, canonicalUrl: v }))}
            placeholder="https://"
            helper=""
          />
        </SectionCard>

        {/* Section 2: Open Graph */}
        <SectionCard title="Open Graph">
          <ConfigField
            label="OG Title"
            value={ogFields.ogTitle}
            type="text"
            onChange={(v) => setOgFields((prev) => ({ ...prev, ogTitle: v }))}
            placeholder="Enter OG title"
            rows={1}
            helper=""
          />
          <ConfigField
            label="OG Description"
            value={ogFields.ogDescription}
            type="textarea"
            onChange={(v) => setOgFields((prev) => ({ ...prev, ogDescription: v }))}
            rows={2}
            helper=""
          />
          <ConfigField
            label="OG Image URL"
            value={ogFields.ogImageUrl}
            type="text"
            onChange={(v) => setOgFields((prev) => ({ ...prev, ogImageUrl: v }))}
            placeholder="https://"
            rows={1}
            iconLeft={<Image className="h-4 w-4" />}
            helper=""
          />
        </SectionCard>

        {/* Section 3: Twitter Cards */}
        <SectionCard title="Twitter Cards">
          <ConfigField
            label="Twitter Card Type"
            value={twitterFields.twitterCardType}
            type="select"
            options={[
              { value: "summary", label: "Summary" },
              { value: "summary_large_image", label: "Summary with Large Image" },
            ]}
            onChange={(v) => setTwitterFields((prev) => ({ ...prev, twitterCardType: v }))}
            helper=""
          />
          <ConfigField
            label="Twitter Site Handle"
            value={twitterFields.twitterSiteHandle}
            type="text"
            onChange={(v) => setTwitterFields((prev) => ({ ...prev, twitterSiteHandle: v }))}
            placeholder="@yourhandle"
            rows={1}
            helper=""
          />
          <ConfigField
            label="Twitter Description"
            value={twitterFields.twitterDescription}
            type="textarea"
            onChange={(v) => setTwitterFields((prev) => ({ ...prev, twitterDescription: v }))}
            rows={2}
            helper=""
          />
        </SectionCard>

        {/* Section 4: Advanced */}
        <SectionCard title="Advanced">
          <div className="mb-4">
            <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
              Generate XML Sitemap
            </label>
            <Toggle
              isOn={advancedState.generateSitemap}
              onToggle={() => setAdvancedState((prev) => ({ ...prev, generateSitemap: !prev.generateSitemap }))}
            />
          </div>
          <ConfigField
            label="Robots.txt"
            value={`User-agent: *
Allow: /

Disallow: /admin/
Disallow: /cart/
Disallow: /checkout/
Disallow: /account/`}
            type="textarea"
            onChange={(v) => {}}
            rows={6}
            helper=""
          />
        </SectionCard>
      </section>

      {/* Save Changes Button */}
      <div>
        <button
          onClick={handleSave}
          className="w-full rounded-lg px-3 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          <svg
            className="h-4 w-4 inline mr-1"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M21 2H3L12 9l9 7l-9 7h18a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 16H3a2 2 0 0 1-2-2V8l12 6 12-6v8a2 2 0 0 1-2 2z" />
          </svg>
          Save Changes
        </button>
      </div>
    </div>
  );
}
