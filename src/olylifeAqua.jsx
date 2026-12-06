import React, { useEffect, useRef } from "react";

// 2027 launch reel (Aqua Splash × Galaxy G1-MAX). The reel's own text is Hungarian, so it is shown on the Hungarian page only.
export const AQUA_REEL={src:"/media/olylife/olylife-galaxy-aqua-2027.mp4",poster:"/media/olylife/olylife-galaxy-aqua-2027-poster.jpg"};
export function OlyAquaReel({withLink=true}){
 const ref=useRef(null);
 // muted must be set on the element itself for mobile autoplay; start it explicitly after mount
 useEffect(()=>{const v=ref.current;if(!v)return;v.muted=true;const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{});},[]);
 return <section className="olyAqua" aria-labelledby="olyAquaTitle">
  <figure className="olyAquaVideo"><video ref={ref} controls autoPlay muted loop playsInline preload="metadata" poster={AQUA_REEL.poster} aria-label="Videó: OlyLife Galaxy G1-MAX – Aqua Splash, 2027"><source src={AQUA_REEL.src} type="video/mp4"/></video><figcaption>A hang bekapcsolásához koppints a hangszóró ikonra.</figcaption></figure>
  <div className="olyAquaText"><p className="olyAquaKicker">2027 SZÍNE · AQUA SPLASH</p><h2 id="olyAquaTitle">Galaxy G1-MAX</h2><p className="olyAquaSub">2027 újdonsága · szemmasszírozó</p><p>Melegítés és hűtés, légpárnás és vibrációs masszázs, 7,8 Hz-es PEMF, valamint esti, reggeli és meditációs programok egyetlen eszközben.</p><p className="olyAquaDate">Rendelhető 2027. január 1-től.</p>{withLink&&<a className="olyAquaBtn" href="#olylife/galaxy-g1-max">Részletek és ár</a>}</div>
 </section>;
}
