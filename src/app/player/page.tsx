import type { Metadata } from "next";
import { PlayerPage } from "@/components/ClientPages";

export const metadata: Metadata = { title: "dibus · player" };

export default function Page() {
  return <PlayerPage />;
}
