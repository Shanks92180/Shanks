'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
const flavours=[{id:'acid',name:'ACID',taste:'LIME / CITRUS',color:'#bfff38',copy:'Sharp citrus. A bright, electric expression.'},{id:'haze',name:'HAZE',taste:'RASPBERRY',color:'#ff518e',copy:'A vivid raspberry frequency.'},{id:'freeze',name:'FREEZE',taste:'ICED BLUEBERRY',color:'#56c8ff',copy:'A cool blueberry-inspired expression.'}];
export function Motion(){useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{const ctx=gsap.context(()=>{gsap.from('.hero-copy',{y:24,duration:.85,ease:'power3.out'});gsap.to('.macro-visual img',{yPercent:12,scale:1.13,scrollTrigger:{trigger:'.macro',start:'top bottom',end:'bottom top',scrub:true}});gsap.utils.toArray<HTMLElement>('.editorial,.collection-intro,.manifesto .head,.final .display').forEach(el=>gsap.from(el,{y:32,opacity:.65,duration:.7,scrollTrigger:{trigger:el,start:'top 88%',once:true}}));});let lenis:Lenis|undefined;const tick=(t:number)=>lenis?.raf(t*1000);if(matchMedia('(pointer:fine)').matches){lenis=new Lenis({anchors:true,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);}return()=>{gsap.ticker.remove(tick);lenis?.destroy();ctx.revert();};});return()=>mm.revert();},[]);return null;}
export function HeroCan(){
 const host=useRef<HTMLDivElement>(null);const [ready,setReady]=useState(false);
 useEffect(()=>{
  const el=host.current;if(!el)return;const target:HTMLDivElement=el;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let dispose=()=>{};let generation=0;let cancelled=false;
  async function setup(){
   const token=++generation;dispose();setReady(false);
   if(media.matches)return;
   try{
    const {mountScene}=await import('./scene');if(cancelled||token!==generation)return;
    const cleanup=await mountScene(target,()=>{if(!cancelled&&token===generation)setReady(true)},()=>{if(!cancelled&&token===generation)setReady(false)});
    if(cancelled||token!==generation)cleanup();else dispose=cleanup;
   }catch{if(!cancelled&&token===generation)setReady(false);}
  }
  media.addEventListener('change',setup);void setup();
  return()=>{cancelled=true;generation++;dispose();media.removeEventListener('change',setup);};
 },[]);
 return <><img className="hero-can" src="/assets/can-acid.webp" alt="Aftervolt Acid lime energy drink can" style={{opacity:ready?0:1}} fetchPriority="high"/><div ref={host} className="hero-scene" aria-hidden="true" style={{opacity:ready?1:0}}/></>
}
export function FlavourPicker(){const [selected,setSelected]=useState(0);const f=flavours[selected];return <><div className="flavors">{flavours.map((item,i)=><button type="button" className="flavor" key={item.id} style={{'--c':item.color} as CSSProperties} aria-pressed={i===selected} onClick={()=>setSelected(i)}><span className="number"><span>0{i+1} / {item.name}</span><span>{i===selected?'●':'↗'}</span></span><img className="product" loading="lazy" src={`/assets/can-${item.id}.webp`} alt={`${item.name} can`}/><span><span className="flavor-name">{item.name}.</span><span className="flavor-taste">{item.taste}</span></span></button>)}</div><div className="frequency-detail" style={{'--c':f.color} as CSSProperties} aria-live="polite"><span className="small">SELECTED FREQUENCY / 0{selected+1}</span><strong>{f.name}.</strong><p>{f.copy}</p></div></>}
