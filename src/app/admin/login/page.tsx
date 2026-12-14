import type { Metadata } from "next";
import { LoginPage } from "@/components/ClientPages";

export const metadata: Metadata = { title: "dibus · entrar" };

export default function Page() {
  return <LoginPage />;
}
