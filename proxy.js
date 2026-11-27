import { NextResponse } from "next/server";

export function proxy(request) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp} ${request.method} ${request.url}]`);
  const response = NextResponse.next();
  response.headers.set("X-Custom-Header", "Hello from middleware");
  return response;
}

export const config = {
  matcher: "/api/:path*",
};
