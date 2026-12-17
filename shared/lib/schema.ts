import {
  pgTable,
  uuid,
  text,
  varchar,
  integer,
  timestamp,
  boolean,
  jsonb,
  index,
  uniqueIndex,
  pgEnum,
  decimal,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ─── Enums ──────────────────────────────────────────────────────────────────

export const orderStatusEnum = pgEnum("order_status", [
  "new",
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
  "refunded",
]);

export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
]);

export const paymentMethodEnum = pgEnum("payment_method", [
  "cash_on_delivery",
  "bank_transfer",
  "card",
  "bKash",
  "Nagad",
  "Rocket",
  "other",
]);

export const productStatusEnum = pgEnum("product_status", [
  "draft",
  "published",
  "archived",
]);

export const leadStatusEnum = pgEnum("lead_status", [
  "new",
  "contacted",
  "qualified",
  "nurturing",
  "won",
  "lost",
]);

export const userRoleEnum = pgEnum("user_role", [
  "store_owner",
  "store_admin",
  "manager",
  "order_manager",
  "product_manager",
  "marketing_manager",
  "customer_support",
  "accountant",
]);

export const userStatusEnum = pgEnum("user_status", ["active", "inactive", "suspended"]);

export const customerStatusEnum = pgEnum("customer_status", ["active", "blocked"]);

export const domainTypeEnum = pgEnum("domain_type", ["subdomain", "custom"]);

export const domainVerificationEnum = pgEnum("domain_verification", [
  "pending",
  "verified",
  "failed",
  "expired",
]);

export const sslStatusEnum = pgEnum("ssl_status", [
  "pending",
  "active",
  "expired",
  "failed",
]);

export const scriptPlacementEnum = pgEnum("script_placement", [
  "head",
  "body_start",
  "body_end",
]);

export const contactMessageStatusEnum = pgEnum("contact_message_status", [
  "new",
  "replied",
  "archived",
]);

export const reviewStatusEnum = pgEnum("review_status", [
  "pending",
  "approved",
  "rejected",
]);

export const purchaseOrderStatusEnum = pgEnum("purchase_order_status", [
  "draft",
  "sent",
  "partial",
  "received",
  "cancelled",
]);

export const stockMovementTypeEnum = pgEnum("stock_movement_type", [
  "inbound",
  "outbound",
  "adjustment",
  "return",
]);

export const notificationTypeEnum = pgEnum("notification_type", [
  "order",
  "product",
  "customer",
  "system",
  "marketing",
]);

// ─── Tenants ────────────────────────────────────────────────────────────────

export const tenants = pgTable(
  "tenants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: varchar("slug", { length: 100 }).notNull().unique(),
    subdomain: varchar("subdomain", { length: 100 }).notNull().unique(),
    description: text("description"),
    logoUrl: text("logo_url"),
    faviconUrl: text("favicon_url"),
    contactEmail: text("contact_email"),
    contactPhone: text("contact_phone"),
    address: text("address"),
    currency: varchar("currency", { length: 3 }).notNull().default("BDT"),
    timezone: varchar("timezone", { length: 50 }).notNull().default("Asia/Dhaka"),
    status: text("status").notNull().default("active"),
    plan: text("plan").notNull().default("free"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    subdomainIdx: index("tenants_subdomain_idx").on(table.subdomain),
    statusIdx: index("tenants_status_idx").on(table.status),
  })
);

// ─── Users & Auth ───────────────────────────────────────────────────────────

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    email: text("email").notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    fullName: text("full_name").notNull(),
    phone: text("phone"),
    avatarUrl: text("avatar_url"),
    role: userRoleEnum("role").notNull().default("store_admin"),
    status: userStatusEnum("status").notNull().default("active"),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("users_tenant_idx").on(table.tenantId),
    emailIdx: uniqueIndex("users_email_idx").on(table.email),
    roleIdx: index("users_role_idx").on(table.role),
  })
);

export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, {
      onDelete: "cascade",
    }),
    token: text("token").notNull().unique(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    tokenIdx: uniqueIndex("sessions_token_idx").on(table.token),
    userIdx: index("sessions_user_idx").on(table.userId),
    expiresIdx: index("sessions_expires_idx").on(table.expiresAt),
  })
);

// ─── RBAC ───────────────────────────────────────────────────────────────────

export const roles = pgTable(
  "roles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    description: text("description"),
    isSystem: boolean("is_system").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("roles_tenant_idx").on(table.tenantId),
    uniqueTenantName: uniqueIndex("roles_tenant_name_idx").on(
      table.tenantId,
      table.name
    ),
  })
);

export const permissions = pgTable("permissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  module: text("module").notNull(),
  action: text("action").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const rolePermissions = pgTable(
  "role_permissions",
  {
    roleId: uuid("role_id").notNull().references(() => roles.id, {
      onDelete: "cascade",
    }),
    permissionId: uuid("permission_id").notNull().references(
      () => permissions.id,
      { onDelete: "cascade" }
    ),
  },
  (table) => ({
    compositePk: table.primaryKey({
      name: "role_permissions_pk",
      columns: [table.roleId, table.permissionId],
    }),
  })
);

// ─── Products ───────────────────────────────────────────────────────────────

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    slug: varchar("slug", { length: 200 }).notNull(),
    sku: varchar("sku", { length: 100 }),
    barcode: varchar("barcode", { length: 100 }),
    description: text("description"),
    shortDescription: text("short_description"),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    compareAtPrice: decimal("compare_at_price", { precision: 10, scale: 2 }),
    costPrice: decimal("cost_price", { precision: 10, scale: 2 }),
    status: productStatusEnum("status").notNull().default("draft"),
    stockQuantity: integer("stock_quantity").notNull().default(0),
    lowStockThreshold: integer("low_stock_threshold").notNull().default(10),
    weight: decimal("weight", { precision: 8, scale: 3 }),
    dimensions: text("dimensions"),
    shippingInfo: text("shipping_info"),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    urlSlug: varchar("url_slug", { length: 200 }),
    videoUrl: text("video_url"),
    categoryId: uuid("category_id").references(() => categories.id, {
      onDelete: "set null",
    }),
    brandId: uuid("brand_id").references(() => brands.id, {
      onDelete: "set null",
    }),
    isFeatured: boolean("is_featured").notNull().default(false),
    isOnSale: boolean("is_on_sale").notNull().default(false),
    tags: jsonb("tags"),
    extra: jsonb("extra"),
    createdBy: uuid("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => ({
    tenantIdx: index("products_tenant_idx").on(table.tenantId),
    slugIdx: uniqueIndex("products_tenant_slug_idx").on(
      table.tenantId,
      table.slug
    ),
    skuIdx: index("products_tenant_sku_idx").on(table.tenantId, table.sku),
    statusIdx: index("products_tenant_status_idx").on(
      table.tenantId,
      table.status
    ),
    priceIdx: index("products_tenant_price_idx").on(
      table.tenantId,
      table.price
    ),
    softDeleteIdx: index("products_tenant_deleted_idx").on(
      table.tenantId,
      table.deletedAt
    ),
  })
);

export const productVariants = pgTable(
  "product_variants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    productId: uuid("product_id").notNull().references(() => products.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    options: jsonb("options").notNull(),
    price: decimal("price", { precision: 10, scale: 2 }),
    sku: varchar("sku", { length: 100 }),
    stockQuantity: integer("stock_quantity").notNull().default(0),
    extra: jsonb("extra"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    productIdx: index("variants_product_idx").on(table.productId),
    tenantIdx: index("variants_tenant_idx").on(table.tenantId),
  })
);

export const productImages = pgTable(
  "product_images",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    productId: uuid("product_id").notNull().references(() => products.id, {
      onDelete: "cascade",
    }),
    url: text("url").notNull(),
    altText: text("alt_text"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => ({
    productIdx: index("images_product_idx").on(table.productId),
    tenantIdx: index("images_tenant_idx").on(table.tenantId),
  })
);

export const productOptions = pgTable(
  "product_options",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    productId: uuid("product_id").notNull().references(() => products.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    type: text("type").notNull().default("select"),
    values: jsonb("values").notNull(),
    required: boolean("required").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => ({
    productIdx: index("options_product_idx").on(table.productId),
    tenantIdx: index("options_tenant_idx").on(table.tenantId),
  })
);

// ─── Categories & Brands ────────────────────────────────────────────────────

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    slug: varchar("slug", { length: 100 }).notNull(),
    parentId: uuid("parent_id"),
    description: text("description"),
    imageUrl: text("image_url"),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    sortOrder: integer("sort_order").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("categories_tenant_idx").on(table.tenantId),
    slugIdx: uniqueIndex("categories_tenant_slug_idx").on(
      table.tenantId,
      table.slug
    ),
  })
);

export const brands = pgTable(
  "brands",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    slug: varchar("slug", { length: 100 }).notNull(),
    description: text("description"),
    logoUrl: text("logo_url"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("brands_tenant_idx").on(table.tenantId),
    slugIdx: uniqueIndex("brands_tenant_slug_idx").on(
      table.tenantId,
      table.slug
    ),
  })
);

// ─── Orders ─────────────────────────────────────────────────────────────────

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    orderNumber: text("order_number").notNull().unique(),
    customerId: uuid("customer_id").references(() => customers.id, {
      onDelete: "set null",
    }),
    status: orderStatusEnum("status").notNull().default("new"),
    subtotal: decimal("subtotal", { precision: 12, scale: 2 }).notNull(),
    discount: decimal("discount", { precision: 12, scale: 2 }).notNull().default(
      "0"
    ),
    deliveryCharge: decimal("delivery_charge", {
      precision: 12,
      scale: 2,
    })
      .notNull()
      .default("0"),
    total: decimal("total", { precision: 12, scale: 2 }).notNull(),
    paymentMethod: paymentMethodEnum("payment_method").notNull().default(
      "cash_on_delivery"
    ),
    paymentStatus: paymentStatusEnum("payment_status").notNull().default(
      "pending"
    ),
    shippingName: text("shipping_name"),
    shippingPhone: text("shipping_phone"),
    shippingEmail: text("shipping_email"),
    shippingAddress: text("shipping_address"),
    shippingCity: text("shipping_city"),
    shippingArea: text("shipping_area"),
    customerNotes: text("customer_notes"),
    internalNotes: text("internal_notes"),
    cancelledReason: text("cancelled_reason"),
    refundedAt: timestamp("refunded_at", { withTimezone: true }),
    deliveredAt: timestamp("delivered_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("orders_tenant_idx").on(table.tenantId),
    orderNumberIdx: uniqueIndex("orders_number_idx").on(table.orderNumber),
    statusIdx: index("orders_tenant_status_idx").on(
      table.tenantId,
      table.status
    ),
    customerIdIdx: index("orders_customer_idx").on(table.customerId),
    createdAtIdx: index("orders_created_idx").on(table.createdAt),
    paymentStatusIdx: index("orders_payment_status_idx").on(
      table.tenantId,
      table.paymentStatus
    ),
  })
);

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    orderId: uuid("order_id").notNull().references(() => orders.id, {
      onDelete: "cascade",
    }),
    productId: uuid("product_id").references(() => products.id, {
      onDelete: "set null",
    }),
    variantId: uuid("variant_id").references(() => productVariants.id, {
      onDelete: "set null",
    }),
    productName: text("product_name").notNull(),
    variantName: text("variant_name"),
    quantity: integer("quantity").notNull(),
    unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
    total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  },
  (table) => ({
    orderIdx: index("order_items_order_idx").on(table.orderId),
    tenantIdx: index("order_items_tenant_idx").on(table.tenantId),
    productIdx: index("order_items_product_idx").on(table.productId),
  })
);

export const orderTimeline = pgTable(
  "order_timeline",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    orderId: uuid("order_id").notNull().references(() => orders.id, {
      onDelete: "cascade",
    }),
    status: text("status").notNull(),
    note: text("note"),
    createdById: uuid("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    orderIdx: index("order_timeline_order_idx").on(table.orderId),
    tenantIdx: index("order_timeline_tenant_idx").on(table.tenantId),
  })
);

// ─── Customers ──────────────────────────────────────────────────────────────

export const customers = pgTable(
  "customers",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    fullName: text("full_name").notNull(),
    email: text("email"),
    phone: text("phone"),
    billingAddress: text("billing_address"),
    billingCity: text("billing_city"),
    shippingAddress: text("shipping_address"),
    shippingCity: text("shipping_city"),
    status: customerStatusEnum("status").notNull().default("active"),
    totalOrders: integer("total_orders").notNull().default(0),
    totalSpending: decimal("total_spending", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    lastOrderAt: timestamp("last_order_at", { withTimezone: true }),
    notes: text("notes"),
    tags: jsonb("tags"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("customers_tenant_idx").on(table.tenantId),
    emailIdx: index("customers_tenant_email_idx").on(
      table.tenantId,
      table.email
    ),
    phoneIdx: index("customers_tenant_phone_idx").on(
      table.tenantId,
      table.phone
    ),
    statusIdx: index("customers_tenant_status_idx").on(
      table.tenantId,
      table.status
    ),
  })
);

// ─── CRM / Leads ────────────────────────────────────────────────────────────

export const leads = pgTable(
  "leads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    source: text("source").notNull().default("website"),
    status: leadStatusEnum("status").notNull().default("new"),
    assignedTo: uuid("assigned_to").references(() => users.id, {
      onDelete: "set null",
    }),
    fullName: text("full_name").notNull(),
    email: text("email"),
    phone: text("phone"),
    company: text("company"),
    notes: text("notes"),
    nextFollowUpAt: timestamp("next_follow_up_at", { withTimezone: true }),
    extra: jsonb("extra"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => ({
    tenantIdx: index("leads_tenant_idx").on(table.tenantId),
    statusIdx: index("leads_tenant_status_idx").on(
      table.tenantId,
      table.status
    ),
    assignedIdx: index("leads_tenant_assigned_idx").on(
      table.tenantId,
      table.assignedTo
    ),
  })
);

export const leadActivities = pgTable(
  "lead_activities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    leadId: uuid("lead_id").notNull().references(() => leads.id, {
      onDelete: "cascade",
    }),
    type: text("type").notNull(),
    note: text("note"),
    createdById: uuid("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    leadIdx: index("lead_activities_lead_idx").on(table.leadId),
    tenantIdx: index("lead_activities_tenant_idx").on(table.tenantId),
  })
);

// ─── Suppliers & Purchases ──────────────────────────────────────────────────

export const suppliers = pgTable(
  "suppliers",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    email: text("email"),
    phone: text("phone"),
    address: text("address"),
    contactPerson: text("contact_person"),
    notes: text("notes"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("suppliers_tenant_idx").on(table.tenantId),
  })
);

export const purchaseOrders = pgTable(
  "purchase_orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    poNumber: text("po_number").notNull().unique(),
    supplierId: uuid("supplier_id").references(() => suppliers.id, {
      onDelete: "set null",
    }),
    status: purchaseOrderStatusEnum("status").notNull().default("draft"),
    total: decimal("total", { precision: 12, scale: 2 }).notNull().default("0"),
    notes: text("notes"),
    expectedDate: timestamp("expected_date", { withTimezone: true }),
    receivedDate: timestamp("received_date", { withTimezone: true }),
    createdBy: uuid("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("purchase_orders_tenant_idx").on(table.tenantId),
    poNumberIdx: uniqueIndex("purchase_orders_po_number_idx").on(
      table.poNumber
    ),
    statusIdx: index("purchase_orders_tenant_status_idx").on(
      table.tenantId,
      table.status
    ),
  })
);

export const purchaseOrderItems = pgTable(
  "purchase_order_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    purchaseOrderId: uuid("purchase_order_id").notNull().references(
      () => purchaseOrders.id,
      { onDelete: "cascade" }
    ),
    productId: uuid("product_id").references(() => products.id, {
      onDelete: "set null",
    }),
    productName: text("product_name").notNull(),
    quantity: integer("quantity").notNull(),
    unitCost: decimal("unit_cost", { precision: 10, scale: 2 }).notNull(),
    total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  },
  (table) => ({
    poIdx: index("purchase_order_items_po_idx").on(table.purchaseOrderId),
    tenantIdx: index("purchase_order_items_tenant_idx").on(table.tenantId),
  })
);

// ─── Stock Movements ────────────────────────────────────────────────────────

export const stockMovements = pgTable(
  "stock_movements",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    productId: uuid("product_id").notNull().references(() => products.id, {
      onDelete: "cascade",
    }),
    type: stockMovementTypeEnum("type").notNull(),
    quantity: integer("quantity").notNull(),
    referenceType: text("reference_type"),
    referenceId: text("reference_id"),
    note: text("note"),
    createdById: uuid("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    tenantIdx: index("stock_movements_tenant_idx").on(table.tenantId),
    productIdx: index("stock_movements_product_idx").on(table.productId),
    createdIdx: index("stock_movements_created_idx").on(table.createdAt),
  })
);

// ─── Product Reviews ────────────────────────────────────────────────────────

export const productReviews = pgTable(
  "product_reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    productId: uuid("product_id").notNull().references(() => products.id, {
      onDelete: "cascade",
    }),
    customerId: uuid("customer_id").references(() => customers.id, {
      onDelete: "set null",
    }),
    customerName: text("customer_name").notNull(),
    rating: integer("rating").notNull(),
    comment: text("comment"),
    status: reviewStatusEnum("status").notNull().default("pending"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("reviews_tenant_idx").on(table.tenantId),
    productIdx: index("reviews_product_idx").on(table.productId),
    statusIdx: index("reviews_tenant_status_idx").on(
      table.tenantId,
      table.status
    ),
  })
);

// ─── Marketing Integrations ─────────────────────────────────────────────────

export const marketingIntegrations = pgTable(
  "marketing_integrations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    platform: text("platform").notNull(),
    config: jsonb("config").notNull().default({}),
    status: text("status").notNull().default("disconnected"),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantPlatformIdx: uniqueIndex("marketing_tenant_platform_idx").on(
      table.tenantId,
      table.platform
    ),
  })
);

// ─── SEO ────────────────────────────────────────────────────────────────────

export const seoSettings = pgTable(
  "seo_settings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .unique(),
    metaTitle: text("meta_title"),
    metaDescription: text("meta_description"),
    canonicalUrl: text("canonical_url"),
    robotsTxt: text("robots_txt"),
    sitemapUrl: text("sitemap_url"),
    ogTitle: text("og_title"),
    ogDescription: text("og_description"),
    ogImage: text("og_image"),
    twitterCardType: text("twitter_card_type").notNull().default("summary"),
    twitterTitle: text("twitter_title"),
    twitterDescription: text("twitter_description"),
    twitterImage: text("twitter_image"),
    extra: jsonb("extra"),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("seo_tenant_idx").on(table.tenantId),
  })
);

export const redirects = pgTable(
  "redirects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    sourcePath: text("source_path").notNull(),
    targetPath: text("target_path").notNull(),
    type: text("type").notNull().default("301"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("redirects_tenant_idx").on(table.tenantId),
    sourceIdx: uniqueIndex("redirects_tenant_source_idx").on(
      table.tenantId,
      table.sourcePath
    ),
  })
);

// ─── Custom Scripts ─────────────────────────────────────────────────────────

export const customScripts = pgTable(
  "custom_scripts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    scriptCode: text("script_code").notNull(),
    placement: scriptPlacementEnum("placement").notNull().default("head"),
    enabled: boolean("enabled").notNull().default(true),
    createdBy: uuid("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("scripts_tenant_idx").on(table.tenantId),
  })
);

// ─── Domains ────────────────────────────────────────────────────────────────

export const domains = pgTable(
  "domains",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    domain: text("domain").notNull().unique(),
    type: domainTypeEnum("type").notNull().default("subdomain"),
    verificationStatus: domainVerificationEnum("verification_status")
      .notNull()
      .default("pending"),
    dnsRecord: text("dns_record"),
    sslStatus: sslStatusEnum("ssl_status").notNull().default("pending"),
    isPrimary: boolean("is_primary").notNull().default(false),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("domains_tenant_idx").on(table.tenantId),
    domainIdx: uniqueIndex("domains_domain_idx").on(table.domain),
  })
);

// ─── Payment Settings ───────────────────────────────────────────────────────

export const paymentSettings = pgTable(
  "payment_settings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .unique(),
    cashOnDelivery: boolean("cash_on_delivery").notNull().default(true),
    bankTransfer: boolean("bank_transfer").notNull().default(false),
    cardPayment: boolean("card_payment").notNull().default(false),
    bKash: boolean("b_kash").notNull().default(false),
    nagad: boolean("nagad").notNull().default(false),
    rocket: boolean("rocket").notNull().default(false),
    gatewayConfig: jsonb("gateway_config").notNull().default({}),
    paymentInstructions: text("payment_instructions"),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("payment_settings_tenant_idx").on(table.tenantId),
  })
);

// ─── Delivery Settings ──────────────────────────────────────────────────────

export const deliverySettings = pgTable(
  "delivery_settings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .unique(),
    defaultCharge: decimal("default_charge", {
      precision: 10,
      scale: 2,
    })
      .notNull()
      .default("0"),
    insideCityCharge: decimal("inside_city_charge", {
      precision: 10,
      scale: 2,
    })
      .notNull()
      .default("0"),
    outsideCityCharge: decimal("outside_city_charge", {
      precision: 10,
      scale: 2,
    })
      .notNull()
      .default("0"),
    freeShippingThreshold: decimal("free_shipping_threshold", {
      precision: 10,
      scale: 2,
    }),
    areaBasedCharges: jsonb("area_based_charges").notNull().default([]),
    conditions: text("conditions"),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("delivery_settings_tenant_idx").on(table.tenantId),
  })
);

// ─── Courier Integrations ───────────────────────────────────────────────────

export const courierIntegrations = pgTable(
  "courier_integrations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    provider: text("provider").notNull(),
    config: jsonb("config").notNull().default({}),
    connected: boolean("connected").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantProviderIdx: uniqueIndex("courier_tenant_provider_idx").on(
      table.tenantId,
      table.provider
    ),
  })
);

export const consignments = pgTable(
  "consignments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    orderId: uuid("order_id").references(() => orders.id, {
      onDelete: "set null",
    }),
    courierProvider: text("courier_provider").notNull(),
    trackingNumber: text("tracking_number"),
    status: text("status").notNull().default("pending"),
    labelUrl: text("label_url"),
    charge: decimal("charge", { precision: 10, scale: 2 }),
    extra: jsonb("extra"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("consignments_tenant_idx").on(table.tenantId),
    orderIdx: index("consignments_order_idx").on(table.orderId),
    trackingIdx: index("consignments_tracking_idx").on(table.trackingNumber),
  })
);

// ─── Contact Messages ───────────────────────────────────────────────────────

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    message: text("message").notNull(),
    status: contactMessageStatusEnum("status").notNull().default("new"),
    repliedAt: timestamp("replied_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    tenantIdx: index("contact_messages_tenant_idx").on(table.tenantId),
    statusIdx: index("contact_messages_tenant_status_idx").on(
      table.tenantId,
      table.status
    ),
    createdIdx: index("contact_messages_created_idx").on(table.createdAt),
  })
);

// ─── Storefront Settings ────────────────────────────────────────────────────

export const storefrontSettings = pgTable(
  "storefront_settings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" })
      .unique(),
    header: jsonb("header").notNull().default({}),
    footer: jsonb("footer").notNull().default({}),
    banners: jsonb("banners").notNull().default([]),
    homepageSections: jsonb("homepage_sections").notNull().default([]),
    themeColors: jsonb("theme_colors").notNull().default({}),
    navigationMenus: jsonb("navigation_menus").notNull().default([]),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    tenantIdx: index("storefront_tenant_idx").on(table.tenantId),
  })
);

// ─── Audit Logs ─────────────────────────────────────────────────────────────

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id"),
    changes: jsonb("changes"),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    tenantIdx: index("audit_logs_tenant_idx").on(table.tenantId),
    userIdx: index("audit_logs_user_idx").on(table.userId),
    entityIdx: index("audit_logs_entity_idx").on(
      table.entityType,
      table.entityId
    ),
    createdIdx: index("audit_logs_created_idx").on(table.createdAt),
  })
);

// ─── Notifications ──────────────────────────────────────────────────────────

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").notNull().references(() => tenants.id, {
      onDelete: "cascade",
    }),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "cascade",
    }),
    type: notificationTypeEnum("type").notNull().default("system"),
    title: text("title").notNull(),
    message: text("message").notNull(),
    data: jsonb("data"),
    isRead: boolean("is_read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    tenantIdx: index("notifications_tenant_idx").on(table.tenantId),
    userIdx: index("notifications_user_idx").on(table.userId),
    isReadIdx: index("notifications_user_unread_idx").on(
      table.userId,
      table.isRead
    ),
  })
);

// ─── Relations ──────────────────────────────────────────────────────────────

export const tenantsRelations = relations(tenants, ({ many, one }) => ({
  users: many(users),
  products: many(products),
  orders: many(orders),
  customers: many(customers),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  tenant: one(tenants, {
    fields: [users.tenantId],
    references: [tenants.id],
  }),
  sessions: many(sessions),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  tenant: one(tenants, {
    fields: [products.tenantId],
    references: [tenants.id],
  }),
  variants: many(productVariants),
  images: many(productImages),
  options: many(productOptions),
  reviews: many(productReviews),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  tenant: one(tenants, {
    fields: [orders.tenantId],
    references: [tenants.id],
  }),
  customer: one(customers, {
    fields: [orders.customerId],
    references: [customers.id],
  }),
  items: many(orderItems),
  timeline: many(orderTimeline),
}));

export const customersRelations = relations(customers, ({ one, many }) => ({
  tenant: one(tenants, {
    fields: [customers.tenantId],
    references: [tenants.id],
  }),
  orders: many(orders),
}));
