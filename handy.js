(function(){
"use strict";
// Ansicht am Handy: mitspielen, Figur wählen, antworten. Mit ?h=1 leitet dieses Handy das Spiel ohne Fernseher.
var A=window.WMM,$=A.$,el=A.el,fill=A.fill,box=A.box,btn=A.btn,show=A.show;
var qs=location.search,solo=/[?&]h=1/.test(qs),cm=/[?&]c=([^&]*)/.exec(qs);if(!solo&&!cm)return;
A.phone();
var me=store("wmm_me")||{},code=cm?cleanCode(decodeURIComponent(cm[1])):"",O=null,lastK="",link=null,B=null,heard=0,pend=null,ans=null,joined=false,weg=0,sel=[];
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
 fill(target,FIGUREN.map(function(f,i){var t=taken[i],b=btn("fsel"+(i===cur?" on":"")+(t?" off":""),"",function(){if(!t)cb(i)});b.style.background=f.c;b.disabled=!!t;b.setAttribute("aria-pressed",i===cur);b.setAttribute("aria-label",f.n+(t?", vergeben an "+t:""));b.appendChild(A.figur(i,i===cur?"j":"n"));if(t)b.appendChild(el("small","",t));return b}));
}
var S3=Modelle.schau();
function about(i,laune){var f=FIGUREN[i],k=Modelle.kannGL();if(k)setTimeout(function(){S3.zeige(i,laune)},0);return box("about"+(k?" mit":""),[k?S3.canvas:null,box("",[el("h3","",f.n),el("p","",f.t)])])}
function drawJoin(){figs($("jfigs"),{},function(i){me.f=i;keep();drawJoin()},me.f);fill($("jabout"),[about(me.f)])}
$("name").value=me.n;show("jcode",!solo&&!CODE.test(code));$("jcodein").value=code;
$("jgo").textContent=solo?"Spiel eröffnen":"Mitspielen";
$("jform").onsubmit=function(e){
 e.preventDefault();var n=tidy($("name").value,12);if(!n){say("Bitte gib deinen Namen ein.");$("name").focus();return}
 if(!solo&&!CODE.test(code)){code=cleanCode($("jcodein").value);if(!CODE.test(code)){say("Der Code hat 9 Zeichen und steht auf dem Fernseher.");$("jcodein").focus();return}}
 if(!subtle){say("Dieser Browser ist zu alt für die sichere Verbindung.");return}
 Moderator.wecken();me.n=n;keep();say("");if(document.activeElement)document.activeElement.blur();enter();
};
function enter(){
 joined=true;A.awake();A.screen("phone");$("pmain").textContent="";fill($("pmain"),[el("p","gross","Verbindung wird aufgebaut …")]);head();
 if(solo){A.unlock();Spiel.lead({own:my,view:draw,arm:A.arm,stop:A.halt,qr:function(){A.drawQR();if(O)draw(O)},emo:A.ruf});send("join",{n:me.n,l:me.f,x:1});return}
 dial();
}
function dial(){
 var n="AB".indexOf(code.charAt(0));
 vault(code).then(function(v){link=connect(Spiel.BROKERS[n],v.k,v.t+"alle",function(){B=v;send("join",{n:me.n,l:me.f,x:heard?0:1})},function(o){heard=Date.now();if(o&&o.pl)draw(o);else if(o&&o.emo&&O&&O.h)A.ruf(o.emo[0],o.emo[1])},function(){B=null;setTimeout(dial,1500)})});
}
setInterval(function(){
 if(!joined)return;send("hi");
 if(!solo&&heard&&Date.now()-heard>14000)$("pnet").textContent="Keine Verbindung zum Fernseher. Es wird weiter versucht …";else $("pnet").textContent="";
 if(!solo&&!heard&&Date.now()-t0>12000)fill($("pmain"),[el("p","gross","Der Fernseher antwortet nicht. Ist das Spiel dort geöffnet und stimmt der Code?"),btn("","Code neu eingeben",function(){location.search="?c="})]);
},4000);
var t0=Date.now(),lachen={};
setInterval(function(){if(pend&&O&&pend.k===O.k&&Date.now()-pend.at>1600){var p=mine(O);if(p&&!p[5]){pend.at=Date.now();send("v",{k:O.k,v:pend.v})}}},800);
window.addEventListener("pagehide",function(){if(O&&O.p==="lobby"&&!solo)send("bye")});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&joined)send("join",{n:me.n,l:me.f})});

// ---------- Zeichnen ----------
function mine(o){return A.who(o,my)}
function head(){var p=O&&mine(O);fill($("pme"),[p?A.kopf(p):null,el("b","",me.n),el("span","",p&&O.p!=="lobby"?O.fi?"Stufe "+Math.min(O.f.fin,p[7])+" von "+O.f.fin:dots(p[3])+" Pkt.":"")]);$("sr").textContent=O&&O.p!=="lobby"&&O.p!=="end"?O.fi?"Finale":"Runde "+O.r+"/"+O.f.rn:""}
function draw(o){
 var fresh=o.k!==lastK;O=o;A.state(o);
 var p=mine(o);if(!p&&joined&&!solo&&Date.now()-weg>4000){weg=Date.now();send("join",{n:me.n,l:me.f});fill($("pmain"),[el("p","gross","Einen Moment, du wirst wieder angemeldet …")]);lastK="";return} // Fernseher neu geladen: von selbst wieder anmelden. Wer entfernt wurde, wird abgewiesen
 if(!p){if(joined&&!solo)fill($("pmain"),[el("p","gross",o.pl.length>=10?"Die Runde ist voll. Es können 10 Handys mitspielen.":"Du bist nicht mehr dabei."),btn("","Wieder mitspielen",function(){send("join",{n:me.n,l:me.f,x:1})})]);lastK="";return}
 if(fresh){lastK=o.k;ans=null;pend=null;sel=[];show("over",false);scrollTo(0,0)}
 me.f=o.p==="lobby"?p[2]:me.f;head();
 if(o.p==="lobby"&&A.setOpen()){if(o.c!==my)A.closeSet();else A.redrawSet();return}
 if($("phone").hidden)A.screen("phone");
 var m=$("pmain"),f={lobby:lobby,door:door,intro:intro,load:load,ask:frage,write:write,pick:vote,reveal:reveal,fin:finale,end:ende}[o.p];if(f)f(o,p,m,fresh);
 A.rede(o,solo?o.sw==="tv"||o.sw==="handy":o.sw==="handy"&&o.c===my);
 rufleiste(o,p,m);
 var al=m.querySelector(".spruch");if(al)m.removeChild(al);if(o.h&&!/lobby|ask|load/.test(o.p)){var sp=A.spruch(o);if(sp)m.insertBefore(sp,m.firstChild)} // ohne Fernseher steht der Herold am Handy
}
// Reaktionen auf den Fernseher werfen: nach dem Antworten, bei der Auflösung und dazwischen
function rufleiste(o,p,m){
 var an=o.f.meme&&(/lobby|reveal|end|fin/.test(o.p)||/door|ask|write|pick/.test(o.p)&&p[5]),r=m.querySelector(".rufe");
 if(!an){if(r)m.removeChild(r);return}
 if(!r){r=box("rufe",Meme.RUFE.map(function(t,i){var b=btn("r"+i,t,function(){send("emo",{v:i});b.disabled=true;setTimeout(function(){b.disabled=false},1500)});return b}));r.setAttribute("aria-label","Reaktion schicken")}
 if(m.lastChild!==r)m.appendChild(r);
}
function readyBtn(o,p,t){return btn("big"+(p[5]?" on":" go"),p[5]?"Bereit. Warte auf die anderen":t,function(){send("rdy",{k:o.k,v:p[5]?0:1})})}
function rest(o){var l=A.missing(o).filter(function(p){return p[0]!==my});return el("p","leise",l.length?"Es fehlt noch: "+A.names(l):"")}
function chief(o,t){return o.c===my?btn("klein",t||"Ohne die anderen weiter",function(){var l=A.missing(o);A.ask(l.length?"Es fehlt noch: "+A.names(l):"Weiter?","Warten",A.unask,"Weiter",function(){A.unask();send("force",{k:o.k})})}):null}
function lobby(o,p,m){
 var t={};o.pl.forEach(function(x){if(x[0]!==my)t[x[2]]=x[1]});var g=el("div","figs");figs(g,t,function(i){me.f=i;keep();send("fig",{v:i})},p[2]);
 var lead=o.c===my,all=!A.missing(o).length;
 fill(m,[el("h2","",p[5]?"Du bist bereit":"Wähle deine Figur"),o.nt?el("p","leise",o.nt):null,about(p[2],p[5]?"j":"n"),g,
  lead&&p[5]&&all?btn("big go start","Spiel starten",function(){send("go",{k:o.k})}):readyBtn(o,p,"Ich bin bereit"),lead&&p[5]&&all?null:rest(o),
  lead?btn("","Einstellungen",function(){A.openSet({ph:1,get:function(){return O.f},set:function(s,v){send("set",{s:s,v:v})},done:function(){A.screen("phone");draw(O)}})}):null,
  box("panel",[el("b","",lead?"Du leitest das Spiel":"So spielt ihr"),el("p","",A.summary(o.f))]),
  solo?box("panel",[el("b","","Mitspieler einladen"),el("p","","QR-Code scannen oder diesen Code eingeben: "+spaced(Spiel.code())),qrBox()]):null,
  o.pl.length>1?box("panel",[el("b","","Dabei sind")].concat(o.pl.map(function(x){var c=A.marke(x,x[5]?"bereit":""),kr=A.kronen(x[6]);if(kr)c.children[1].appendChild(kr);if(lead&&x[0]!==my)c.appendChild(btn("klein","Entfernen",function(){send("kick",{h:x[0]})}));return c}))):null]);
}
function qrBox(){var q=A.pqr;q.hidden=false;return q}
function door(o,p,m){
 var dran=!o.t||o.t===my,mv=-1;o.v.forEach(function(l,i){if(l.indexOf(my)>=0)mv=i});if(mv<0&&pend&&pend.k===o.k)mv=pend.v;
 var t=A.who(o,o.t);fill(m,[el("h2","",dran?o.t?"Du ziehst das Thema":"Welches Thema?":(t?t[1]:"")+" zieht das Thema"),box("doors",o.d.map(function(k,i){var b=btn("cbtn"+(i===mv?" on":""),"",function(){if(dran){put(i);draw(O)}});b.disabled=!dran;b.appendChild(A.karte(k,o,i));return b})),chief(o,"Jetzt auslosen")]);
}
function intro(o,p,m){var t=thema(o.top);m.className="mid";fill(m,[A.zeichen(o.top),el("h2","",t[1]),el("p","leise",TYPEN[typ(o.top)][1])])}
function load(o,p,m){m.className="mid";fill(m,[el("p","gross",o.f.meme?Meme.laden():"Gleich geht's los …")])}
function kopfzeile(o){var m=o.q.m;return[o.h&&m?A.media(m,false,o):null,!o.h&&m?el("p","leise",{vid:"Das Video läuft auf dem Fernseher.",img:"Das Bild ist auf dem Fernseher zu sehen.",flag:"Die Flagge ist auf dem Fernseher zu sehen.",emo:"Die Emojis sind auf dem Fernseher zu sehen.",form:"Der Umriss ist auf dem Fernseher zu sehen.",ton:"Der Song läuft auf dem Fernseher."}[m.k]):null,o.nt?el("p","leise",o.nt):null,el("h2",o.q.q.length>70?"lang":"",o.q.q)]}
function frage(o,p,m,fresh){
 m.className="";var q=o.q,f=q.t;
 if(!fresh&&m.getAttribute("data-k")===o.k){if(p[5]&&ans==null)ans=pend?pend.v:null;state2(o,p);return}
 m.setAttribute("data-k",o.k);
 var pad=box("pad "+f,[]);
 fill(m,kopfzeile(o).concat([pad,box("nach",[])]));
 if(p[5]){pad.hidden=true;state2(o,p);return} // nach dem Neuladen schon beantwortet
 if(f==="c")pad.className+=q.a.some(function(a){return a.length>24})?" eins":"";
 if(f==="c")q.a.forEach(function(a,i){var b=btn("wahl","",function(){if(ans!=null)return;ans=i;put(i);state2(O,mine(O))});b.setAttribute("data-i",i);b.appendChild(el("b","",A.LET.charAt(i)));b.appendChild(el("span","",a));pad.appendChild(b)});
 if(f==="n")regler(o,pad);
 if(f==="o")folge(o,pad);
 state2(o,p);
}
function state2(o,p){ // nach dem Abgeben: Eingabe sperren
 var pad=document.querySelector(".pad"),n=document.querySelector(".nach");if(!pad||!n)return;var q=o.q;
 if(ans!=null){pad.className=pad.className.replace(" zu","")+" zu";if(q.t==="c")Array.prototype.forEach.call(pad.querySelectorAll(".wahl"),function(b){b.className="wahl"+(+b.getAttribute("data-i")===ans?" on":" weg")})}
 var L=[];if(ans!=null||p[5])L.push(el("p","gross",ans!=null&&q.t==="n"?"Dein Tipp: "+zahl(ans,q):"Abgegeben!"),rest(o));
 if(ans!=null||p[5])L.push(chief(o,"Jetzt auflösen"));fill(n,L);
}
// ---------- Schieberegler ----------
function regler(o,pad){
 var q=o.q,lo=q.lo,hi=q.hi,R=hi-lo,st=q.dez?.5:R<=1500?1:Math.pow(10,Math.floor(Math.log(R)/Math.LN10+1e-9)-3)*(R/Math.pow(10,Math.floor(Math.log(R)/Math.LN10+1e-9))>5?5:1);if(st<1&&!q.dez)st=1;
 function ohne(v){return ohneEinheit(v,q)}
 function snap(v){v=Math.max(lo,Math.min(hi,v));if(q.log){var e=Math.pow(10,Math.floor(Math.log(v)/Math.LN10+1e-9)-1);return Math.round(v/e)*e}return Math.max(lo,Math.min(hi,Math.round(v/st)*st))}
 function val(x){x/=1000;return snap(q.log?Math.exp(Math.log(lo)+(Math.log(hi)-Math.log(lo))*x):lo+R*x)}
 function pos(v){return(q.log?(Math.log(v)-Math.log(lo))/(Math.log(hi)-Math.log(lo)):(v-lo)/R)*1000}
 var v=val(500),out=el("output","",""),nr=el("b"),eh=el("small","",q.u||NB),r=el("input");r.type="range";r.min=0;r.max=1000;r.step=1;r.value=500;r.setAttribute("aria-label",q.q);
 function set(x,k){v=x;nr.textContent=ohne(v);nr.className=ohne(v).length>11?"lang":"";out.setAttribute("data-v",v);if(k)r.value=pos(v)}
 function bump(d){var e=q.log?Math.pow(10,Math.floor(Math.log(v*(d<0?.9999:1.0001))/Math.LN10+1e-9)-1):st;set(snap(v+d*e),1)}
 r.oninput=function(){set(val(+r.value))};set(v);
 out.appendChild(nr);if(q.u)out.appendChild(eh);pad.appendChild(out);pad.appendChild(box("spur",[r]));pad.appendChild(box("skala",[el("span","",ohne(lo)),el("span","",ohne(hi))]));var a=btn("fein","−",null),b=btn("fein","+",null);a.setAttribute("aria-label","Etwas weniger");b.setAttribute("aria-label","Etwas mehr");
 [[a,-1],[b,1]].forEach(function(x){var t;function stop(){clearTimeout(t)}x[0].onclick=function(){bump(x[1])};x[0].onpointerdown=function(){var w=450;(function go(){t=setTimeout(function(){bump(x[1]);w=70;go()},w)})()};x[0].onpointerup=x[0].onpointerleave=x[0].onpointercancel=stop});
 pad.appendChild(box("feins",[a,el("span","","Feineinstellung"),b]));
 var los=btn("big go","Abgeben",function(){if(ans!=null)return;ans=v;put(v);state2(O,mine(O))});pad.appendChild(los);
}
// ---------- Reihenfolge antippen ----------
function folge(o,pad){
 var q=o.q;
 var go=btn("big go","Abgeben",function(){if(sel.length<4||ans!=null)return;ans=sel.slice();put(ans);state2(O,mine(O))});
 var L=q.a.map(function(a,i){var b=btn("wahl","",function(){if(ans!=null)return;var j=sel.indexOf(i);if(j>=0)sel=sel.slice(0,j);else sel.push(i);up()});b.appendChild(el("b","",""));b.appendChild(el("span","",a));pad.appendChild(b);return b});
 function up(){L.forEach(function(b,i){var j=sel.indexOf(i);b.firstChild.textContent=j>=0?j+1:"";b.className="wahl"+(j>=0?" on":"")});go.disabled=sel.length<4}
 pad.insertBefore(el("p","leise","Tippe sie der Reihe nach an, von 1 bis 4."),pad.firstChild);pad.appendChild(go);up();
}
// ---------- Wortschwindel ----------
function write(o,p,m,fresh){
 m.className="";if(!fresh&&m.getAttribute("data-k")===o.k){var h=$("pmain").querySelector(".nach");if(h)fill(h,p[5]?[el("p","gross","Abgegeben! Du kannst sie noch ändern."),rest(o),chief(o,"Jetzt abstimmen")]:[]);return}
 m.setAttribute("data-k",o.k);var t=el("textarea");t.rows=3;t.maxLength=140;t.placeholder="Zum Beispiel: veraltetes Maß für Getreide";t.setAttribute("aria-label","Deine Erklärung");
 fill(m,[el("p","leise","Was bedeutet das?"),el("h2","wort",o.q.w),el("p","","Erfinde eine Erklärung, die alle glauben. Weißt du die echte, schreib sie hin."),t,btn("big go","Abgeben",function(){var v=tidy(t.value,140);if(v.length<3){t.focus();return}put(v);t.blur()}),box("nach",[])]);
}
function vote(o,p,m){
 m.className="";var no=o.no.indexOf(my)>=0,v=pend&&pend.k===o.k?pend.v:null;
 fill(m,[el("h2","lang",o.q.q),no?el("p","gross","Du hast die echte Erklärung getroffen: 800 Punkte! Schau zu, wie die anderen raten."):null,box("pad c eins"+(v!=null?" zu":""),o.l.map(function(x,i){var own=o.by[i].indexOf(my)>=0,b=btn("wahl"+(v===i?" on":v!=null||own?" weg":""),"",function(){if(!no&&!own){put(i);draw(O)}});b.disabled=no||own;b.appendChild(el("b","",A.LET.charAt(i)));var s=box("tx",[el("span","",x)]);if(own)s.appendChild(el("small","","von dir"));b.appendChild(s);return b})),v!=null||no?rest(o):null,v!=null||no?chief(o,"Jetzt auflösen"):null]);
}
// ---------- Auflösung ----------
function reveal(o,p,m,fresh){
 m.className="mid";var r=o.res[my]||{p:0},q=o.q,L=[],gut=r.ok||r.p>=700;
 L.push(A.figur(p[2],gut?"j":r.p<300?"t":"n"));
 L.push(el("h2","",o.fi?r.up?r.up>1?"Zwei Stufen hoch!":"Eine Stufe hoch!":r.a==null?"Zu spät":q.t==="n"?"Nicht nah genug":"Leider falsch":r.p?"+"+dots(r.p)+" Punkte":r.a==null&&q.t!=="x"?"Keine Antwort":"Keine Punkte"));
 var why=[];
 if(q.t==="n"&&r.a!=null)why.push("Dein Tipp war "+zahl(r.a,q)+"."+(r.b?" Du warst am nächsten dran: 200 extra!":""));if(q.t==="o"&&r.a!=null)why.push(r.n===4?"Alles an der richtigen Stelle.":r.n+" von 4 an der richtigen Stelle.");
 if(r.f&&!o.fi)why.push("Du warst zuerst richtig.");
 if(r.tr)why.push(r.tr===1?"Einer ist auf dich hereingefallen.":r.tr+" sind auf dich hereingefallen.");if(r.no)why.push("Du kanntest die echte Erklärung.");
 if(o.f.meme){if(!lachen[o.k])lachen[o.k]=Meme.ich(r,q);why.unshift(lachen[o.k])}
 if(why.length)L.push(el("p","",why.join(" ")));
 if(o.me&&o.me.t)L.push(A.memeKarte(o));
 L.push(box("panel",[el("small","",q.q),el("b","gross",q.t==="c"?q.a[o.y]:q.t==="n"?zahl(o.v,q):q.t==="x"?(o.l.filter(function(x){return x[3]})[0]||[""])[0]:o.y.map(function(i){return q.a[i]}).join(", ")),o.i?el("p","",o.i):null]));
 if(!(o.fi||typeof o.f.go==="number")){L.push(readyBtn(o,p,o.la===2&&!o.f.fin?"Zur Siegerehrung":"Bereit für die nächste"));L.push(rest(o));if(p[5])L.push(chief(o))}
 if(o.h){if(q.m)L.push(A.media(q.m,true,o));L.push(box("klein-l",A.loesung(o)));if(o.cr)L.push(el("p","zusatz",A.zusatz(o)))}
 L.push(box("tab",A.rank(o).map(function(x,i){var d=o.res[x[0]]||{};return box(x[0]===my?"ich":"",[el("i","",i+1),A.kopf(x),el("span","",x[1]),d.p?el("em","","+"+dots(d.p)):d.up?el("em","","+"+d.up):null,el("b","",o.fi?"Stufe "+Math.min(o.f.fin,x[7]):dots(x[3]))])})));
 fill(m,L);
}
function finale(o,p,m){m.className="mid";fill(m,[A.html("thron",A.THRON),el("h2","","Der Weg zum Thron"),el("p","","Jede richtige Antwort bringt dich eine Stufe höher, die schnellste zwei. Du startest auf Stufe "+p[7]+" von "+o.f.fin+"."),readyBtn(o,p,"Bereit für das Finale"),rest(o),p[5]?chief(o):null])}
function ende(o,p,m){
 m.className="mid";var w=A.sieger(o),ich=w.some(function(x){return x[0]===my});
 fill(m,[ich?box("sitz",[A.html("thron",A.THRON),A.figur(p[2],"j")]):A.figur(p[2],"t"),el("h2","",ich?"Der Thron gehört dir!":A.names(w)+(w.length>1?" teilen sich den Thron":" besteigt den Thron")),box("tab",A.endList(o)),A.awards(o),readyBtn(o,p,"Neue Runde"),rest(o),p[5]?chief(o,"Zur Lobby"):null]);
}
drawJoin();A.screen("join");
if(!me.n)$("name").focus();
window.addEventListener("beforeunload",keep);
})();
