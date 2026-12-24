import type { Metadata } from "next";
import { getAdminConfig, isAdminAuthenticated } from "@/lib/auth";
import { AdminClient } from "@/components/AdminClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Atelier Admin | HAIRLOUNGE",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const { configured } = getAdminConfig();
  const initialAuthenticated = configured ? await isAdminAuthenticated() : false;

  return (
    <AdminClient
      initialConfigured={configured}
      initialAuthenticated={initialAuthenticated}
    />
  );
}
