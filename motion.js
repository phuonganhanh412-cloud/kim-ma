'use strict';
const motion=(()=>{
 const hero=$('.hero'),land=$('.land'),intro=$('#opening'),pointer=$('#pointer'),express=$('.express'),rail=$('.rail'),mast=$('#mast'),main=$('main');
 const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),lerp=(a,b,k)=>a+(b-a)*k,ease=v=>v*v*(3-2*v);
 function moveAcross(chapter,d){
  if(showing){step(d);blip('slide');return}
  const group=[null,'pick','voice','fact',null,'need'][chapter];
  if(!group){if(!chapter)reel(d);else step(d);blip('slide');return}
  const opts=$$('[data-'+group+']');
  opts[(activeIndex(group)+d+opts.length)%opts.length].click()
 }
 let drag=null,ignoreClick=false,wheelX=0,lastWheel=0,handled=false;
 document.addEventListener('pointerdown',e=>{
  ignoreClick=false;
  if(!e.isPrimary||e.button||modal.open||e.target.closest('button:not(.print),a,input,#mast,#remote'))return;
  const chapter=scenes.indexOf(e.target.closest('.scene'));
  if(chapter<0)return;
  drag={x:e.clientX,y:e.clientY,chapter}
 });
 document.addEventListener('pointermove',e=>{
  if(drag&&Math.abs(e.clientX-drag.x)>17&&Math.abs(e.clientY-drag.y)<30)document.body.classList.add('dragging')
 });
 function dragEnd(){drag=null;document.body.classList.remove('dragging');pointer.classList.remove('down')}
 window.addEventListener('pointercancel',dragEnd);
 window.addEventListener('blur',dragEnd);
 window.addEventListener('pointerup',e=>{
  if(drag&&e.isPrimary){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.4){
    moveAcross(drag.chapter,dx<0?1:-1);
    ignoreClick=true;setTimeout(()=>ignoreClick=false,250)
   }
  }
  dragEnd()
 });
 window.addEventListener('click',e=>{if(ignoreClick&&e.isTrusted){e.stopImmediatePropagation();e.preventDefault();ignoreClick=false}},true);
 window.addEventListener('wheel',e=>{
  if(modal.open||e.ctrlKey||Math.abs(e.deltaX)<1.35*Math.abs(e.deltaY)||!e.deltaX)return;
  if(!e.target.closest('.scene'))return;
  e.preventDefault();
  const t=performance.now();
  if(t-lastWheel>175){handled=false;wheelX=0}
  lastWheel=t;wheelX+=e.deltaX;
  if(!handled&&Math.abs(wheelX)>48){moveAcross(current,Math.sign(wheelX));handled=true}
 },{passive:false,capture:true});
 function head(){mast.classList.toggle('scrolled',scrollY>24)}
 addEventListener('scroll',head,{passive:true});head();
 if(reduce.matches)return null;
 const smooth=window.Lenis?new window.Lenis({lerp:.093,smoothWheel:true,wheelMultiplier:1.04,prevent:n=>n===modal||n.closest?.('dialog'),autoRaf:false}):null;
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const start=!location.hash&&scrollY<2;
 if(start){
  intro.hidden=false;
  setTimeout(()=>intro.hidden=true,1630);
  const dismiss=()=>{intro.hidden=true};
  ['pointerdown','keydown','wheel'].forEach(ev=>window.addEventListener(ev,dismiss,{once:true,passive:true}));
  $$('.kicker,h1>span,h1>em,.headline p,.hero-copy .row,.hero-foot,.hotspot').forEach((el,i)=>{
   el.animate([{opacity:0,translate:'0 28px',filter:'blur(6px)'},{opacity:1,translate:'0 0px',filter:'blur(0px)'}],{delay:760+73*i,duration:870,easing:'cubic-bezier(.13,.77,.18,1)',fill:'backwards'})
  });
 }
 let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my,fx=0,fy=0,visible=false,activity=0;
 const stack=$('.stack'),paper=$('.paper'),sky=$('.horizon'),night=$('.night'),foot=$('.hero-foot'),copy=$('.hero-copy'),points=$('.points'),stars=$('.stars');
 for(let i=0;i<31;i++){
  const star=document.createElement('i');
  star.style.cssText='left:'+(49+Math.random()*50)+'%;top:'+(25+Math.random()*73)+'%;animation-delay:-'+Math.random()*6+'s';
  stars.append(star)
 }
 const canvas=$('#dust'),pen=canvas.getContext('2d');
 const glints=Array.from({length:68},()=>[Math.random(),Math.random(),Math.random(),Math.random()*8]);
 let w=0,h=0,trail=[],ew=0;
 function resize(){
  const d=Math.min(1.4,devicePixelRatio||1);w=hero.clientWidth;h=hero.clientHeight;ew=express.getBoundingClientRect().width;
  canvas.width=w*d;canvas.height=h*d;pen.setTransform(d,0,0,d,0,0);activity=performance.now()+1200
 }
 resize();window.addEventListener('resize',resize);
 if(window.ResizeObserver){const observer=new ResizeObserver(resize);observer.observe(hero);observer.observe(main)}
 function lights(t){
  pen.clearRect(0,0,w,h);pen.fillStyle='#ffdd9e';
  glints.forEach(([a,b,c,d])=>{
   const x=((a+t*(.003+.003*c))%1)*w+Math.sin(t+c*5)*9+fx*c*19;
   const y=(((b-t*(.008+c*.012))%1+1)%1)*h+fy*c*19;
   pen.globalAlpha=(.12+.45*(1+Math.cos(d+t))*.5)*c;
   pen.beginPath();pen.arc(x,y,.6+1.65*c,0,Math.PI*2);pen.fill()
  });
  trail=trail.filter(p=>t-p[2]<.63);
  for(const [x,y,at,k] of trail){
   const age=(t-at)/.63;
   pen.globalAlpha=.62*(1-age);pen.beginPath();pen.arc(x+k*age*28,y-age*35,Math.max(.01,1.68*(1-age)),0,Math.PI*2);pen.fill()
  }
 }
 function leave(){visible=false;pointer.style.opacity=0;activity=performance.now()+1450}
 document.documentElement.addEventListener('pointerleave',leave);window.addEventListener('blur',leave);
 window.addEventListener('pointermove',e=>{
  if(!fine.matches||e.pointerType==='touch')return;
  const btn=e.target.closest('a,button,input');
  if(!visible){visible=true;cx=e.clientX;cy=e.clientY}
  activity=performance.now()+1200;
  pointer.style.opacity=modal.open?0:1;pointer.classList.toggle('hover',!!btn);
  if(scrollY<h&&Math.hypot(e.clientX-mx,e.clientY-my)>3)trail.push([e.clientX,e.clientY+scrollY,performance.now()/1000,Math.random()-.5]);
  mx=e.clientX;my=e.clientY;
  const card=e.target.closest('.paper,.pill');
  if(card){
   const r=card.getBoundingClientRect();card.style.setProperty('--px',(mx-r.left)+'px');card.style.setProperty('--py',(my-r.top)+'px')
  }
 },{passive:true});
 window.addEventListener('pointerdown',()=>pointer.classList.add('down'));
 $$('.reel .round,.play,.mixer .round').forEach(b=>{
  b.addEventListener('pointermove',e=>{
   if(!fine.matches)return;
   const r=b.getBoundingClientRect();b.style.translate=(e.clientX-r.left-r.width/2)*.2+'px '+(e.clientY-r.top-r.height/2)*.2+'px'
  });b.addEventListener('pointerleave',()=>b.style.translate='0 0')
 });
 let preview;
 $$('.graph button').forEach((b,i)=>{
  b.addEventListener('pointerenter',e=>{if(fine.matches&&e.pointerType==='mouse')preview=setTimeout(()=>{if(i!==activeIndex('fact'))fact(i)},160)});
  b.addEventListener('pointerleave',()=>clearTimeout(preview))
 });

 const stops=[[6,20,33],[10,41,54],[37,31,46],[26,25,51],[9,42,45],[8,18,32]];
 const blocks=scenes.map((s,i)=>{
  const targets=[...s.querySelectorAll('.label,h2,.field-copy>p,.observations,.photos,.day,.radio,.graph,.detail,.paper,.textclip,.sources-mini,.people,.finale .row')];
  return {s,targets,i}
 });
 let lastY=-1,lastT=performance.now(),lastLight=0;
 function draw(time){
  smooth?.raf(time);
  const y=scrollY,vh=innerHeight,dt=clamp((time-lastT)*.001,.001,.12);lastT=time;
  const moving=time<activity;
  if(moving){
   const p=1-Math.exp(-dt*14),q=1-Math.exp(-dt*5.3);
   cx=lerp(cx,mx,p);cy=lerp(cy,my,p);
   fx=lerp(fx,visible?2*mx/innerWidth-1:0,q);fy=lerp(fy,visible?2*my/vh-1:0,q);
   pointer.style.transform='translate3d('+cx+'px,'+cy+'px,0) translate(-50%,-50%)';
   main.style.setProperty('--sx',(-fx*5).toFixed(2)+'px');main.style.setProperty('--sy',(5-fy*4).toFixed(2)+'px');
   main.style.setProperty('--halo',(69+fx*15).toFixed(1)+'%')
  }
  if(y<h&&time-lastLight>31){lights(time/1000);lastLight=time}
  if(moving||lastY!==y){
   const rects=scenes.map(s=>s.getBoundingClientRect());
   const mid=vh*.52;
   const centres=rects.map(r=>r.top+r.height/2);
   let idx=clamp(centres.findLastIndex(n=>n<=mid),0,4);
   const f=ease(clamp((mid-centres[idx])/(centres[idx+1]-centres[idx])));
   const rgb=stops[idx].map((c,k)=>Math.round(lerp(c,stops[idx+1][k],f)));
   main.style.setProperty('--base','rgb('+rgb.join(',')+')');
   if(y<h+95){
    const p=clamp(y/h);
    land.style.transform='translate3d('+(-fx*12)+'px,'+(p*122-fy*10)+'px,0) scale('+(1.042+p*.128)+')';
    copy.style.transform='translate3d('+(fx*5)+'px,'+(fy*3-p*58)+'px,0)';
    points.style.transform='translate3d('+(-fx*16)+'px,'+(-fy*15+p*68)+'px,0)';
    copy.style.opacity=points.style.opacity=1-ease(clamp((p-.34)/.48));
    foot.style.opacity=1-ease(clamp((p-.06)/.2));foot.style.pointerEvents=p>.23?'none':'auto';
    const train=clamp((y/h-.018)*1.23);
    express.style.transform='translate3d('+(-ew+train*(ew+w+65)-34)+'px,0,0)'
   }
   blocks.forEach(({s,i,targets})=>{
    const r=rects[i];if(!i||r.bottom<0||r.top>vh+20)return;
    const pos=clamp((r.top+r.height*.5-vh*.54)/vh,-1,1);
    if(i===1||i===4){
     const el=i===1?stack:paper;
     el.style.transform='perspective(1150px) rotateX('+(-fy*6+pos*6)+'deg) rotateY('+(fx*7-pos*11)+'deg) rotateZ('+(i===1?2.8+pos*6:pos*-2)+'deg)'
    }
    if(i===2||i===5){
     const el=i===2?sky:night;
     el.style.transform='translate3d('+(fx*-12)+'px,'+(-pos*48-fy*10)+'px,0) scale(1.17)'
    }
    if(lastY!==y||moving){
     targets.forEach((el,j)=>{
      const dir=(i+j)%2?1:-1;
      const a=ease(clamp((vh*.985-r.top-Math.min(4,j)*.027*vh)/Math.min(368,vh*.45)));
      const b=ease(clamp((vh*.28-r.bottom)/(vh*.3)));
      const dist=(1-a)-b;
      el.style.translate=Math.abs(dist)<.001?'none':(dir*dist*(innerWidth>780?74:30))+'px '+(dist*42)+'px';
      el.style.opacity=.14+.86*a*(1-b)
     })
    }
   });lastY=y
  }
  requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw);
 return smooth
})();
