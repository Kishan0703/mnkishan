import type { Metadata } from "next";

import AdminGate from "@/components/admin/AdminGate";

export const metadata: Metadata = {
  title: "Admin",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

/**
 * The admin dashboard.
 *
 * Reachable only by typing `/admin` — there is deliberately no link to it
 * anywhere in the public portfolio.
 */
export default function AdminPage() {
  return <AdminGate />;
}
