export type Stage = 'reading' | 'decoding' | 'reversing' | 'encoding';
export type Reversal = { blob: Blob; peaks:number[]; duration:number };
const pause = () => new Promise<void>(resolve => setTimeout(resolve,0));
// Use the source rate from the WAV format chunk when available. Compressed inputs
// are rendered at the decoder's rate, with both length and channels preserved.
function waveRate(bytes:ArrayBuffer) {
  const d=new DataView(bytes); if(d.byteLength<44 || d.getUint32(0)!==0x52494646 || d.getUint32(8)!==0x57415645)return undefined;
  for(let p=12;p+24<=d.byteLength;){const size=d.getUint32(p+4,true); if(d.getUint32(p)===0x666d7420){const rate=d.getUint32(p+12,true);return rate>=8000 && rate<=96000?rate:undefined;}p+=8+size+(size%2);}
}
export async function reverseFile(file:File,signal:AbortSignal,report:(s:Stage,f?:number)=>void):Promise<Reversal>{
  report('reading'); const bytes=await file.arrayBuffer(); signal.throwIfAborted();report('decoding');
  const context=new OfflineAudioContext(1,1,waveRate(bytes)??44100);
  const audio=await context.decodeAudioData(bytes);signal.throwIfAborted();
  const n=audio.numberOfChannels, length=audio.length, frames=Array.from({length:n},(_,c)=>audio.getChannelData(c));
  if(!length||length*n*2>0xffffffff-36)throw Error('size');
  const peaks=new Array<number>(200).fill(0), stride=131072;
  for(let a=0;a<Math.floor(length/2);a+=stride){ const end=Math.min(a+stride,Math.floor(length/2)); for(const channel of frames)for(let i=a;i<end;i++){const j=length-1-i,temp=channel[i];channel[i]=channel[j];channel[j]=temp;} report('reversing',end/Math.floor(length/2));await pause();signal.throwIfAborted(); }
  const header=new ArrayBuffer(44),v=new DataView(header); for(const [p,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']] as const)for(let i=0;i<s.length;i++)v.setUint8(p+i,s.charCodeAt(i));
  v.setUint32(4,36+length*n*2,true);v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,n,true);v.setUint32(24,audio.sampleRate,true);v.setUint32(28,audio.sampleRate*n*2,true);v.setUint16(32,n*2,true);v.setUint16(34,16,true);v.setUint32(40,length*n*2,true);
  const parts:BlobPart[]=[header]; for(let a=0;a<length;a+=stride){const end=Math.min(a+stride,length),chunk=new DataView(new ArrayBuffer((end-a)*n*2));let p=0;for(let i=a;i<end;i++){const b=Math.floor(i*peaks.length/length);for(const channel of frames){const s=Math.max(-1,Math.min(1,channel[i]));peaks[b]=Math.max(peaks[b],Math.abs(s));chunk.setInt16(p,Math.round(s*(s<0?32768:32767)),true);p+=2;}}parts.push(chunk.buffer);report('encoding',end/length); await pause();signal.throwIfAborted();}
  return {blob:new Blob(parts,{type:'audio/wav'}),peaks,duration:audio.duration};
}
