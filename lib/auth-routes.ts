export const ADMIN_ROLE = "admin";

export function getRedirectRouteByRole(role?: string | null): string {
  if (role === ADMIN_ROLE) {
    return "/admin/dashboard";
  }

  return "/dashboard";
}

export function isAdminRole(role?: string | null): boolean {
  return role === ADMIN_ROLE;
}
