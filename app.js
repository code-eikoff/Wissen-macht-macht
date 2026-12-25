(function(){
"use strict";
// Ansichten für Fernseher und Handy. Beide zeichnen nur den Spielstand, den spiel.js verschickt.
function $(i){return document.getElementById(i)}
function show(i,v){$(i).hidden=!v}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fill(b,k){b.textContent="";k.forEach(function(x){if(x)b.appendChild(x)});return b}
function box(c,k){return fill(el("div",c),k)}
function btn(c,x,f){var b=el("button",c,x);b.type="button";b.onclick=f;return b}
function html(c,h){var e=el("div",c);e.innerHTML=h;return e} // nur für eigene, feste Zeichnungen
var LET="ABCDEFGHIJKLMNOP",K="#25061a";
// ---------- Zeichen für die Spielarten ----------
var SY=(function(){
 var L=' stroke="'+K+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',p=function(d,f){return'<path d="'+d+'" fill="'+(f||"none")+'"'+L+'/>'};
 return{w:p("M50 8q30 0 30 30 0 16-12 26-4 4-4 12H36q0-8-4-12-12-10-12-26 0-30 30-30z","#ffc83a")+p("M36 82h28M40 92h20")+p("M42 72V50l8 6 8-6v22"),
 b:p("M10 18h80v64H10z","#ffc83a")+p("M22 30h56v40H22z","#bfe9ff")+p("M22 70l18-22 12 12 10-10 16 20z","#46c78f")+'<circle cx="66" cy="40" r="5" fill="#ff8a1f"/>',
 m:p("M38 74V20l42-10v54","none")+p("M38 34l42-10")+'<ellipse cx="27" cy="76" rx="13" ry="10" fill="#ff4f9a"'+L+'/><ellipse cx="69" cy="66" rx="13" ry="10" fill="#ff4f9a"'+L+'/>',
 k:p("M12 22h76q6 0 6 6v44q0 6-6 6H12q-6 0-6-6V28q0-6 6-6z","#e8274b")+p("M40 36v28l26-14z","#fff"),
 x:p("M10 14h54v34H36L22 62V48H10z","#fff")+p("M42 44h48v32H78v14L64 76H42z","#8fe3c6")+p("M22 26h30M22 36h18M54 56h24M54 66h16"),
 s:p("M6 62L70 10l24 28-64 52z","#ffc83a")+p("M20 52l8 9M32 42l12 14M45 31l8 10M57 21l12 14"),
 r:p("M8 90V64h22V44h22V26h22V10h18v80z","#7fb4ff")+p("M19 78v-4M41 78V56M63 78V40M83 78V24")}
})();
function zeichen(k){return html("sy",'<svg viewBox="0 0 100 100" aria-hidden="true">'+SY[typ(k)]+'</svg>')}
var THRON='<svg viewBox="0 0 200 190" aria-hidden="true"><g stroke="'+K+'" stroke-width="5" stroke-linejoin="round"><path d="M46 128V34q0-10 10-10h88q10 0 10 10v94z" fill="#ffc83a"/><path d="M62 118V46q38-18 76 0v72z" fill="#e8274b"/><path d="M52 24l-6-20 24 10L100 2l30 12 24-10-6 20z" fill="#ffc83a"/><path d="M26 100h22v52H26zM152 100h22v52h-22z" fill="#ffc83a"/><path d="M40 124h120v34H40z" fill="#e8274b"/><path d="M34 158h20v26H34zM146 158h20v26h-20z" fill="#ffc83a"/><circle cx="100" cy="30" r="7" fill="#3b6ef5"/></g><path d="M80 66l0 .1M100 60l0 .1M120 66l0 .1M80 90l0 .1M100 86l0 .1M120 90l0 .1" stroke="#ffc83a" stroke-width="8" stroke-linecap="round"/></svg>';
// Figuren als Foto des 3D-Modells. Solange die Fotos noch entstehen oder das Gerät kein 3D kann, springt die flache Zeichnung ein
function malFig(d){var i=+d.getAttribute("data-f"),s=Modelle.foto(i,d.getAttribute("data-m"));if(s){var g=el("img");g.alt="";g.src=s;fill(d,[g])}else d.innerHTML=figurSVG(i);return d}
function figur(i,mood){var d=el("div","fig m-"+(mood||"n"));d.setAttribute("data-f",i);d.setAttribute("data-m",mood||"n");return malFig(d)}
setTimeout(function(){Modelle.fotos().then(function(){Array.prototype.forEach.call(document.querySelectorAll("[data-f]"),malFig)}).catch(function(){})},250);
function kopf(p){var f=el("div","kopf");f.setAttribute("data-f",p[2]);f.setAttribute("data-m","n");malFig(f);f.style.background=FIGUREN[p[2]].c;f.title=p[1];return f}
function marke(p,x){var c=box("marke",[kopf(p),el("span","",p[1])]);if(x)c.appendChild(el("b","",x));return c}
function who(o,id){return o.pl.filter(function(p){return p[0]===id})[0]}
function names(l){return l.map(function(p){return p[1]}).join(", ").replace(/, ([^,]*)$/," und $1")}
function missing(o){return o.pl.filter(function(p){return p[4]&&!p[5]})}
function rank(o){return o.pl.slice().sort(function(a,b){return o.fi?b[7]-a[7]||b[3]-a[3]:b[3]-a[3]})}

// ---------- Alles passt auf den Bildschirm ----------
var SCREENS=["start","lobby","stage","end","phone","join","settings"],isPhone=false,tv=false,fitS=0,fitH=0;
function screen(n){SCREENS.forEach(function(s){show(s,s===n)});fit()}
function fit(){
 var R=document.documentElement,W=window.innerWidth,H=window.innerHeight,s=SCREENS.filter(function(n){return!$(n).hidden})[0];if(!s||!W||!H)return;
 var a=document.activeElement;if(a&&(a.type==="text"||a.tagName==="TEXTAREA")&&fitS)return; // Tastatur offen
 var tall=W<H*1.05,mob=isPhone||s==="join"||(s==="settings"&&setView&&setView.ph),min=mob?12:4.5,size=mob?Math.max(15.5,Math.min(19,W/22)):tall?Math.min(W/25,H/44):Math.min(W/80,H/45);
 R.className=(tall?"tall ":"")+(mob?"mob ":"")+(Welt.an()?"d3":"");
 if(fitH!==H){fitH=H;R.style.setProperty("--h",H+"px")}
 for(var i=0;i<14;i++){
  if(fitS!==size){fitS=size;R.style.fontSize=size+"px"}
  if(size<=min||mob)break;
  var h=$(s).scrollHeight,w=R.scrollWidth;if(h<=H+1&&w<=W+1)break;
  size=Math.max(min,size*Math.min(.98,Math.sqrt(Math.min(H/h,W/w))));
 }
 placeVid();
}
window.addEventListener("resize",function(){Welt.groesse();fit()});window.addEventListener("orientationchange",function(){setTimeout(fit,300)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
var RE=document.documentElement,reqFS=RE.requestFullscreen||RE.webkitRequestFullscreen;
function isFS(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}
function full(on){if(!reqFS||on===isFS())return;try{var p=on?reqFS.call(RE,{navigationUI:"hide"}):(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(p&&p.catch)p.catch(function(){})}catch(e){}}
function fsLabel(){var on=isFS(),b=$("fs"),t=on?"Vollbild beenden":"Vollbild";b.title=t;b.setAttribute("aria-label",t);b.querySelector("path").setAttribute("d",on?"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5":"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5");setTimeout(fit,60);setTimeout(fit,400)}
if(reqFS&&(document.fullscreenEnabled||document.webkitFullscreenEnabled))show("fs",true);
$("fs").onclick=function(){full(!isFS())};document.addEventListener("fullscreenchange",fsLabel);document.addEventListener("webkitfullscreenchange",fsLabel);
var lockW=null;function awake(){if(navigator.wakeLock&&!document.hidden&&(!lockW||lockW.released))navigator.wakeLock.request("screen").then(function(l){lockW=l}).catch(function(){})}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&(tv||isPhone))awake()});

// ---------- Geräusche: kurz erzeugt, keine Dateien ----------
var AC=null;
function beep(f,at,len,type,vol){if(!AC)return;var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=type||"triangle";o.frequency.setValueAtTime(f[0]||f,t);if(f[1])o.frequency.exponentialRampToValueAtTime(f[1],t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.12,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+len+.02)}
var SOUND={tick:function(){beep(900,0,.05,"square",.03)},door:function(){[392,494,587].forEach(function(f,i){beep(f,i*.09,.22)})},go:function(){beep([330,660],0,.18,"sawtooth",.05)},
 gut:function(){[523,659,784].forEach(function(f,i){beep(f,i*.08,.3)})},ende:function(){[523,523,523,659,784,1047].forEach(function(f,i){beep(f,[0,.14,.28,.42,.58,.78][i],i>4?.9:.2,"triangle",.14)})}};
function play(n){if(AC&&Spiel.on()&&Spiel.set().snd)SOUND[n]()}
function unlock(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}audio.src=SILENCE;var p=audio.play();if(p&&p.catch)p.catch(function(){})}

// ---------- Bild, Ton und Video bereitstellen (nur auf dem leitenden Gerät) ----------
// Fernseher und Handys zeigen gern selbst an, was gerade läuft. Dort soll nichts vom Song verraten werden
if(navigator.mediaSession&&window.MediaMetadata)try{navigator.mediaSession.metadata=new MediaMetadata({title:"Wissen macht Macht",artist:"Welcher Song ist das?",artwork:[]})}catch(e){}
var audio=new Audio(),yt=null,ytReady=null,vidOn=false;audio.preload="auto";
var SILENCE=(function(){var n=800,s="RIFF",le=function(v,b){for(var o="",i=0;i<b;i++)o+=String.fromCharCode(v>>(8*i)&255);return o};s+=le(36+n,4)+"WAVEfmt "+le(16,4)+le(1,2)+le(1,2)+le(8000,4)+le(8000,4)+le(1,2)+le(8,2)+"data"+le(n,4);for(var i=0;i<n;i++)s+="\x80";return"data:audio/wav;base64,"+btoa(s)})();
function thumb(id){return"https://i.ytimg.com/vi/"+encodeURIComponent(id)+"/hqdefault.jpg"}
function arm(q,cb){
 var m=q.m;if(m.k==="form")return cb(true);
 if(m.k==="ton"){
  audio.loop=true;audio.volume=duck?.22:1;audio.onplaying=function(){show("sound",false);cb(true)};audio.onerror=function(){cb(false)};audio.src=m.u;
  var p=audio.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==="NotAllowedError"){show("sound",true);cb(true)}});return;
 }
 if(m.k==="vid"&&tv&&Spiel.set().vid==="play"){video(m.u,cb);return}
 var i=new Image();i.onload=function(){if(i.naturalHeight)RATIO[m.u]=i.naturalWidth/i.naturalHeight;cb(true)};i.onerror=function(){cb(false)};i.src=m.k==="vid"?thumb(m.u):m.u;
}
function halt(soft){if(soft)return;audio.onerror=audio.onplaying=null;audio.pause();show("sound",false);killVid()}
$("sound").onclick=function(){if(!yt)unlock();var m=Spiel.song();if(yt&&yt.unMute){yt.unMute();yt.playVideo()}else if(m&&m.k==="ton"){audio.src=m.u;audio.loop=true;audio.play()}show("sound",false)};
function loadYT(){if(!ytReady)ytReady=new Promise(function(ok,no){window.onYouTubeIframeAPIReady=ok;var s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.onerror=function(){ytReady=null;no(new Error("yt"))};document.head.appendChild(s)});return ytReady}
function killVid(){if(yt){try{yt.destroy()}catch(e){}yt=null}vidOn=false;$("vid").textContent="";show("vid",false)}
function video(id,cb){
 var once=false,fin=function(v){if(!once){once=true;cb(v)}};
 loadYT().then(function(){
  killVid();var f=document.createElement("iframe");f.id="yt";f.title="YouTube-Video";f.tabIndex=-1; // iframe selbst anlegen, damit die Referrer-Regel sicher gesetzt ist (sonst Fehler 153)
  f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");f.setAttribute("allow","autoplay; encrypted-media; picture-in-picture");
  f.src="https://www.youtube.com/embed/"+encodeURIComponent(id)+"?enablejsapi=1&autoplay=1&controls=0&rel=0&playsinline=1&fs=0&iv_load_policy=3&origin="+encodeURIComponent(location.origin);
  $("vid").appendChild(f);vidOn=true;placeVid();
  yt=new YT.Player("yt",{events:{onReady:function(e){var p=e.target;if(duck&&p.setVolume)p.setVolume(18);p.playVideo();anstoss(p,function(){return once||!vidOn},function(){show("sound",true);$("sound").focus()})},onStateChange:function(e){if(e.data===1)fin(true);if(e.data===0&&yt)e.target.playVideo()},onError:function(){fin(false)}}});
  setTimeout(function(){fin(true)},6500);
 }).catch(function(){fin(false)});
}
// Manche Browser erlauben Ton erst nach einem Antippen. Dann läuft das Video wenigstens stumm, mit Knopf für den Ton
function anstoss(p,an,laut){setTimeout(function(){if(an()||!p.mute)return;try{p.mute();p.playVideo();laut()}catch(e){}},2600)}
var cn=0;
function clip(d,id){ // Video direkt im Bilderrahmen am Handy
 loadYT().then(function(){
  if(!document.body.contains(d))return;var alt=d.firstChild,f=document.createElement("iframe"),n="ytc"+(++cn),ok=false;f.id=n;f.title="YouTube-Video";
  f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");f.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen");f.setAttribute("allowfullscreen","");
  f.src="https://www.youtube.com/embed/"+encodeURIComponent(id)+"?enablejsapi=1&autoplay=1&controls=1&rel=0&playsinline=1&iv_load_policy=3&origin="+encodeURIComponent(location.origin);
  d.textContent="";d.appendChild(f);
  var p=new YT.Player(n,{events:{onReady:function(){p.playVideo();anstoss(p,function(){return ok},function(){var b=btn("abspielen laut","Ton einschalten",function(){p.unMute();if(p.setVolume)p.setVolume(100);p.playVideo();d.removeChild(b)});if(document.body.contains(d))d.appendChild(b)})},onStateChange:function(e){if(e.data===1)ok=true},onError:function(){d.textContent="";d.appendChild(alt)}}});
 }).catch(function(){});
}
// Solange der Herold spricht, wird es leiser
var duck=false;
function leise(an){duck=an;audio.volume=an?.22:1;if(yt&&yt.setVolume)try{yt.setVolume(an?18:100)}catch(e){}}
var redeN=0,redeT=0;
function rede(o,ich){ // ich: dieses Gerät soll selbst sprechen
 if(!o.sa){if(o.p!=="load"&&redeN){redeN=0;Moderator.still();ruhe()}return}
 if(o.sa[0]===redeN)return;redeN=o.sa[0];clearTimeout(redeT);ruhe();if(!o.sa[2])return;
 var an=function(){leise(true);if(tv)Welt.sprich(true);document.documentElement.classList.add("redet")};
 if(ich&&Moderator.sag(o.sa[2],an,ruhe))return;
 if(o.sw==="handy"||o.sw==="text"){if(o.sw==="text")document.documentElement.classList.add("redet");else an();if(tv)Welt.sprich(true);redeT=setTimeout(ruhe,o.sw==="text"?1500:Moderator.dauer(o.sa[2]))} // Mund bewegen, auch wenn das Handy spricht
}
function ruhe(){leise(false);if(tv)Welt.sprich(false);document.documentElement.classList.remove("redet")}
function spruch(o){return o.sa&&o.sa[1]?box("spruch",[figur(HEROLD,o.p==="end"||o.p==="reveal"&&o.pl.some(function(p){return mood(o,p)==="j"})?"j":"n"),el("p","",o.sa[1])]):null}
// Bei Bildern und Videos bekommt das Bild fast den ganzen Schirm
function gross(o){return o.p==="ask"&&o.q.m&&o.q.m.k!=="ton"||o.p==="load"&&o.top==="k"&&o.f.vid==="play"}
// Das Video liegt frei über der Bühne, denn ein umgehängtes iframe würde neu laden
function placeVid(){var s=document.querySelector(".vidslot"),v=$("vid");if(!vidOn||!s||$("stage").hidden){if(!v.hidden&&(!vidOn||!s))v.hidden=true;return}var r=s.getBoundingClientRect(),q=$("stage").getBoundingClientRect();v.hidden=false;v.style.left=r.left-q.left+"px";v.style.top=r.top-q.top+"px";v.style.width=r.width+"px";v.style.height=r.height+"px"}

// ---------- Gemeinsame Bausteine ----------
// Rahmengröße: so groß wie möglich im erlaubten Feld, im Seitenverhältnis des Bildes
var RATIO={};
function mass(m,o,mw,mh){var r=m.k==="vid"?o.f.vid==="play"&&vidOn?16/9:4/3:m.k==="form"?1.2:m.k==="flag"?1.33:m.k==="ton"?1:(RATIO[m.u]||1.3)*(m.cut?1.09:1),w=Math.min(mw,mh*Math.max(.55,Math.min(2.4,r)));return[w,Math.min(mh,w/Math.max(.55,Math.min(2.4,r)))]}
// Bild, Flagge, Umriss, Platte oder Video. offen = Auflösung, dann ohne Zoom
function media(m,offen,o){
 var d=el("div","media "+m.k),i;
 if(m.k==="form"){d.innerHTML='<svg viewBox="-20 -20 1040 1040"><path d="'+(/^[MLz0-9 .-]+$/.test(m.u)?m.u:"")+'"/></svg>';return d}
 if(m.k==="ton"){d.appendChild(html("platte",'<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#1a0412"/><g fill="none" stroke="#4d2038" stroke-width="2"><circle cx="100" cy="100" r="84"/><circle cx="100" cy="100" r="72"/><circle cx="100" cy="100" r="60"/><circle cx="100" cy="100" r="48"/></g><circle cx="100" cy="100" r="34" fill="#ffc83a"/><path d="M88 112V84l24-6v26" fill="none" stroke="'+K+'" stroke-width="6"/><circle cx="82" cy="113" r="7" fill="'+K+'"/><circle cx="106" cy="105" r="7" fill="'+K+'"/></svg>'));if(offen&&m.art){d.textContent="";i=el("img");i.alt="";i.src=m.art;d.appendChild(i)}return d}
 if(m.k==="vid"&&tv&&o.f.vid==="play"&&vidOn){d.className="media vidslot";return d}
 i=el("img");i.alt="";i.src=m.k==="vid"?thumb(m.u):m.u;d.appendChild(i);
 if(m.k==="vid"&&!tv&&!offen&&o.h&&o.f.vid==="play"){ // ohne Fernseher: das leitende Handy spielt ab, die anderen auf Antippen
  if(Spiel.on())clip(d,m.u);else{var b=btn("abspielen","Video abspielen",function(){clip(d,m.u)});d.appendChild(b)}
 }
 if(m.k==="img"){if(m.cut)d.className+=" cut";if(!offen&&m.z){i.className="zoom";i.style.transformOrigin=m.f[0]+"% "+m.f[1]+"%";i.style.animationDuration=(o.lim||25)*.8+"s";if(o.e!=null)i.style.animationDelay=-(o.lim-o.e)+"s"}}
 return d;
}
function antwort(o,v){var q=o.q;if(v==null)return"keine Antwort";return q.t==="c"?q.a[v]:q.t==="n"?zahl(v,q):q.t==="o"?v.map(function(i){return LET.charAt(i)}).join(" "):""}
// Zahlenstrahl: wo die Lösung und die Tipps liegen, in Prozent
function linie(o){
 var q=o.q,r=o.res;
 var L=function(v){return q.log?Math.log(v):v},A=[];o.pl.forEach(function(p){var x=r[p[0]];if(x&&x.a!=null)A.push([p,x.a])});
  var lo=L(q.lo),hi=L(q.hi),all=A.map(function(a){return L(a[1])}).concat(L(o.v)),mi=Math.min.apply(null,all),ma=Math.max.apply(null,all),pad=Math.max((hi-lo)*.04,(ma-mi)*.18);lo=Math.max(lo,mi-pad);hi=Math.min(hi,ma+pad); // Ausschnitt, in dem die Tipps liegen
  var X=function(v){return Math.max(3,Math.min(97,(L(v)-lo)/(hi-lo)*100))};A.sort(function(a,b){return a[1]-b[1]});
 // Köpfe auf Zeilen verteilen und so weit auseinanderschieben, dass sich keine Zahlen überdecken
 var eng=q.m||o.fi,N=eng?3:2,D=eng?20:11,rows=[];for(var i=0;i<N;i++)rows.push([]);
 var T=A.map(function(a){var x=X(a[1]),b=0,bs=1e9;rows.forEach(function(r,i){var s=r.length?Math.max(0,r[r.length-1].x+D-x):0;if(s<bs-.01){bs=s;b=i}});var t={p:a[0],x:x+bs,row:b,b:r[a[0][0]].b,s:zahl(a[1],{u:"",log:q.log})};rows[b].push(t);return t});
 rows.forEach(function(r){var m=97;for(var i=r.length-1;i>=0;i--){r[i].x=Math.max(3,Math.min(r[i].x,m));m=r[i].x-D}});
 return{soll:X(o.v),n:N,tips:T};
}
// Auflösung für Fernseher und Handy
function loesung(o){
 var q=o.q,r=o.res,has=function(f){return o.pl.filter(function(p){return r[p[0]]&&r[p[0]].a!=null&&f(r[p[0]].a)}).map(kopf)};
 if(q.t==="c")return[box("grid2",q.a.map(function(a,i){return box("ans"+(i===o.y?" yes":" no"),[el("b","",i===o.y?"✓":LET.charAt(i)),el("span","",a),box("heads",has(function(v){return v===i}))])}))];
 if(q.t==="o")return[box("ord",o.y.map(function(y,i){return box("ans yes",[el("b","",i+1),box("tx",[el("span","",q.a[y]),o.dd?el("small","",o.dd[i]):null]),box("heads",has(function(v){return v[i]===y}))])}))];
 if(q.t==="n"){
  var li=linie(o),line=box("line",[]);li.tips.forEach(function(a){var t=box("tip r"+a.row+(a.b?" best":""),[kopf(a.p),el("small","",a.s)]);t.style.left=a.x+"%";line.appendChild(t)});
  var s=box("soll",[]);s.style.left=li.soll+"%";line.appendChild(s);
  return[el("div","wert",zahl(o.v,q)),line];
 }
 return[box("grid2",o.l.map(function(x,i){return box("ans"+(x[3]?" yes":" no"),[el("b","",x[3]?"✓":LET.charAt(i)),box("tx",[el("span","",x[0]),x[3]?el("small","","Die echte Erklärung"):x[1].length?el("small","","erfunden von "+names(x[1].map(function(i){return who(o,i)}).filter(Boolean))):el("small","","aus dem Hut gezaubert")]),box("heads",x[2].map(function(i){var p=who(o,i);return p&&kopf(p)}))])}))];
}
function zusatz(o){ // Zeile unter der Auflösung
 var t=[];if(o.i)t.push(o.i);if(o.cr)t.push((o.q.m.k==="img"?"Bild: ":"")+o.cr+(o.q.m.k==="img"?". National Gallery of Art, gemeinfrei":""));
 if(o.no&&o.no.length)t.push(names(o.no.map(function(i){return who(o,i)}).filter(Boolean))+(o.no.length>1?" kannten":" kannte")+" die echte Erklärung.");return t.join(" · ");
}

// ---------- Fernseher ----------
var O=null,lastK="",drawn="",clockEnd=0,clockLen=1,lastTick=0;
function hostTV(){
 if(isLocal)return;if(!subtle){$("msg").textContent="Dieser Browser ist zu alt für die sichere Verbindung. Bitte einen aktuelleren verwenden.";return}
 tv=true;unlock();Moderator.wecken();full(true);awake();screen("lobby");saal3(Spiel.set().d3);Spiel.lead({view:drawTV,arm:arm,stop:halt,qr:drawQR});$("opts").focus();
}
function closeTV(){Spiel.close();Moderator.still();leise(false);tv=false;O=null;lastK=drawn="";show("over",false);screen("start");Welt.leer();$("host").focus()}
// Thronsaal in 3D an- oder ausschalten. Geht es nicht, bleibt das einfache Bild
var kein3=false,alt3=null; // nach einem Fehlschlag erst wieder versuchen, wenn jemand die Einstellung umschaltet
function melde(t){var d=$("melde");d.textContent=t;d.hidden=false;clearTimeout(melde.t);melde.t=setTimeout(function(){d.hidden=true},9000)}
function ohne3(warum){kein3=true;if(tv&&Spiel.on()){Spiel.change("d3",0);if(warum)melde(warum)}drawn=lastK="";if(O&&tv)drawTV(O);fit()}
function saal3(an){
 if(!an){if(Welt.an()){Welt.stopp();drawn=lastK="";fit()}return}
 if(Welt.an()||kein3||isPhone)return;
 Welt.start({aus:ohne3}).then(function(){fit();if(tv){drawn=lastK="";if(O)drawTV(O)}else Welt.parade()}).catch(function(e){kein3=true;if(e&&e.message==="webgl"&&tv)ohne3("Dieser Fernseher kann kein 3D zeigen. Es geht mit dem einfachen Bild weiter.");fit()});
}
function joinUrl(){return location.origin+location.pathname+"?c="+Spiel.code()}
var PQ=$("pqr"),TQ=$("qr");
function drawQR(){
 $("code").textContent=spaced(Spiel.code());
 function go(){[TQ,PQ].forEach(function(i){var q=window.qrcode(0,"M");q.addData(joinUrl());q.make();i.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})})}
 if(window.qrcode)return go();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";s.crossOrigin="anonymous";s.integrity="sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k";s.onload=go;document.head.appendChild(s);
}
function ask(t,a,af,b,bf,c,cf){$("otext").textContent=t;[["oa",a,af],["ob",b,bf],["oc",c,cf]].forEach(function(x){show(x[0],!!x[1]);$(x[0]).textContent=x[1]||"";$(x[0]).onclick=x[2]||null});show("over",true);$("oa").focus()}
function unask(){show("over",false);var f=O&&(O.p==="lobby"?$("go").disabled?$("opts"):$("go"):O.p==="end"?$("again"):$("next"));if(f&&!f.disabled)f.focus()}
function tvNext(){
 var o=O;if(!o||o.p==="load")return;var l=missing(o),k=o.k,go=function(){unask();if(O.k===k)Spiel.force()};
 if(!l.length||(o.p==="reveal"&&typeof o.f.go==="number")||(o.p==="reveal"&&o.fi))return go();
 ask("Es fehlt noch: "+names(l),"Auf alle warten",unask,{door:"Jetzt auslosen",ask:"Jetzt auflösen",write:"Jetzt abstimmen",pick:"Jetzt auflösen"}[o.p]||"Trotzdem weiter",go);
}
function tvMenu(){var k=O&&O.p==="ask"&&!O.fi;ask("Mitspielen geht noch mit dem Code "+spaced(Spiel.code()).replace(/ /g,"\u00a0"),"Weiterspielen",unask,k?"Frage überspringen":"",function(){unask();Spiel.skip()},"Spiel beenden",function(){show("over",false);Spiel.again()})}
function mood(o,p){if(o.p==="reveal"&&o.res){var r=o.res[p[0]];return!r?"n":r.ok||r.p>=700?"j":r.a==null||r.p<300?"t":"n"}return"n"}
function cast(o){ // die Figuren am unteren Rand
 var c=$("cast");
 fill(c,o.pl.map(function(p){
  var r=o.p==="reveal"&&o.res&&o.res[p[0]],s=el("div","act"+(p[4]?"":" off")+(p[5]&&/door|ask|write|pick|reveal/.test(o.p)&&p[4]?" done":"")+(r&&mood(o,p)==="j"?" hop":""));
  s.appendChild(figur(p[2],mood(o,p)));
  var b=box("pod",[el("span","",p[1]),el("b","",dots(p[3]))]);b.style.background=FIGUREN[p[2]].c;s.appendChild(b);
  if(r&&r.p)s.appendChild(el("em","plus","+"+dots(r.p)));return s}));
}
function karte(k,o,i){ // Spielkarte für ein Thema
 var t=thema(k),y=TYPEN[typ(k)],d=box("card",[zeichen(k),el("h3","",t[1]),el("p","",t[1]===y[0]?y[1]:y[0])]);
 var a=zeichen(k),b=zeichen(k);a.className="sy ec";b.className="sy ec re";d.appendChild(a);d.appendChild(b);
 if(o&&o.v)d.appendChild(box("heads",o.v[i].map(function(id){var p=who(o,id);return p&&kopf(p)})));return d;
}
function frage(o){return el("h2",o.q.q.length>95?"xl":o.q.q.length>55?"lg":"",o.q.q)}
function turm(o){ // Finale: jede Figur auf ihrem Turm, oben wartet der Thron
 var N=o.f.fin||10,t=box("turm",[html("thron",THRON)]),row=box("saeulen",o.pl.map(function(p){
  var r=o.res&&o.p==="reveal"&&o.res[p[0]],h=Math.min(N,p[7]),c=box("col"+(p[4]?"":" off"),[]),f=figur(p[2],mood(o,p));if(p[5]&&o.p==="ask")c.className+=" done";
  var s=el("div","stein");s.style.height=h/N*100+"%";s.style.backgroundColor=FIGUREN[p[2]].c;s.style.setProperty("--s",23.1/N+"rem");s.appendChild(f);if(r&&r.up)s.appendChild(el("em","plus","+"+r.up));
  c.appendChild(box("bahn",[s]));c.appendChild(el("span","",p[1]));return c}));
 t.appendChild(row);return t;
}
function drawTV(o){
 O=o;if(o.e!=null){clockEnd=Date.now()+o.e*1000;clockLen=o.lim}else clockEnd=0;rede(o,o.sw==="tv");
 if(o.p==="lobby"&&setView){drawSet();return}
 var now=JSON.stringify(o,function(k,v){return k==="e"?undefined:v})+Spiel.code()+vidOn;if(now===drawn)return;drawn=now;
 var fresh=o.k!==lastK;lastK=o.k;if(fresh)show("over",false);
 if(o.p==="lobby"){if(o.f.d3!==alt3){alt3=o.f.d3;kein3=false}saal3(o.f.d3);return tvLobby(o,fresh)}
 if(o.p==="end")return tvEnd(o,fresh);
 if($("stage").hidden)screen("stage");
 $("stage").className=gross(o)?"gross":o.fi?"fin":/^[bk]/.test(o.top||"")&&/load|ask|reveal/.test(o.p)||o.top==="x"&&/pick|reveal/.test(o.p)?"bild":"";show("cast",!o.fi&&!gross(o));
 var q=o.q,t=o.top&&o.p!=="door"?thema(o.top):null;
 fill($("tag"),gross(o)?[el("b","",q?q.q:"Wie oft wurde dieses Video angeklickt?")]:o.fi?[el("b","","Finale")]:t?[zeichen(o.top),el("b","",t[1])]:[el("b","","Thema wählen")]);
 $("prog").textContent=o.fi?(o.p==="fin"?"":"Frage "+Math.max(1,o.n)):"Runde "+o.r+" von "+o.f.rn+(o.cn>1&&o.n?", Frage "+o.n+" von "+o.cn:"");
 if(o.p==="ask"&&gross(o))$("prog").textContent=(o.nt?o.nt+" ":"")+o.pl.filter(function(p){return p[4]&&p[5]}).length+" von "+o.pl.filter(function(p){return p[4]}).length+" haben getippt";
 var sp=Welt.an()&&!(o.p==="fin"||o.fi&&o.p==="reveal"||o.p==="reveal"&&/^[bk]/.test(o.top||""))?null:spruch(o);fill($("sprech"),gross(o)||!sp?[]:[sp]);show("sprech",!!sp&&!gross(o));
 $("next").textContent={door:"Auslosen",intro:"Los",ask:"Auflösen",write:"Abstimmen",pick:"Auflösen",reveal:o.la===2?o.f.fin?"Zum Finale":"Zur Siegerehrung":"Weiter",fin:"Los"}[o.p]||"Weiter";$("next").disabled=o.p==="load";
 var mid=$("mid"),miss=missing(o);
 if(Welt.an()){ // alles Weitere spielt im Thronsaal
  mid.textContent="";Welt.zeige(o);
  $("w3").textContent=o.p==="reveal"&&!o.fi&&typeof o.f.go!=="number"||o.p==="fin"?miss.length?"Weiter, sobald alle bereit sind. Es fehlt noch: "+names(miss):"Es geht weiter …":o.p==="door"&&!who(o,o.t)?"Tippt am Handy auf eine Karte. Die meisten Stimmen gewinnen.":"";
  if(fresh){if($("over").hidden)$("next").focus();var sd={door:"door",ask:"go",write:"go",fin:"ende",reveal:o.pl.some(function(p){return mood(o,p)==="j"})?"gut":"go"}[o.p];if(sd)play(sd)}
  return fit();
 }
 if(o.p==="door"){
  var tp=who(o,o.t);fill(mid,[el("h2","",tp?tp[1]+" zieht das nächste Thema":"Welches Thema soll es sein?"),box("doors",o.d.map(function(k,i){return karte(k,o,i)})),el("p","leise",tp?"":"Tippt am Handy auf eine Karte. Die meisten Stimmen gewinnen.")]);
 }else if(o.p==="intro"){
  fill(mid,[box("intro",[karte(o.top),box("",[el("h2","",t[1]),el("p","gross",TYPEN[typ(o.top)][1])])])]);
 }else if(o.p==="load"){
  if(fresh){var v=gross(o);fill(mid,[v?box("media vidslot",[]):null,!v?box("mitte",[el("p","gross","Gleich geht's los …")]):null]);placeVid()}
 }else if(o.p==="ask"){
  if(fresh){
   var hint=el("p","leise",o.nt||({c:"Die Antworten stehen auf eurem Handy.",n:"Schätzt am Handy. Wer am nächsten dran ist, bekommt extra.",o:"Bringt die vier Dinge am Handy in die richtige Reihenfolge."}[q.t]));
   var x=q.m?box("duo"+(q.m.k==="img"||q.m.k==="vid"?" weit":""),[media(q.m,false,o),box("",[frage(o),hint])]):box("mitte",[frage(o),hint]);
   fill(mid,gross(o)?[media(q.m,false,o)]:o.fi?[box("duo f",[box("",[q.m?media(q.m,false,o):null,frage(o),hint]),turm(o)])]:[x]);placeVid();
  }else if(o.fi&&!gross(o))upTurm(o);
 }else if(o.p==="write"){
  if(fresh)fill(mid,[box("mitte",[el("p","leise","Was bedeutet das?"),el("h2","wort",q.w),el("p","gross","Erfindet am Handy eine Erklärung, die alle glauben. 400 Punkte für jeden, der darauf hereinfällt, 800 fürs Erkennen der echten."),o.nt?el("p","leise",o.nt):null])]);
 }else if(o.p==="pick"){
  if(fresh)fill(mid,[el("h2","",q.q),box("grid2",o.l.map(function(x,i){return box("ans",[el("b","",LET.charAt(i)),el("span","",x)])}))]);
 }else if(o.p==="reveal"){
  var z=zusatz(o),W=el("p","leise warte",o.fi||typeof o.f.go==="number"?"":miss.length?"Weiter, sobald alle bereit sind. Es fehlt noch: "+names(miss):"Es geht weiter …");
  if(fresh){
   var L=loesung(o),M=q.m&&!o.fi?media(q.m,true,o):null,body=box("loes",[el("h3","",q.q)].concat(L,[z?el("p","zusatz",z):null]));
   fill(mid,[o.fi?box("duo f",[body,turm(o)]):M?box("duo",[M,body]):body,W]);placeVid();
   play(o.pl.some(function(p){return mood(o,p)==="j"})?"gut":"go");
   if(o.fi)turmAlt(o);
  }else{var w=mid.querySelector(".warte");if(w)w.textContent=W.textContent}
 }else if(o.p==="fin"){
  if(fresh){fill(mid,[box("duo f",[box("",[el("h2","","Der Weg zum Thron"),el("p","gross","Richtige Antwort: eine Stufe höher. Die schnellste: zwei. Wer zuerst oben ankommt, gewinnt das Spiel."),el("p","gross","Eure Punkte geben den Vorsprung."),W=el("p","leise warte","")]),turm(o)])]);play("ende")}
  $("mid").querySelector(".warte").textContent=miss.length?"Los geht's, sobald alle bereit sind. Es fehlt noch: "+names(miss):"Es geht los …";
 }
 if(!o.fi)cast(o);
 if(fresh){if($("over").hidden)$("next").focus();if(o.p==="door")play("door");if(o.p==="ask"||o.p==="write")play("go");}
 fit();
}
function upTurm(o){var c=document.querySelectorAll(".col");o.pl.forEach(function(p,i){if(c[i])c[i].className="col"+(p[4]?"":" off")+(p[5]?" done":"")})}
function turmAlt(o){ // erst alte Höhe zeigen, dann wachsen lassen
 var N=o.f.fin||10,s=document.querySelectorAll(".stein");o.pl.forEach(function(p,i){var r=o.res[p[0]];if(!s[i]||!r||!r.up)return;s[i].style.height=Math.min(N,p[7]-r.up)/N*100+"%";setTimeout(function(){s[i].style.height=Math.min(N,p[7])/N*100+"%"},700)});
}
function arten(f){var l=SETS.filter(function(s){return s[0]==="typ"})[0][3];return f.typ.length===l.length?"alle Spielarten":(f.typ.length===1?"nur ":"")+l.filter(function(x){return f.typ.indexOf(x[0])>=0}).map(function(x){return x[1]}).join(", ").replace(/, ([^,]*)$/," und $1")}
function summary(f){return f.rn+" Runden mit je "+(f.qn===1?"einer Frage":f.qn+" Fragen")+", "+arten(f)+", "+f.sec+" s Zeit"+(f.fin?", Finale mit "+f.fin+" Stufen":", ohne Finale")+"."}
function tvLobby(o,fresh){
 if($("lobby").hidden)screen("lobby");var m=missing(o),n=o.pl.filter(function(p){return p[4]}).length;
 fill($("who"),o.pl.map(function(p){var b=btn("act"+(p[4]?"":" off")+(p[5]&&p[4]?" done":""),"",function(){ask(p[1]+" aus der Runde nehmen?","Behalten",unask,"Entfernen",function(){unask();Spiel.kick(p[0])})});b.appendChild(figur(p[2],p[5]?"j":"n"));var d=box("pod",[el("span","",p[1]),el("small","",!p[4]?"weg":p[5]?"bereit":"noch nicht bereit")]);d.style.background=FIGUREN[p[2]].c;b.appendChild(d);return b}));
 $("hint").textContent=!Spiel.code()?"Verbindung wird aufgebaut …":(o.nt?o.nt+" ":"")+(!n?"Noch ist niemand da. Bis zu 10 Handys können mitmachen.":m.length?"Es fehlt noch: "+names(m):"Alle bereit!");
 $("sum").textContent=summary(o.f)+({tv:" Der Herold spricht über den Fernseher.",handy:" Der Herold spricht über das Handy"+(who(o,o.c)?" von "+who(o,o.c)[1]:"")+"."}[o.sw]||"");$("go").disabled=!n||!!m.length;
 if(!$("go").disabled&&$("over").hidden&&(document.activeElement===document.body||document.activeElement===$("opts")))$("go").focus();Welt.zeige(o);fit();
}
function sieger(o){var l=rank(o),a=l[0];return l.filter(function(p){return(!o.f.fin||p[7]===a[7])&&p[3]===a[3]})}
function awards(o){return box("aw",o.aw.map(function(a){var p=who(o,a[2]);return p?box("",[kopf(p),box("",[el("b","",a[0]+": "+p[1]),el("small","",a[1]+" ("+a[3]+")")])]):null}))}
function endList(o){return rank(o).map(function(p){return box("",[kopf(p),el("span","",p[1]),el("b","",(o.f.fin?"Stufe "+Math.min(o.f.fin,p[7])+", ":"")+dots(p[3])+" Punkte")])})}
function tvEnd(o,fresh){
 if($("end").hidden)screen("end");var w=sieger(o);
 fill($("champf"),[html("thron",THRON)].concat(w.slice(0,3).map(function(p){return figur(p[2],"j")})));$("champ").textContent=w.length>1?names(w)+" teilen sich den Thron!":w[0][1]+" besteigt den Thron!";
 $("ctitle").textContent=w.length===1?FIGUREN[w[0][2]].n+" regiert ab sofort alles.":"";fill($("final"),endList(o));fill($("awards"),[awards(o)]);$("awards").parentNode.className=o.aw.length?"duo":"duo eins";
 var fe=missing(o);$("ewait").textContent=!fe.length?"":"Neue Runde, sobald alle bereit sind."+(document.documentElement.className.indexOf("d3")>=0&&fe.length>3?" Es fehlen noch "+fe.length+".":" Es fehlt noch: "+names(fe));$("final").className=o.pl.length>7?"eng":"";
 if(fresh){$("again").focus();play("ende")}Welt.zeige(o);fit();
}
setInterval(function(){ // Uhr
 if(!O||!(tv||isPhone))return;var on=clockEnd&&O.p!=="intro",s=Math.max(0,clockEnd-Date.now())/1000,c=tv?$("clock"):$("pclock"),b=tv?$("bar"):$("pbar"),n=Math.ceil(s);
 c.textContent=on?n:"";c.className="clock"+(on&&n<=5?" late":"");b.style.transform="scaleX("+(on?Math.min(1,s/clockLen):0)+")";
 if(on&&n<=5&&n>0&&n!==lastTick&&Spiel.on()&&/ask|pick/.test(O.p)){lastTick=n;play("tick")}
},200);
$("host").onclick=hostTV;$("play1").onclick=function(){location.search="?c="};$("solo").onclick=function(){location.search="?h=1"};
$("go").onclick=function(){Spiel.start()};$("leave").onclick=closeTV;$("next").onclick=tvNext;$("menu").onclick=tvMenu;$("again").onclick=function(){Spiel.again()};

// ---------- Einstellungen ----------
var setView=null; // {get,set,done,ph}, solange die Seite offen ist
function drawSet(){
 if(!setView||$("settings").hidden)return;var now=setView.get(),a=document.activeElement&&document.activeElement.getAttribute("data-s");
 fill($("setl"),SETS.map(function(s){
  var r=el("div","srow"),m=el("div","mix");r.setAttribute("role","group");r.setAttribute("aria-label",s[1]);r.appendChild(box("",[el("b","",s[1]),s[4]?el("small","","Tippt an, was ihr spielen wollt. Mehrere gehen auch."):null]));
  if(s[4]){var al=now[s[0]].length===s[3].length,ab=btn(al?"on":"","Alle",function(){setView.set(s[0],"*");drawSet()});ab.setAttribute("aria-pressed",al);ab.setAttribute("data-s",s[0]+":*");m.appendChild(ab)}
  s[3].forEach(function(v){var on=s[4]?!al&&now[s[0]].indexOf(v[0])>=0:now[s[0]]===v[0],b=btn(on?"on":"",v[1],function(){setView.set(s[0],v[0]);drawSet()});b.setAttribute("aria-pressed",on);b.setAttribute("data-s",s[0]+":"+v[0]);m.appendChild(b)});
  r.appendChild(m);return r}));
 if(a){var f=$("setl").querySelector('[data-s="'+a+'"]');if(f)f.focus()}
}
function openSet(v){setView=v;screen("settings");drawSet();fit();scrollTo(0,0);$("sok").focus()}
function closeSet(){if(!setView)return;var d=setView.done;setView=null;d()}
$("sok").onclick=closeSet;$("sdef").onclick=function(){if(setView){setView.set("*",0);drawSet()}};
$("opts").onclick=function(){openSet({get:Spiel.set,set:Spiel.change,done:function(){screen("lobby");drawn="";drawTV(O);$("opts").focus()}})};

// ---------- Fernbedienung ----------
var backAt=0;
function back(){
 if(Date.now()-backAt<400)return;backAt=Date.now();
 if(!$("over").hidden)$("oa").click();else if(setView)closeSet();else if(O&&O.p==="lobby")closeTV();else if(O&&O.p==="end")Spiel.again();else tvMenu();
}
document.addEventListener("keydown",function(e){
 if(isPhone)return;var k=e.keyCode,a=document.activeElement||document.body;
 if(k===461||k===10009||k===27){if(tv){e.preventDefault();back()}return}
 if(k===13&&e.repeat){e.preventDefault();return}
 if(k===70&&a.tagName!=="INPUT"&&!e.ctrlKey&&!e.metaKey){full(!isFS());return}
 if(k<37||k>40||a.tagName==="INPUT")return;
 e.preventDefault();var dx=k===37?-1:k===39?1:0,dy=k===38?-1:k===40?1:0,best=null,bd=1e9,ov=!$("over").hidden;
 var l=Array.prototype.filter.call(document.querySelectorAll("button"),function(b){return!b.disabled&&!b.hidden&&(ov?$("over").contains(b):b.offsetParent!==null||b.id==="fs")});
 if(l.indexOf(a)<0){if(l[0])l[0].focus();return}var A=a.getBoundingClientRect();
 l.forEach(function(b){var B=b.getBoundingClientRect(),x=(B.left+B.right-A.left-A.right)/2,y=(B.top+B.bottom-A.top-A.bottom)/2;
  if(b===a||(dx?x*dx<5||(B.top>=A.bottom||B.bottom<=A.top):y*dy<5))return;var ovl=dx||(B.left<A.right&&B.right>A.left),d=Math.abs(dx?x:y)+Math.abs(dx?y:x)*(ovl?.2:2);if(d<bd){bd=d;best=b}});
 if(best)best.focus();
});
window.WMM={SY:SY,linie:linie,mood:mood,placeVid:placeVid,$:$,pqr:PQ,show:show,el:el,fill:fill,box:box,btn:btn,html:html,LET:LET,zeichen:zeichen,figur:figur,kopf:kopf,marke:marke,who:who,names:names,missing:missing,rank:rank,screen:screen,fit:fit,unlock:unlock,awake:awake,play:play,arm:arm,halt:halt,media:media,loesung:loesung,zusatz:zusatz,antwort:antwort,mass:mass,gross:gross,rede:rede,spruch:spruch,karte:karte,summary:summary,sieger:sieger,awards:awards,endList:endList,drawQR:drawQR,openSet:openSet,closeSet:closeSet,ask:ask,unask:function(){show("over",false)},THRON:THRON,
 phone:function(){isPhone=true},state:function(o){O=o;if(o.e!=null){clockEnd=Date.now()+o.e*1000;clockLen=o.lim}else clockEnd=0},redrawSet:drawSet,setOpen:function(){return!!setView}};
var isLocal=!/^https?:$/.test(location.protocol);
if(isLocal){$("msg").textContent="Bitte über die https-Adresse öffnen, als Datei funktioniert das Spiel nicht.";$("host").disabled=true}
fill($("parade"),shuffle(FIGUREN.map(function(f,i){return i})).slice(0,13).map(function(f,i){return figur(f,i%3===1?"j":"n")}));
fsLabel();screen("start");
if(!/[?&][ch]=/.test(location.search)&&window.innerWidth>=900&&window.innerWidth>window.innerHeight&&Spiel.set().d3)saal3(1);
})();
