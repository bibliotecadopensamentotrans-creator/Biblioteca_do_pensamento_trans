import { siteConfig } from "@/config/site";

type FooterLink = { label: string; href: string };

function LinkList({ title, links }: { title: string; links: FooterLink[] }) {
  if (links.length === 0) return null;
  return (
    <div>
      <h2 className="font-display text-base text-foreground">{title}</h2>
      <ul className="mt-2 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="underline-offset-4 hover:text-blue-ink hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="trans-stripe" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-8 text-sm text-foreground-soft sm:grid-cols-3">
        <div>
          <p className="font-display text-base text-foreground">
            {siteConfig.name}
          </p>
          {siteConfig.contactEmail ? (
            <p className="mt-2">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="underline-offset-4 hover:text-blue-ink hover:underline"
              >
                {siteConfig.contactEmail}
              </a>
            </p>
          ) : null}
        </div>
        <LinkList title="Redes" links={siteConfig.socialLinks} />
        <LinkList title="Instituições" links={siteConfig.institutionalLinks} />
      </div>
    </footer>
  );
}