import { NextResponse } from "next/server";

import { getPortableExperiences } from "@/lib/content/store";

/** Public, read-only experience list for the homepage sections. */
export async function GET() {
  const experiences = await getPortableExperiences();

  return NextResponse.json({ items: experiences });
}
