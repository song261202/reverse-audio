import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {Copy,Prose} from './Copy';
import {uiStringsFor} from '../../lib/ui-strings';
export default function AboutPage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content"><div className="wrap about-intro"><div><h1>{content.h1}</h1><Prose text={content.heroText}/>{content.ctas.map(c=><a className="action" key={c.href} href={c.href}>{c.label}</a>)}</div><img src="/images/derived/clip-preparation.w960.webp" alt={uiStringsFor(config.language).clipAlt}/></div><div className="paper"><div className="reader">{content.sections.map(s=><section id={s.id} key={s.id}><Copy s={s}/></section>)}</div></div></main><SiteFooter config={config}/></>}
