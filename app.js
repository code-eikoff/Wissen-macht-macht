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
 function p(d){return'<path d="'+d+'"/>'}
 var Z={w:p("M50 27C40 19 25 17 12 20v53c13-3 28-1 38 7 10-8 25-10 38-7V20c-13-3-28-1-38 7zM50 27v53"),
 b:p("M12 17h76v66H12zM23 28h54v44H23zM23 66l16-18 12 12 9-8 17 16M61 42a4 4 0 1 0 .1 0"),
 m:p("M37 75V24l43-10v52M37 38l43-10")+'<ellipse cx="26" cy="76" rx="11" ry="8.5"/><ellipse cx="69" cy="67" rx="11" ry="8.5"/>',
 k:p("M18 22h64q8 0 8 8v40q0 8-8 8H18q-8 0-8-8V30q0-8 8-8zM43 37v26l22-13z"),
 x:p("M18 22c20 8 44 8 64 0 3 32-8 58-32 63C26 80 15 54 18 22zM31 43c5-5 11-5 15 1M54 44c4-6 10-6 15-1M36 61c9 8 19 8 28 0"),
 s:p("M50 15v68M33 84h34M20 28h60M20 28L9 56c2 9 20 9 22 0zM80 28L69 56c2 9 20 9 22 0zM9 56h22M69 56h22"),
 r:p("M12 86V68h19V50h19V32h19V14h19v72z"),
 g:p("M36 46V20a8 8 0 0 1 16 0v24M52 44v-6a8 8 0 0 1 16 0v10M68 46a8 8 0 0 1 16 0v14c0 18-10 28-26 28-14 0-20-6-26-16L18 56c-4-8 6-14 12-8l6 8M26 24a20 20 0 0 1 10-16M62 24a20 20 0 0 0-10-16"),
 p:p("M34 20a13 13 0 1 0 .1 0M66 20a13 13 0 1 0 .1 0M10 82c2-20 12-28 24-28 6 0 12 2 16 7 4-5 10-7 16-7 12 0 22 8 24 28z"),
 "p:m":p("M12 18h76v44H12zM12 76h76M26 86h48M24 54l14-16 12 12 10-8 16 12"),"p:e":p("M50 14v72M14 34h24M14 34l10-10M14 34l10 10M86 62H62M86 62L76 52M86 62L76 72"),
 "w:c":p("M14 62V50l10-22h52l10 22v12M10 62h80v14H10zM24 28l-6 20h64M24 76v8M76 76v8M26 62l0 .1M74 62l0 .1"),"w:d":p("M44 10l14 8 14-2 6 14-4 12 8 14-12 12 4 12-14 6-16-4-14 6-6-14 4-14-8-12 6-14 14-4z"),
 "w:i":p("M14 46V18h28l44 44-28 28zM32 34a4 4 0 1 0 .1 0"),"w:j":p("M16 44h68v44H16zM10 28h80v16H10zM50 28v60M50 28C34 28 28 10 40 10c8 0 10 10 10 18 0-8 2-18 10-18 12 0 6 18-10 18"),
 "w:v":p("M20 56h60M28 56c0-26 6-36 22-36s22 10 22 36M30 70a10 10 0 1 0 .1 0M70 70a10 10 0 1 0 .1 0M40 76q10-6 20 0"),"w:x":p("M50 30a20 20 0 1 0 .1 0M22 66C8 76 6 84 14 84c14 0 52-26 68-52 6-10 2-16-10-10M78 74l0 .1M18 24l0 .1M84 58l0 .1"),
 "w:y":p("M62 8L30 52h20L38 92l36-52H52z"),"w:Z":p("M50 14c-20 0-32 13-32 30 0 12 6 18 12 22v14h40V66c6-4 12-10 12-22 0-17-12-30-32-30zM38 44a5 5 0 1 0 .1 0M62 44a5 5 0 1 0 .1 0M44 80v8M56 80v8M50 58l-3 6h6z"),"w:q":p("M50 36a26 26 0 1 0 .1 0M34 38L20 10h20l10 22M66 38l14-28H60M44 56l8-6v26M44 76h16"),
 // eigene Zeichen der Wissensthemen, sonst gilt das Buch
 "w:n":p("M22 80C14 40 38 16 82 18 86 62 62 86 24 74M16 86C28 66 42 52 60 40"),
 "w:g":p("M20 18h60M20 82h60M28 28h44M28 72h44M34 28v44M50 28v44M66 28v44M24 18v10h52V18M24 82V72h52v10"),
 "w:e":p("M50 12a38 38 0 1 0 .1 0M12 50h76M50 12c-22 22-22 54 0 76M50 12c22 22 22 54 0 76M19 30c18 9 44 9 62 0M19 70c18-9 44-9 62 0"),
 "w:f":p("M12 42h76v42H12zM12 42l-3-15 73-15 3 15zM30 23l9 13M52 18l9 13"),
 "w:k":p("M30 14v72M18 14v20q0 12 12 12t12-12V14M68 86V14c-14 8-18 26-14 42h14"),
 "w:s":p("M30 16h40v24q0 20-20 20T30 40zM30 22H14q0 22 18 24M70 22h16q0 22-18 24M50 60v16M34 86h32M40 76h20v10H40z"),
 "w:w":p("M40 14h20M44 14v26L20 78q-4 8 6 8h48q10 0 6-8L56 40V14M31 62h38M44 74l0 .1M56 70l0 .1"),
 "w:m":p("M50 12a38 38 0 1 0 .1 0M50 38a12 12 0 1 0 .1 0M50 50l0 .1M50 24a26 26 0 0 1 26 26M50 76a26 26 0 0 1-26-26"),
 "w:b":p("M50 84C24 66 12 52 12 36 12 14 42 10 50 30 58 10 88 14 88 36 88 52 76 66 50 84zM16 50h18l8-14 12 26 8-12h22"),
 "w:u":p("M36 68C36 56 24 52 24 36a26 26 0 0 1 52 0c0 16-12 20-12 32zM38 78h24M43 88h14M42 40l8 8 8-8"),
 "w:p":p("M30 30h40c14 0 20 40 14 48-8 8-16-10-24-10H40c-8 0-16 18-24 10-6-8 0-48 14-48zM34 42v14M27 49h14M64 44l0 .1M72 53l0 .1"),
 "w:z":p("M14 18h72L50 56zM50 56v30M32 86h36M28 32h44M66 10L54 28"),
 "w:o":p("M12 38L50 14l38 24zM20 38v34M40 38v34M60 38v34M80 38v34M14 72h72M10 84h80"),
 "w:t":p("M50 14C26 14 10 30 10 50s16 36 38 36c8 0 9-6 6-11-4-8 2-13 10-13h12c10 0 14-6 14-14C90 28 72 14 50 14zM30 46a5 5 0 1 0 .1 0M44 28a5 5 0 1 0 .1 0M64 30a5 5 0 1 0 .1 0M30 62a5 5 0 1 0 .1 0"),
 "w:r":p("M14 18h72v48H50L32 84V66H14zM30 36h40M30 48h26"),
 "w:h":p("M50 88C32 66 22 52 22 38a28 28 0 0 1 56 0c0 14-10 28-28 50zM50 26a12 12 0 1 0 .1 0"),
 "b:f":p("M24 12v76M24 18h56L66 35l14 17H24"),"b:p":p("M50 14a18 20 0 1 0 .1 0M16 86c2-22 16-30 34-30s32 8 34 30z"),"b:z":p("M42 14a28 28 0 1 0 .1 0M62 62l24 24M42 30v24M30 42h24"),"b:e":p("M50 12a38 38 0 1 0 .1 0M36 40l0 .1M64 40l0 .1M30 58q20 24 40 0"),"b:u":p("M12 24l25-10 26 10 25-10v62L63 86 37 76 12 86zM37 14v62M63 24v62")},o={};
 for(var k in Z)o[k]='<g fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+Z[k]+'</g>';return o;
})();
function sym(k){return SY[k]||SY[typ(k)]}
function zeichen(k){return html("sy",'<svg viewBox="0 0 100 100" aria-hidden="true">'+sym(k)+'</svg>')}
var THRON='<svg viewBox="0 0 200 190" aria-hidden="true"><path d="M46 128V34q0-8 8-8h92q8 0 8 8v94z" fill="#d2a857"/><path d="M60 118V46q40-14 80 0v72z" fill="#b3262e"/><path d="M52 26l-5-20 24 10 29-13 29 13 24-10-5 20z" fill="#d2a857"/><path d="M27 100h20v52H27zM153 100h20v52h-20z" fill="#b98f45"/><path d="M40 124h120v32H40z" fill="#99202a"/><path d="M36 156h16v28H36zM148 156h16v28h-16z" fill="#8a6a30"/><path d="M80 66l0 .1M100 60l0 .1M120 66l0 .1M80 90l0 .1M100 86l0 .1M120 90l0 .1" stroke="#d2a857" stroke-width="5" stroke-linecap="round"/></svg>';
// Figuren als Foto des 3D-Modells. Solange die Fotos noch entstehen oder das Gerät kein 3D kann, springt die flache Zeichnung ein
function malFig(d){var i=+d.getAttribute("data-f"),s=figurBild(i,d.getAttribute("data-m"));if(s){var g=el("img");g.alt="";g.src=s;fill(d,[g])}else d.innerHTML=figurSVG(i);return d}
function figurBild(i,m){var s=Modelle.foto(i,m);return s?Selfie.mix(i,m,s):""}
function figurNeu(){Array.prototype.forEach.call(document.querySelectorAll("[data-f]"),malFig);Welt.gesichter()}
var ichFig=null; // vor dem Beitritt: die eigene Figur trägt schon das eigene Gesicht
var neuT=0;Selfie.binde(function(){clearTimeout(neuT);neuT=setTimeout(figurNeu,30)},function(i){if(O&&(tv||O.pl)){var p=O.pl.filter(function(q){return q[2]===i})[0];if(p&&p[8])return p[0]}return ichFig&&ichFig[0]===i&&(!O||O.p==="lobby")?ichFig[1]:null});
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
function screen(n){SCREENS.forEach(function(s){show(s,s===n)});Hinweis.zeigen(n);fit()}
// Handy: nichts soll über den Rand ragen. Erst etwas kleiner schreiben, dann Beiwerk (data-w, kleine Zahl zuerst) weglassen, dann weiter verkleinern
function fitMob(R,s,size){
 var m=s.id==="phone"?$("pmain"):s,W=Array.prototype.slice.call(m.querySelectorAll("[data-w]")).sort(function(a,b){return a.getAttribute("data-w")-b.getAttribute("data-w")}),klein=size*.86,min=13;
 W.forEach(function(e){e.classList.remove("raus")});s.classList.remove("rollt");s.classList.remove("knapp");
 for(var i=0;i<40;i++){
  if(fitS!==size){fitS=size;R.style.fontSize=size+"px"}
  if(m.scrollHeight<=m.clientHeight+1)return;
  if(size<=klein&&!s.classList.contains("knapp"))s.classList.add("knapp"); // erst das Bild etwas kleiner, dann Beiwerk weg
  else if(size>klein||!W.length&&size>min)size=Math.max(W.length?klein:min,size*.965);else if(W.length)W.shift().classList.add("raus");else break;
 }
 if(m.scrollHeight>m.clientHeight+1)s.classList.add("rollt"); // letzter Ausweg auf winzigen Schirmen
}
function fit(){
 var R=document.documentElement,W=window.innerWidth,H=window.innerHeight,s=SCREENS.filter(function(n){return!$(n).hidden})[0];if(!s||!W||!H)return;
 var a=document.activeElement;if(a&&(a.type==="text"||a.tagName==="TEXTAREA")&&fitS)return; // Tastatur offen
 var tall=W<H*1.05,mob=isPhone||s==="join"||(s==="settings"&&setView&&setView.ph),min=mob?12:4.5,size=mob?Math.max(15.5,Math.min(19,W/22)):tall?Math.min(W/25,H/44):Math.min(W/80,H/45);
 R.className=(tall?"tall ":"")+(mob?"mob ":"")+(Welt.an()?"d3":"");
 if(fitH!==H){fitH=H;R.style.setProperty("--h",H+"px")}
 if(mob){fitMob(R,$(s),size);placeVid();return}
 for(var i=0;i<14;i++){
  if(fitS!==size){fitS=size;R.style.fontSize=size+"px"}
  if(size<=min)break;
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
var fsAus=0;$("fs").onclick=function(){fsAus=isFS()?1:0;full(!isFS())};document.addEventListener("fullscreenchange",fsLabel);document.addEventListener("webkitfullscreenchange",fsLabel);
var lockW=null;function awake(){if(navigator.wakeLock&&!document.hidden&&(!lockW||lockW.released))navigator.wakeLock.request("screen").then(function(l){lockW=l}).catch(function(){})}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&(tv||isPhone))awake()});

// ---------- Klang: im Browser erzeugt, keine Dateien. Pauke, Glocke, Holz und gedämpftes Blech statt Piepsen ----------
var AC=null,BUS=null,RAU=null;
function bus(){if(BUS)return BUS;var f=AC.createBiquadFilter(),g=AC.createGain(),c=AC.createDynamicsCompressor();f.type="lowpass";f.frequency.value=6800;g.gain.value=.6;f.connect(g);g.connect(c);c.connect(AC.destination);return BUS=f}
function huelle(at,an,ab,v){var g=AC.createGain(),t=AC.currentTime+at;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+an);g.gain.exponentialRampToValueAtTime(.0001,t+an+ab);g.connect(bus());return g}
function schwing(typ,f,at,an,ab,v,ziel,ende){var o=AC.createOscillator(),t=AC.currentTime+at;o.type=typ;o.frequency.setValueAtTime(f,t);if(ende)o.frequency.exponentialRampToValueAtTime(ende,t+ab*.6);o.connect(ziel||huelle(at,an,ab,v));o.start(t);o.stop(t+an+ab+.05);return o}
function rauschen(at,an,ab,v,art,f0,f1,q){
 if(!RAU){var n=AC.sampleRate|0;RAU=AC.createBuffer(1,n,n);var d=RAU.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1}
 var b=AC.createBufferSource(),f=AC.createBiquadFilter(),t=AC.currentTime+at;b.buffer=RAU;b.loop=true;f.type=art;f.Q.value=q||.8;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+an+ab);b.connect(f);f.connect(huelle(at,an,ab,v));b.start(t,Math.random()*.5);b.stop(t+an+ab+.05);
}
function glocke(f,at,v){[[1,1,1.5],[2.01,.42,.9],[2.76,.22,.6],[5.4,.09,.3]].forEach(function(p){schwing("sine",f*p[0],at,.004,p[2],v*p[1])})}
function pauke(f,at,v){schwing("sine",f*1.35,at,.004,.75,v,null,f);rauschen(at,.002,.09,v*.5,"lowpass",420)}
function holz(at,v,f){schwing("sine",f||1150,at,.002,.05,v,null,(f||1150)*.7);rauschen(at,.001,.022,v*.7,"bandpass",2300,0,3)}
function blech(l,at,d,v){ // gedämpfte Bläser: zwei leicht verstimmte Sägezähne, der Filter öffnet sich langsam
 l.forEach(function(f){var g=huelle(at,.05,d,v),k=AC.createBiquadFilter(),t=AC.currentTime+at;k.type="lowpass";k.Q.value=.9;k.frequency.setValueAtTime(f*1.4,t);k.frequency.linearRampToValueAtTime(f*4.2,t+.12);k.frequency.exponentialRampToValueAtTime(f*1.6,t+d);k.connect(g);[-4,4].forEach(function(c){var o=schwing("sawtooth",f,at,.05,d,v,k);if(o.detune)o.detune.value=c})});
}
var SOUND={tick:function(){holz(0,.12)},klick:function(){holz(0,.07,820)},
 horn:function(){[0,.17,.34].forEach(function(t,i){blech([466.2,587.3,740],t,i===2?.55:.12,.04)})},
 oje:function(){[233.1,220,207.7].forEach(function(f,i){blech([f],i*.3,.26,.06)});blech([196],.9,.9,.065)},
 kratz:function(){rauschen(0,.005,.16,.22,"bandpass",2600,320,5);rauschen(.18,.005,.14,.18,"bandpass",500,2400,5);holz(.36,.08,500)},
 pop:function(){schwing("sine",420,0,.004,.09,.07,null,900)},
 door:function(){[0,.13,.26].forEach(function(t){rauschen(t,.03,.13,.1,"bandpass",900,2600,.9)});holz(.42,.05,600)},
 go:function(){pauke(82,0,.34)},
 gut:function(){glocke(659.3,0,.13);glocke(987.8,.13,.11)},
 leer:function(){blech([155.6],0,.34,.05);blech([146.8],.3,.8,.055);pauke(73,.3,.16)},
 fin:function(){pauke(73,0,.3);pauke(73,.22,.22);pauke(98,.44,.36);blech([146.8,220,293.7],.44,1.5,.032)},
 ende:function(){pauke(98,0,.34);blech([196,246.9],0,.28,.04);blech([196,293.7],.3,.28,.04);blech([246.9,293.7,392],.6,.34,.04);pauke(98,1,.38);blech([196,246.9,293.7,392,493.9],1,2,.034);[784,987.8,1174.7].forEach(function(f,i){glocke(f,1.15+i*.14,.05)})}};
function play(n){if(AC&&Spiel.on()&&Spiel.set().snd)try{SOUND[n]()}catch(e){}}
function unlock(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}audio.src=SILENCE;var p=audio.play();if(p&&p.catch)p.catch(function(){})}

// ---------- Bild, Ton und Video bereitstellen (nur auf dem leitenden Gerät) ----------
// Fernseher und Handys zeigen gern selbst an, was gerade läuft. Dort soll nichts vom Song verraten werden
if(navigator.mediaSession&&window.MediaMetadata)try{navigator.mediaSession.metadata=new MediaMetadata({title:"Wissen macht Macht",artist:"Welcher Song ist das?",artwork:[]})}catch(e){}
var audio=new Audio(),yt=null,ytReady=null,vidOn=false,ys=null,vorab=null,zaeh=0;audio.preload="auto";
var SILENCE=(function(){var n=800,s="RIFF",le=function(v,b){for(var o="",i=0;i<b;i++)o+=String.fromCharCode(v>>(8*i)&255);return o};s+=le(36+n,4)+"WAVEfmt "+le(16,4)+le(1,2)+le(1,2)+le(8000,4)+le(8000,4)+le(1,2)+le(8,2)+"data"+le(n,4);for(var i=0;i<n;i++)s+="\x80";return"data:audio/wav;base64,"+btoa(s)})();
var EMO="https://cdn.jsdelivr.net/npm/@twemoji/svg@15.0.0/";
function thumb(id){return!Hinweis.yt()?Hinweis.LEER:"https://i.ytimg.com/vi/"+encodeURIComponent(id)+"/hqdefault.jpg"}
function arm(q,cb){
 var m=q.m;if(m.k==="form")return cb(true);
 if(m.k==="emo"){var l=emojiNamen(m.u),n=l.length;l.forEach(function(x){var i=new Image();i.onload=i.onerror=function(){if(--n===0)cb(true)};i.src=EMO+x[0]+".svg"});return}
 if(m.k==="ton"){
  audio.loop=true;audio.volume=duck?.22:1;audio.onplaying=function(){show("sound",false);cb(true)};audio.onerror=function(){cb(false)};audio.src=m.u;
  var p=audio.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==="NotAllowedError"){show("sound",true);cb(true)}});return;
 }
 if(m.k==="vid"&&tv&&Spiel.set().vid==="play"){video(m.u,cb);return}
 var i=new Image();i.onload=function(){if(i.naturalHeight)RATIO[m.u]=i.naturalWidth/i.naturalHeight;cb(true)};i.onerror=function(){cb(false)};i.src=m.k==="vid"?thumb(m.u):m.u;
}
function halt(soft){if(soft)return;audio.onerror=audio.onplaying=null;audio.pause();show("sound",false);killVid()}
$("sound").onclick=function(){if(ys){tonFest();return}if(!yt)unlock();var m=Spiel.song();if(yt&&yt.unMute){yt.unMute();yt.playVideo()}else if(m&&m.k==="ton"){audio.src=m.u;audio.loop=true;audio.play()}show("sound",false)};
function loadYT(){if(!ytReady)ytReady=new Promise(function(ok,no){window.onYouTubeIframeAPIReady=ok;var s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.onerror=function(){ytReady=null;no(new Error("yt"))};document.head.appendChild(s)});return ytReady}
// Ein Video läuft in einem eigenen Kasten. Es gibt zwei: Während der Ansage lädt das nächste schon stumm und unsichtbar vor,
// denn mit Werbeblocker lässt sich YouTube beim Start gern einige Sekunden Zeit.
function spieler(id){
 var kasten=$("vid").childNodes.length?$("vid2"):$("vid"),v={id:id,b:kasten,da:false,an:false,weg:false,err:false},f=document.createElement("iframe");
 f.id="yt"+(++zaeh);f.title="YouTube-Video";f.tabIndex=-1; // iframe selbst anlegen, damit die Referrer-Regel sicher gesetzt ist (sonst Fehler 153)
 f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");f.setAttribute("allow","autoplay; encrypted-media; picture-in-picture");
 f.src="https://www.youtube.com/embed/"+encodeURIComponent(id)+"?enablejsapi=1&autoplay=1&mute=1&controls=0&rel=0&playsinline=1&fs=0&iv_load_policy=3&origin="+encodeURIComponent(location.origin);
 kasten.style.cssText="";kasten.className="vidbox vorab";kasten.hidden=false;kasten.appendChild(f);
 loadYT().then(function(){if(v.weg)return;v.p=new YT.Player(f.id,{events:{
  onReady:function(e){if(v.weg)return;v.da=true;e.target.mute();e.target.playVideo()},
  onStateChange:function(e){if(v.weg)return;if(e.data===1&&!v.an){e.target.pauseVideo();e.target.seekTo(0,true)}if(e.data===0&&v.an)e.target.playVideo()},
  onError:function(){v.err=true}}})}).catch(function(){v.err=v.netz=true});
 return v;
}
function wegmit(v){if(!v)return;v.weg=true;if(v.p)try{v.p.destroy()}catch(e){}v.b.textContent="";v.b.hidden=true}
function killVid(alles){if(ys){wegmit(ys);ys=yt=null;show("sound",false)}if(alles){wegmit(vorab);vorab=null}vidOn=false}
function vorladen(q){ // nächste Frage ist ein Video: schon mal anlaufen lassen
 if(!tv||!q||!q.m||q.m.k!=="vid"||Spiel.set().vid!=="play"||vorab&&vorab.id===q.m.u||ys&&ys.id===q.m.u)return;wegmit(vorab);vorab=spieler(q.m.u);
}
function zeitVon(p){try{return p&&p.getCurrentTime?p.getCurrentTime()||0:0}catch(e){return 0}}
function zustand(p){try{return p&&p.getPlayerState?p.getPlayerState():-1}catch(e){return -1}}
var lahm=0; // wie oft ein Video gar nicht in Gang kam
function video(id,cb){ // cb erst, wenn das Bild wirklich läuft. So lange steht die Uhr
 killVid();var v=vorab&&vorab.id===id&&!vorab.err?vorab:null;if(!v){wegmit(vorab);v=spieler(id)}vorab=null;
 v.an=true;ys=v;v.b.className="vidbox";vidOn=true;placeVid();var t0=Date.now(),frist=lahm>1?9000:25000,los=false,ruhig=0;
 (function schau(){
  if(v.weg||ys!==v)return;
  if(v.err&&!v.netz){killVid();cb(false);return} // gesperrtes Video: ein anderes nehmen
  if(v.da&&!los){los=true;yt=v.p;v.p.playVideo()}
  var z=zustand(v.p);if(los&&z===1&&zeitVon(v.p)>.15){lahm=0;tonAn(v);cb(true);return}
  if(v.netz||Date.now()-t0>frist){lahm++;killVid();cb(true);return} // YouTube antwortet nicht: mit dem Vorschaubild spielen
  if(los&&(z===-1||z===5||z===2)){if(++ruhig===25){show("sound",true);$("sound").focus()}}else ruhig=0; // Browser verbietet auch den stummen Start
  setTimeout(schau,200);
 })();
}
// Videos starten stumm, das erlaubt jeder Browser. Sobald das Bild läuft, geht der Ton an. Verbietet der Browser das, bleibt ein Knopf
function laut(p){p.unMute();if(p.setVolume)p.setVolume(duck?18:100)}
function tonAn(v){
 try{laut(v.p)}catch(e){return}
 setTimeout(function(){if(ys!==v)return;var z=zustand(v.p),still=v.p.isMuted&&v.p.isMuted();if(z===1&&!still||z===3)return;if(z!==1){v.p.mute();v.p.playVideo()}show("sound",true);$("sound").focus()},1000);
}
function tonFest(){if(yt)try{laut(yt);yt.playVideo()}catch(e){}show("sound",false)}
["pointerdown","keydown"].forEach(function(n){document.addEventListener(n,function(){if(ys&&!$("sound").hidden)tonFest()},true)}); // jede Taste der Fernbedienung genügt
// Stockt das Video mitten in der Frage, hält die Uhr an, zusammen höchstens 20 Sekunden je Frage
var clipP=null,stock={k:"",t:-1,n:0};
setInterval(function(){
 if(!O||!Spiel.on()||O.p!=="ask"||!O.q||!O.q.m||O.q.m.k!=="vid")return;var p=tv?vidOn&&yt:O.f.vid==="play"&&clipP;if(!p)return;
 if(stock.k!==O.k)stock={k:O.k,t:-1,n:0};var t=zeitVon(p.p||p),z=zustand(p.p||p);if(t===stock.t||t===0){if(z!==2&&z!==0&&stock.n<40&&!(p.fest)){stock.n++;Spiel.warten(500)}}stock.t=t;
},500);
var cn=0;
function clip(d,id){ // Video direkt im Bilderrahmen am Handy
 loadYT().then(function(){
  if(!document.body.contains(d))return;var alt=d.firstChild,f=document.createElement("iframe"),n="ytc"+(++cn),ok=false;f.id=n;f.title="YouTube-Video";
  f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");f.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen");f.setAttribute("allowfullscreen","");
  f.src="https://www.youtube.com/embed/"+encodeURIComponent(id)+"?enablejsapi=1&autoplay=1&mute=1&controls=1&rel=0&playsinline=1&iv_load_policy=3&origin="+encodeURIComponent(location.origin);
  d.textContent="";d.appendChild(f);
  var k={p:null,fest:false};clipP=k;
  function knopf(){if(!document.body.contains(d)||d.querySelector(".laut"))return;var b=btn("abspielen laut","Ton einschalten",function(){laut(k.p);k.p.playVideo();d.removeChild(b)});d.appendChild(b)}
  k.p=new YT.Player(n,{events:{onReady:function(){k.p.mute();k.p.playVideo()},onStateChange:function(e){
   if(e.data!==1||ok)return;ok=true;laut(k.p);setTimeout(function(){if(!document.body.contains(f))return;if(zustand(k.p)!==1&&zustand(k.p)!==3){k.p.mute();k.p.playVideo();knopf()}else if(k.p.isMuted&&k.p.isMuted())knopf()},1000)},
   onError:function(){k.fest=true;d.textContent="";d.appendChild(alt)}}});
 }).catch(function(){});
}
// Solange der Herold spricht, wird es leiser
var duck=false;
function leise(an){duck=an;audio.volume=an?.22:1;if(yt&&yt.setVolume)try{yt.setVolume(an?18:100)}catch(e){}}
var redeN=0,redeT=0;
function rede(o,ich){ // ich: dieses Gerät soll selbst sprechen
 if(!o.sa){if(o.p!=="load"&&redeN){redeN=0;Moderator.still();ruhe()}return}
 if(o.sa[0]===redeN)return;redeN=o.sa[0];clearTimeout(redeT);ruhe();var neu=redeK!==o.k,p=neu?vorlauf(o):0;redeK=o.k;if(!o.sa[2]){Moderator.still();return}
 var an=function(){leise(true);if(tv)Welt.sprich(true);document.documentElement.classList.add("redet")};
 if(ich&&Moderator.sag(o.sa[2],an,ruhe,p))return;
 if(o.sw==="handy"||o.sw==="text"){if(o.sw==="text")document.documentElement.classList.add("redet");else an();if(tv)Welt.sprich(true);redeT=setTimeout(ruhe,o.sw==="text"?1500:Moderator.dauer(o.sa[2]))} // Mund bewegen, auch wenn das Handy spricht
}
var redeK="";
// Erst der Klang, dann der Herold: So lange wartet er am Anfang einer Phase
function vorlauf(o){if(o.p==="reveal"){var s=o.me&&o.me.t?o.me.s:"";return{oje:1900,horn:1500,kratz:1350}[s]||(s?1200:800)}return{door:650,ask:450,write:450,pick:350,intro:250,fin:1500,end:2600}[o.p]||0}
function ruhe(){leise(false);if(tv)Welt.sprich(false);document.documentElement.classList.remove("redet")}
function spruch(o){return o.sa&&o.sa[1]?box("spruch",[figur(HEROLD,o.p==="end"||o.p==="reveal"&&o.pl.some(function(p){return mood(o,p)==="j"})?"j":"n"),el("p","",o.sa[1])]):null}
// Bei Bildern und Videos bekommt das Bild fast den ganzen Schirm
function gross(o){return o.p==="ask"&&o.q.m&&o.q.m.k!=="ton"||o.p==="load"&&o.top==="k"&&o.f.vid==="play"}
// Das Video liegt frei über der Bühne, denn ein umgehängtes iframe würde neu laden
function placeVid(){var s=document.querySelector(".vidslot"),v=ys&&ys.b;if(!v)return;if(!vidOn||!s||$("stage").hidden){if(!v.hidden&&(!vidOn||!s))v.hidden=true;return}var r=s.getBoundingClientRect(),q=$("stage").getBoundingClientRect();v.hidden=false;v.style.left=r.left-q.left+"px";v.style.top=r.top-q.top+"px";v.style.width=r.width+"px";v.style.height=r.height+"px"}

// ---------- Gemeinsame Bausteine ----------
// Rahmengröße: so groß wie möglich im erlaubten Feld, im Seitenverhältnis des Bildes
var RATIO={};
function mass(m,o,mw,mh){var r=m.k==="vid"?o.f.vid==="play"&&vidOn?16/9:4/3:m.k==="form"?1.2:m.k==="emo"?2.3:m.k==="flag"?1.33:m.k==="ton"?1:(RATIO[m.u]||1.3)*(m.r?(100-m.r[0]-m.r[2])/(100-m.r[1]-m.r[3]):1),w=Math.min(mw,mh*Math.max(.55,Math.min(2.4,r)));return[w,Math.min(mh,w/Math.max(.55,Math.min(2.4,r)))]}
// Bild, Flagge, Umriss, Platte oder Video. offen = Auflösung, dann ohne Zoom
// Bild ohne die Ränder, auf denen Titel oder Signatur stehen. Gezeichnet wird auf eine Leinwand, die Quelle bleibt unverändert
function beschnitten(m){
 var c=el("canvas"),i=new Image(),r=m.r;c.width=4;c.height=3;
 i.onload=function(){var W=i.naturalWidth,H=i.naturalHeight,w=Math.round(W*(100-r[0]-r[2])/100),h=Math.round(H*(100-r[1]-r[3])/100);if(!w||!h)return;c.width=w;c.height=h;c.getContext("2d").drawImage(i,Math.round(W*r[0]/100),Math.round(H*r[1]/100),w,h,0,0,w,h);if(isPhone&&document.body.contains(c))fit()};
 i.src=m.u;return c;
}
function media(m,offen,o){
 var d=el("div","media "+m.k),i;
 if(m.k==="form"){d.innerHTML='<svg viewBox="-20 -20 1040 1040"><path d="'+(/^[MLz0-9 .-]+$/.test(m.u)?m.u:"")+'"/></svg>';return d}
 if(m.k==="emo"){emojiNamen(m.u).forEach(function(x){var e=el("img");e.alt=x[1];e.src=EMO+x[0]+".svg";e.onerror=function(){var s=el("span","",x[1]);if(e.parentNode)e.parentNode.replaceChild(s,e)};d.appendChild(e)});return d}
 if(m.k==="ton"){d.appendChild(html("platte",'<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="97" fill="#121212"/><g fill="none" stroke="#3a3a3a"><circle cx="100" cy="100" r="86"/><circle cx="100" cy="100" r="76"/><circle cx="100" cy="100" r="66"/><circle cx="100" cy="100" r="56"/><circle cx="100" cy="100" r="46"/></g><circle cx="100" cy="100" r="33" fill="#d2a857"/><path d="M82 86h36M88 114h24" stroke="#5e4212" stroke-width="2"/><circle cx="100" cy="100" r="3.5" fill="#121212"/></svg>'));if(offen&&m.art){d.textContent="";i=el("img");i.alt="";i.src=m.art;d.appendChild(i)}return d}
 if(m.k==="vid"&&tv&&o.f.vid==="play"&&vidOn){d.className="media vidslot";return d}
 i=m.k==="img"&&m.r&&!offen?beschnitten(m):el("img");if(i.tagName==="IMG"){i.alt="";i.src=m.k==="vid"?thumb(m.u):m.u}d.appendChild(i);
 if(m.k==="vid"&&!tv&&!offen&&o.h&&o.f.vid==="play"){ // ohne Fernseher: das leitende Handy spielt ab, die anderen auf Antippen
  if(Spiel.on())clip(d,m.u);else{var b=btn("abspielen",Hinweis.yt()?"Video abspielen":"Video von YouTube laden",function(){clip(d,m.u)});d.appendChild(b)}
 }
 if(m.k==="img"){if(!offen&&m.z===2){i.className="nah";i.style.transformOrigin=m.f[0]+"% "+m.f[1]+"%"}else if(!offen&&m.z){i.className="zoom";i.style.transformOrigin=m.f[0]+"% "+m.f[1]+"%";i.style.animationDuration=(o.lim||25)*.8+"s";if(o.e!=null)i.style.animationDelay=-(o.lim-o.e)+"s"}}
 return d;
}
function antwort(o,v){var q=o.q;if(v==null)return"keine Antwort";return q.t==="c"||q.t==="v"?q.a[v]:q.t==="g"?SPIELE[q.g].wert(v,q.d):q.t==="n"?zahl(v,q):q.t==="o"?v.map(function(i){return LET.charAt(i)}).join(" "):""}
// Zahlenstrahl: wo die Lösung und die Tipps liegen, in Prozent
function linie(o){
 var q=o.q,r=o.res;
 var L=function(v){return q.log?Math.log(v):v},A=[];o.pl.forEach(function(p){var x=r[p[0]];if(x&&x.a!=null)A.push([p,x.a])});
  var lo=L(q.lo),hi=L(q.hi),all=A.map(function(a){return L(a[1])}).concat(L(o.v)),mi=Math.min.apply(null,all),ma=Math.max.apply(null,all),pad=Math.max((hi-lo)*.04,(ma-mi)*.18);lo=Math.max(lo,mi-pad);hi=Math.min(hi,ma+pad); // Ausschnitt, in dem die Tipps liegen
  var X=function(v){return Math.max(3,Math.min(97,(L(v)-lo)/(hi-lo)*100))};A.sort(function(a,b){return a[1]-b[1]});
 // Köpfe auf Zeilen verteilen und so weit auseinanderschieben, dass sich keine Zahlen überdecken
 var eng=q.m||o.fi,N=eng?3:2,D=eng?20:11,rows=[];for(var i=0;i<N;i++)rows.push([]);
 var T=A.map(function(a){var x=X(a[1]),b=0,bs=1e9;rows.forEach(function(r,i){var s=r.length?Math.max(0,r[r.length-1].x+D-x):0;if(s<bs-.01){bs=s;b=i}});var t={p:a[0],x:x+bs,row:b,b:r[a[0][0]].b,s:ohneEinheit(a[1],q)};rows[b].push(t);return t});
 rows.forEach(function(r){var m=97;for(var i=r.length-1;i>=0;i--){r[i].x=Math.max(3,Math.min(r[i].x,m));m=r[i].x-D}});
 return{soll:X(o.v),n:N,tips:T};
}
// Ergebnistafeln für Minispiele, Mehrheitsfragen und Memes: z Zeichen, s Text, u Unterzeile, l Köpfe, art yes|no
function raster(o){
 var q=o.q,r=o.res,wer=function(l){return l.map(function(i){return who(o,i)}).filter(Boolean)};
 if(q.t==="g"){var S=SPIELE[q.g],L=o.pl.filter(function(p){return r[p[0]]&&(r[p[0]].a!=null||p[4])});L.sort(function(a,b){var x=r[a[0]].a,y=r[b[0]].a;return(y==null?-9:S.gut(y,q.d))-(x==null?-9:S.gut(x,q.d))});
  return L.map(function(p,i){var x=r[p[0]];return{z:x.a==null?"–":String(i+1),s:p[1],u:x.a==null?"nicht fertig":S.wert(x.a,q.d),l:[p],art:x.b?"yes":"no"}})}
 if(q.t==="v")return q.a.map(function(a,i){var l=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].a===i});return{z:String(l.length),s:a,l:l,art:o.tv&&o.tv.indexOf(i)>=0?"yes":"no",n:l.length}}).sort(function(a,b){return b.n-a.n});
 var m=Math.max.apply(null,o.l.map(function(x){return x[2].length}).concat(1));
 return o.l.map(function(x){return{z:String(x[2].length),s:x[0],u:"von "+names(wer(x[1])),l:wer(x[2]),art:x[2].length===m?"yes":"no",n:x[2].length}}).sort(function(a,b){return b.n-a.n});
}
// Auflösung für Fernseher und Handy
function loesung(o){
 var q=o.q,r=o.res,has=function(f){return o.pl.filter(function(p){return r[p[0]]&&r[p[0]].a!=null&&f(r[p[0]].a)}).map(kopf)};
 if(q.t==="c")return[box("grid2",q.a.map(function(a,i){return box("ans"+(i===o.y?" yes":" no"),[el("b","",i===o.y?"✓":LET.charAt(i)),el("span","",a),box("heads",has(function(v){return v===i}))])}))];
 if(/[gvy]/.test(q.t))return[box("grid2 ras",raster(o).map(function(t){return box("ans "+t.art,[el("b","",t.z),box("tx",[el("span","",t.s),t.u?el("small","",t.u):null]),box("heads",t.l.map(kopf))])}))];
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
 tv=true;unlock();Moderator.wecken();full(true);awake();screen("lobby");if(Spiel.set().typ.indexOf("k")>=0&&Spiel.set().vid==="play"&&Hinweis.yt())loadYT().catch(function(){});saal3(Spiel.set().d3);Spiel.lead({view:drawTV,emo:ruf,foto:Selfie.setz,vor:vorladen,arm:arm,stop:halt,qr:drawQR});$("opts").focus();
}
function closeTV(){memeZeigen({});Spiel.close();killVid(true);Selfie.leer();Moderator.still();leise(false);tv=false;O=null;lastK=drawn="";show("over",false);screen("start");Welt.leer();$("host").focus()}
// Thronsaal in 3D an- oder ausschalten. Geht es nicht, bleibt das einfache Bild
var fertig=0,kein3=false,alt3=null; // nach einem Fehlschlag erst wieder versuchen, wenn jemand die Einstellung umschaltet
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
function ask(t,a,af,b,bf,c,cf){$("otext").textContent=t;fill($("ozus"),[]);$("over").className="";[["oa",a,af],["ob",b,bf],["oc",c,cf]].forEach(function(x){show(x[0],!!x[1]);$(x[0]).textContent=x[1]||"";$(x[0]).onclick=x[2]||null});show("over",true);$("oa").focus()}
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
  s.setAttribute("data-p",p[0]);s.appendChild(figur(p[2],mood(o,p)));
  var kl=o.me&&o.p==="reveal"&&o.me.k[p[0]];if(kl)s.appendChild(el("em","kleb",kl));if(o.me&&o.p==="reveal"&&o.me.b===p[0])s.appendChild(el("em","kleb cool","COOL"));
  var b=box("pod",[el("span","",p[1]),el("b","",dots(p[3]))]);b.style.setProperty("--c",FIGUREN[p[2]].c);s.appendChild(b);
  if(r&&r.p)s.appendChild(el("em","plus","+"+dots(r.p)));return s}));
}
function karte(k,o,i){ // Spielkarte für ein Thema
 var t=thema(k),y=TYPEN[typ(k)],d=box("card",[zeichen(k),el("h3","",t[1]),el("p","",t[1]===y[0]?y[2]||y[1]:y[0])]);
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
// Das Meme-Banner: kurz groß da, dann wieder weg
var memeK="",memeT=[];
function memeKarte(o){var x=o.me,p=x.w&&who(o,x.w);return box("memekarte"+(p?"":" ohne"),[p?figur(p[2],x.l):null,box("",[el("span","",x.t),el("b",x.u.length>26?"lang":"",x.u)])])}
function memeZeigen(o){
 var k=o.me&&o.me.t?o.k:"";if(k===memeK)return;memeK=k;memeT.forEach(clearTimeout);var d=$("meme");d.hidden=true;d.textContent="";if(!k)return;
 var warte=o.p==="reveal"?700:300;
 memeT=[setTimeout(function(){if(!O||O.k!==k)return;fill(d,[memeKarte(o)]);d.className="";d.hidden=false;if(o.me.s)play(o.me.s)},warte),setTimeout(function(){d.className="weg"},warte+4200),setTimeout(function(){d.hidden=true},warte+4600)];
}
// Reaktionen steigen über der Figur auf, die sie geschickt hat
var rufN=0;
function ruf(pid,v){
 var t=Meme.RUFE[v],d=$("rufe");if(!t||d.childNodes.length>14)return;var x=null,y=null,P=Welt.an()&&Welt.ort(pid);
 if(P){x=P.x;y=P.y}else{var a=document.querySelector('main [data-p="'+String(pid).replace(/[^a-z0-9]/gi,"")+'"]');if(a&&a.offsetParent){var r=a.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height*.2}}
 if(x==null){x=window.innerWidth*(.15+(++rufN%6)*.14);y=window.innerHeight*.8}
 var s=el("b","r"+v,t);s.style.left=x+"px";s.style.top=y+"px";d.appendChild(s);setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},2300);play("pop");
}
// Meist ist die nächste Frage schon geladen. Der Ladetext erscheint deshalb erst, wenn es wirklich dauert, sonst blitzt er nur auf
var ladeT=0,ladeK="";
function drawTV(o){
 if(o.p==="load"&&!gross(o)&&O&&$("stage").hidden===false){if(ladeK===o.k)return;ladeK=o.k;clearTimeout(ladeT);O=o;clockEnd=0;rede(o,o.sw==="tv");memeZeigen(o);$("next").disabled=true;ladeT=setTimeout(function(){if(O&&O.k===o.k)malTV(O)},600);return}
 clearTimeout(ladeT);malTV(o);
}
function malTV(o){
 O=o;if(o.e!=null){clockEnd=Date.now()+o.e*1000;clockLen=o.lim}else clockEnd=0;rede(o,o.sw==="tv");memeZeigen(o);
 if(o.p==="lobby"&&setView){drawSet();return}
 var now=JSON.stringify(o,function(k,v){return k==="e"?undefined:v})+Spiel.code()+vidOn;if(now===drawn)return;drawn=now;
 var fresh=o.k!==lastK,fert=o.pl.filter(function(p){return p[4]&&p[5]}).length;lastK=o.k;if(fresh)show("over",false);else if(fert>fertig&&/ask|door|write|pick/.test(o.p))play("klick");fertig=fert;
 if(o.p==="lobby"){if(o.f.d3!==alt3){alt3=o.f.d3;kein3=false}saal3(o.f.d3);return tvLobby(o,fresh)}
 if(o.p==="end")return tvEnd(o,fresh);
 if($("stage").hidden)screen("stage");
 $("stage").className=gross(o)?"gross":o.fi?"fin":/^[bk]/.test(o.top||"")&&/load|ask|reveal/.test(o.p)||o.top==="p:m"||o.top==="x"&&/pick|reveal/.test(o.p)?"bild":"";show("cast",!o.fi&&!gross(o));
 var q=o.q,t=o.top&&o.p!=="door"?thema(o.top):null;
 fill($("tag"),gross(o)?[el("b","",q?q.q:"Wie oft wurde dieses Video angeklickt?")]:o.fi?[el("b","","Finale")]:t?[zeichen(o.top),el("b","",t[1])]:[el("b","","Thema wählen")]);
 $("prog").textContent=o.p==="load"&&o.top==="k"&&o.f.vid==="play"?"Video lädt. Die Uhr startet erst, wenn es läuft.":o.fi?(o.p==="fin"?"":"Frage "+Math.max(1,o.n)):"Runde "+o.r+" von "+o.f.rn+(o.cn>1&&o.n?", Frage "+o.n+" von "+o.cn:"");
 if(o.p==="ask"&&gross(o))$("prog").textContent=(o.nt?o.nt+" ":"")+o.pl.filter(function(p){return p[4]&&p[5]}).length+" von "+o.pl.filter(function(p){return p[4]}).length+" haben getippt";
 var sp=Welt.an()&&!(o.p==="fin"||o.fi&&o.p==="reveal"||o.p==="reveal"&&/^[bk]/.test(o.top||""))?null:spruch(o);fill($("sprech"),gross(o)||!sp?[]:[sp]);show("sprech",!!sp&&!gross(o));
 $("next").textContent={door:"Auslosen",intro:"Los",ask:"Auflösen",write:"Abstimmen",pick:"Auflösen",reveal:o.la===2?o.f.fin?"Zum Finale":"Zur Siegerehrung":"Weiter",fin:"Los"}[o.p]||"Weiter";$("next").disabled=o.p==="load";
 var mid=$("mid"),miss=missing(o);
 if(Welt.an()){ // alles Weitere spielt im Thronsaal
  mid.textContent="";Welt.zeige(o);
  $("w3").textContent=o.p==="reveal"&&!o.fi&&typeof o.f.go!=="number"||o.p==="fin"?miss.length?"Weiter, sobald alle bereit sind. Es fehlt noch: "+names(miss):"Es geht weiter …":o.p==="door"&&!who(o,o.t)?"Tippt am Handy auf eine Karte. Die meisten Stimmen gewinnen.":"";
  if(fresh){if($("over").hidden)$("next").focus();var sd={door:"door",ask:"go",write:"go",fin:"fin",reveal:o.pl.some(function(p){return mood(o,p)==="j"})?"gut":"leer"}[o.p];if(sd)play(sd)}
  return fit();
 }
 if(o.p==="door"){
  var tp=who(o,o.t);fill(mid,[el("h2","",tp?tp[1]+" zieht das nächste Thema":"Welches Thema soll es sein?"),box("doors",o.d.map(function(k,i){return karte(k,o,i)})),el("p","leise",tp?"":"Tippt am Handy auf eine Karte. Die meisten Stimmen gewinnen.")]);
 }else if(o.p==="intro"){
  fill(mid,[box("intro",[karte(o.top),box("",[el("h2","",t[1]),el("p","gross",TYPEN[typ(o.top)][1])])])]);
 }else if(o.p==="load"){
  if(fresh){var v=gross(o);fill(mid,[v?box("media vidslot",[]):null,!v?box("mitte",[el("p","gross",o.f.meme?Meme.laden():"Gleich geht's los …")]):null]);placeVid()}
 }else if(o.p==="ask"){
  if(fresh){
   var hint=el("p","leise",o.nt||({c:"Die Antworten stehen auf eurem Handy.",n:"Schätzt am Handy. Wer am nächsten dran ist, bekommt extra.",o:"Bringt die vier Dinge am Handy in die richtige Reihenfolge.",g:q.h,v:q.id?"Stimmt am Handy ab. Wer mit der Mehrheit stimmt, bekommt 600 Punkte.":"Wählt am Handy, was die meisten hier nehmen. Mehrheit bringt 600 Punkte."}[q.t]));
   var x=q.m?box("duo"+(q.m.k==="img"||q.m.k==="vid"?" weit":""),[media(q.m,false,o),box("",[frage(o),hint])]):box("mitte",[frage(o),hint]);
   fill(mid,gross(o)?[media(q.m,false,o)]:o.fi?[box("duo f",[box("",[q.m?media(q.m,false,o):null,frage(o),hint]),turm(o)])]:[x]);placeVid();
  }else if(o.fi&&!gross(o))upTurm(o);
 }else if(o.p==="write"){
  if(fresh&&q.t==="y")fill(mid,[box(q.m?"duo":"mitte",[q.m?media(q.m,false,o):null,box("",[el("h2","",q.q),el("p","gross","Schreibt am Handy den besten Spruch. Danach stimmen alle ab.")])])]);
  else if(fresh)fill(mid,[box("mitte",[el("p","leise","Was bedeutet das?"),el("h2","wort",q.w),el("p","gross","Erfindet am Handy eine Erklärung, die alle glauben. 400 Punkte für jeden, der darauf hereinfällt, 800 fürs Erkennen der echten."),o.nt?el("p","leise",o.nt):null])]);
 }else if(o.p==="pick"){
  if(fresh)fill(mid,[q.m?null:el("h2","",q.q),q.m?box("duo",[media(q.m,false,o),box("ras1",o.l.map(function(x,i){return box("ans",[el("b","",LET.charAt(i)),el("span","",x)])}))]):box("grid2",o.l.map(function(x,i){return box("ans",[el("b","",LET.charAt(i)),el("span","",x)])}))]);
 }else if(o.p==="reveal"){
  var z=zusatz(o),W=el("p","leise warte",o.fi||typeof o.f.go==="number"?"":miss.length?"Weiter, sobald alle bereit sind. Es fehlt noch: "+names(miss):"Es geht weiter …");
  if(fresh){
   var L=loesung(o),M=q.m&&!o.fi?media(q.m,true,o):null,body=box("loes",[el("h3","",q.q)].concat(L,[z?el("p","zusatz",z):null]));
   fill(mid,[o.fi?box("duo f",[body,turm(o)]):M?box("duo",[M,body]):body,W]);placeVid();
   play(o.pl.some(function(p){return mood(o,p)==="j"})?"gut":"leer");
   if(o.fi)turmAlt(o);
  }else{var w=mid.querySelector(".warte");if(w)w.textContent=W.textContent}
 }else if(o.p==="fin"){
  if(fresh){fill(mid,[box("duo f",[box("",[el("h2","","Der Weg zum Thron"),el("p","gross","Richtige Antwort: eine Stufe höher. Die schnellste: zwei. Wer zuerst oben ankommt, gewinnt das Spiel."),el("p","gross","Eure Punkte geben den Vorsprung."),W=el("p","leise warte","")]),turm(o)])]);play("fin")}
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
// Eine kleine Krone für jede Partie, die jemand heute Abend gewonnen hat
var KR="<svg viewBox='0 0 24 18' aria-hidden='true'><path d='M2 16L1 4l6 4 5-7 5 7 6-4-1 12z' fill='currentColor'/></svg>";
function kronen(n){if(!n)return null;var d=html("kronen",n>3?KR+"<i>"+(n|0)+"</i>":new Array(n+1).join(KR));d.setAttribute("title",n+(n>1?" Siege":" Sieg")+" heute Abend");return d}
function arten(f){var l=SETS.filter(function(s){return s[0]==="typ"})[0][3];return f.typ.length===l.length?"alle Spielarten":(f.typ.length===1?"nur ":"")+l.filter(function(x){return f.typ.indexOf(x[0])>=0}).map(function(x){return x[1]}).join(", ").replace(/, ([^,]*)$/," und $1")}
function summary(f){return (Spiel.on()&&f.typ==="k"&&!Hinweis.yt()?"YouTube ist aus, deshalb gibt es Wissensfragen. ":"")+f.rn+" Runden mit je "+(f.qn===1?"einer Frage":f.qn+" Fragen")+", "+arten(f)+(Spiel.on()&&f.typ!=="k"&&f.typ.indexOf("k")>=0&&!Hinweis.yt()?" ohne Klickschätzer":"")+", "+f.sec+" s Zeit"+(f.fin?", Finale mit "+f.fin+" Stufen":", ohne Finale")+"."}
function tvLobby(o,fresh){
 if($("lobby").hidden)screen("lobby");var m=missing(o),n=o.pl.filter(function(p){return p[4]}).length;
 fill($("who"),o.pl.map(function(p){var b=btn("act"+(p[4]?"":" off")+(p[5]&&p[4]?" done":""),"",function(){ask(p[1]+" aus der Runde nehmen?","Behalten",unask,"Entfernen",function(){unask();Spiel.kick(p[0])})});b.setAttribute("data-p",p[0]);b.appendChild(figur(p[2],p[5]?"j":"n"));var d=box("pod",[el("span","",p[1]),el("small","",!p[4]?"weg":(p[6]?p[6]+(p[6]>1?" Siege, ":" Sieg, "):"")+(p[5]?"bereit":p[6]?"wählt":"noch nicht bereit"))]);d.style.setProperty("--c",FIGUREN[p[2]].c);b.appendChild(d);return b}));
 $("hint").textContent=!Spiel.code()?"Verbindung wird aufgebaut …":(o.nt?o.nt+" ":"")+(!n?"Noch ist niemand da. Bis zu 10 Handys können mitmachen.":m.length?"Es fehlt noch: "+names(m):"Alle bereit!");
 $("sum").textContent=summary(o.f)+(o.f.hum==="schwarz"?" Mit rabenschwarzem Humor.":"")+({tv:" Der Herold spricht über den Fernseher.",handy:" Der Herold spricht über das Handy"+(who(o,o.c)?" von "+who(o,o.c)[1]:"")+"."}[o.sw]||"");$("go").disabled=!n||!!m.length;
 if(!$("go").disabled&&$("over").hidden&&(document.activeElement===document.body||document.activeElement===$("opts")))$("go").focus();Welt.zeige(o);fit();
}
function sieger(o){var l=rank(o),a=l[0];return l.filter(function(p){return(!o.f.fin||p[7]===a[7])&&p[3]===a[3]})}
function awards(o){ // erst die Titel, dann die Momente des Abends, zusammen höchstens vier
 var mo=o.mo||[],l=o.aw.slice(0,4-mo.length).map(function(a){return[a[0],a[2],a[1]+" ("+a[3]+")"]}).concat(mo);
 return box("aw",l.map(function(a){var p=who(o,a[1]);return p?box("",[kopf(p),box("",[el("b","",a[0]+": "+p[1]),el("small","",a[2])])]):null}))}
function endList(o){return rank(o).map(function(p){var n=el("span","",p[1]),kr=kronen(p[6]);if(kr)n.appendChild(kr);return box("",[kopf(p),n,el("b","",(o.f.fin?"Stufe "+Math.min(o.f.fin,p[7])+", ":"")+dots(p[3])+" Punkte")])})}
function tvEnd(o,fresh){
 if($("end").hidden)screen("end");var w=sieger(o);
 fill($("champf"),[html("thron",THRON)].concat(w.slice(0,3).map(function(p){return figur(p[2],"j")})));$("champ").textContent=w.length>1?names(w)+" teilen sich den Thron!":w[0][1]+" besteigt den Thron!";
 $("ctitle").textContent=w.length===1?FIGUREN[w[0][2]].n+" regiert ab sofort alles.":"";fill($("final"),endList(o));fill($("awards"),[awards(o)]);$("awards").parentNode.className=o.aw.length||o.mo&&o.mo.length?"duo":"duo eins";
 var fe=missing(o);$("ewait").textContent=!fe.length?"":"Neue Runde, sobald alle bereit sind."+(document.documentElement.className.indexOf("d3")>=0&&fe.length>3?" Es fehlen noch "+fe.length+".":" Es fehlt noch: "+names(fe));$("final").className=o.pl.length>7?"eng":"";
 if(fresh){$("again").focus();play("ende")}Welt.zeige(o);fit();
}
setInterval(function(){ // Uhr
 if(!O||!(tv||isPhone))return;var on=clockEnd&&O.p!=="intro",s=Math.max(0,clockEnd-Date.now())/1000,c=tv?$("clock"):$("pclock"),b=tv?$("bar"):$("pbar"),n=Math.ceil(s);
 c.textContent=on?n:"";c.className="clock"+(on&&n<=5?" late":"");b.style.transform="scaleX("+(on?Math.min(1,s/clockLen):0)+")";
 if(on&&n<=5&&n>0&&n!==lastTick&&Spiel.on()&&/ask|pick/.test(O.p)){lastTick=n;play("tick")}
},200);
// Vor dem ersten Spiel: KI-Hinweis und die Frage nach YouTube. Beide Antworten sehen gleich aus und führen gleich schnell ins Spiel
function vorweg(los){
 if(Hinweis.gefragt())return los();
 function wahl(an){return function(){Hinweis.setYt(an);show("over",false);los()}}
 ask("Kurz vorweg","Mit YouTube spielen",wahl(1),"Ohne YouTube spielen",wahl(0),"Alle Hinweise lesen",function(){location.href="hinweise.html"});
 $("over").className="vorweg";fill($("ozus"),[el("p","","Der Spielleiter spricht mit einer KI-Stimme. Auch Fragen, Sprüche und Figuren sind mit KI entstanden und können Fehler enthalten."),el("p","kiw","„"+Hinweis.witz().replace(/„/g,"‚").replace(/“/g,"‘")+"“"),el("p","","Der Klickschätzer zeigt Videos von YouTube. Dabei erfährt Google deine IP-Adresse und kann Cookies setzen. Ohne YouTube entfällt nur der Klickschätzer. Ändern geht jederzeit unter „Hinweise und Datenschutz“.")]);
}
$("kihb").onclick=function(){location.href="hinweise.html"};$("jkw").textContent=Hinweis.witz();
$("host").onclick=function(){if(!isLocal)vorweg(hostTV)};$("play1").onclick=function(){location.search="?c="};$("solo").onclick=function(){vorweg(function(){location.search="?h=1"})};
$("go").onclick=function(){Spiel.start()};$("leave").onclick=closeTV;$("next").onclick=tvNext;$("menu").onclick=tvMenu;$("again").onclick=function(){Spiel.again()};

// ---------- Einstellungen ----------
var setView=null; // {get,set,done,ph}, solange die Seite offen ist
function drawSet(){
 if(!setView||$("settings").hidden)return;var now=setView.get(),a=document.activeElement&&document.activeElement.getAttribute("data-s");
 var ph=setView.ph,GR=[["Ablauf",["rn","qn","wahl","aend","fin"]],["Inhalt",["typ","df","mus"]],["Bilder",["bart","emo"]],["Zeit",["sec","wt","tempo","go","gone"]],["Humor",["hum","mod","plap","meme","selfie"]],["Medien",["snd","d3","vid","zoom"]]],rs=setView.r||0;
 var reiter=box("reiter",GR.map(function(g,i){var b=btn(i===rs?"on":"",g[0],function(){setView.r=i;drawSet()});b.setAttribute("aria-pressed",i===rs);b.setAttribute("data-s","r"+i);return b}));
 // Reiter Bilder: unter den Arten steht die Feinauswahl für genau eine davon
 var bi=GR[rs][0]==="Bilder",BT=[["bk","Gemälde","k"],["bg","Szenen","g"],["bo","Orte","o"],["bt","Tiere","t"],["bp","Personen","p"],["be","Emojis","e"],["bl","Länder","fu"]].filter(function(x){return x[0]!=="be"||now.emo}),bw=setView.b&&(setView.b!=="be"||now.emo)?setView.b:"bk",wahl=null;
 if(bi){wahl=el("div","srow");wahl.appendChild(box("",[el("b","","Feinauswahl für")]));wahl.appendChild(box("mix art",BT.map(function(x){var b=btn(x[0]===bw?"on":"",x[1],function(){setView.b=x[0];drawSet()});b.setAttribute("aria-pressed",x[0]===bw);b.setAttribute("data-s","b"+x[0]);return b})))}
 var aus=bi&&now.typ.indexOf("b")<0?el("p","leise","Bilderrätsel sind gerade ausgeschaltet. Einschalten: Inhalt, „Was gespielt wird“."):null;
 fill($("setl"),[reiter,aus].concat(SETS.filter(function(s){return GR[rs][1].indexOf(s[0])>=0||bi&&s[0]===bw}).map(function(s){
  var r=el("div","srow"+(s[3].length===2&&(s[3][0][1]+s[3][1][1]).length<13?" kurz":"")),m=el("div","mix");r.setAttribute("role","group");r.setAttribute("aria-label",s[1]);r.appendChild(box("",[el("b","",s[1]),s[4]&&(s[0]==="typ"||s[0]==="bart")?el("small","","Tippt an, was ihr spielen wollt. Mehrere gehen auch."):null]));var kl=r.querySelector("small");if(kl)kl.setAttribute("data-w",2);
  if(s[4]){var al=now[s[0]].length===s[3].length,ab=btn(al?"on":"","Alle",function(){setView.set(s[0],"*");drawSet()});ab.setAttribute("aria-pressed",al);ab.setAttribute("data-s",s[0]+":*");m.appendChild(ab)}
  s[3].forEach(function(v){var on=s[4]?!al&&now[s[0]].indexOf(v[0])>=0:now[s[0]]===v[0],b=btn(on?"on":"",v[1],function(){setView.set(s[0],v[0]);drawSet()});b.setAttribute("aria-pressed",on);b.setAttribute("data-s",s[0]+":"+v[0]);m.appendChild(b)});
  r.appendChild(m);return r})));if(bi)$("setl").insertBefore(wahl,$("setl").lastChild);fit();
 if(a){var f=$("setl").querySelector('[data-s="'+a+'"]');if(f)f.focus()}
}
function openSet(v){setView=v;show("sab",!!O&&O.pl.some(function(p){return p[6]}));screen("settings");drawSet();fit();if(!v.ph)$("sok").focus();scrollTo(0,0)}
function closeSet(){if(!setView)return;var d=setView.done;setView=null;d()}
$("sok").onclick=closeSet;$("sab").onclick=function(){if(setView){setView.set("abend",0);show("sab",false)}};$("sdef").onclick=function(){if(setView)ask("Alle Einstellungen auf Standard zurücksetzen?","Behalten",setZu,"Zurücksetzen",function(){setZu();if(setView){setView.set("*",0);drawSet()}})};
function setZu(){show("over",false);$("sdef").focus()}
$("opts").onclick=function(){openSet({get:Spiel.set,set:Spiel.change,done:function(){screen("lobby");drawn="";drawTV(O);$("opts").focus()}})};

// Dialog, Menü und Kamera halten den Fokus bei sich, Escape schließt sie
document.addEventListener("keydown",function(e){
 var d=!$("over").hidden?$("over"):document.querySelector(".selfie")||document.querySelector(".blatt");if(!d||e.keyCode!==9)return;
 var l=Array.prototype.filter.call(d.querySelectorAll("button,input"),function(b){return!b.disabled&&!b.hidden&&b.offsetParent!==null}),i=l.indexOf(document.activeElement);if(!l.length)return;
 e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus();
});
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
window.WMM={figurBild:figurBild,ich:function(i,id){ichFig=[i,id]},full:full,isFS:isFS,kannFS:!!(reqFS&&(document.fullscreenEnabled||document.webkitFullscreenEnabled)),raster:raster,memeKarte:memeKarte,ruf:ruf,SY:SY,sym:sym,linie:linie,mood:mood,placeVid:placeVid,$:$,pqr:PQ,show:show,el:el,fill:fill,box:box,btn:btn,html:html,LET:LET,zeichen:zeichen,figur:figur,kopf:kopf,marke:marke,who:who,names:names,missing:missing,rank:rank,screen:screen,fit:fit,unlock:unlock,awake:awake,play:play,arm:arm,halt:halt,media:media,loesung:loesung,zusatz:zusatz,antwort:antwort,mass:mass,kronen:kronen,gross:gross,rede:rede,spruch:spruch,karte:karte,summary:summary,sieger:sieger,awards:awards,endList:endList,drawQR:drawQR,openSet:openSet,closeSet:closeSet,ask:ask,unask:function(){show("over",false)},THRON:THRON,
 rest:function(){return clockEnd?(clockEnd-Date.now())/1000:99},phone:function(){isPhone=true},state:function(o){O=o;if(o.e!=null){clockEnd=Date.now()+o.e*1000;clockLen=o.lim}else clockEnd=0},redrawSet:drawSet,setOpen:function(){return!!setView}};
// Langes Drücken und Rechtsklick öffnen sonst Browsermenüs mitten im Spiel. In Eingabefeldern bleiben sie erlaubt
document.addEventListener("contextmenu",function(e){if((isPhone||tv)&&!/^(INPUT|TEXTAREA)$/.test(e.target.tagName))e.preventDefault()});
document.addEventListener("dragstart",function(e){e.preventDefault()});
document.addEventListener("click",function(e){if(tv&&!isFS()&&fsAus<1&&e.target.id!=="fs")full(true)},true); // Vollbild am Fernseher von selbst, bis es jemand ausschaltet
var isLocal=!/^https?:$/.test(location.protocol);
if(isLocal){$("msg").textContent="Bitte über die https-Adresse öffnen, als Datei funktioniert das Spiel nicht.";$("host").disabled=true}
fill($("parade"),shuffle(FIGUREN.map(function(f,i){return i})).slice(0,13).map(function(f,i){return figur(f,i%3===1?"j":"n")}));
fsLabel();screen("start");
if(!/[?&][ch]=/.test(location.search)&&window.innerWidth>=900&&window.innerWidth>window.innerHeight&&Spiel.set().d3)saal3(1);
})();
