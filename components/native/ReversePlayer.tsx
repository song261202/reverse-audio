'use client';
import {useEffect,useRef,useState} from 'react';
import type { Reversal } from '../../lib/reverse-engine';

type Side='original'|'reversed';
const clock=(n:number)=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`;
export default function ReversePlayer({file,result,u}:{file:File;result:Reversal;u:Record<string,string>}){
 const orig=useRef<HTMLAudioElement>(null),rev=useRef<HTMLAudioElement>(null);
 const [urls,setUrls]=useState<string[]>([]),[side,setSide]=useState<Side>('reversed'),[playing,setPlaying]=useState<Side|null>(null),[pos,setPos]=useState(0),[length,setLength]=useState(0),[error,setError]=useState(''),[saved,setSaved]=useState(false);
 useEffect(()=>{const pair=[URL.createObjectURL(file),URL.createObjectURL(result.blob)];setUrls(pair);return ()=>pair.forEach(x=>URL.revokeObjectURL(x))},[file,result]);
 const audio=(s:Side)=>s==='original'?orig.current:rev.current;
 async function toggle(s:Side){const el=audio(s);if(!el)return;if(!el.paused){el.pause();return}audio(s==='original'?'reversed':'original')?.pause();setSide(s);setPos(el.currentTime);setError('');try{await el.play()}catch{setError(u.listenFail)}}
 const duration=length||0;
 return <div className="result" data-tool-result data-state="result"><h2>{u.result}</h2><div className="wave"><svg viewBox="0 0 720 72" preserveAspectRatio="none" aria-hidden="true">{result.peaks.map((v,i)=>{const a=side==='reversed'?v:result.peaks[result.peaks.length-1-i],x=(i+.5)*720/result.peaks.length,h=Math.max(.8,a*33);return <path key={i} d={`M${x} ${36-h}v${2*h}`} stroke={i/result.peaks.length<pos/(duration||1)?'#ffae72':'#a9e4ce'} strokeWidth={Math.max(1,500/result.peaks.length)}/>})}</svg><input type="range" aria-label={u.seek} aria-valuetext={clock(pos)} min={0} max={duration||1} step="0.01" value={pos} onChange={e=>{const el=audio(side),v=Number(e.target.value);if(el&&Number.isFinite(el.duration)){el.currentTime=v;setPos(v)}}}/></div><output>{clock(pos)}{u.timeSep}{clock(duration)}</output><div className="transport">{(['original','reversed'] as const).map((s,i)=><div key={s}><audio ref={s==='original'?orig:rev} src={urls[i]} preload="auto"
 onLoadedMetadata={e=>{const seconds=e.currentTarget.duration; if(s==='reversed'&&Number.isFinite(seconds))setLength(seconds)}}
 onPlay={()=>setPlaying(s)}
 onPause={()=>{if(!orig.current?.paused)setPlaying('original');else if(!rev.current?.paused)setPlaying('reversed');else setPlaying(null)}}

 onTimeUpdate={e=>{const seconds=e.currentTarget.currentTime;if(s===side)setPos(seconds)}}
/><button type="button" aria-pressed={playing===s} onClick={()=>toggle(s)}>{s==='original'?(playing===s?u.pauseOriginal:u.playOriginal):(playing===s?u.pauseReversed:u.playReversed)}</button></div>)}<a className="download" href={urls[1]} download={file.name.replace(/\.[^.]*$/,'')+'-reversed.wav'} onClick={()=>setSaved(true)}>{u.download}</a></div>{(error||saved)&&<p role="status">{error||u.saveHelp}</p>}</div>
}
