"use client";

import { useParams } from "next/navigation";
import { cn } from "@/shared/lib/utils";
import { XCircle } from "lucide-react";
import { CheckCircle } from "lucide-react";
import { Clock } from "lucide-react";
import { Mail } from "lucide-react";
import { Phone } from "lucide-react";
import { FileText } from "lucide-react";
import { Printer } from "lucide-react";

import { useState } from "react";

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  paymentMethod: string;
  deliveryMethod: string;
  shippingFee: string;
  tax: string;
  subtotal: string;
  total: string;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  orderDate: string;
  deliveredDate?: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: string;
  quantity: number;
}

const initialOrder: Order = {
  id: "",
  customerName: "",
  customerEmail: "",
  customerPhone: "",
  items: [
    { id: "1", name: "Product A", price: "1,250", quantity: 1 },
    { id: "2", name: "Product B", price: "890", quantity: 2 },
    { id: "3", name: "Product C", price: "650", quantity: 1 },
  ],
  paymentMethod: "Cash on Delivery",
  deliveryMethod: "Standard Shipping",
  shippingFee: "150",
  tax: "250",
  subtotal: "2,790",
  total: "3,190",
  status: "pending",
  orderDate: "",
  deliveredDate: undefined,
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
};

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-400",
  confirmed: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-400",
  shipped: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-400",
  delivered: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
};

const paymentMethods: Record<string, string> = {
  "Cash on Delivery": "Cash on Delivery",
  CreditCard: "Credit Card",
  BankTransfer: "Bank Transfer",
  PayPal: "PayPal",
};

const deliveryMethods: Record<string, string> = {
  "Standard Shipping": "Standard Shipping",
  Express: "Express",
  Pickup: "Store Pickup",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [order, setOrder] = useState<Order>(initialOrder);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);

  if (id) {
    // In a real app, fetch the order by ID
    // For now, use the initial order data
  }

  const handleCancel = () => {
    setShowCancelModal(false);
    // Handle cancel logic
  };

  const handleRefund = () => {
    setShowRefundModal(false);
    // Handle refund logic
  };

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Order {id || order.id}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Order {id || order.id} details
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-block rounded-full px-2 py-0.5 text-[11px] font-medium",
              statusColors[order.status]
            )}
          >
            {statusLabels[order.status]}
          </span>
          <button
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            onClick={() => setShowCancelModal(true)}
          >
            Cancel Order
          </button>
          <button
            className="rounded-lg border border-indigo-300 dark:border-indigo-600 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-100 transition-colors"
          >
            Refund
          </button>
          <button
            className="rounded-lg border border-indigo-300 dark:border-indigo-600 bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-100 transition-colors"
          >
            <Printer className="h-4 w-4" /> Print Invoice
          </button>
        </div>
      </div>

      {/* Back link */}
      {id && (
        <a
          href="/admin/orders"
          className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:underline"
        >
          ← Back to Orders
        </a>
      )}

      {/* Customer info card */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
            <span className="text-zinc-700 dark:text-zinc-300 font-medium">
              {getInitials(order.customerName)}
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              {order.customerName}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {order.customerEmail}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {order.customerPhone}
            </p>
          </div>
        </div>

        {/* Order items table */}
        <div className="overflow-x-auto">
          <table className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <thead>
              <tr className="border-b divide-y divide-zinc-100 dark:divide-zinc-800">
                <th className="text-left p-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">Product</th>
                <th className="text-left p-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">Qty</th>
                <th className="text-left p-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">Price</th>
                <th className="text-left p-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id} className="border-b divide-y divide-zinc-100 dark:divide-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="p-3">
                    <img
                      src="/placeholder-product.jpg"
                      alt={item.name}
                      className="h-6 w-6 rounded object-contain mr-2"
                    />
                    {item.name}
                  </td>
                  <td className="p-3 text-center text-zinc-600 dark:text-zinc-400">{item.quantity}</td>
                  <td className="p-3 text-right text-zinc-700 dark:text-zinc-300">{item.price}</td>
                  <td className="p-3 text-right text-zinc-700 dark:text-zinc-300">{Number(item.price.replace(/,/g, "")) * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Payment & Delivery summary card */}
        <div className="mt-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-4">Payment &amp; Delivery</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-zinc-500 dark:text-zinc-400 mb-1">Payment Method</p>
              <p className="text-zinc-900 dark:text-white font-medium">{order.paymentMethod}</p>
            </div>
            <div>
              <p className="text-zinc-500 dark:text-zinc-400 mb-1">Delivery Method</p>
              <p className="text-zinc-900 dark:text-white font-medium">{order.deliveryMethod}</p>
            </div>
            <div>
              <p className="text-zinc-500 dark:text-zinc-400 mb-1">Shipping Fee</p>
              <p className="text-zinc-900 dark:text-white font-medium">{order.shippingFee}</p>
            </div>
            <div>
              <p className="text-zinc-500 dark:text-zinc-400 mb-1">Tax</p>
              <p className="text-zinc-900 dark:text-white font-medium">{order.tax}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-end">
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">Subtotal</p>
            <p className="text-zinc-900 dark:text-white font-medium text-sm">{order.subtotal}</p>
          </div>
        </div>

        {/* Order timeline */}
        <div className="mt-6 space-y-2">
          {["pending", "confirmed", "shipped", "delivered"].map((status, index) => (
            <div
              key={status}
              className={cn(
                "flex items-start gap-3",
                order.status === status && "text-zinc-600 dark:text-zinc-400"
              )}
            >
              <div className={cn(
                "w-2 h-2 rounded-full",
                order.status === status
                  ? `bg-zinc-600 dark:bg-zinc-400`
                  : "bg-zinc-200 dark:bg-zinc-700",
                "flex-shrink-0 transition-colors duration-300"
              )} />
              {index > 0 && (
                <div className={cn(
                  "w-px h-6 bg-zinc-200 dark:bg-zinc-700 flex-shrink-0",
                  "mx-3"
                )} />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {statusLabels[status]}
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                  {order.status === status ? "Today" : order.deliveredDate ? "2024-01-15" : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping address card */}
      <div className="mt-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-4">Shipping Address</h3>
        <p className="text-zinc-700 dark:text-zinc-300 space-y-2">
          123 Street Name,<br />
          Dhaka, Bangladesh - 1205<br />
          Phone: {order.customerPhone}<br />
          Landmark: Near Green Super Market
        </p>
      </div>
    </div>
  );
}