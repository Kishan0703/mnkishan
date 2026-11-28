import { NextResponse } from "next/server";

import { getPortableContributions } from "@/lib/content/store";

/** Public, read-only open-source contribution list. */
export async function GET() {
  const contributions = await getPortableContributions();

  return NextResponse.json({ items: contributions });
}
