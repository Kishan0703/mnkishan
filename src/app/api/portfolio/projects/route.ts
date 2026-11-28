import { NextResponse } from "next/server";

import { getPortableProjects } from "@/lib/content/store";

/** Public, read-only project list for the homepage sections. */
export async function GET() {
  const projects = await getPortableProjects();

  return NextResponse.json({ items: projects });
}
