(function(){
"use strict";
// Ansicht am Handy: mitspielen, Figur wählen, Macht einsetzen. Mit ?h=1 leitet dieses Handy das Spiel ohne Fernseher.
var A=window.WMM,$=A.$,el=A.el,fill=A.fill,box=A.box,btn=A.btn,show=A.show;
var qs=location.search,solo=/[?&]h=1/.test(qs),cm=/[?&]c=([^&]*)/.exec(qs);if(!solo&&!cm)return;
A.phone();
var me=store("wmm_me")||{},code=cm?cleanCode(decodeURIComponent(cm[1])):"",O=null,lastK="",link=null,B=null,heard=0,pend=null,ans=null,joined=false,sel=[],glas={};
if(!me.id||me.id.length<12){var r=crypto.getRandomValues(new Uint32Array(3));me.id=Array.prototype.map.call(r,function(x){return x.toString(36)}).join("x")}
if(typeof me.n!=="string"){var ow=store("ow_me")||store("fw_me")||{};me.n=typeof ow.n==="string"?ow.n.slice(0,12):""} // Name aus den anderen Spielen übernehmen
if(!FIGUREN[me.f])me.f=rnd(FIGUREN.length);
var my=hash(me.id);
function keep(){store("wmm_me",me)}keep();
function send(c,x){x=x||{};x.c=c;x.i=me.id;if(solo){if(Spiel.on())setTimeout(function(){Spiel.msg(x)},0);return}if(link&&B)link.send(B.t+"spiel",x)}
function put(v){pend={k:O.k,v:v,at:Date.now()};send("v",{k:O.k,v:v})} // Antwort merken und nachsenden, falls sie verloren geht
function say(t){$("jmsg").textContent=t||""}

// ---------- Beitreten ----------
function figs(target,taken,cb,cur){
 fill(target,FIGUREN.map(function(f,i){var t=taken[i],b=btn("fsel"+(i===cur?" on":"")+(t?" off":""),"",function(){if(!t)cb(i)});b.style.background=f.c;b.disabled=!!t;b.setAttribute("aria-pressed",i===cur);b.setAttribute("aria-label",f.n+", Macht: "+f.m+(t?", vergeben an "+t:""));b.appendChild(A.figur(i,i===cur?"j":"n"));if(t)b.appendChild(el("small","",t));return b}));
}
var S3=Modelle.schau();
function about(i,laune){var f=FIGUREN[i],k=Modelle.kannGL();if(k)setTimeout(function(){S3.zeige(i,laune)},0);return box("about"+(k?" mit":""),[k?S3.canvas:null,box("",[el("h3","",f.n),box("p",[el("b","",f.m+": "),document.createTextNode(f.t)])])])}
function drawJoin(){figs($("jfigs"),{},function(i){me.f=i;keep();drawJoin()},me.f);fill($("jabout"),[about(me.f)])}
$("name").value=me.n;show("jcode",!solo&&!CODE.test(code));$("jcodein").value=code;
$("jgo").textContent=solo?"Spiel eröffnen":"Mitspielen";
$("jform").onsubmit=function(e){
 e.preventDefault();var n=tidy($("name").value,12);if(!n){say("Bitte gib deinen Namen ein.");$("name").focus();return}
 if(!solo&&!CODE.test(code)){code=cleanCode($("jcodein").value);if(!CODE.test(code)){say("Der Code hat 9 Zeichen und steht auf dem Fernseher.");$("jcodein").focus();return}}
 if(!subtle){say("Dieser Browser ist zu alt für die sichere Verbindung.");return}
 me.n=n;keep();say("");if(document.activeElement)document.activeElement.blur();enter();
};
function enter(){
 joined=true;A.awake();A.screen("phone");$("pmain").textContent="";fill($("pmain"),[el("p","gross","Verbindung wird aufgebaut …")]);head();
 if(solo){A.unlock();Spiel.lead({own:my,view:draw,arm:A.arm,stop:A.halt,qr:function(){A.drawQR();if(O)draw(O)}});send("join",{n:me.n,l:me.f,x:1});return}
 dial();
}
function dial(){
 var n="AB".indexOf(code.charAt(0));
 vault(code).then(function(v){link=connect(Spiel.BROKERS[n],v.k,v.t+"alle",function(){B=v;send("join",{n:me.n,l:me.f,x:heard?0:1})},function(o){heard=Date.now();if(o&&o.pl)draw(o)},function(){B=null;setTimeout(dial,1500)})});
}
setInterval(function(){
 if(!joined)return;send("hi");
 if(!solo&&heard&&Date.now()-heard>14000)$("pnet").textContent="Keine Verbindung zum Fernseher. Es wird weiter versucht …";else $("pnet").textContent="";
 if(!solo&&!heard&&Date.now()-t0>12000)fill($("pmain"),[el("p","gross","Der Fernseher antwortet nicht. Ist das Spiel dort geöffnet und stimmt der Code?"),btn("","Code neu eingeben",function(){location.search="?c="})]);
},4000);
var t0=Date.now();
setInterval(function(){if(pend&&O&&pend.k===O.k&&Date.now()-pend.at>1600){var p=mine(O);if(p&&!p[5]){pend.at=Date.now();send("v",{k:O.k,v:pend.v})}}},800);
window.addEventListener("pagehide",function(){if(O&&O.p==="lobby"&&!solo)send("bye")});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&joined)send("join",{n:me.n,l:me.f})});

// ---------- Zeichnen ----------
function mine(o){return A.who(o,my)}
function head(){var p=O&&mine(O);fill($("pme"),[p?A.kopf(p):null,el("b","",me.n),el("span","",p&&O.p!=="lobby"?O.fi?"Stufe "+Math.min(O.f.fin,p[7])+" von "+O.f.fin:dots(p[3])+" Pkt.":"")]);$("sr").textContent=O&&O.p!=="lobby"&&O.p!=="end"?O.fi?"Finale":"Runde "+O.r+"/"+O.f.rn:""}
function draw(o){
 var fresh=o.k!==lastK;O=o;A.state(o);
 var p=mine(o);if(!p){if(joined&&!solo)fill($("pmain"),[el("p","gross",o.pl.length>=10?"Die Runde ist voll. Es können 10 Handys mitspielen.":"Du bist nicht mehr dabei."),btn("","Wieder mitspielen",function(){send("join",{n:me.n,l:me.f,x:1})})]);lastK="";return}
 if(fresh){lastK=o.k;ans=null;pend=null;sel=[];glas={};show("over",false);scrollTo(0,0)}
 me.f=o.p==="lobby"?p[2]:me.f;head();
 if(o.p==="lobby"&&A.setOpen()){if(o.c!==my)A.closeSet();else A.redrawSet();return}
 if($("phone").hidden)A.screen("phone");
 var m=$("pmain"),f={lobby:lobby,door:door,intro:intro,load:load,ask:frage,write:write,pick:vote,reveal:reveal,fin:finale,end:ende}[o.p];if(f)f(o,p,m,fresh);
}
function readyBtn(o,p,t){return btn("big"+(p[5]?" on":""),p[5]?"Bereit. Warte auf die anderen":t,function(){send("rdy",{k:o.k,v:p[5]?0:1})})}
function rest(o){var l=A.missing(o).filter(function(p){return p[0]!==my});return el("p","leise",l.length?"Es fehlt noch: "+A.names(l):"")}
function chief(o,t){return o.c===my?btn("klein",t||"Ohne die anderen weiter",function(){var l=A.missing(o);A.ask(l.length?"Es fehlt noch: "+A.names(l):"Weiter?","Warten",A.unask,"Weiter",function(){A.unask();send("force",{k:o.k})})}):null}
function lobby(o,p,m){
 var t={};o.pl.forEach(function(x){if(x[0]!==my)t[x[2]]=x[1]});var g=el("div","figs");figs(g,t,function(i){me.f=i;keep();send("fig",{v:i})},p[2]);
 var lead=o.c===my,all=!A.missing(o).length;
 fill(m,[el("h2","",p[5]?"Du bist bereit":"Wähle deine Figur"),o.nt?el("p","leise",o.nt):null,about(p[2],p[5]?"j":"n"),g,
  lead&&p[5]&&all?btn("big go","Spiel starten",function(){send("go",{k:o.k})}):readyBtn(o,p,"Ich bin bereit"),lead&&p[5]&&all?null:rest(o),
  lead?btn("","Einstellungen",function(){A.openSet({ph:1,get:function(){return O.f},set:function(s,v){send("set",{s:s,v:v})},done:function(){A.screen("phone");draw(O)}})}):null,
  box("panel",[el("b","",lead?"Du leitest das Spiel":"So spielt ihr"),el("p","",A.summary(o.f))]),
  solo?box("panel",[el("b","","Mitspieler einladen"),el("p","","QR-Code scannen oder diesen Code eingeben: "+spaced(Spiel.code())),qrBox()]):null,
  o.pl.length>1?box("panel",[el("b","","Dabei sind")].concat(o.pl.map(function(x){var c=A.marke(x,x[5]?"bereit":"");if(lead&&x[0]!==my)c.appendChild(btn("klein","Entfernen",function(){send("kick",{h:x[0]})}));return c}))):null]);
}
function qrBox(){var q=A.pqr;q.hidden=false;return q}
function door(o,p,m){
 var dran=!o.t||o.t===my,mv=-1;o.v.forEach(function(l,i){if(l.indexOf(my)>=0)mv=i});if(mv<0&&pend&&pend.k===o.k)mv=pend.v;
 var t=A.who(o,o.t);fill(m,[el("h2","",dran?o.t?"Du ziehst das Thema":"Welches Thema?":(t?t[1]:"")+" zieht das Thema"),box("doors",o.d.map(function(k,i){var b=btn("cbtn"+(i===mv?" on":""),"",function(){if(dran){put(i);draw(O)}});b.disabled=!dran;b.appendChild(A.karte(k,o,i));return b})),chief(o,"Jetzt auslosen")]);
}
function intro(o,p,m){
 var t=thema(o.top),mk=(o.mk.filter(function(x){return x[0]===my})[0]||[])[1],f=macht(mk),can=p[6]>0&&!o.quick&&o.f.mp!=="aus",left=o.f.mc===99?"":"Noch "+p[6]+(p[6]===1?" Einsatz":" Einsätze");
 var L=[A.zeichen(o.top),el("h2","",t[1]),el("p","leise",TYPEN[typ(o.top)][1])];
 if(can&&f){
  var set=p[5]||(pend&&pend.k===o.k);
  L.push(box("panel macht",[el("b","",f.m),el("p","",f.t),left?el("small","",left):null].concat(set?[el("p","gross",pend&&pend.v===0?"Du sparst sie dir auf.":"Alles klar. Warte auf die anderen.")]:f.an?[el("p","","Wen trifft es?"),box("ziele",o.pl.filter(function(x){return x[0]!==my&&x[4]}).map(function(x){var b=btn("ziel","",function(){put(x[0]);draw(O)});b.appendChild(A.kopf(x));b.appendChild(el("span","",x[1]));return b}))]:[btn("big go","Einsetzen",function(){put(1);draw(O)})])));
  if(!set)L.push(btn("","Aufsparen",function(){put(0);draw(O)}));L.push(chief(o,"Ohne weitere Mächte los"));
 }
 m.className="mid";fill(m,L);
}
function load(o,p,m){m.className="";fill(m,[el("p","gross","Gleich geht's los …")].concat(hits(o)))}
function hits(o){return(o.ev||[]).filter(function(e){return e[2]===my||e[0]===my}).map(function(e){return el("p","ereignis",A.satz(o,e))})}
function fx(o,k){return(o.fx&&o.fx[my]||[]).filter(function(x){return x[0]===k})}
function loch(s,o){if(fx(o,"mimimi").length)s=s.replace(/[aeouäöüy]/g,"i").replace(/[AEOUÄÖÜY]/g,"I").replace(/ii+/g,"i");if(!fx(o,"loch").length)return s;var n=0;return s.replace(/[A-Za-zÄÖÜäöüß0-9]/g,function(c){n++;return(n*7+s.length*3)%5<2?"·":c})}
function kopfzeile(o){var m=o.q.m;return[o.h&&m?A.media(m,false,o):null,!o.h&&m?el("p","leise",{vid:"Das Video läuft auf dem Fernseher.",img:"Das Bild ist auf dem Fernseher zu sehen.",flag:"Die Flagge ist auf dem Fernseher zu sehen.",form:"Der Umriss ist auf dem Fernseher zu sehen.",ton:"Der Song läuft auf dem Fernseher."}[m.k]):null,o.nt?el("p","leise",o.nt):null,el("h2",o.q.q.length>70?"lang":"",o.q.q)]}
function frage(o,p,m,fresh){
 m.className="";var q=o.q,f=q.t;
 if(!fresh&&m.getAttribute("data-k")===o.k){if(p[5]&&ans==null)ans=pend?pend.v:null;state2(o,p);return}
 m.setAttribute("data-k",o.k);
 var pad=box("pad "+f,[]),wrap=box("pbox",[pad]);
 fill(m,kopfzeile(o).concat([wrap,box("nach",[])]));
 if(p[5]){pad.hidden=true;state2(o,p);return} // nach dem Neuladen schon beantwortet
 if(f==="c")pad.className+=q.a.some(function(a){return a.length>24})?" eins":"";
 var hf=o.hf&&o.hf[my];
 var weg=fx(o,"fehlt").length?shuffle([0,1,2,3]).slice(0,2):[],text=function(a,i){return weg.indexOf(i)>=0?"404, nicht gefunden":loch(a,o)};stubs=fx(o,"schubs").length;
 if(f==="c")q.a.forEach(function(a,i){var b=btn("wahl","",function(){if(ans!=null||schubs(b))return;ans=i;put(i);state2(O,mine(O))});b.setAttribute("data-i",i);b.appendChild(el("b","",A.LET.charAt(i)));b.appendChild(el("span","",text(a,i)));if(hf&&hf.indexOf(i)>=0){b.disabled=true;b.className+=" weg"}pad.appendChild(b)});
 if(f==="n")regler(o,pad,hf);
 if(f==="o")folge(o,pad,hf,text);
 stoer(o,wrap,pad);state2(o,p);
}
function state2(o,p){ // nach dem Abgeben: Eingabe sperren, bei Kaktus-Zarin die Tipps der anderen zeigen
 var pad=document.querySelector(".pad"),n=document.querySelector(".nach");if(!pad||!n)return;var q=o.q;
 if(ans!=null){pad.className=pad.className.replace(" zu","")+" zu";if(q.t==="c")Array.prototype.forEach.call(pad.querySelectorAll(".wahl"),function(b){b.className="wahl"+(+b.getAttribute("data-i")===ans?" on":" weg")})}
 var L=[];if(ans==null&&!p[5]&&katze===o.k)L.push(el("p","ereignis",KATZ));if(ans!=null||p[5])L.push(el("p","gross",ans!=null&&q.t==="n"?"Dein Tipp: "+zahl(ans,q):"Abgegeben!"),rest(o));
 if(fx(o,"spion").length&&o.sp){var s=o.sp.filter(function(x){return x[0]!==my});L.push(box("panel",[el("b","","Deine Stichprobe")].concat(s.length?s.map(function(x){var w=A.who(o,x[0]);return w?A.marke(w,A.antwort(o,x[1])):null}):[el("p","","Noch hat niemand getippt.")])))}
 if(ans!=null||p[5])L.push(chief(o,"Jetzt auflösen"));fill(n,L);
}
// ---------- Schieberegler ----------
function regler(o,pad,hf){
 var q=o.q,lo=hf?hf[0]:q.lo,hi=hf?hf[1]:q.hi,R=hi-lo,st=q.dez?.5:R<=1500?1:Math.pow(10,Math.floor(Math.log(R)/Math.LN10+1e-9)-3)*(R/Math.pow(10,Math.floor(Math.log(R)/Math.LN10+1e-9))>5?5:1);if(st<1&&!q.dez)st=1;
 function snap(v){v=Math.max(lo,Math.min(hi,v));if(q.log){var e=Math.pow(10,Math.floor(Math.log(v)/Math.LN10+1e-9)-1);return Math.round(v/e)*e}return Math.max(lo,Math.min(hi,Math.round(v/st)*st))}
 function val(x){x/=1000;return snap(q.log?Math.exp(Math.log(lo)+(Math.log(hi)-Math.log(lo))*x):lo+R*x)}
 function pos(v){return(q.log?(Math.log(v)-Math.log(lo))/(Math.log(hi)-Math.log(lo)):(v-lo)/R)*1000}
 var v=val(500),out=el("output","",""),r=el("input");r.type="range";r.min=0;r.max=1000;r.step=1;r.value=500;r.setAttribute("aria-label",q.q);
 function set(x,k){v=x;out.textContent=loch(zahl(v,q),o);out.setAttribute("data-v",v);if(k)r.value=pos(v)}
 function bump(d){var e=q.log?Math.pow(10,Math.floor(Math.log(v*(d<0?.9999:1.0001))/Math.LN10+1e-9)-1):st;set(snap(v+d*e),1)}
 r.oninput=function(){set(val(+r.value))};set(v);
 pad.appendChild(out);pad.appendChild(box("spur",[r]));var a=btn("fein","−",null),b=btn("fein","+",null);a.setAttribute("aria-label","Etwas weniger");b.setAttribute("aria-label","Etwas mehr");
 [[a,-1],[b,1]].forEach(function(x){var t;function stop(){clearTimeout(t)}x[0].onclick=function(){bump(x[1])};x[0].onpointerdown=function(){var w=450;(function go(){t=setTimeout(function(){bump(x[1]);w=70;go()},w)})()};x[0].onpointerup=x[0].onpointerleave=x[0].onpointercancel=stop});
 pad.appendChild(box("feins",[a,el("span","",zahl(lo,{log:q.log,u:""})+" bis "+zahl(hi,{log:q.log,u:""})),b]));
 var los=btn("big go","Abgeben",function(){if(ans!=null||schubs(los))return;ans=v;put(v);state2(O,mine(O))});pad.appendChild(los);
}
// ---------- Reihenfolge antippen ----------
function folge(o,pad,hf,text){
 var q=o.q;if(hf&&!sel.length)sel=[hf[0]];
 var go=btn("big go","Abgeben",function(){if(sel.length<4||ans!=null||schubs(go))return;ans=sel.slice();put(ans);state2(O,mine(O))});
 var L=q.a.map(function(a,i){var b=btn("wahl","",function(){if(ans!=null||(hf&&i===hf[0]))return;var j=sel.indexOf(i);if(j>=0)sel=sel.slice(0,j);else sel.push(i);up()});b.appendChild(el("b","",""));b.appendChild(el("span","",text(a,i)));pad.appendChild(b);return b});
 function up(){L.forEach(function(b,i){var j=sel.indexOf(i);b.firstChild.textContent=j>=0?j+1:"";b.className="wahl"+(j>=0?" on":"")});go.disabled=sel.length<4}
 pad.insertBefore(el("p","leise","Tippe sie der Reihe nach an, von 1 bis 4."),pad.firstChild);pad.appendChild(go);up();
}
// ---------- Angriffe, die nur den eigenen Bildschirm stören ----------
function stoer(o,wrap,pad){
 var by=function(k){return A.names(fx(o,k).map(function(x){return A.who(o,x[1])}).filter(Boolean))};
 if(fx(o,"dreh").length)wrap.className+=" dreh";
 if(fx(o,"wackel").length)wrap.className+=" wackel";
 if(fx(o,"tausch").length){
  if(o.q.t==="n"){var s=pad.querySelector(".spur");s.className+=" spiegel"}
  else{pad.className+=" tanz";var T=setInterval(function(){if(!document.body.contains(pad)||ans!=null){clearInterval(T);return}var b=shuffle(Array.prototype.slice.call(pad.querySelectorAll(".wahl"))),z=pad.querySelector(".big");b.forEach(function(x){if(z)pad.insertBefore(x,z);else pad.appendChild(x)})},2600)}
 }
 if(fx(o,"spiegel").length)wrap.className+=" spiegelschrift";
 if(fx(o,"pixel").length)pad.className+=" pixel";
 if(fx(o,"klein").length){wrap.className+=" klein3";wrap.appendChild(A.html("banane","<svg viewBox='0 0 120 60' aria-hidden='true'><path d='M8 12q8 34 52 34 34 0 50-18l-4-8q-20 12-44 8Q30 24 18 8z' fill='#ffdc3f' stroke='#25061a' stroke-width='4' stroke-linejoin='round'/><path d='M8 12l2-8 8 4z' fill='#7a4a1c' stroke='#25061a' stroke-width='3'/></svg>"));wrap.appendChild(el("p","leise","Banane zum Größenvergleich, mit Gruß von "+by("klein")))}
 if(fx(o,"lade").length){var D=box("decke laden",[A.html("kreis",new Array(11).join("<i></i>")),el("b","","99 %"),el("span","",by("lade")+" lässt dich warten …")]);wrap.appendChild(D);setTimeout(function(){if(D.parentNode)D.parentNode.removeChild(D)},5000*fx(o,"lade").length)}
 if(fx(o,"captcha").length)captcha(wrap,by("captcha"));
 if(fx(o,"popup").length)popup(wrap,5*fx(o,"popup").length);
 if(fx(o,"wolle").length){
  var W=el("div","wolle"),c=["#e8274b","#8d4bd6","#ffc83a","#3b6ef5","#ff7ab0"];for(var i=0;i<42;i++){var w=el("i");w.style.background=c[i%5];w.style.left=(i%6)*17.4-3+(Math.floor(i/6)%2)*4+"%";w.style.top=Math.floor(i/6)*14.6-3+"%";W.appendChild(w)}
  W.appendChild(el("span","",by("wolle")+" hat dich eingewickelt. Wisch die Wolle weg!"));
  var rub=function(e){e.preventDefault();var t=e.touches?e.touches[0]:e,x=document.elementFromPoint(t.clientX,t.clientY);if(x&&x.parentNode===W&&x.tagName==="I"){x.parentNode.removeChild(x);var s=W.querySelector("span");if(s&&W.querySelectorAll("i").length<30)W.removeChild(s);if(W.querySelectorAll("i").length<5&&W.parentNode)W.parentNode.removeChild(W)}};
  W.addEventListener("touchmove",rub,{passive:false});W.addEventListener("touchstart",rub,{passive:false});W.addEventListener("mousemove",rub);W.addEventListener("click",rub);wrap.appendChild(W);
 }
 if(fx(o,"glas").length){
  var n=8*fx(o,"glas").length,G=btn("glas","",function(){n--;G.className="glas"+(n%2?" kl":" kr");G.querySelector("b").textContent=n;if(n<1&&G.parentNode)G.parentNode.removeChild(G)});
  G.appendChild(A.html("","<svg viewBox='0 0 200 220' aria-hidden='true'><g stroke='#25061a' stroke-width='5' stroke-linejoin='round'><path d='M36 60q-14 10-14 30v100q0 20 20 20h116q20 0 20-20V90q0-20-14-30z' fill='#bfe8a8'/><path d='M70 100q14-10 18 10v70q-4 16-16 6-14-40-2-86zM118 96q18-6 18 16v64q-6 18-18 6-10-50 0-86z' fill='#6cc04a'/><path d='M30 24h140v36H30z' fill='#ffc83a'/><path d='M54 24v36M78 24v36M102 24v36M126 24v36M150 24v36' fill='none'/></g></svg>"));
  G.appendChild(el("b","",n));G.appendChild(el("span","",by("glas")+" hat dich eingelegt. Klopf den Deckel auf!"));wrap.appendChild(G);
 }
}
// Kater Karton: Der erste Versuch fällt vom Tisch
var stubs=0,katze="",KATZ="Der Kater hat deine Antwort vom Tisch geschubst. Noch einmal!";
function schubs(b){
 if(!stubs)return false;stubs--;katze=O.k;var c=b.className;b.className=c+" faellt";
 var n=document.querySelector(".nach");if(n)fill(n,[el("p","ereignis",KATZ)]);setTimeout(function(){b.className=b.className.replace(" faellt","")},900);return true;
}
function captcha(wrap,wer){
 var KR="<svg viewBox='0 0 100 100' aria-hidden='true'><path d='M12 80L4 26l26 18L50 12l20 32 26-18-8 54z' fill='#ffc83a' stroke='#25061a' stroke-width='6' stroke-linejoin='round'/></svg>",D=box("decke captcha",[]);
 function neu(){
  var n=3+rnd(2),l=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,n),g=el("div","gitter"),k="wbmxsr";
  for(var i=0;i<9;i++)(function(i){var ja=l.indexOf(i)>=0,b=btn("","",function(){if(!ja){neu();return}b.disabled=true;b.className="on";l.splice(l.indexOf(i),1);if(!l.length)D.parentNode.removeChild(D)});b.setAttribute("aria-label",ja?"Krone":"Etwas anderes");if(ja)b.innerHTML=KR;else b.appendChild(A.zeichen(k.charAt(rnd(6))));g.appendChild(b)})(i);
  fill(D,[el("b","","Tippe alle Kronen an"),g,el("span","",wer+" hält dich für einen Roboter.")]);
 }
 neu();wrap.appendChild(D);
}
var WERBUNG=["Glückwunsch! Du bist der millionste Besucher.","Heiße Kartoffeln in deiner Nähe","Dein Virenscanner hat Schnupfen.","Cookies? Wir hätten auch Brezeln.","Ein Prinz möchte dir sein Schloss schenken.","Ärzte hassen diesen einen Trick.","Newsletter abonnieren? Bitte? Biiitte?","Dein Handy ist zu 3 % aus Käse."];
function popup(wrap,n){
 shuffle(WERBUNG).concat(shuffle(WERBUNG)).slice(0,n).forEach(function(t,i){var x=btn("zu","×",function(){d.parentNode.removeChild(d)}),d=box("popup",[box("leiste",[el("small","","Werbung"),x]),el("p","",t)]);x.setAttribute("aria-label","Fenster schließen");d.style.left=[4,22,2,26,12][i%5]+"%";d.style.top=[2,20,42,58,30][i%5]+Math.floor(i/5)*7+"%";wrap.appendChild(d)});
}
// ---------- Wortschwindel ----------
function write(o,p,m,fresh){
 m.className="";if(!fresh&&m.getAttribute("data-k")===o.k){var h=$("pmain").querySelector(".nach");if(h)fill(h,p[5]?[el("p","gross","Abgegeben! Du kannst sie noch ändern."),rest(o),chief(o,"Jetzt abstimmen")]:[chief(o,"Jetzt abstimmen")]);return}
 m.setAttribute("data-k",o.k);var t=el("textarea");t.rows=3;t.maxLength=140;t.placeholder="Zum Beispiel: veraltetes Maß für Getreide";t.setAttribute("aria-label","Deine Erklärung");
 fill(m,[el("p","leise","Was bedeutet das?"),el("h2","wort",o.q.w),el("p","","Erfinde eine Erklärung, die alle glauben. Weißt du die echte, schreib sie hin."),t,btn("big go","Abgeben",function(){var v=tidy(t.value,140);if(v.length<3){t.focus();return}put(v);t.blur()}),box("nach",[])]);
}
function vote(o,p,m){
 m.className="";var no=o.no.indexOf(my)>=0,v=pend&&pend.k===o.k?pend.v:null;
 fill(m,[el("h2","lang",o.q.q),no?el("p","gross","Du hast die echte Erklärung getroffen: 800 Punkte! Schau zu, wie die anderen raten."):null,box("pad c eins"+(v!=null?" zu":""),o.l.map(function(x,i){var own=o.by[i].indexOf(my)>=0,b=btn("wahl"+(v===i?" on":v!=null||own?" weg":""),"",function(){if(!no&&!own){put(i);draw(O)}});b.disabled=no||own;b.appendChild(el("b","",A.LET.charAt(i)));var s=box("tx",[el("span","",x)]);if(own)s.appendChild(el("small","","von dir"));b.appendChild(s);return b})),v!=null||no?rest(o):null,chief(o,"Jetzt auflösen")]);
}
// ---------- Auflösung ----------
function reveal(o,p,m,fresh){
 m.className="mid";var r=o.res[my]||{p:0},q=o.q,L=[],gut=r.ok||r.p>=700;
 L.push(A.figur(p[2],gut?"j":r.p<300?"t":"n"));
 L.push(el("h2","",o.fi?r.up?r.up>1?"Zwei Stufen hoch!":"Eine Stufe hoch!":r.a==null?"Zu spät":"Leider falsch":r.p?"+"+dots(r.p)+" Punkte":r.a==null&&q.t!=="x"?"Keine Antwort":"Keine Punkte"));
 var why=[];
 if(q.t==="n"&&r.a!=null)why.push("Dein Tipp war "+zahl(r.a,q)+"."+(r.b?" Du warst am nächsten dran: 200 extra!":""));if(q.t==="o"&&r.a!=null)why.push(r.n===4?"Alles an der richtigen Stelle.":r.n+" von 4 an der richtigen Stelle.");
 if(r.f&&!o.fi)why.push("Du warst zuerst richtig.");if(r.x2)why.push("Extraportion: doppelte Punkte.");if(r.got)why.push("Mundraub: "+dots(r.got)+" Punkte geschnappt.");if(r.lost)why.push("Mundraub: "+dots(r.lost)+" Punkte verloren.");
 if(r.tw)why.push("Trostlacher: 300 Punkte fürs Danebenliegen.");if(r.sw)why.push("Im Schwarm: "+dots(r.sw)+" extra.");if(r.gr)why.push("Gruppenarbeit: Der Beste hat für dich mitgearbeitet.");
 if(r.tr)why.push(r.tr===1?"Einer ist auf dich hereingefallen.":r.tr+" sind auf dich hereingefallen.");if(r.no)why.push("Du kanntest die echte Erklärung.");
 if(why.length)L.push(el("p","",why.join(" ")));
 L.push(box("panel",[el("small","",q.q),el("b","gross",q.t==="c"?q.a[o.y]:q.t==="n"?zahl(o.v,q):q.t==="x"?(o.l.filter(function(x){return x[3]})[0]||[""])[0]:o.y.map(function(i){return q.a[i]}).join(", ")),o.i?el("p","",o.i):null]));
 if(!(o.fi||typeof o.f.go==="number")){L.push(readyBtn(o,p,o.la===2&&!o.f.fin?"Zur Siegerehrung":"Bereit für die nächste"));L.push(rest(o));if(p[5])L.push(chief(o))}
 if(o.h){if(q.m)L.push(A.media(q.m,true,o));L.push(box("klein-l",A.loesung(o)));if(o.cr)L.push(el("p","zusatz",A.zusatz(o)))}
 L.push(box("tab",A.rank(o).map(function(x,i){var d=o.res[x[0]]||{};return box(x[0]===my?"ich":"",[el("i","",i+1),A.kopf(x),el("span","",x[1]),d.p?el("em","","+"+dots(d.p)):d.up?el("em","","+"+d.up):null,el("b","",o.fi?"Stufe "+Math.min(o.f.fin,x[7]):dots(x[3]))])})));
 fill(m,L);
}
function finale(o,p,m){m.className="mid";fill(m,[A.html("thron",A.THRON),el("h2","","Der Weg zum Thron"),el("p","","Jede richtige Antwort bringt dich eine Stufe höher, die schnellste zwei. Du startest auf Stufe "+p[7]+" von "+o.f.fin+"."),readyBtn(o,p,"Bereit für das Finale"),rest(o),p[5]?chief(o):null])}
function ende(o,p,m){
 m.className="mid";var w=A.sieger(o),ich=w.some(function(x){return x[0]===my});
 fill(m,[ich?A.html("thron",A.THRON):null,A.figur(p[2],ich?"j":"t"),el("h2","",ich?"Der Thron gehört dir!":A.names(w)+(w.length>1?" teilen sich den Thron":" besteigt den Thron")),box("tab",A.endList(o)),A.awards(o),readyBtn(o,p,"Neue Runde"),rest(o),p[5]?chief(o,"Zur Lobby"):null]);
}
drawJoin();A.screen("join");
if(!me.n)$("name").focus();
window.addEventListener("beforeunload",keep);
})();
