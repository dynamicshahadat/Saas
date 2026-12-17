"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import {
  Search,
  Plus,
  ShieldCheck,
  Clock,
  XCircle,
  CheckCircle,
  Package,
  CloudUpload,
  TrendingUp,
  TrendingDown,
  Save,
  Image,
} from "lucide-react";

const statusOptions = ["Draft", "Published", "Hidden"] as const;
const categoryOptions = ["Electronics", "Apparel", "Accessories", "Home"] as const;

const Badge = ({ text, variant }: { text: string; variant: "primary" | "secondary" | "success" | "danger" }) => {
  const variants: Record<string, string> = {
    primary: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300",
    secondary: "bg-zinc-100 text-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400",
    success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
    danger: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", variants[variant])}>
      {text}
    </span>
  );
};

interface FormInputProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: "text" | "number" | "select" | "textarea";
  disabled?: boolean;
  className?: string;
}

const FormInput = ({ label, placeholder, value, onChange, type = "text", disabled, className }: FormInputProps) => {
  return (
    <div className="mb-4">
      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
        {label}
      </label>
      {type === "textarea"
        ? (
          <textarea
            placeholder={placeholder || ""}
            value={value || ""}
            onChange={onChange}
            className={cn(
              "rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-[80px]",
              className
            )}
            disabled={disabled}
          />
        )
        : type === "select"
        ? (
          <select
            value={value || ""}
            onChange={onChange}
            className={cn(
              "rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500",
              className
            )}
            disabled={disabled}
          >
            {type === "category"
              ? categoryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))
              : statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
          </select>
        )
        : (
          <input
            placeholder={placeholder || ""}
            value={value || ""}
            onChange={onChange}
            type={type}
            className={cn(
              "rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500",
              className
            )}
            disabled={disabled}
          />
        )}
    </div>
  );
};

interface ProductFormValues {
  name: string;
  slug: string;
  sku: string;
  barcode: string;
  price: number;
  compareAtPrice?: number | null;
  cost: number;
  stock: number;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  status: "Draft" | "Published" | "Hidden";
  category: "Electronics" | "Apparel" | "Accessories" | "Home";
  brand: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  images: string[];
}

export default function AdminProductsNewPage() {
  const [form, setForm] = useState<ProductFormValues>({
    name: "",
    slug: "",
    sku: "",
    barcode: "",
    price: 0,
    compareAtPrice: null,
    cost: 0,
    stock: 0,
    weight: 0,
    dimensions: { length: 0, width: 0, height: 0 },
    status: "Draft" as const,
    category: "Electronics" as const,
    brand: "",
    description: "",
    seoTitle: "",
    seoDescription: "",
    images: [],
  });

  const [images, setImages] = useState<string[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type, options } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "select" ? options[options.selectedIndex].value : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", form);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Add Product
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Create a new product listing.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column - Product Details */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-4">Product Details</h3>

          <FormInput
            label="Name"
            placeholder="Product name"
            name="name"
            onChange={handleChange}
            type="text"
          />
          <FormInput
            label="Slug"
            placeholder="product/unique-slug"
            name="slug"
            onChange={handleChange}
            type="text"
          />
          <FormInput
            label="SKU"
            placeholder="SKU code"
            name="sku"
            onChange={handleChange}
            type="text"
          />
          <FormInput
            label="Barcode"
            placeholder="Barcode number"
            name="barcode"
            onChange={handleChange}
            type="text"
          />
          <FormInput
            label="Price"
            placeholder="0"
            name="price"
            onChange={handleChange}
            type="number"
          />
          <FormInput
            label="Compare At Price"
            placeholder="Optional"
            name="compareAtPrice"
            onChange={handleChange}
            type="number"
          />
          <FormInput
            label="Cost"
            placeholder="Cost price"
            name="cost"
            onChange={handleChange}
            type="number"
          />
          <FormInput
            label="Stock"
            placeholder="0"
            name="stock"
            onChange={handleChange}
            type="number"
          />
          <FormInput
            label="Weight"
            placeholder="0"
            name="weight"
            onChange={handleChange}
            type="number"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 dark:text-zinc-400">kg</span>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="relative">
              <FormInput
                label="Length"
                placeholder="cm"
                name="length"
                onChange={handleChange}
                type="number"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 dark:text-zinc-400">cm</span>
            </div>
            <div className="relative">
              <FormInput
                label="Width"
                placeholder="cm"
                name="width"
                onChange={handleChange}
                type="number"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 dark:text-zinc-400">cm</span>
            </div>
            <div className="relative">
              <FormInput
                label="Height"
                placeholder="cm"
                name="height"
                onChange={handleChange}
                type="number"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 dark:text-zinc-400">cm</span>
            </div>
          </div>

          <FormInput
            label="Status"
            name="status"
            onChange={handleChange}
            type="select"
          />
        </div>

        {/* Right column - Additional Information */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-4">Additional Information</h3>

          <FormInput
            label="Category"
            name="category"
            onChange={handleChange}
            type="select"
          />
          <FormInput
            label="Brand"
            placeholder="Brand name"
            name="brand"
            onChange={handleChange}
            type="text"
          />
          <FormInput
            label="Description"
            placeholder="Describe your product..."
            name="description"
            onChange={handleChange}
            type="textarea"
          />
          <div className="mb-4">
            <h4 className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-2">Images</h4>
            <div className="grid grid-cols-2 gap-3">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-900/50 p-4 flex flex-col items-center justify-center min-h-[120px]"
                >
                  <CloudUpload className="h-5 w-5 text-zinc-400 mb-2" />
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">Image {idx + 1}</span>
                </div>
              ))}
              {images.length < 4 && (
                <div
                  className="rounded-lg border-2 border-zinc-300 dark:border-zinc-600 bg-zinc-800/50 p-4 flex flex-col items-center justify-center min-h-[120px]"
                >
                  <CloudUpload className="h-5 w-5 text-zinc-400 mb-2 cursor-pointer" />
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 cursor-pointer">
                    Click to upload or drag and drop
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-2">SEO</h4>
            <FormInput
              label="SEO Title"
              placeholder="SEO title"
              name="seoTitle"
              onChange={handleChange}
              type="text"
            />
            <FormInput
              label="SEO Description"
              placeholder="SEO description"
              name="seoDescription"
              onChange={handleChange}
              type="textarea"
            />
          </div>
        </div>
      </form>

      {/* Form actions */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
        <div className="flex gap-3 justify-end">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            <Search className="h-4 w-4" /> Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <Save className="h-4 w-4" /> Save Product
          </button>
        </div>
      </div>
    </div>
  );
}