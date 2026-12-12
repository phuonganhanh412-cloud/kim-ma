'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={
 back:'M15 5l-7 7 7 7',forward:'M9 5l7 7-7 7',
 muted:'M11 4 5.8 8H3v8h2.8l5.2 4ZM16 10l5 5m-5 0 5-5',
 loud:'M10 4 5.5 8H2v8h3.5l4.5 4ZM14 8q4 4 0 8M17 5q7 7 0 14',
 screen:'M2 4h20M4 4v12h16V4m-8 12v3m-4 2 4-2 4 2',
 menu:'M3 6h18M3 12h18M3 18h18',
 close:'M5 5l14 14M5 19 19 5',plus:'M5 12h14M12 5v14',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16.5 7.5l-3 6-6 3 3-6Z',
 wave:'M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4',
 store:'M3 10v10h18V10M4 3h16l2 6c0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0ZM9 20v-5h6v5',
 city:'M2 21h20M4 21V3h9v18m0-13h7v13M8 7h1m-1 4h1m-1 4h1m7-3h1m-1 4h1',
 helmet:'M2 16h20v3H2ZM4 16v-2q0-6 6-7m10 9v-2q0-6-6-7m-4 5V5h4v7',
 zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
 sun:'M17 12A5 5 0 1 1 7 12a5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 sunrise:'M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0m-6-9V2m-3 3 3-3 3 3M3 10l1 1m17-1-1 1',
 sunset:'M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0m-6-9V2M9 5l3 3 3-3M3 10l1 1m17-1-1 1',
 moon:'M21 13A9 9 0 1 1 11 3q-1 11 10 10Z',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 again:'M4 10a8.5 8.5 0 1 1 1 7m-2-13v7h7',
 play:'M6 4v16l13-8Z',pause:'M6 5h3v14H6Zm9 0h3v14h-3Z',
 prev:'M6 5v14m12-14L8 12l10 7Z',next:'M18 5v14M6 5l10 7-10 7Z'
};
function icon(name){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path '+(['play','pause','prev','next'].includes(name)?'fill="currentColor" ':'')+'d="'+icons[name]+'"/></svg>'}
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const scenes=$$('.scene'),links=$$('nav a'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const viPhotos=[
 ['loi-di','Lối đi sau rào tôn','16:00','Tấm tôn kéo dài trước dãy nhà. Bác bảo vệ kể có chỗ xe không còn đủ khoảng trống để quay đầu.'],
 ['cong-truong','Phía trong công trường','15:35','Máy móc sau lớp lưới thép. Khi đứng gần, nhóm nghe cả tiếng khoan, tiếng đục và tiếng xe chở vật liệu.'],
 ['metropolis','Đối diện Metropolis','18:09','Dòng xe trên đường Kim Mã khi phố lên đèn. Một cư dân kể giờ tan tầm là lúc chị cảm thấy bụi nhiều nhất.']
];
const viVoices=[
 ['sua-xe','Dịch vụ thì phải có người đi qua đi lại chứ.','Anh sửa xe sát công trường','Anh kể có hôm phải đóng cửa từ 7 đến 10 giờ sáng để tránh bụi. Khi rào chắn lối, khách đi ngang cũng ít ghé hơn.',3],
 ['bao-ve','Ít ra vào trong nhà phải có dắt được xe, quay xe cho vào trong nhà.','Bác bảo vệ bên rào chắn','Cả xe lẫn người đi bộ đều khó qua. Điều bác mong nhất là có lại khoảng trống trước cửa để dắt xe vào nhà.',10],
 ['tan-tam','Chị thấy lúc đấy là bụi rất là nhiều.','Cư dân sống ở đây gần 5 năm','Giờ tan tầm trùng với lúc công trường vừa xong việc. Chị muốn biết chất lượng không khí ở nhà và trên đường về.',16],
 ['lao-dong','Thấy bình thường chứ.','Người làm việc ở đây 4–5 năm','Theo anh, xe vật liệu thường vào muộn, khoảng 21–22 giờ. Anh ít thấy không khí ban ngày thay đổi và không theo dõi chỉ số không khí.',7]
];
const viFacts=[
 ['Mỗi nhà một cách xoay xở','Có người đợi đến khi thấy bụi mới đeo khẩu trang hoặc đóng cửa. Một gia đình ở chung cư còn dùng máy lọc không khí.'],
 ['Lối vào cũng là kế sinh nhai','Người sửa xe nói lượng khách ghé giảm. Bác bảo vệ kể có đoạn lối đi hẹp đến mức khó dắt xe vào nhà.'],
 ['Nỗi lo về hô hấp','Hai lượt trò chuyện nhắc đến vấn đề hô hấp trong gia đình hoặc khu phố. Lời kể chưa đủ để xác định nguyên nhân.'],
 ['Một người muốn biết chỉ số','Khi nhóm hỏi về thông báo, một cư dân muốn biết chất lượng không khí tại nơi ở và dọc đường đi. Người khác quan tâm hơn đến thời điểm tháo rào.']
];
const viNeeds=['Biết giờ nào có thể nhiều bụi hoặc ồn để sắp xếp sinh hoạt trong nhà.','Biết đoạn đường nào sắp bị chặn hoặc dễ ùn tắc để chọn tuyến đi trước khi ra khỏi nhà.','Biết lịch thay đổi rào chắn và lối vào để báo cho khách, hẹn giờ giao hàng.'];
locale.vi={photos:viPhotos,voices:viVoices,facts:viFacts,needs:viNeeds};
let {photos,voices,facts,needs}=locale[lang];
const staticStrings=[];
const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walk.nextNode()){
 const node=walk.currentNode,raw=node.data,vi=raw.trim();
 if(translations[vi])staticStrings.push(()=>{node.data=raw.replace(vi,tr(vi))})
}
$$('[aria-label],[title],[alt]').forEach(node=>{
 for(const attr of ['aria-label','title','alt']){
  const vi=node.getAttribute(attr);
  if(vi&&translations[vi])staticStrings.push(()=>node.setAttribute(attr,tr(vi)))
 }
});
let current=0,showing=false,voiceIndex=2;
const modal=$('#modal');
function fresh(el){if(!reduce.matches)el.animate([{opacity:.15,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'ease-out'})}
function activate(selector,idx){$$(selector).forEach((b,i)=>{b.classList.toggle('active',idx===i);b.setAttribute('aria-pressed',idx===i)})}
function buttons(kind,fn){$$('[data-'+kind+']').forEach(btn=>btn.addEventListener('click',()=>fn(+btn.dataset[kind])))}
function say(s){const el=$('#toast');clearTimeout(el.timer);el.textContent=tr(s);el.classList.add('on');el.timer=setTimeout(()=>el.classList.remove('on'),2400)}
function popup(html){$('.dialogbody').innerHTML=html;modal.showModal();modal.scrollTop=0}
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
buttons('photo',i=>{
 const [key,title,t,desc]=photos[i];
 popup('<img src="media/'+key+'.webp" alt="'+title+'"><h2 id="modalTitle">'+title+'</h2><p>'+desc+'</p><small>'+tr('Ảnh thực địa T2.01')+' &nbsp; / &nbsp; '+t+', 12.12.2026</small>');
});
buttons('pick',i=>{
 const [key,title,t]=photos[i];activate('[data-pick]',i);
 $$('[data-pick]').forEach((b,j)=>b.nextElementSibling.hidden=i!==j);
 $('#fieldPhoto').src='media/'+key+'.webp';$('#fieldPhoto').alt=title;
 $('.print').dataset.photo=i;$('#caption').textContent=title;$('.print time').textContent=t;
 if(!reduce.matches)$('#fieldPhoto').animate([{transform:'translateX(6%) scale(1.07)',opacity:.2},{transform:'none',opacity:1}],{duration:540,easing:'ease-out'});
});
$('#hypotheses').onclick=()=>popup(lang==='en'?locale.en.hypotheses:'<h2 id="modalTitle">Ba giả thuyết ban đầu</h2><h3>H1 · Bụi làm giảm chất lượng sống</h3><p><strong>Đúng một phần.</strong> Nhóm thấy mành che và bụi bám trong nhà. Một người làm việc gần đó lại thấy không khí bình thường. Nhóm chưa đo bụi tại từng nhà.</p><h3>H2 · Sinh hoạt và buôn bán bị gián đoạn</h3><p><strong>Có bằng chứng.</strong> Người dân kể phải đi vòng, đóng cửa và mất khách. Rào chắn, ùn tắc và tiếng ồn cùng góp phần gây khó khăn. Nhóm chưa tách được phần thiệt hại do bụi.</p><h3>H3 · Mỗi người chịu ảnh hưởng khác nhau</h3><p><strong>Phù hợp với lời kể.</strong> Người bán hàng cần lối cho khách ghé. Người đi làm muốn tránh tắc đường. Cư dân muốn biết lúc nào cần tránh bụi.</p>');
$('#sources').onclick=()=>popup(lang==='en'?locale.en.sources+$$('.paper a').map(a=>a.outerHTML).join('<br>')+locale.en.study:'<h2 id="modalTitle">Nguồn tư liệu</h2><h3>YDCC 2026 · Air-Chitects Lab</h3><p>Nhóm T2.01, Track 3 · Hành động kiểm soát nguồn ô nhiễm. Phiếu Field Insight Card ngày 12/12/2026 tổng hợp 12/12 nhật ký thực địa, hai khu vực, hai khung giờ và 5 lượt trò chuyện.</p><p>Ảnh bối cảnh và trích đoạn ghi âm do nhóm thu thập với sự đồng ý của người tham gia. Các cảnh phố dùng làm phông nền là hình minh họa tạo bằng AI. Nhạc nền được tổng hợp trên trình duyệt.</p><h3>Phạm vi dữ liệu</h3><p>Nhóm ghi nhận trải nghiệm tại chỗ. Các mốc thời gian trong lời kể không phải lịch thi công chính thức. Các nguồn dưới đây giúp đối chiếu việc tiếp cận cửa hàng và thu hẹp rào chắn.</p>'+$$('.paper a').map(a=>a.outerHTML).join('<br>')+'<h3>Không khí và nguồn bụi</h3><p>Nghiên cứu tại Hà Nội cung cấp bối cảnh về các nguồn bụi, chưa tách riêng phần đóng góp của công trường Kim Mã trong ngày khảo sát.</p><a href="https://doi.org/10.4209/aaqr.210056" target="_blank" rel="noopener">Hien và cộng sự, 2021 · Nguồn bụi tại Hà Nội</a>');
function fact(i){activate('[data-fact]',i);$('.detail .big').textContent=(4-i)+'/5';$('.detail h3').textContent=facts[i][0];$('.detail p').textContent=facts[i][1];fresh($('.detail'))}
$$('[data-fact]').forEach((b,i)=>{
 const row=document.createElement('i');row.setAttribute('aria-hidden','true');
 for(let j=0;j<5;j++)row.innerHTML+='<svg class="'+(j<4-i?'filled':'')+'" style="--lag:'+(j*.1+.2)+'s" viewBox="0 0 20 30"><circle cx="10" cy="5" r="4.6"/><path d="M2 25V16Q2 11 7 11H13Q18 11 18 16V25H15V18H14V30H6V18H5V25Z"/></svg>';
 b.append(row);
});
buttons('fact',fact);fact(0);
function need(i){activate('[data-need]',i);$('#need').textContent=needs[i];fresh($('#need'))}
buttons('need',need);need(0);
const audio=$('#audio'),wave=$('.waveform'),seek=$('.seek'),sound=$('#sound');
let playingBtn=null,ctx,bus,ambience=false,melody,beat=0;
const sec=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0');
function tone(freq,duration,vol,time=0){
 if(!ctx||!ambience||document.hidden)return;
 const t=ctx.currentTime+time,g=ctx.createGain(),o=ctx.createOscillator();
 o.type='sine';o.frequency.value=freq;o.connect(g).connect(bus);
 g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(vol,t+.035);g.gain.exponentialRampToValueAtTime(.00001,t+duration);
 o.start(t);o.stop(t+duration+.06)
}
function chime(n){if(!ambience||playingBtn)return;const f=[440,523.25,659.25,783.99,587.33,880][n%6];tone(f,.45,.04);tone(f*1.5,.6,.021,.065)}
function phrase(){
 const bass=[146.83,110,98,130.81][Math.floor(beat/8)%4],tune=[2,3,4,5,6,4,5,3,2,4,5,3,6,5,4,3];
 if(beat%4===0){tone(bass,5,.057);tone(bass*1.5,4.8,.026)}
 if(beat%3!==1){tone(bass*tune[beat%16],2.8,.029);tone(bass*tune[beat%16]*2,.85,.007)}
 beat++
}
function mix(){if(bus)bus.gain.setTargetAtTime(ambience?(playingBtn&&!audio.paused ? .075 : .74):.00001,ctx.currentTime,.095)}
let fxOn=true,clickCount=0;
try{fxOn=localStorage.getItem('km-click')!=='off'}catch{}
function audioReady(){
 const Engine=window.AudioContext||window.webkitAudioContext;
 if(!Engine)return false;
 if(!ctx){ctx=new Engine();bus=ctx.createGain();bus.gain.value=.00001;bus.connect(ctx.destination)}
 if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 return true
}
function blip(mode='tap'){
 if(!fxOn||document.hidden||!audioReady())return;
 const t=ctx.currentTime;
 const f=mode==='slide'?554:mode==='toggle'?740:[622,698,830,698,784][clickCount++%5];
 for(const [start,end,a,len,lag] of [[f*.71,f,.112,.115,0],[f*1.5,f*1.51,.04,.165,.028],[215,112,.05,.056,0]]){
  const at=t+lag,g=ctx.createGain(),osc=ctx.createOscillator();
  osc.frequency.setValueAtTime(start,at);osc.frequency.exponentialRampToValueAtTime(end,at+.037);
  g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(a,at+.004);g.gain.exponentialRampToValueAtTime(.0001,at+len);
  osc.connect(g).connect(ctx.destination);osc.start(at);osc.stop(at+len+.012)
 }
}
function mixers(){
 $('#fx').setAttribute('aria-checked',fxOn);$('#music').setAttribute('aria-checked',ambience);
 sound.innerHTML=icon(ambience?'wave':fxOn?'loud':'muted');sound.classList.toggle('musicOn',ambience)
}
function modes(on){$('#modes').hidden=!on;sound.setAttribute('aria-expanded',on)}
sound.onclick=()=>{menuOpen(false);modes($('#modes').hidden)};
$('#fx').onclick=()=>{fxOn=!fxOn;try{localStorage.setItem('km-click',fxOn?'on':'off')}catch{}mixers();if(fxOn)blip('toggle')};
$('#music').onclick=()=>{
 if(!audioReady()){say('Trình duyệt chưa hỗ trợ nhạc nền.');return}
 ambience=!ambience;mix();clearInterval(melody);
 if(ambience){chime(1);phrase();melody=setInterval(phrase,720)}mixers()
};
mixers();
document.addEventListener('click',e=>{
 const btn=e.target.closest('button,a');
 if(!e.target.closest('.mixer'))modes(false);
 if(btn&&!btn.disabled&&btn.id!=='fx')blip(btn.matches('[data-slide],#before,#after')?'slide':btn.matches('[data-lang]')?'toggle':'tap')
},true);
function progressAudio(){
 const main=playingBtn===$('.play'),len=main&&Number.isFinite(audio.duration)?audio.duration:voices[voiceIndex][4],t=main?audio.currentTime:0;
 const ratio=Math.min(1,t/len);seek.value=ratio*1000;
 $('.audioline output').textContent=sec(t)+' / '+sec(Math.round(len));
 [...wave.children].forEach((b,i)=>b.classList.toggle('past',i<wave.children.length*ratio));
}
function paintAudio(){
 $$('.clip').forEach(b=>{
  const playing=b===playingBtn&&!audio.paused;
  b.classList.toggle('playing',playing);
  b.innerHTML=icon(playing?'pause':b=== $('.play')?'play':'wave')+(b.dataset.label?'<span>'+(playing?tr('Tạm dừng'):tr(b.dataset.label))+'</span>':'');
  b.setAttribute('aria-label',playing?tr('Tạm dừng'):tr(b.dataset.label)||tr('Phát đoạn phỏng vấn'))
 });
 wave.classList.toggle('moving',playingBtn===$('.play')&&!audio.paused);
 mix();progressAudio()
}
function stopClip(){audio.pause();playingBtn=null;paintAudio()}
function playClip(b,at){
 if(b!==playingBtn){
  audio.pause();playingBtn=b;audio.src='media/'+b.dataset.track+'.mp3'
 }else if(!audio.paused&&at===undefined){audio.pause();return}
 if(at!==undefined)audio.currentTime=at;
 audio.play().catch(e=>{if(e.name!=='AbortError'){stopClip();say('Không phát được đoạn ghi âm. Hãy thử mở bằng Chrome.')}})
}
audio.onplay=audio.onpause=paintAudio;audio.onended=stopClip;audio.ontimeupdate=progressAudio;
$$('.clip').forEach(b=>b.onclick=()=>playClip(b));
seek.oninput=()=>{const t=Number(seek.value)/1000*voices[voiceIndex][4];if(playingBtn!==$('.play'))playClip($('.play'),t);else{audio.currentTime=t;progressAudio()}};
function voice(i,change=true){
 if(change)stopClip();voiceIndex=i;activate('[data-voice]',i);
 const [track,quote,who,desc]=voices[i];
 $('.voices').dataset.time=i;$('.play').dataset.track=track;
 $('blockquote').textContent='“'+quote+'”';$('#quote h3').textContent=who;$('#quote p').textContent=desc;fresh($('#quote'));
 wave.innerHTML='';
 for(let j=0;j<72;j++){const bar=document.createElement('span');bar.style.height=(12+Math.abs(Math.cos((i+4)*j*.74))*75*(.58+.42*Math.sin(j*.42+i)))+'%';bar.style.setProperty('--lag',-(j*.136%1)+'s');wave.appendChild(bar)}
 progressAudio()
}
buttons('voice',voice);voice(2);
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopClip();ctx?.suspend()}else if(ambience)ctx?.resume()});
let remaining=300,running=false,endAt=0,tickId,hadFull=false,fullSince=0;
const remote=$('#remote'),clock=$('#clock'),present=$('#present');
function tick(){
 if(running)remaining=Math.max(0,Math.ceil((endAt-Date.now())/1000));
 clock.querySelector('time').textContent=sec(remaining);
 clock.classList.toggle('over',!remaining);
 if(!remaining&&running){setClock(false);say('Đã hết 5 phút');chime(2)}
}
function setClock(play){
 running=play;clearInterval(tickId);
 if(play){if(!remaining)remaining=300;endAt=Date.now()+remaining*1000;tickId=setInterval(tick,250)}
 clock.querySelector('svg').outerHTML=icon(play?'pause':'play');clock.title=tr(play?'Tạm dừng đồng hồ':'Chạy đồng hồ');clock.setAttribute('aria-label',clock.title);tick()
}
clock.onclick=()=>setClock(!running);$('#restart').onclick=()=>{remaining=300;setClock(true)};
function navState(){
 links.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 $('#prev').disabled=current===0;$('#next').disabled=current===scenes.length-1;$('#counter').textContent=(current+1)+' / '+scenes.length;
}
let frame=0,jumpTimer,goal=null;
function check(){
 frame=0;
 const max=document.documentElement.scrollHeight-innerHeight;
 $('#mast').style.setProperty('--progress',Math.max(0,Math.min(1,scrollY/max)));
 let j=0;
 scenes.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<=innerHeight*.48)j=i;if(r.top<innerHeight*.93&&r.bottom>0)s.classList.add('shown')});
 if(max-scrollY<3)j=scenes.length-1;
 if(j!==current){if(playingBtn&&!scenes[j].contains(playingBtn))stopClip();current=j;navState();if(goal===j||goal===null)chime(j)}
}
function scrolled(){if(!frame)frame=requestAnimationFrame(check)}
function go(n,instant=false){
 menuOpen(false);n=Math.max(0,Math.min(n,scenes.length-1));goal=n;clearTimeout(jumpTimer);
 if(typeof motion!=='undefined'&&motion){
  motion.resize();
  motion.scrollTo(scenes[n].getBoundingClientRect().top+scrollY-$('#mast').offsetHeight,{immediate:instant||reduce.matches,duration:showing?.61:Math.min(1.32,.9+.09*Math.abs(n-current)),easing:v=>v<.5?4*v**3:1-(-2*v+2)**3/2});
 }else scenes[n].scrollIntoView({behavior:instant||reduce.matches?'instant':'smooth',block:'start'});
 jumpTimer=setTimeout(()=>goal=null,780)
}
function step(d){go((goal??current)+d)}
function menuOpen(open){$('#nav').classList.toggle('open',open);$('#menu').innerHTML=icon(open?'close':'menu');$('#menu').setAttribute('aria-expanded',open);$('#menu').setAttribute('aria-label',tr(open?'Đóng mục lục':'Mở mục lục'))}
$('#menu').onclick=()=>menuOpen(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#mast'))menuOpen(false)});
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();go(scenes.indexOf($(a.hash)))});
function show(on){
 if(showing===on)return;
 showing=on;const page=current;
 document.body.classList.toggle('showtime',showing);remote.hidden=!showing;present.innerHTML=icon(showing?'close':'screen')+'<span>'+tr(showing?'Kết thúc':'Trình chiếu')+'</span>';
 if(showing){
  remaining=300;setClock(true);say('Dùng phím ← → để chuyển chương. Nhấn Esc để thoát.');
  if(document.fullscreenEnabled&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().then(()=>{if(showing&&document.fullscreenElement){hadFull=true;fullSince=performance.now();go(page,true)}}).catch(()=>{});
 }else{
  setClock(false);stopClip();hadFull=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 }
 go(page,true);navState()
}
document.addEventListener('fullscreenchange',()=>{if(hadFull&&!document.fullscreenElement){hadFull=false;const n=current;if(performance.now()-fullSince>1600)show(false);requestAnimationFrame(()=>go(n,true))}});
present.onclick=()=>show(!showing);$('#leave').onclick=()=>show(false);$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'){if(!$('#modes').hidden){modes(false);return}menuOpen(false);if(showing)show(false);return}
 if(e.target.tagName==='INPUT')return;
 if(['ArrowRight','ArrowLeft','PageDown','PageUp','Home','End'].includes(e.key)||showing&&['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault();
  if(!showing&&current===0&&['ArrowLeft','ArrowRight'].includes(e.key)){reel(e.key==='ArrowRight'?1:-1);blip('slide');return}
  blip('slide');
  if(e.key==='Home'||e.key==='End')go(e.key==='Home'?0:5);else step(['ArrowRight','ArrowDown','PageDown'].includes(e.key)?1:-1)
 }
});
window.addEventListener('scroll',scrolled,{passive:true});window.addEventListener('resize',scrolled);
document.body.classList.add('motion');navState();check();

let slide=0;
const lenses=$$('.lens');
function heroWords(){
 const [l1,l2,copy,recording]=slides[lang][slide];
 $('h1>span').textContent=l1;$('h1>em').textContent=l2;$('.headline>p').textContent=copy;
 $('.hero .clip').dataset.track=recording;$('#slide-count').textContent='0'+(slide+1);
 $('.hero').dataset.shot=slide;activate('[data-slide]',slide)
}
function reel(delta){
 const next=(slide+delta+3)%3;
 if(next===slide)return;
 const old=lenses[slide],now=lenses[next],dir=delta>0?1:-1;
 if(playingBtn===$('.hero .clip'))stopClip();
 lenses.forEach(el=>{el.getAnimations().forEach(a=>a.cancel());el.classList.remove('current')});
 now.classList.add('current');slide=next;heroWords();
 if(reduce.matches)return;
 const ease={duration:940,easing:'cubic-bezier(.21,.76,.12,1)'};
 old.animate([{opacity:1,transform:'translateX(0)'},{opacity:.5,transform:'translateX('+(-dir*30)+'%)'}],ease);
 now.animate([{clipPath:'inset(0 '+(dir>0?'0 0 100%':'100% 0 0')+')',transform:'translateX('+(dir*14)+'%) scale(1.07)'},{clipPath:'inset(0 0 0 0)',transform:'none'}],ease);
 $$('.headline h1>*,.headline p').forEach((el,i)=>{
  el.animate([{transform:'translate3d('+(dir*86)+'px,0,0)',opacity:0,filter:'blur(6px)'},{transform:'none',opacity:1,filter:'blur(0px)'}],{...ease,duration:725,delay:65*i,fill:'backwards'})
 })
}
$('#before').onclick=()=>reel(-1);$('#after').onclick=()=>reel(1);
buttons('slide',n=>reel(n-slide));
const activeIndex=group=>$$('[data-'+group+']').findIndex(b=>b.classList.contains('active'));
function language(newLang,first=false){
 const selected=current;
 lang=newLang;document.documentElement.lang=lang;
 try{localStorage.setItem('km-language',lang)}catch{}
 document.title=tr('Sau hàng rào Kim Mã · T2.01 | YDCC 2026');
 staticStrings.forEach(fn=>fn());activate('[data-lang]',lang==='vi'?0:1);
 ({photos,voices,facts,needs}=locale[lang]);
 const p=photos[activeIndex('pick')];$('#fieldPhoto').alt=p[1];$('#caption').textContent=p[1];
 heroWords();voice(voiceIndex,false);fact(activeIndex('fact'));need(activeIndex('need'));paintAudio();
 present.innerHTML=icon(showing?'close':'screen')+'<span>'+tr(showing?'Kết thúc':'Trình chiếu')+'</span>';
 clock.title=tr(running||remaining===300?'Tạm dừng đồng hồ':'Chạy đồng hồ');clock.setAttribute('aria-label',clock.title);
 $('.ribbon').innerHTML=('<span>'+['Ga Kim Mã','S9','Nhổn – Ga Hà Nội','YDCC 2026','T2.01','Ghi chép thực địa'].map(s=>tr(s)+'<b></b>').join('').repeat(2)+'</span>').repeat(2);
 if(!first){
  menuOpen(false);fresh(scenes[current].querySelector('.headline,.wrap'));
  requestAnimationFrame(()=>go(selected,true))
 }
}
$$('[data-lang]').forEach(b=>b.onclick=()=>{if(lang!==b.dataset.lang)language(b.dataset.lang)});
language(lang,true);
