import AppShell from "@/components/app/AppShell";
import A11y from "@/components/app/A11y";
import ThemeToggle from "@/components/app/ThemeToggle";

// Shell for every /app/* page (home, domains, shop, connect, billing, account, keys, partner) and the minimal auth layout for /app/login.
// The marketing Nav, Footer and sticky "Book a free call" bar are suppressed on these routes (see components/Nav.tsx, Footer.tsx, StickyMobileCta.tsx).
// A11y: skip link, live region and landmark repair. ThemeToggle: light theme preview, remembered per browser.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <A11y />
      <AppShell>{children}</AppShell>
      <ThemeToggle />
    </>
  );
}
