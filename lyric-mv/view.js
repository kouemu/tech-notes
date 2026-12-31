const scene=document.querySelector('#stage'),seek=document.querySelector('#seek'),mode=document.querySelector('#mode'),play=document.querySelector('#play');
let raf=0;
function render(){
 const t=Number(seek.value)/1000;
 const eased=t*t*(3-2*t);
 const w=scene.clientWidth;
 scene.style.perspective=w+'px';
 for(const element of scene.children){
  const z=Number(element.dataset.depth)*w;
  const flat=mode.value==='flat';
  const dolly=mode.value==='dolly';
  const zoom=mode.value==='zoom';
  const x=(dolly||zoom)?0:(.5-eased)*.28*w;
  const scale=(1-z/w)*(zoom?1+.25*eased:1);
  element.style.transform=flat?'translateX('+x+'px)':'translate3d('+x+'px,0,'+(z+(dolly ? 0.2*w*eased:0))+'px) scale('+scale+')'
 }
 document.querySelector('#phase').textContent=(t*2).toFixed(2)+' 拍';
}
function stop(){cancelAnimationFrame(raf);raf=0;play.textContent='再生'}
seek.oninput=()=>{stop();render()};mode.onchange=render;
play.onclick=()=>{if(raf){stop();return}
 if(+seek.value===1000)seek.value=0;
 const start=performance.now()-Number(seek.value);
 play.textContent='停止';
 function frame(now){seek.value=Math.min(1000,Math.max(0,now-start));render();if(+seek.value>=1000)stop();else raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame)};
window.addEventListener('resize',render);render();