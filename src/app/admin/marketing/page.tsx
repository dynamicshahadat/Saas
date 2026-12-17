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
} from "lucide-react";

interface IntegrationCardProps {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  isConnected: boolean;
  configFields: ConfigField[];
  events: string[];
  availableEvents: AvailableEvent[];
  onTestConnection: () => void;
  onDisconnect?: () => void;
  onConnect?: () => void;
}

interface ConfigField {
  label: string;
  value: string;
  type: "text" | "password";
  onChange: (value: string) => void;
}

interface AvailableEvent {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const availableEvents: AvailableEvent[] = [
  { id: "page-view", label: "Page View", icon: <FileText className="h-3.5 w-3.5" /> },
  { id: "add-to-cart", label: "Add to Cart", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
  { id: "purchase", label: "Purchase", icon: <Package className="h-3.5 w-3.5" /> },
  { id: "initiate-checkout", label: "Initiate Checkout", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
  { id: "add-to-wishlist", label: "Add to Wishlist", icon: <Heart className="h-3.5 w-3.5" /> },
  { id: "video-view", label: "Video View", icon: <Video className="h-3.5 w-3.5" /> },
  { id: "begin-checkout", label: "Begin Checkout", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
];

function IntegrationCard({
  title,
  subtitle,
  icon,
  isConnected,
  configFields,
  events,
  availableEvents: cardEvents,
  onTestConnection,
  onDisconnect,
  onConnect,
}: IntegrationCardProps) {
  const [showPasswords, setShowPasswords] = useState<Record<number, boolean>>({});

  const togglePassword = (index: number) => {
    setShowPasswords((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600">
            {icon}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{title}</h3>
            {subtitle && <p className="text-xs text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
          </div>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
            isConnected
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400"
              : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", isConnected ? "bg-emerald-500" : "bg-zinc-400")} />
          {isConnected ? "Connected" : "Not Connected"}
        </span>
      </div>

      {/* Divider */}
      <div className="border-t border-zinc-100 dark:border-zinc-800 mb-4" />

      {/* Config Fields */}
      <div className="space-y-3 mb-4">
        {configFields.map((field, index) => (
          <div key={field.label}>
            <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
              {field.label}
            </label>
            <div className="relative">
              <input
                type={showPasswords[index] ? "text" : "password"}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 pr-10 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
              {field.type === "password" && (
                <button
                  type="button"
                  onClick={() => togglePassword(index)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  {showPasswords[index] ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Event Tracking */}
      <div className="mb-4">
        <h4 className="text-xs font-semibold text-zinc-900 dark:text-white mb-2">Event Tracking</h4>
        <div className="flex flex-wrap gap-2">
          {cardEvents.map((event) => {
            const isSelected = events.includes(event.id);
            const eventDef = availableEvents.find((e) => e.id === event.id);
            return (
              <label
                key={event.id}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs cursor-pointer transition-colors",
                  isSelected
                    ? "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400"
                    : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                )}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => {}}
                  className="h-3.5 w-3.5 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                />
                {eventDef?.icon}
                {event.label}
              </label>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
        <button
          onClick={onTestConnection}
          className="rounded-lg px-3 py-2 text-sm font-medium border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
        >
          Test Connection
        </button>
        {isConnected ? (
          onDisconnect && (
            <button
              onClick={onDisconnect}
              className="ml-auto rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
            >
              Disconnect
            </button>
          )
        ) : (
          onConnect && (
            <button
              onClick={onConnect}
              className="ml-auto rounded-lg px-3 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              Connect
            </button>
          )
        )}
      </div>
    </div>
  );
}

export default function MarketingPage() {
  // Meta/Facebook state
  const [metaFields, setMetaFields] = useState({
    pageId: "",
    appId: "",
    accessToken: "",
  });
  const [metaEvents, setMetaEvents] = useState<string[]>([
    "page-view",
    "add-to-cart",
    "purchase",
    "initiate-checkout",
    "add-to-wishlist",
  ]);

  // TikTok state
  const [tiktokFields, setTiktokFields] = useState({
    apiKey: "",
    secretKey: "",
    businessId: "",
  });
  const [tiktokEvents, setTiktokEvents] = useState<string[]>(["video-view", "add-to-cart", "purchase"]);

  // Google state
  const [googleFields, setGoogleFields] = useState({
    measurementId: "G-XXXXXXXX",
    apiKey: "",
    conversionId: "",
  });
  const [googleEvents, setGoogleEvents] = useState<string[]>([
    "page-view",
    "add-to-cart",
    "purchase",
    "begin-checkout",
  ]);

  const handleTestConnection = (platform: string) => {
    console.log(`Testing ${platform} connection...`);
    // Implement actual connection test logic here
  };

  const handleDisconnect = (platform: string) => {
    console.log(`Disconnecting ${platform}...`);
    // Implement actual disconnect logic here
  };

  const handleConnect = (platform: string) => {
    console.log(`Connecting ${platform}...`);
    // Implement actual connect logic here
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Marketing</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Connect and manage your marketing integrations.
        </p>
      </div>

      {/* Integration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Meta / Facebook Card */}
        <IntegrationCard
          title="Meta / Facebook"
          icon={<span className="text-lg font-bold">f</span>}
          isConnected={true}
          configFields={[
            {
              label: "Page ID",
              value: metaFields.pageId,
              type: "text",
              onChange: (value) => setMetaFields((prev) => ({ ...prev, pageId: value })),
            },
            {
              label: "App ID",
              value: metaFields.appId,
              type: "text",
              onChange: (value) => setMetaFields((prev) => ({ ...prev, appId: value })),
            },
            {
              label: "Access Token",
              value: metaFields.accessToken,
              type: "password",
              onChange: (value) => setMetaFields((prev) => ({ ...prev, accessToken: value })),
            },
          ]}
          events={metaEvents}
          availableEvents={[
            { id: "page-view", label: "Page View", icon: <FileText className="h-3.5 w-3.5" /> },
            { id: "add-to-cart", label: "Add to Cart", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
            { id: "purchase", label: "Purchase", icon: <Package className="h-3.5 w-3.5" /> },
            { id: "initiate-checkout", label: "Initiate Checkout", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
            { id: "add-to-wishlist", label: "Add to Wishlist", icon: <Heart className="h-3.5 w-3.5" /> },
          ]}
          onTestConnection={() => handleTestConnection("Meta/Facebook")}
          onDisconnect={() => handleDisconnect("Meta/Facebook")}
        />

        {/* TikTok Card */}
        <IntegrationCard
          title="TikTok"
          icon={<span className="text-lg font-bold">T</span>}
          isConnected={false}
          configFields={[
            {
              label: "API Key",
              value: tiktokFields.apiKey,
              type: "text",
              onChange: (value) => setTiktokFields((prev) => ({ ...prev, apiKey: value })),
            },
            {
              label: "Secret Key",
              value: tiktokFields.secretKey,
              type: "password",
              onChange: (value) => setTiktokFields((prev) => ({ ...prev, secretKey: value })),
            },
            {
              label: "Business ID",
              value: tiktokFields.businessId,
              type: "text",
              onChange: (value) => setTiktokFields((prev) => ({ ...prev, businessId: value })),
            },
          ]}
          events={tiktokEvents}
          availableEvents={[
            { id: "video-view", label: "Video View", icon: <Video className="h-3.5 w-3.5" /> },
            { id: "add-to-cart", label: "Add to Cart", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
            { id: "purchase", label: "Purchase", icon: <Package className="h-3.5 w-3.5" /> },
          ]}
          onTestConnection={() => handleTestConnection("TikTok")}
          onConnect={() => handleConnect("TikTok")}
        />

        {/* Google Card */}
        <IntegrationCard
          title="Google"
          subtitle="GA4 + Ads"
          icon={<span className="text-lg font-bold">G</span>}
          isConnected={true}
          configFields={[
            {
              label: "Measurement ID",
              value: googleFields.measurementId,
              type: "text",
              onChange: (value) => setGoogleFields((prev) => ({ ...prev, measurementId: value })),
            },
            {
              label: "API Key",
              value: googleFields.apiKey,
              type: "password",
              onChange: (value) => setGoogleFields((prev) => ({ ...prev, apiKey: value })),
            },
            {
              label: "Conversion ID",
              value: googleFields.conversionId,
              type: "text",
              onChange: (value) => setGoogleFields((prev) => ({ ...prev, conversionId: value })),
            },
          ]}
          events={googleEvents}
          availableEvents={[
            { id: "page-view", label: "Page View", icon: <FileText className="h-3.5 w-3.5" /> },
            { id: "add-to-cart", label: "Add to Cart", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
            { id: "purchase", label: "Purchase", icon: <Package className="h-3.5 w-3.5" /> },
            { id: "begin-checkout", label: "Begin Checkout", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
          ]}
          onTestConnection={() => handleTestConnection("Google")}
          onDisconnect={() => handleDisconnect("Google")}
        />
      </div>
    </div>
  );
}
