import type { Metadata } from "next";
import Inquire from "@/components/Inquire";

export const metadata: Metadata = { title: "Inquire", description: "Ask Brynn Rileigh about a session, wedding or elopement." };

export default function InquirePage() {
  return <Inquire as="h1" />;
}
