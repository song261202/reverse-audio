"use client";

import { usePathname } from "next/navigation";
import { languageSwitcherLinks, normalizeRoutePath, siteConfig, type SiteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";
import styles from "./SiteChrome.module.css";

function Wordmark({ config }: { config: SiteConfig }) {
  return <a className={styles.brand} href="/">
    {config.brandLogo && <img className="brand-logo" src={config.brandLogo} width="32" height="32" alt="" aria-hidden="true" />}
    <span>{config.brandName}</span>
  </a>;
}

export function SiteHeader({ config = siteConfig, locales, currentLocale, currentPath }: { config?: SiteConfig; locales?: unknown[]; currentLocale?: string; currentPath?: string } = {}) {
  const path = normalizeRoutePath(usePathname() || currentPath || "/");
  const t = uiStringsFor(currentLocale || config.language);
  const link = ({ label, href }: { label: string; href: string }) => <a key={href} href={href} aria-current={normalizeRoutePath(href) === path ? "page" : undefined}>{label}</a>;
  return <>
    <a className={styles.skip} href="#main" onClick={event => {
      // Existing native pages use main-content; keep the skip action functional there too.
      if (document.getElementById("main")) return;
      const main = document.querySelector("main");
      if (main) {
        event.preventDefault();
        main.tabIndex = -1;
        main.focus();
        main.scrollIntoView();
      }
    }}>{t.skip}</a>
    <header className={styles.header}>
      <div className={styles.strip}>
        <Wordmark config={config} />
        <span className={styles.rails} aria-hidden="true" />
        <nav className={styles.nav} aria-label={t.navLabel}>
          {config.nav.map(link)}
          {config.navGroups?.map(group => <details className="nav-group" key={group.label}>
            <summary>{group.label}</summary>
            <div className={styles.items}>{group.items.map(link)}</div>
          </details>)}
        </nav>
      </div>
    </header>
  </>;
}

export function SiteFooter({ config = siteConfig }: { config?: SiteConfig } = {}) {
  const path = usePathname() || "/";
  const languages = config.locales?.length ? languageSwitcherLinks(path) : [];
  const t = uiStringsFor(languages.find(item => item.current)?.code || config.language);
  return <footer className={styles.footer}>
    <div className={styles.footInner}>
      <div>
        <Wordmark config={config} />
        {config.footerNote && <p>{config.footerNote}</p>}
        <a href="https://shipsite.ai">{t.built}</a>
      </div>
      <div className={`footer-groups ${styles.groups}`}>
        {config.footerGroups?.map(group => <div className="footer-group" key={group.title}>
          <h2>{group.title}</h2>
          {group.links.map(item => <a href={item.href} key={item.href}>{item.label}</a>)}
        </div>)}
      </div>
      {languages.length > 0 && <div className={styles.languages}>{languages.map(item => <a key={item.code} href={item.href} lang={item.code} hrefLang={item.code} aria-current={item.current ? "page" : undefined}>{item.label}</a>)}</div>}
    </div>
  </footer>;
}
