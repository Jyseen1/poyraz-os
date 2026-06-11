(function(){
var soundOn=true;
function clk(){try{var d=new Date();var t=new Intl.DateTimeFormat('tr-TR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'}).format(d);document.getElementById('clk').textContent=t;var wt=document.getElementById('wt');if(wt)wt.textContent=t;var wd=document.getElementById('wd');if(wd)wd.textContent=new Intl.DateTimeFormat('tr-TR',{weekday:'long',day:'numeric',month:'long',timeZone:'Europe/Istanbul'}).format(d);}catch(e){}}clk();setInterval(clk,1000);
var bootTime=Date.now();

/* audio */
var AC=null;function audio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}}
function blip(f,d,ty){if(!soundOn||!AC)return;try{var o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.value=f;g.gain.value=0.035;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+(d||0.08));o.stop(AC.currentTime+(d||0.08));}catch(e){}}
function chime(){[523,659,784,1046].forEach(function(f,i){setTimeout(function(){blip(f,0.18,'sine')},i*90)});}
addEventListener('pointerdown',function on(){audio();removeEventListener('pointerdown',on)});
document.getElementById('sndbtn').addEventListener('click',function(){soundOn=!soundOn;this.textContent='♪ '+(soundOn?'ON':'OFF');if(soundOn)blip(880,0.06);});

var PROJ={
 discord:["Imperium Romanum","AI entegreli Discord felsefe botu","<b style=\"color:var(--ink)\">Imperium Romanum</b> — Academia Romana için kurduğum <b style=\"color:var(--acc)\">yapay zekâ entegreli</b> felsefe &amp; topluluk botu. 21 filozof karakteri LLM ile canlanır; vatandaşların iddialarını sorgular, itiraz eder, konsey kurar (BAMP araştırma yönetimi). Otomatik haftalık <i>Roma Gazetesi</i>, anket, kanal özeti, moderasyon ve tek panelden yönetim. Bilgi vermez — daha keskin düşündürür.<br><br>Aynı altyapıyla markana özel <b style=\"color:var(--ink)\">AI entegreli Discord botları</b> kurarım — sohbet, içerik üretimi, otomatik yanıt ve API bağlantılarıyla.",["discord.js","AI / LLM entegrasyonu","Claude / GPT","slash komutları","moderasyon"]],
 web3d:["3D & Premium Web","Three.js · animasyon","Markanı sıradan sitelerden ayıran deneyimler: gerçek 3D modeller, scroll-driven sahneler, akıcı animasyon ve mobil-öncelikli hızlı arayüzler. Vitrin değil — dönüşüm getiren web.",["Three.js / WebGL","GSAP","responsive","UI/UX"]],
 ai:["AI & n8n Otomasyon","mail triyaj · lead · rapor","Tekrar eden işi sıfırlayan sistemler: gelen mail triyajı, lead toplama, otomatik yanıt, rapor üretimi. n8n iş akışları + Claude/AI ile 7/24 çalışan, kurup unuttuğun otomasyonlar.",["n8n","Claude / AI API","entegrasyon","veri"]]
};
function openURL(u){try{window.open(u,'_blank')}catch(e){location.href=u}}

var THEMES={green:'#46e0c0',amber:'#f5b455',cyan:'#46c0e0',magenta:'#ff5ea8',lime:'#b6ff3a'};var THK=Object.keys(THEMES),curTheme='green';try{var _st=localStorage.getItem('os_theme');if(_st&&THEMES[_st]){document.documentElement.style.setProperty('--acc',THEMES[_st]);curTheme=_st;}}catch(e){}
function setTheme(n){if(THEMES[n]){document.documentElement.style.setProperty('--acc',THEMES[n]);curTheme=n;try{localStorage.setItem('os_theme',n)}catch(e){}return true}return false}

/* window manager */
var desk=document.getElementById('desk'),dock=document.getElementById('dock'),Z=10,open={},casc=0;
function focusWin(w){Z++;w.style.zIndex=Z;[].forEach.call(document.querySelectorAll('.win'),function(x){x.classList.remove('active')});w.classList.add('active');updateDock();}
function closeWin(id){var o=open[id];if(!o)return;o.win.classList.remove('show');blip(220,0.06);setTimeout(function(){if(o.win.parentNode)o.win.remove();delete open[id];updateDock();},150);}
function minWin(id){var o=open[id];if(!o)return;o.min=true;o.win.style.display='none';blip(330,0.05);updateDock();}
function restoreWin(id){var o=open[id];if(!o)return;o.min=false;o.win.style.display='flex';focusWin(o.win);}
function maxWin(id){var o=open[id],w=o.win;if(!o.prev){o.prev={l:w.style.left,t:w.style.top,w:w.style.width,h:w.style.height};w.style.left='12px';w.style.top='44px';w.style.width=(window.innerWidth-24)+'px';w.style.height=(window.innerHeight-130)+'px';}else{w.style.left=o.prev.l;w.style.top=o.prev.t;w.style.width=o.prev.w;w.style.height=o.prev.h;o.prev=null;}focusWin(w);blip(520,0.05);}
function updateDock(){dock.innerHTML='';for(var id in open){(function(id){var o=open[id];var di=document.createElement('div');di.className='di'+(o.win.classList.contains('active')&&!o.min?' on':'')+(o.min?' min':'');di.innerHTML='<span style="color:var(--acc)">'+o.icon+'</span> '+o.label;di.addEventListener('click',function(){if(o.min){restoreWin(id)}else if(o.win.classList.contains('active')){minWin(id)}else{focusWin(o.win)}});dock.appendChild(di);})(id);}}
function makeWin(id,title,bodyNode,opts){
 opts=opts||{};
 if(open[id]){restoreWin(id);focusWin(open[id].win);return open[id].win;}
 blip(660,0.07);
 var win=document.createElement('div');win.className='win';
 var ww=opts.w||420,wh=opts.h||380;win.style.width=ww+'px';win.style.height=wh+'px';
 var bx=120+casc*26,by=66+casc*22;casc=(casc+1)%6;if(window.innerWidth<700){bx=12;by=54;}
 win.style.left=bx+'px';win.style.top=by+'px';
 var tt=document.createElement('div');tt.className='tt';
 tt.innerHTML='<div class="dots"><i class="c" title="Kapat"><b>×</b></i><i class="m" title="Küçült"><b>–</b></i><i class="g" title="Büyüt"><b>+</b></i></div><span class="name">'+title+'</span><span class="x" title="Kapat">×</span>';
 var bd=document.createElement('div');bd.className='bd'+(opts.pad===false?' np':'');bd.appendChild(bodyNode);
 var rsz=document.createElement('div');rsz.className='rsz';
 win.appendChild(tt);win.appendChild(bd);win.appendChild(rsz);desk.appendChild(win);
 open[id]={win:win,label:opts.label||id,icon:opts.icon||'▢',min:false,prev:null};
 requestAnimationFrame(function(){win.classList.add('show')});
 win.addEventListener('pointerdown',function(){focusWin(win)});
 tt.querySelector('.c').addEventListener('pointerdown',function(e){e.stopPropagation();closeWin(id)});
 tt.querySelector('.x').addEventListener('pointerdown',function(e){e.stopPropagation();closeWin(id)});
 tt.querySelector('.m').addEventListener('pointerdown',function(e){e.stopPropagation();minWin(id)});
 tt.querySelector('.g').addEventListener('pointerdown',function(e){e.stopPropagation();maxWin(id)});
 var dr=false,ox=0,oy=0;
 tt.addEventListener('pointerdown',function(e){if(e.target.closest('.dots')||e.target.closest('.x'))return;dr=true;tt.classList.add('drag');ox=e.clientX-win.offsetLeft;oy=e.clientY-win.offsetTop;focusWin(win);try{tt.setPointerCapture(e.pointerId)}catch(_){}});
 tt.addEventListener('pointermove',function(e){if(!dr)return;win.style.left=Math.max(0,Math.min(window.innerWidth-80,e.clientX-ox))+'px';win.style.top=Math.max(34,Math.min(window.innerHeight-44,e.clientY-oy))+'px';});
 tt.addEventListener('pointerup',function(e){dr=false;tt.classList.remove('drag');try{tt.releasePointerCapture(e.pointerId)}catch(_){}});
 tt.addEventListener('dblclick',function(e){if(e.target.closest('.dots')||e.target.closest('.x'))return;maxWin(id);});
 var rz=false,sw=0,sh=0,sx=0,sy=0;
 rsz.addEventListener('pointerdown',function(e){e.stopPropagation();rz=true;sw=win.offsetWidth;sh=win.offsetHeight;sx=e.clientX;sy=e.clientY;try{rsz.setPointerCapture(e.pointerId)}catch(_){}});
 rsz.addEventListener('pointermove',function(e){if(!rz)return;win.style.width=Math.max(260,sw+(e.clientX-sx))+'px';win.style.height=Math.max(160,sh+(e.clientY-sy))+'px';});
 rsz.addEventListener('pointerup',function(e){rz=false;try{rsz.releasePointerCapture(e.pointerId)}catch(_){}});
 focusWin(win);return win;
}
function nodeHTML(h){var d=document.createElement('div');d.innerHTML=h;return d;}

/* preview window with iframe */
function appPreview(key){
 var p=PROJ[key];var d=document.createElement('div');d.className='pv';
 d.innerHTML='<div class="pvtb"><span style="color:var(--acc)">◷</span><span class="u">'+p[2]+'</span><a href="'+p[2]+'" target="_blank">↗ yeni sekme</a></div><div class="fr"><div class="ld">yükleniyor…</div><iframe src="'+p[2]+'" title="'+p[0]+'"></iframe></div>';
 var ifr=d.querySelector('iframe'),ld=d.querySelector('.ld');
 ifr.addEventListener('load',function(){ld.style.display='none'});
 setTimeout(function(){ld.textContent='önizleme yüklenemediyse “↗ yeni sekme” ile aç'},4000);
 return d;
}
function appDetail(key){var p=PROJ[key];var d=document.createElement('div');var tags=p[3].map(function(t){return '<span style="font-size:11px;letter-spacing:.5px;color:var(--ink);border:1px solid var(--line);padding:5px 11px;border-radius:999px;display:inline-block;margin:5px 6px 0 0">'+t+'</span>'}).join('');d.innerHTML='<h3>'+p[0]+'</h3><p>'+p[2]+'</p><div style="margin:14px 0 2px">'+tags+'</div>';var b=document.createElement('button');b.className='btn';b.style.marginTop='20px';b.textContent='Bu işi konuşalım →';b.addEventListener('click',function(){blip(880,0.06);openApp('iletisim')});d.appendChild(b);return d;}
function openDetail(key){makeWin('dt_'+key,PROJ[key][0],appDetail(key),{w:490,h:500,label:PROJ[key][0],icon:'◆'});}

function appProjeler(){var d=document.createElement('div');var html='<h3>Ne Yapıyorum</h3><p>Bir alana tıkla → detayını gör.</p>';for(var k in PROJ){html+='<div class="pj" data-k="'+k+'"><span class="nm">'+PROJ[k][0]+'</span><span class="cg">'+PROJ[k][1]+'</span></div>';}d.innerHTML=html;[].forEach.call(d.querySelectorAll('.pj'),function(el){el.addEventListener('click',function(){blip(880,0.06);openDetail(el.dataset.k)})});return d;}
function appHakkinda(){return nodeHTML('<h3>Hakkında</h3><p>Ben <b style="color:var(--ink)">Poyraz</b> — creative developer. Discord botları, premium 3D web siteleri ve AI/n8n otomasyon kuruyorum.</p><p>Tasarımı mühendislikle, estetiği ölçümle birleştiririm. Her projeye araştırmayla başlar, modelin tavanını zorlarım.</p><p class="big">// Discord botları · 3D / WebGL · AI &amp; n8n otomasyon</p><p>Konum: İstanbul · Durum: yeni projelere açık</p>');}
function appIletisim(){var d=nodeHTML('<h3>İletişim</h3><p>Bir fikrin mi var? En hızlı yol Discord.</p><p class="big">Discord: jyseen</p><p style="color:var(--mut);font-size:13px;margin-top:-4px">poyraztufekcier41@gmail.com</p>');var b=document.createElement('button');b.className='btn';b.textContent='Discord kopyala';b.addEventListener('click',function(){try{navigator.clipboard.writeText('jyseen');b.textContent='Kopyalandı ✓';blip(990,0.06)}catch(e){}});var c=document.createElement('button');c.className='btn';c.style.marginLeft='8px';c.textContent='Mail gönder';c.addEventListener('click',function(){blip(880,0.06);location.href='mailto:poyraztufekcier41@gmail.com'});d.appendChild(b);d.appendChild(c);return d;}

function appTerminal(){
 var d=document.createElement('div');d.className='term';
 var out=document.createElement('div');out.className='out';
 out.innerHTML='<span class="g">POYRAZ OS — terminal v2.6</span>\n<span class="d">Komutlar: </span><span class="a">help</span><span class="d"> · ↑/↓ geçmiş · Tab tamamlama</span>\n';
 var row=document.createElement('div');row.className='row';row.innerHTML='<span class="pr">poyraz@os:~$</span>';
 var inp=document.createElement('input');inp.setAttribute('autocomplete','off');inp.setAttribute('spellcheck','false');row.appendChild(inp);
 d.appendChild(out);d.appendChild(row);
 function pr(t){out.innerHTML+=t+'\n';out.scrollTop=out.scrollHeight;}
 var hist=[],hi=-1;
 function uptime(){var s=Math.floor((Date.now()-bootTime)/1000);return Math.floor(s/60)+'d '+(s%60)+'s';}
 var CMD={
  help:function(){pr('<span class="g">komutlar:</span>\n  whoami · about · skills\n  ls / projeler        <span class="d">projeleri listele</span>\n  open &lt;ad&gt;            <span class="d">hizmet detayını aç (discord/web3d/ai)</span>\n  neofetch             <span class="d">sistem kimlik kartı</span>\n  theme &lt;renk&gt;         <span class="d">green/amber/cyan/magenta/lime</span>\n  contact · date · echo · matrix · clear\n  cv · stack · now · social · hire · snake · settings · cursor');},
  whoami:function(){pr('<span class="a">poyraz</span> — creative developer · web · ai · 3d · İstanbul');},
  about:function(){pr('web, yapay zekâ ve 3D ile premium deneyimler kuruyorum. tasarım + kod + veri, tek elden.');},
  contact:function(){pr('<span class="a">poyraztufekcier41@gmail.com</span>');},
  skills:function(){pr('  WebGL/Three.js  ██████████\n  Web Deneyimi    ██████████\n  AI Otomasyon    █████████░\n  Veri & Viz      ████████░░');},
  ls:function(){var s='';for(var k in PROJ)s+='  <span class="g">'+k+'</span>  <span class="d">— '+PROJ[k][1]+'</span>\n';pr(s);},
  projeler:function(){CMD.ls();},
  date:function(){pr(new Date().toString());},
  echo:function(a){pr(a.slice(1).join(' '));},
  matrix:function(){pr('<span class="g">'+Array.from({length:6}).map(function(){return Array.from({length:42}).map(function(){return Math.random()>.5?'1':'0'}).join('')}).join('\n')+'</span>');},
  neofetch:function(){pr('<span class="g">      ___        </span> <span class="a">poyraz</span>@<span class="a">os</span>\n<span class="g">     /  _ \\\\      </span> ----------\n<span class="g">    |  |_) |     </span> OS: POYRAZ OS v2.6\n<span class="g">    |  ___/      </span> Host: web-portfolio\n<span class="g">    |  |         </span> Shell: poyraz-sh\n<span class="g">    |__|         </span> Theme: '+curTheme+'\n                  Hizmet: Discord · 3D · AI\n                  Uptime: '+uptime()+'\n                  Çözünürlük: '+window.innerWidth+'x'+window.innerHeight);},
  theme:function(a){var n=(a[1]||'').toLowerCase();if(setTheme(n)){pr('tema → <span class="g">'+n+'</span>');blip(990,0.06);}else{pr('<span class="a">renkler:</span> green · amber · cyan · magenta · lime');}},
  clear:function(){out.innerHTML='';},
  sudo:function(a){if(a.join(' ').indexOf('rm -rf')>-1){pr('<span class="a">rm: dur bakalım.</span> Bu portföyü silersen iş teklifleri de gider. :)');}else{pr('<span class="a">Nice try.</span> Burada herkes zaten root.');}}
 ,cv:function(){pr('<span class="g">poyraz — özgeçmiş</span>\n<span class="d">rol:</span> Creative Developer (discord · web · ai)\n<span class="d">odak:</span> premium web deneyimi · WebGL/Three.js · AI otomasyon · veri\n<span class="d">öne çıkan:</span> Discord botları · 3D premium web · AI/n8n otomasyon\n<span class="d">konum:</span> İstanbul · uzaktan\n<span class="d">iletişim:</span> <span class="a">poyraztufekcier41@gmail.com</span>');}
 ,stack:function(){pr('<span class="g">teknolojiler:</span>\n  Bot        discord.js · slash · AI karakter (Imperium Romanum)\n  Frontend   JavaScript · HTML/CSS · React\n  3D/Görsel  Three.js · WebGL/GLSL · Canvas · GSAP\n  AI/Otom.   Claude API · n8n\n  Veri       Python · Chart.js · pandas\n  Araç       Git · Figma · Netlify');}
 ,now:function(){pr('<span class="g">şu an:</span> portföyü büyütüyor + ilk müşterilere hazırlanıyorum. yeni projelere açığım. ('+new Date().getFullYear()+')');}
 ,social:function(){pr('<span class="g">bağlantılar:</span>\n  email     <span class="a">poyraztufekcier41@gmail.com</span>\n  github     <a class="a" href="https://github.com/Jyseen1" target="_blank">github.com/Jyseen1</a>\n  instagram  <a class="a" href="https://instagram.com/poyrazt24" target="_blank">@poyrazt24</a>\n  discord    <span class="a">jyseen</span>');}
 ,hire:function(){pr('<span class="g">çalışma:</span>\n  durum: <span class="a">müsait</span> · uzaktan / proje bazlı\n  iş: discord botları · 3d web · ai/n8n otomasyon\n  süreç: hızlı — kısa bir keşif görüşmesiyle başlar\n  yaz: <span class="a">poyraztufekcier41@gmail.com</span>');}
 ,snake:function(){openApp('snake');pr('<span class="d">oyun açılıyor…</span>')}
 ,settings:function(){openApp('settings');pr('<span class="d">ayarlar açıldı</span>')}
 ,cursor:function(a){var s=(a[1]||'').toLowerCase(),ok=['ring','dot','cross','arrow','system'];if(ok.indexOf(s)>-1){setCursor(s);pr('imleç → <span class="g">'+s+'</span>')}else pr('<span class="a">imleç:</span> ring · dot · cross · arrow · system')}
 };
 var NAMES=Object.keys(CMD).concat(['open']);
 inp.addEventListener('keydown',function(e){
  if(e.key==='Enter'){var v=inp.value.trim();inp.value='';if(!v)return;hist.push(v);hi=hist.length;
   pr('<span class="g">poyraz@os:~$</span> '+v.replace(/</g,'&lt;'));blip(520,0.035);
   var parts=v.split(/\s+/),c=parts[0].toLowerCase();
   if(c==='open'){var t=(parts[1]||'').toLowerCase();if(PROJ[t]){pr('<span class="d">açılıyor: '+PROJ[t][0]+'…</span>');openDetail(t);}else{pr('<span class="a">bulunamadı:</span> '+(parts[1]||'')+' — "ls" dene.');}}
   else if(CMD[c]){CMD[c](parts);}
   else{pr('<span class="a">komut yok:</span> '+c+' — "help"');}
  } else if(e.key==='ArrowUp'){e.preventDefault();if(hi>0){hi--;inp.value=hist[hi]||''}}
  else if(e.key==='ArrowDown'){e.preventDefault();if(hi<hist.length-1){hi++;inp.value=hist[hi]||''}else{hi=hist.length;inp.value=''}}
  else if(e.key==='Tab'){e.preventDefault();var v=inp.value,p=v.split(/\s+/);
   if(p[0]==='open'&&p.length<=2){var pre=(p[1]||'');var ms=Object.keys(PROJ).filter(function(k){return k.indexOf(pre)===0});if(ms.length===1)inp.value='open '+ms[0];else if(ms.length>1)pr('<span class="d">'+ms.join('  ')+'</span>');}
   else{var ms2=NAMES.filter(function(k){return k.indexOf(v)===0});if(ms2.length===1)inp.value=ms2[0];else if(ms2.length>1)pr('<span class="d">'+ms2.join('  ')+'</span>');}
  } else if(e.key.length===1){blip(1400,0.012,'sine');}
 });
 setTimeout(function(){inp.focus()},60);
 d.addEventListener('pointerdown',function(){setTimeout(function(){inp.focus()},10)});
 return d;
}

function openApp(a){
 if(a==='terminal')makeWin('terminal','poyraz@os: ~ — terminal',appTerminal(),{w:580,h:380,pad:false,label:'terminal',icon:'▮'});
 else if(a==='projeler')makeWin('projeler','ne-yapiyorum.app',appProjeler(),{w:460,h:430,label:'ne yapıyorum',icon:'▤'});
 else if(a==='hakkinda')makeWin('hakkinda','hakkinda.txt',appHakkinda(),{w:440,h:340,label:'hakkında',icon:'◔'});
 else if(a==='iletisim')makeWin('iletisim','iletisim.app',appIletisim(),{w:440,h:300,label:'iletişim',icon:'✉'});
 else if(a==='settings')makeWin('settings','ayarlar.app',appSettings(),{w:420,h:430,label:'ayarlar',icon:'◑'});
 else if(a==='snake')makeWin('snake','snake.game',appSnake(),{w:380,h:430,pad:false,label:'snake',icon:'⛶'});
 else if(a==='help'){openApp('terminal');setTimeout(function(){var o=open['terminal'];if(o){var inp=o.win.querySelector('input');inp.value='help';inp.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));}},140);}
}
var ICONS=[["terminal","▮","Terminal"],["projeler","▤","Ne Yapıyorum"],["discord","✦","Discord Bot"],["web3d","◈","3D Web"],["ai","⚡","AI Otomasyon"],["iletisim","✉","İletişim"]];
var ic=document.getElementById('icons');
ICONS.forEach(function(o){var el=document.createElement('div');el.className='ic';el.innerHTML='<div class="gl">'+o[1]+'</div><div class="lb">'+o[2]+'</div>';
 el.addEventListener('click',function(){if(PROJ[o[0]])openDetail(o[0]);else openApp(o[0]);});
 ic.appendChild(el);});
[].forEach.call(document.querySelectorAll('#top .mn'),function(m){m.addEventListener('click',function(){openApp(m.dataset.m);});});

/* widgets draggable + sysmon */
function dragify(el){var dr=false,ox=0,oy=0;el.addEventListener('pointerdown',function(e){if(e.target!==el&&!e.target.classList.contains('wl')&&!e.target.classList.contains('t')&&!e.target.classList.contains('d')&&!e.target.classList.contains('s'))return;dr=true;el.classList.add('drag');var pa=el.parentNode.getBoundingClientRect();ox=e.clientX-el.getBoundingClientRect().left;oy=e.clientY-el.getBoundingClientRect().top;el.style.position='fixed';el.style.left=el.getBoundingClientRect().left+'px';el.style.top=el.getBoundingClientRect().top+'px';el.style.zIndex=66;try{el.setPointerCapture(e.pointerId)}catch(_){}});
 el.addEventListener('pointermove',function(e){if(!dr)return;el.style.left=Math.max(0,Math.min(window.innerWidth-60,e.clientX-ox))+'px';el.style.top=Math.max(34,Math.min(window.innerHeight-40,e.clientY-oy))+'px';});
 el.addEventListener('pointerup',function(e){dr=false;el.classList.remove('drag');try{el.releasePointerCapture(e.pointerId)}catch(_){}});}
[].forEach.call(document.querySelectorAll('.widget'),dragify);
var sys={cpu:32,mem:48,net:12};
function clamp(v){return Math.max(6,Math.min(96,v));}
setInterval(function(){sys.cpu=clamp(sys.cpu+(Math.random()-0.5)*18);sys.mem=clamp(sys.mem+(Math.random()-0.5)*8);sys.net=clamp(sys.net+(Math.random()-0.5)*30);
 var set=function(id,v){var b=document.getElementById(id+'b'),t=document.getElementById(id+'v');if(b)b.style.width=Math.round(v)+'%';if(t)t.textContent=Math.round(v)+'%';};
 set('cpu',sys.cpu);set('mem',sys.mem);set('net',sys.net);},1400);

/* context menu */
var menu=null;
function closeMenu(){if(menu){menu.remove();menu=null}}
function showMenu(x,y){closeMenu();menu=document.createElement('div');menu.className='menu';
 var items=[['▮ Terminal',function(){openApp('terminal')}],['▤ Projeler',function(){openApp('projeler')}],['◔ Hakkında',function(){openApp('hakkinda')}],['✉ İletişim',function(){openApp('iletisim')}],['sep'],['◑ Tema değiştir',function(){var i=(THK.indexOf(curTheme)+1)%THK.length;setTheme(THK[i]);blip(990,0.06)}],['▦ Scanline aç/kapa',function(){toggleScan()}]];
 items.forEach(function(it){if(it[0]==='sep'){var s=document.createElement('div');s.className='sep';menu.appendChild(s);return;}var d=document.createElement('div');d.textContent=it[0];d.addEventListener('click',function(){it[1]();closeMenu()});menu.appendChild(d);});
 document.body.appendChild(menu);var mw=menu.offsetWidth,mh=menu.offsetHeight;menu.style.left=Math.min(x,window.innerWidth-mw-8)+'px';menu.style.top=Math.min(y,window.innerHeight-mh-8)+'px';blip(440,0.04);}
desk.addEventListener('contextmenu',function(e){e.preventDefault();showMenu(e.clientX,e.clientY)});
addEventListener('pointerdown',function(e){if(menu&&!menu.contains(e.target))closeMenu()});

/* scanline */
var scanOn=true;function toggleScan(){scanOn=!scanOn;document.getElementById('scan').classList.toggle('off',!scanOn);document.getElementById('scanbtn').textContent='SCANLINE: '+(scanOn?'ON':'OFF');}
document.getElementById('scanbtn').addEventListener('click',toggleScan);

/* enter desktop */
var entered=false;
function enterDesktop(){if(entered)return;entered=true;document.getElementById('login').classList.add('done');audio();chime();setTimeout(function(){[].forEach.call(document.querySelectorAll('.widget'),function(w,i){setTimeout(function(){w.classList.add('show')},i*120)});openApp('terminal');setTimeout(function(){toast('Hoş geldin, Poyraz 👋','◆')},900);setTimeout(function(){toast('İpucu: <b style="color:var(--acc)">Başlat</b> menüsü · sağ-tık · <b style="color:var(--acc)">Snake</b>','◇')},2700);},420);}
document.getElementById('loginbtn').addEventListener('click',enterDesktop);
document.getElementById('login').addEventListener('click',function(e){if(e.target.id==='login'||e.target.classList.contains('av')||e.target.tagName==='H2')enterDesktop();});
addEventListener('keydown',function(e){if(!entered&&e.key==='Enter')enterDesktop();});


/* ---- toast ---- */
function toast(msg,icon){var c=document.getElementById('toasts');if(!c)return;var d=document.createElement('div');d.className='toast';d.innerHTML='<span class="ti">'+(icon||'◆')+'</span><span>'+msg+'</span>';c.appendChild(d);requestAnimationFrame(function(){d.classList.add('show')});setTimeout(function(){d.classList.remove('show');setTimeout(function(){if(d.parentNode)d.remove()},320)},4200);}
/* ---- ambient music ---- */
var musicOn=false,musTimer=null,drone=null,droneG=null;
function musicStart(){audio();if(!AC||musicOn)return;musicOn=true;try{drone=AC.createOscillator();droneG=AC.createGain();drone.type='sine';drone.frequency.value=110;droneG.gain.value=0.014;drone.connect(droneG);droneG.connect(AC.destination);drone.start();}catch(e){}
 var scale=[220,261.6,293.7,349.2,392,440,523.3];
 musTimer=setInterval(function(){if(!AC)return;if(Math.random()<0.55){try{var f=scale[Math.floor(Math.random()*scale.length)];var o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.value=0;o.connect(g);g.connect(AC.destination);o.start();g.gain.linearRampToValueAtTime(0.018,AC.currentTime+0.5);g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+2.4);o.stop(AC.currentTime+2.5);}catch(e){}}},1500);}
function musicStop(){musicOn=false;if(musTimer){clearInterval(musTimer);musTimer=null;}if(drone){try{drone.stop()}catch(e){}drone=null;}}
function musicToggle(){if(musicOn)musicStop();else musicStart();return musicOn;}
/* ---- settings app ---- */
function appSettings(){
 var d=document.createElement('div');
 var sw=THK.map(function(k){return '<span class="sw" data-t="'+k+'" style="background:'+THEMES[k]+'"></span>'}).join('');
 d.innerHTML='<h3>Ayarlar</h3><div class="set"><div class="sl">Vurgu rengi</div><div class="sws">'+sw+'</div></div>'+
 '<div class="set"><div class="sl">İmleç</div><div class="sws cur-sws"><button class="cb" data-c="ring">Halka</button><button class="cb" data-c="dot">Nokta</button><button class="cb" data-c="cross">Artı</button><button class="cb" data-c="arrow">Ok</button><button class="cb" data-c="system">Sistem</button></div></div>'+
 '<div class="set"><div class="sl">Duvar kâğıdı</div><div class="sws"><span class="wp" data-w="0">A</span><span class="wp" data-w="1">B</span><span class="wp" data-w="2">C</span></div></div>'+
 '<div class="set row"><span>Scanline (CRT)</span><button class="swt" id="stScan"></button></div>'+
 '<div class="set row"><span>Ses efektleri</span><button class="swt" id="stSnd"></button></div>'+
 '<div class="set row"><span>Ortam müziği</span><button class="swt" id="stMus"></button></div>';
 [].forEach.call(d.querySelectorAll('.sw'),function(s){s.addEventListener('click',function(){setTheme(s.dataset.t);blip(990,0.05);toast('Tema: '+s.dataset.t,'◑');})});
 var wps=['radial-gradient(60% 50% at 50% 0,rgba(70,224,192,.10),transparent 60%),radial-gradient(50% 50% at 90% 100%,rgba(245,180,85,.07),transparent 60%),var(--bg)','radial-gradient(70% 60% at 30% 15%,rgba(120,90,255,.14),transparent 60%),radial-gradient(50% 50% at 85% 90%,rgba(70,224,192,.10),transparent 60%),var(--bg)','radial-gradient(80% 70% at 50% 120%,rgba(70,224,192,.16),transparent 60%),#05080c'];
 [].forEach.call(d.querySelectorAll('.wp'),function(s){s.addEventListener('click',function(){document.querySelector('.wall').style.background=wps[+s.dataset.w];blip(660,0.05);})});
 [].forEach.call(d.querySelectorAll('.cb'),function(b){b.addEventListener('click',function(){setCursor(b.dataset.c);blip(660,0.05);toast('İmleç: '+b.textContent,'➤')})});
 function upd(){var a=d.querySelector('#stScan'),b=d.querySelector('#stSnd'),c=d.querySelector('#stMus');if(a)a.className='swt'+(scanOn?' on':'');if(b)b.className='swt'+(soundOn?' on':'');if(c)c.className='swt'+(musicOn?' on':'');}
 d.querySelector('#stScan').addEventListener('click',function(){toggleScan();upd();});
 d.querySelector('#stSnd').addEventListener('click',function(){soundOn=!soundOn;document.getElementById('sndbtn').textContent='♪ '+(soundOn?'ON':'OFF');if(soundOn)blip(880,0.06);upd();});
 d.querySelector('#stMus').addEventListener('click',function(){musicToggle();upd();toast(musicOn?'Ortam müziği açıldı':'Ortam müziği kapandı','♫');});
 setTimeout(upd,10);return d;
}
/* ---- snake game ---- */
function appSnake(){
 var d=document.createElement('div');d.style.cssText='height:100%;display:flex;flex-direction:column';d.tabIndex=0;
 d.innerHTML='<div style="padding:8px 12px;font-family:IBM Plex Mono,monospace;font-size:12px;color:var(--mut);border-bottom:1px solid var(--line);flex:none">SNAKE · ok/WASD/kaydır · skor <span id="snsc" style="color:var(--acc)">0</span></div>';
 var wrap=document.createElement('div');wrap.style.cssText='flex:1;position:relative;background:#05090d';var cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';wrap.appendChild(cv);d.appendChild(wrap);
 var ctx=cv.getContext('2d');var grid=17,cell=16;var snake,dir,nd,food,score,dead,loop;
 function rfood(){return {x:Math.floor(Math.random()*grid),y:Math.floor(Math.random()*grid)};}
 function reset(){snake=[{x:8,y:8}];dir={x:1,y:0};nd=dir;food=rfood();score=0;dead=false;var e=d.querySelector('#snsc');if(e)e.textContent='0';}
 function size(){cv.width=wrap.clientWidth;cv.height=wrap.clientHeight;cell=Math.floor(Math.min(cv.width,cv.height)/grid);}
 function step(){if(dead)return;dir=nd;var hx=(snake[0].x+dir.x+grid)%grid,hy=(snake[0].y+dir.y+grid)%grid;if(snake.some(function(s){return s.x===hx&&s.y===hy})){dead=true;draw();return;}snake.unshift({x:hx,y:hy});if(hx===food.x&&hy===food.y){score++;var e=d.querySelector('#snsc');if(e)e.textContent=score;food=rfood();blip(880,0.05);}else snake.pop();draw();}
 function draw(){if(!cv.width)size();ctx.clearRect(0,0,cv.width,cv.height);var ox=(cv.width-cell*grid)/2,oy=(cv.height-cell*grid)/2;var acc=getComputedStyle(document.documentElement).getPropertyValue('--acc').trim()||'#46e0c0';ctx.fillStyle='#e0556b';ctx.fillRect(ox+food.x*cell+2,oy+food.y*cell+2,cell-4,cell-4);snake.forEach(function(s,i){ctx.globalAlpha=i===0?1:0.65;ctx.fillStyle=acc;ctx.fillRect(ox+s.x*cell+1,oy+s.y*cell+1,cell-2,cell-2);});ctx.globalAlpha=1;if(dead){ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle=acc;ctx.textAlign='center';ctx.font='16px IBM Plex Mono,monospace';ctx.fillText('OYUN BİTTİ · '+score,cv.width/2,cv.height/2-6);ctx.fillStyle='#9aa';ctx.font='12px IBM Plex Mono,monospace';ctx.fillText('boşluk veya tıkla → tekrar',cv.width/2,cv.height/2+16);}}
 d.addEventListener('keydown',function(e){var k=e.key.toLowerCase(),n=null;if(k==='arrowup'||k==='w')n={x:0,y:-1};else if(k==='arrowdown'||k==='s')n={x:0,y:1};else if(k==='arrowleft'||k==='a')n={x:-1,y:0};else if(k==='arrowright'||k==='d')n={x:1,y:0};else if(k===' '){if(dead)reset();e.preventDefault();return;}if(n&&!(n.x===-dir.x&&n.y===-dir.y)){nd=n;e.preventDefault();}});
 wrap.addEventListener('click',function(){if(dead)reset();d.focus();});
 var tsx=0,tsy=0;wrap.addEventListener('touchstart',function(e){var t=e.touches[0];tsx=t.clientX;tsy=t.clientY;},{passive:true});
 wrap.addEventListener('touchend',function(e){var t=e.changedTouches[0];var dx=t.clientX-tsx,dy=t.clientY-tsy;if(Math.abs(dx)<16&&Math.abs(dy)<16){if(dead)reset();return;}var n;if(Math.abs(dx)>Math.abs(dy))n={x:dx>0?1:-1,y:0};else n={x:0,y:dy>0?1:-1};if(!(n.x===-dir.x&&n.y===-dir.y))nd=n;e.preventDefault();},{passive:false});
 reset();setTimeout(function(){size();draw();d.focus();},80);setTimeout(function(){size();draw();},400);addEventListener('resize',function(){size();draw();});addEventListener('orientationchange',function(){setTimeout(function(){size();draw();},300)});loop=setInterval(step,150);
 return d;
}
/* ---- launcher + lock ---- */
function lockScreen(){entered=false;var lg=document.getElementById('login');lg.classList.remove('done');}
function showLauncher(){closeMenu();menu=document.createElement('div');menu.className='menu';
 var apps=[['▮ Terminal','terminal'],['▤ Ne Yapıyorum','projeler'],['◔ Hakkında','hakkinda'],['✉ İletişim','iletisim'],['◑ Ayarlar','settings'],['⛶ Snake','snake']];
 apps.forEach(function(a){var dv=document.createElement('div');dv.textContent=a[0];dv.addEventListener('click',function(){openApp(a[1]);closeMenu();});menu.appendChild(dv);});
 var sp=document.createElement('div');sp.className='sep';menu.appendChild(sp);
 var lk=document.createElement('div');lk.textContent='⏻ Kilitle';lk.addEventListener('click',function(){closeMenu();lockScreen();});menu.appendChild(lk);
 document.body.appendChild(menu);menu.style.left='16px';menu.style.top=(window.innerHeight-menu.offsetHeight-58)+'px';blip(520,0.05);}
document.getElementById('startbtn').addEventListener('click',function(e){e.stopPropagation();if(menu){closeMenu();return;}showLauncher();});
/* ---- keyboard: Esc closes active ---- */
addEventListener('keydown',function(e){if(e.key==='Escape'){var act=document.querySelector('.win.active');if(act){for(var id in open){if(open[id].win===act){closeWin(id);break;}}}}});


/* ---- custom cursor / skins ---- */
var fineP=matchMedia('(hover:hover) and (pointer:fine)').matches;
function setCursor(skin){var b=document.body;b.classList.remove('cur-dot','cur-cross','cur-arrow');if(skin==='system'){b.classList.remove('cc');}else{b.classList.add('cc');if(skin==='dot')b.classList.add('cur-dot');else if(skin==='cross')b.classList.add('cur-cross');else if(skin==='arrow')b.classList.add('cur-arrow');}try{localStorage.setItem('os_cursor',skin)}catch(e){}}
if(fineP){var curEl=document.getElementById('cur'),ring=curEl.querySelector('.ring'),dot=curEl.querySelector('.dot'),cross=curEl.querySelector('.cross'),arrow=curEl.querySelector('.arrow');
 var mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
 addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;var tf='translate('+mx+'px,'+my+'px)';dot.style.transform=tf;cross.style.transform=tf;arrow.style.transform=tf;});
 (function cr(){rx+=(mx-rx)*.2;ry+=(my-ry)*.2;ring.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(cr);})();
 addEventListener('mouseover',function(e){if(e.target.closest&&e.target.closest('a,button,.ic,.pj,.di,.tt,.x,.sw,.swt,.wp,.cb,.mn,.tg,#startbtn,.dots i'))ring.classList.add('big');else ring.classList.remove('big');});
 var sv='ring';try{sv=localStorage.getItem('os_cursor')||'ring'}catch(e){}setCursor(sv);
}

/* boot */
var lines=['POYRAZ OS v2.6 — başlatılıyor...','> çekirdek yüklendi','> grafik altsistemi: WebGL OK','> ses altsistemi: hazır','> yetenek modülleri yükleniyor...','> Discord botları · 3D premium web · AI otomasyon','> kullanıcı: poyraz (root)','> hazır.'];
var bl=document.getElementById('bootlog'),bb=document.getElementById('bootbar'),i=0;
var bi=setInterval(function(){if(i<lines.length){bl.innerHTML+=lines[i]+'<br>';bb.style.width=Math.round((i+1)/lines.length*100)+'%';i++;}else{clearInterval(bi);bl.innerHTML+='<span class="blink"></span>';setTimeout(function(){document.getElementById('boot').classList.add('done');},650);}},150);
document.getElementById('boot').addEventListener('click',function(){if(i<lines.length){clearInterval(bi);while(i<lines.length){bl.innerHTML+=lines[i]+'<br>';i++;}bb.style.width='100%';document.getElementById('boot').classList.add('done');}});
})();
