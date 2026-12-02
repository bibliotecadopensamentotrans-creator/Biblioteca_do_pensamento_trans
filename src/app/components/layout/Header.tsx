import Link from "next/link";
import { navItems, siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="trans-stripe" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="font-display text-xl font-semibold">
          {siteConfig.name}
        </Link>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-medium underline-offset-4 hover:text-blue-ink hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}