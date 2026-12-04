'use client';
import {usePathname} from 'next/navigation';
import type {SiteConfig} from '../../lib/site-config';
import {uiStringsFor} from '../../lib/ui-strings';
type Props={config:SiteConfig};
export function SiteHeader({config}:Props){const pathname=usePathname();const t=uiStringsFor(config.language);const links=(config.footerGroups ?? []).flatMap(g=>g.links).filter(l=>['/about/','/contact/'].includes(l.href));return <><a className="skip" href="#main-content">{t.skip}</a><header><div className="wrap topbar"><a className="brand" href="/"><img src={config.brandLogo ?? undefined} width="32" height="32" alt=""/>{config.brandName}</a><nav aria-label={t.navLabel}>{[...config.nav,...links].map(l=><a key={l.href} href={l.href} aria-current={l.href.replace(/\/$/, '')===pathname?.replace(/\/$/, '')?'page':undefined}>{l.label}</a>)}</nav></div></header></>}
export function SiteFooter({config}:Props){const u=uiStringsFor(config.language);return <footer><div className="wrap foot"><div><a className="brand" href="/"><img src={config.brandLogo ?? undefined} alt="" width="32" height="32"/>{config.brandName}</a><p>{config.footerNote}</p><a href="https://shipsite.ai">{u.built}</a></div>{(config.footerGroups ?? []).map(g=><div key={g.title}><h2>{g.title}</h2>{g.links.map(l=><a href={l.href} key={l.href}>{l.label}</a>)}</div>)}</div></footer>}
