import type { Metadata } from "next";
import { PageHeading } from "../components/ui/PageHeading";

export const metadata: Metadata = { title: "Estatísticas" };

export default function Page() {
  return <PageHeading title="Sobre" />;
}