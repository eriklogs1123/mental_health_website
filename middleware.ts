import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_ROLE } from "@/lib/auth-routes";

const PUBLIC_ROUTES = ["/", "/login", "/register"];
const STATIC_EXTENSIONS =
  /\.(jpg|jpeg|png|gif|svg|webp|ico|css|js|woff|woff2|ttf|eot)(\?.*)?$/i;

export function middleware(request: NextRequest) {
  const token = request.cookies.get("mh_token")?.value;
  const role = request.cookies.get("mh_role")?.value;
  const { pathname } = request.nextUrl;

  if (STATIC_EXTENSIONS.test(pathname)) {
    return NextResponse.next();
  }

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
  const isAdminRoute = pathname.startsWith("/admin");

  if (!token && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAdminRoute && role !== ADMIN_ROLE) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (token && isPublicRoute) {
    const destination =
      role === ADMIN_ROLE ? "/admin/dashboard" : "/dashboard";
    return NextResponse.redirect(new URL(destination, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
};
