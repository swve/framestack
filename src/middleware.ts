import { defineMiddleware } from "astro:middleware";

// Next.js answered /path/ with a 308 to /path (query kept). Do the same.
export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return new Response(null, {
      status: 308,
      // Collapse leading slashes so "//evil.com/" can't become a protocol-relative redirect.
      headers: { Location: "/" + pathname.replace(/^\/+/, "").replace(/\/+$/, "") + search },
    });
  }
  return next();
});
