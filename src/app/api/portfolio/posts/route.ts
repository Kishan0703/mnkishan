import { NextResponse } from "next/server";

import { getBlogPosts } from "@/lib/content/store";

/** Public, read-only blog post list. */
export async function GET() {
  const posts = await getBlogPosts();

  return NextResponse.json({ items: posts });
}
