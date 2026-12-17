export const PERMISSIONS = {
  // Orders
  "orders:view": "View orders",
  "orders:edit": "Edit orders",
  "orders:delete": "Delete orders",
  "orders:cancel": "Cancel orders",
  "orders:refund": "Process refunds",
  "orders:export": "Export orders",
  "orders:print": "Print invoices & labels",

  // Products
  "products:view": "View products",
  "products:create": "Create products",
  "products:edit": "Edit products",
  "products:delete": "Delete products",
  "products:stock": "Manage stock",

  // Customers
  "customers:view": "View customers",
  "customers:edit": "Edit customers",
  "customers:block": "Block/unblock customers",
  "customers:export": "Export customers",

  // CRM
  "crm:view": "View CRM",
  "crm:manage": "Manage leads",
  "crm:assign": "Assign leads",

  // Marketing
  "marketing:view": "View marketing settings",
  "marketing:edit": "Edit marketing integrations",

  // SEO
  "seo:view": "View SEO settings",
  "seo:edit": "Edit SEO settings",

  // Scripts
  "scripts:view": "View custom scripts",
  "scripts:edit": "Edit custom scripts",

  // Settings
  "settings:store": "Manage store details",
  "settings:domain": "Manage domains",
  "settings:payment": "Manage payment settings",
  "settings:delivery": "Manage delivery settings",
  "settings:courier": "Manage courier integrations",
  "settings:employees": "Manage employees",

  // Super Admin (future)
  "platform:tenants": "Manage all tenants",
  "platform:billing": "Manage billing",
} as const;

export type PermissionKey = keyof typeof PERMISSIONS;

const ROLE_PERMISSIONS: Record<string, PermissionKey[]> = {
  store_owner: Object.keys(PERMISSIONS) as PermissionKey[],
  store_admin: [
    "orders:view", "orders:edit", "orders:delete", "orders:cancel",
    "orders:refund", "orders:export", "orders:print",
    "products:view", "products:create", "products:edit", "products:delete", "products:stock",
    "customers:view", "customers:edit", "customers:block", "customers:export",
    "crm:view", "crm:manage", "crm:assign",
    "marketing:view", "marketing:edit",
    "seo:view", "seo:edit",
    "scripts:view", "scripts:edit",
    "settings:store", "settings:domain", "settings:payment", "settings:delivery", "settings:courier",
    "settings:employees",
  ],
  manager: [
    "orders:view", "orders:edit", "orders:cancel", "orders:export",
    "products:view", "products:edit",
    "customers:view", "customers:edit",
    "crm:view", "crm:manage",
  ],
  order_manager: [
    "orders:view", "orders:edit", "orders:cancel", "orders:refund", "orders:export", "orders:print",
  ],
  product_manager: [
    "products:view", "products:create", "products:edit", "products:delete", "products:stock",
  ],
  marketing_manager: [
    "marketing:view", "marketing:edit",
    "seo:view", "seo:edit",
  ],
  customer_support: [
    "customers:view", "customers:edit",
    "crm:view", "crm:manage",
  ],
  accountant: [
    "orders:view", "orders:export",
  ],
};

export function getPermissionsForRole(role: string): PermissionKey[] {
  return ROLE_PERMISSIONS[role] ?? [];
}

export function hasPermission(
  role: string,
  permission: PermissionKey
): boolean {
  return getPermissionsForRole(role).includes(permission);
}

export function getAllRoles(): string[] {
  return Object.keys(ROLE_PERMISSIONS);
}
