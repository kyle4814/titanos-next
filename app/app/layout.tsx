import AppShell from "@/components/app/AppShell";

// Shell for every /app/* page (home, domains, shop, connect, billing, account, keys, partner) and the minimal auth layout for /app/login.
// The marketing Nav, Footer and sticky "Book a free call" bar are suppressed on these routes (see components/Nav.tsx, Footer.tsx, StickyMobileCta.tsx).
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
