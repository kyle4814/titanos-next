import type { Metadata } from "next";
import AgentToolsClient from "./client";

export const metadata: Metadata = {
  title: "Agent tools | TITANOS",
  description: "The tools an AI agent can call on your account, what each costs in credits, and how to connect.",
  alternates: { canonical: "https://titanos.tech/app/agent-tools" },
  robots: { index: false, follow: false },
};
export default function AgentToolsPage() { return <AgentToolsClient />; }
