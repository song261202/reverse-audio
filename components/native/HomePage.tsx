import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {uiStringsFor} from '../../lib/ui-strings';
import {Copy,Prose} from './Copy';
import ReverseTool from './ReverseTool';
export default function HomePage({content,config,route}:NativeRouteProps){const u=uiStringsFor(config.language);return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content"><div className="wrap intro"><h1>{content.h1}</h1><Prose text={content.heroText}/></div>{content.sections.map(s=>s.id==='tool'?<div className="wrap tool-wrap" key={s.id}><ReverseTool heading={s.title} u={u}/></div>:<section className={'story story-'+s.id} id={s.id} key={s.id}><div className="wrap story-inner"><div><Copy s={s}/></div>{s.id==='example'&&<img src="/images/derived/door-hinge.w480.webp" alt={u.doorAlt} loading="lazy"/>}</div></section>)}</main><SiteFooter config={config}/></>}
