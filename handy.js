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
function put(v){pend={k:O.k,v:v,at:Date.now()};send("v",{k:O.k,v:v});var d=pend;if(mine(O)&&mine(O)[5])setTimeout(function(){if(pend===d&&O&&O.k===d.k)send("v",{k:d.k,v:d.v})},900)} // Antwort merken und nachsenden, falls sie verloren geht
function say(t){$("jmsg").textContent=t||""}

// ---------- Beitreten ----------
function figs(target,taken,cb,cur){
 fill(target,FIGUREN.map(function(f,i){var t=taken[i],b=btn("fsel"+(i===cur?" on":"")+(t?" off":""),"",function(){if(!t)cb(i)});b.style.background=f.c;b.disabled=!!t;b.setAttribute("aria-pressed",i===cur);b.setAttribute("aria-label",f.n+(t?", vergeben an "+t:""));b.appendChild(A.figur(i,i===cur?"j":"n"));if(t)b.appendChild(el("small","",t));return b}));
}
var S3=Modelle.schau(),fotoAb=0,fotoFr=0;
function ik(d){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/></svg>'}
var IK={kamera:ik("M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 1 0 .1 0"),menu:ik("M4 7h16M4 12h16M4 17h16"),voll:ik("M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"),leute:ik("M9 5a3 3 0 1 0 .1 0M16 6a2.5 2.5 0 1 0 .1 0M3 19c0-4 3-6 6-6s6 2 6 6M16 13c3 0 5 2 5 5"),regeln:ik("M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17.5l0 .1M12 3a9 9 0 1 0 .1 0"),rad:ik("M12 9a3 3 0 1 0 .1 0M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"),weiter:ik("M5 5l8 7-8 7zM16 5v14"),raus:ik("M10 4H5v16h5M14 8l4 4-4 4M18 12H9"),qr:ik("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2M20 14v6h-6"),stand:ik("M5 20v-7h4v7M10 20V6h4v14M15 20v-10h4v10")};
if(me.s)Selfie.setz(my,me.s);
function about(i,laune){var f=FIGUREN[i],k=Modelle.kannGL();if(k)setTimeout(function(){S3.zeige(i,laune,gesicht())},0);return box("about"+(k?" mit":""),[k?S3.canvas:null,box("",[el("h3","",f.n),el("p","",f.t)])])}
function gesicht(){var g=me.s&&(!O||O.f.selfie)?Selfie.von(my):null;return g?g.c:null}
function selfie(){Selfie.machen({da:!!me.s,fertig:function(d){me.s=d;keep();Selfie.setz(my,d);fotoAb=0;if(O)draw(O);else setTimeout(drawJoin,60)}})}
function selfieKnopf(){var b=btn("selfk","",selfie);b.appendChild(A.html("ik",IK.kamera));b.appendChild(el("span","",me.s?"Selfie ändern":"Mit deinem Gesicht spielen"));return b}
function drawJoin(){A.ich(me.f,my);fill($("jabout"),[weich(about(me.f),1)])} // Figur und Selfie kommen erst in der Lobby, hier zählt nur der Name
$("name").value=me.n;show("jcode",!solo&&!CODE.test(code));$("jcodein").value=code;
$("jgo").textContent=solo?"Spiel eröffnen":"Mitspielen";
$("jform").onsubmit=function(e){
 e.preventDefault();var n=tidy($("name").value,12);if(!n){say("Bitte gib deinen Namen ein.");$("name").focus();return}
 if(!solo&&!CODE.test(code)){code=cleanCode($("jcodein").value);if(!CODE.test(code)){say("Der Code hat 9 Zeichen und steht auf dem Fernseher.");$("jcodein").focus();return}}
 if(!subtle){say("Dieser Browser ist zu alt für die sichere Verbindung.");return}
 A.full(true);Moderator.wecken();me.n=n;keep();say("");if(document.activeElement)document.activeElement.blur();enter();
};
function enter(){
 joined=true;A.awake();try{history.pushState({w:1},"")}catch(e){}A.screen("phone");$("pmain").textContent="";fill($("pmain"),[el("p","gross","Verbindung wird aufgebaut …")]);head();
 if(solo){A.unlock();Spiel.lead({own:my,view:draw,arm:A.arm,foto:Selfie.setz,stop:A.halt,qr:function(){A.drawQR();if(O)draw(O)},emo:A.ruf});send("join",{n:me.n,l:me.f,x:1});return}
 dial();
}
function dial(){
 var n="AB".indexOf(code.charAt(0));
 vault(code).then(function(v){link=connect(Spiel.BROKERS[n],v.k,v.t+"alle",function(){B=v;send("join",{n:me.n,l:me.f,x:heard?0:1});setTimeout(function(){if(B)send("ged",{v:Gedaechtnis.alles()})},1200)},function(o){heard=Date.now();if(o&&o.pl)draw(o);else if(o&&o.ged)Gedaechtnis.dazu(o.ged);else if(o&&o.foto)Selfie.setz(o.foto[0],o.foto[1]);else if(o&&o.emo&&O&&O.h)A.ruf(o.emo[0],o.emo[1])},function(){B=null;setTimeout(dial,1500)})});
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
var ladeT=0,ladeK="";
function draw(o){ // Ladetext nur, wenn es wirklich dauert
 if(o.p==="load"&&O&&lastK&&!$("phone").hidden&&!(o.top==="k"&&o.f.vid==="play")){if(ladeK===o.k)return;ladeK=o.k;clearTimeout(ladeT);O=o;A.state(o);A.rede(o,solo?o.sw==="tv"||o.sw==="handy":o.sw==="handy"&&o.c===my);ladeT=setTimeout(function(){if(O&&O.k===o.k)mal(O)},600);return}
 clearTimeout(ladeT);mal(o);
}
function mal(o){
 var fresh=o.k!==lastK;O=o;A.state(o);
 var p=mine(o);if(!p&&joined&&!solo&&Date.now()-weg>4000){weg=Date.now();send("join",{n:me.n,l:me.f});fill($("pmain"),[el("p","gross","Einen Moment, du wirst wieder angemeldet …")]);lastK="";return} // Fernseher neu geladen: von selbst wieder anmelden. Wer entfernt wurde, wird abgewiesen
 if(!p){if(joined&&!solo)fill($("pmain"),[el("p","gross",o.pl.length>=10?"Die Runde ist voll. Es können 10 Handys mitspielen.":"Du bist nicht mehr dabei."),btn("","Wieder mitspielen",function(){send("join",{n:me.n,l:me.f,x:1})})]);lastK="";return}
 if(fresh){lastK=o.k;ans=null;pend=null;sel=[];show("over",false);scrollTo(0,0)}
 me.f=o.p==="lobby"?p[2]:me.f;head();fotos(o,p);if(blatt)blatt.neu();
 if(o.p==="lobby"&&A.setOpen()){if(o.c!==my)A.closeSet();else A.redrawSet();return}
 if($("phone").hidden)A.screen("phone");
 var m=$("pmain"),f={lobby:lobby,door:door,intro:intro,load:load,ask:frage,write:write,pick:vote,reveal:reveal,fin:finale,end:ende}[o.p];if(f)f(o,p,m,fresh);if(fresh)m.className+=" neu";
 A.rede(o,solo?o.sw==="tv"||o.sw==="handy":o.sw==="handy"&&o.c===my);
 rufleiste(o,p,m);
 var al=m.querySelector(".spruch");if(al)m.removeChild(al);if(o.h&&!/lobby|ask|load/.test(o.p)){var sp=A.spruch(o);if(sp){sp.setAttribute("data-w",5);m.insertBefore(sp,m.firstChild)}} // ohne Fernseher steht der Herold am Handy
 A.fit();
}
// Selfies abgleichen: das eigene schicken, fehlende von anderen anfordern
function fotos(o,p){
 var h=o.f.selfie&&me.s?Selfie.kurz(me.s):"";if(o.f.selfie&&h!==p[8]&&Date.now()-fotoAb>4000){fotoAb=Date.now();send("foto",{v:me.s||""})}
 if(o.pl.some(function(x){return x[8]&&(!Selfie.von(x[0])||Selfie.von(x[0]).h!==x[8])&&x[0]!==my})&&Date.now()-fotoFr>5000){fotoFr=Date.now();send("fotos")}
 o.pl.forEach(function(x){if(!x[8]&&x[0]!==my&&Selfie.von(x[0]))Selfie.setz(x[0],"")});
}
// ---------- Menü: für alle über das Zeichen oben rechts, bei Bedarf mit Unterseite ----------
var blatt=null;
function menue(seite){
 zu();var B=box("blatt",[]),K=box("blattk",[]);B.appendChild(K);B.onclick=function(e){if(e.target===B)zu()};B.setAttribute("role","dialog");B.setAttribute("aria-label","Menü");document.body.appendChild(B);
 function punkt(i,t,f,c){var b=btn("mp"+(c||""),"",f);b.appendChild(A.html("ik",IK[i]));b.appendChild(el("span","",t));return b}
 function kopf(t,rueck){return box("blatto",[rueck?btn("klein","Zurück",function(){menue()}):null,el("b","",t),btn("klein","Schließen",zu)])}
 function neu(){
  var o=O,p=o&&mine(o),chefin=o&&o.c===my,L=[];if(!o||!p){zu();return}
  if(seite==="stand")L=[kopf("Punktestand",1),tabelle(o,99)];
  else if(seite==="regeln")L=[kopf("So geht's",1),box("regeln",[["Mitspielen","Thema wählen, am Handy antworten. Richtig bringt bis zu 1.000 Punkte, schnell bringt mehr."],["Wortschwindel und Memes","Etwas schreiben, danach stimmen alle ab. Jede Stimme zählt."],["Minispiele","Laufen auf jedem Handy gleichzeitig. Es zählt, wie gut du bist."],[o.f.fin?"Finale":"Sieg",o.f.fin?"Punkte werden zu Stufen. Wer zuerst Stufe "+o.f.fin+" erreicht, gewinnt.":"Nach "+o.f.rn+" Runden gewinnt, wer die meisten Punkte hat."]].map(function(x){return box("",[el("b","",x[0]),el("p","",x[1])])}))];
  else if(seite==="leute")L=[kopf("Dabei sind",1)].concat(o.pl.map(function(x){var c=A.marke(x,!x[4]?"weg":"");if(chefin&&x[0]!==my)c.appendChild(btn("klein","Entfernen",function(){A.ask(x[1]+" aus der Runde entfernen?","Behalten",A.unask,"Entfernen",function(){A.unask();send("kick",{h:x[0]})})}));return c}));
  else if(seite==="qr")L=[kopf("Einladen",1),el("p","","QR-Code scannen oder diesen Code eingeben: "+spaced(solo?Spiel.code():code)),solo?qrBox():null];
  else L=[kopf("Menü"),
   A.kannFS?punkt("voll",A.isFS()?"Vollbild beenden":"Vollbild einschalten",function(){var an=!A.isFS();me.fs=an?1:0;keep();A.full(an);zu()}):null,
   o.f.selfie?punkt("kamera",me.s?"Selfie ändern oder entfernen":"Selfie machen",function(){zu();selfie()}):null,
   o.p!=="lobby"?punkt("stand","Punktestand",function(){menue("stand")}):null,punkt("regeln","So geht's",function(){menue("regeln")}),punkt("leute","Wer ist dabei?",function(){menue("leute")}),solo||code?punkt("qr","Mitspieler einladen",function(){menue("qr")}):null,
   chefin&&o.p==="lobby"?punkt("rad","Einstellungen",function(){zu();einst()}):null,
   chefin&&!/lobby|load/.test(o.p)?punkt("weiter","Weiter, ohne zu warten",function(){send("force",{k:O.k});zu()}):null,
   chefin&&!/lobby|load/.test(o.p)?punkt("raus","Spiel beenden, zur Lobby",function(){zu();A.ask("Das laufende Spiel beenden?","Weiterspielen",A.unask,"Beenden",function(){A.unask();send("lobby",{k:O.k})})}):null,
   punkt("raus","Runde verlassen",function(){zu();A.ask("Willst du die Runde verlassen?","Hierbleiben",A.unask,"Verlassen",function(){A.unask();if(!solo)send("bye");setTimeout(function(){location.href=location.pathname},250)})})];
  fill(K,L);
 }
 blatt={el:B,neu:neu};neu();var f=K.querySelector("button");if(f)f.focus();
}
function zu(){if(!blatt)return;var b=blatt.el;blatt=null;if(b.parentNode)b.parentNode.removeChild(b);$("pmenu").focus()}
document.addEventListener("keydown",function(e){if(e.keyCode!==27)return;if(!$("over").hidden)$("oa").click();else if(document.querySelector(".selfie")){var b=document.querySelector(".selr .klein");if(b)b.click()}else zu()});
function einst(){A.openSet({ph:1,get:function(){return O.f},set:function(s,v){send("set",{s:s,v:v})},done:function(){A.screen("phone");draw(O)}})}
$("pmenu").innerHTML=IK.menu;$("pmenu").onclick=function(){if(blatt)zu();else if(O&&mine(O))menue()};
// Zurück-Taste und Wischgeste: Menü öffnen statt das Spiel zu verlassen
window.addEventListener("popstate",function(){if(!joined)return;try{history.pushState({w:1},"")}catch(e){}if(blatt)zu();else if(O&&mine(O))menue()});
// Vollbild geht nur nach einem Antippen. Fällt es weg, holt die nächste Berührung es zurück, außer es wurde im Menü ausgeschaltet
document.addEventListener("click",function(e){if(joined&&me.fs!==0&&!A.isFS()&&!(O&&/ask|pick|write/.test(O.p))&&!(e.target.closest&&e.target.closest(".blatt,.selfie,input,textarea")))A.full(true)},true);
// Reaktionen auf den Fernseher werfen: nach dem Antworten, bei der Auflösung und dazwischen
function rufleiste(o,p,m){
 var an=o.f.meme&&(/lobby|reveal|end|fin/.test(o.p)||/door|ask|write|pick/.test(o.p)&&p[5]),r=m.querySelector(".rufe");
 if(!an){if(r)m.removeChild(r);return}
 if(!r){r=box("rufe",Meme.RUFE.map(function(t,i){var b=btn("r"+i,t,function(){send("emo",{v:i});b.disabled=true;setTimeout(function(){b.disabled=false},1500)});return b}));r.setAttribute("data-w",2);r.setAttribute("aria-label","Reaktion schicken")}
 if(m.lastChild!==r)m.appendChild(r);
}
function readyBtn(o,p,t){return btn("big"+(p[5]?" on":" go"),p[5]?"Bereit. Warte auf die anderen":t,function(){send("rdy",{k:o.k,v:p[5]?0:1})})}
function rest(o){var l=A.missing(o).filter(function(p){return p[0]!==my});return el("p","leise eng",l.length?"Es fehlt noch: "+(l.length>4?l.length+" Leute":A.names(l)):NB)}
function chief(o,t){return o.c===my?btn("klein",t||"Ohne die anderen weiter",function(){var l=A.missing(o);A.ask(l.length?"Es fehlt noch: "+A.names(l):"Weiter?","Warten",A.unask,"Weiter",function(){A.unask();send("force",{k:o.k})})}):null}
function weich(e,n){if(e)e.setAttribute("data-w",n);return e} // darf bei Platzmangel wegfallen
function lobby(o,p,m){
 m.className="lob";var t={};o.pl.forEach(function(x){if(x[0]!==my)t[x[2]]=x[1]});var g=el("div","figs");figs(g,t,function(i){me.f=i;keep();send("fig",{v:i})},p[2]);
 var lead=o.c===my,all=!A.missing(o).length;
 fill(m,[box("lkopf",[el("h2","",p[5]?"Du bist bereit":"Wähle deine Figur"),o.nt?el("p","leise",o.nt):null]),weich(about(p[2],p[5]?"j":"n"),3),o.f.selfie?selfieKnopf():null,g,
  weich(box("koepfe",o.pl.map(function(x){var k=A.kopf(x);if(x[5])k.className+=" ok";if(!x[4])k.className+=" off";return k})),4),
  solo&&o.pl.length<2?el("p","leise eng","Mitspieler einladen: Menü oben rechts"):rest(o),
  lead&&p[5]&&all?btn("big go start","Spiel starten",function(){send("go",{k:o.k})}):readyBtn(o,p,"Ich bin bereit"),
  lead?box("zweik",[btn("klein"+(o.f.hum==="schwarz"?" on":""),"Rabenschwarz: "+(o.f.hum==="schwarz"?"an":"aus"),function(){send("set",{s:"hum",v:o.f.hum==="schwarz"?"frech":"schwarz"})}),btn("klein","Einstellungen",einst)]):o.f.hum==="schwarz"?el("p","leise eng","Heute mit rabenschwarzem Humor."):null]);
}
function qrBox(){var q=A.pqr;q.hidden=false;return q}
function tabelle(o,n){ // Rangliste, bei wenig Platz nur die Ersten und man selbst
 var L=A.rank(o),i0=L.findIndex(function(x){return x[0]===my}),z=L.map(function(x,i){var d=o.res&&o.p==="reveal"&&o.res[x[0]]||{};return box(x[0]===my?"ich":"",[el("i","",i+1),A.kopf(x),el("span","",x[1]),d.p?el("em","","+"+dots(d.p)):d.up?el("em","","+"+d.up):null,el("b","",o.fi?"Stufe "+Math.min(o.f.fin,x[7]):dots(x[3]))])}).filter(function(e,i){return i<n||i===i0});
 return box("tab"+(z.length>5?" zwei2":""),z);
}
function door(o,p,m){
 m.className="tuer";
 var dran=!o.t||o.t===my,mv=-1;o.v.forEach(function(l,i){if(l.indexOf(my)>=0)mv=i});if(mv<0&&pend&&pend.k===o.k)mv=pend.v;
 var t=A.who(o,o.t);fill(m,[el("h2","",dran?o.t?"Du ziehst das Thema":"Welches Thema?":(t?t[1]:"")+" zieht das Thema"),box("doors",o.d.map(function(k,i){var b=btn("cbtn"+(i===mv?" on":""),"",function(){if(dran){put(i);draw(O)}});b.disabled=!dran;b.appendChild(A.karte(k,o,i));return b})),chief(o,"Jetzt auslosen")]);
}
function intro(o,p,m){var t=thema(o.top);m.className="mid";fill(m,[A.zeichen(o.top),el("h2","",t[1]),el("p","leise",typ(o.top)==="g"?SPIELE[o.top.charAt(2)].h:TYPEN[typ(o.top)][1])])}
function load(o,p,m){m.className="mid";var vi=o.top==="k"&&o.f.vid==="play"&&!o.h;fill(m,[el("p","gross",o.f.meme?Meme.laden():"Gleich geht's los …"),vi?el("p","leise eng","Die Uhr startet erst, wenn das Video läuft."):null])}
function kopfzeile(o){var m=o.q.m;return[o.h&&m?A.media(m,false,o):null,!o.h&&m?el("p","leise",{vid:"Das Video läuft auf dem Fernseher.",img:"Das Bild ist auf dem Fernseher zu sehen.",flag:"Die Flagge ist auf dem Fernseher zu sehen.",emo:"Die Emojis sind auf dem Fernseher zu sehen.",form:"Der Umriss ist auf dem Fernseher zu sehen.",ton:"Der Song läuft auf dem Fernseher."}[m.k]):null,o.nt?el("p","leise",o.nt):null,el("h2",o.q.q.length>70?"lang":"",o.q.q)]}
function frage(o,p,m,fresh){
 m.className=o.h&&o.q.m?"mitbild":"";var q=o.q,f=q.t;
 if(!fresh&&m.getAttribute("data-k")===o.k){if(p[5]&&ans==null&&offen!==o.k)ans=pend?pend.v:null;state2(o,p);return}
 m.setAttribute("data-k",o.k);
 if(f==="g")m.className="spielt";
 var pad=box("pad "+f,[]);
 fill(m,(f==="g"?[p[5]?null:el("h2","",q.q)]:kopfzeile(o)).concat([pad,box("nach",[])]));
 if(p[5]&&offen!==o.k){pad.hidden=true;state2(o,p);return} // nach dem Neuladen schon beantwortet
 if(f==="c")pad.className+=q.a.some(function(a){return a.length>24})?" eins":"";
 if(f==="c")q.a.forEach(function(a,i){var b=btn("wahl","",function(){tippe(i)});b.setAttribute("data-i",i);b.appendChild(el("b","",A.LET.charAt(i)));b.appendChild(el("span","",a));pad.appendChild(b)});
 if(f==="v"){pad.className+=q.id?" leute":" zweier";q.a.forEach(function(a,i){var x=q.id&&A.who(o,q.id[i]),b=btn("wahl","",function(){tippe(i)});b.setAttribute("data-i",i);if(x)b.appendChild(A.kopf(x));b.appendChild(el("span","",a));pad.appendChild(b)})}
 if(f==="g")minispiel(o,pad);
 if(f==="n")regler(o,pad);
 if(f==="o")folge(o,pad);
 state2(o,p);
}
// Auswahl antippen. Solange Ändern erlaubt ist, gilt immer der letzte Tipp
function tippe(i){if(ans!=null&&!O.f.aend||ans===i)return;ans=i;put(i);state2(O,mine(O));A.fit()}
var offen=""; // Runde, in der gerade der eigene Tipp geändert wird
function aendern(){if(!O||O.p!=="ask")return;offen=O.k;pend=null;send("aend",{k:O.k});if(ans==null){$("pmain").removeAttribute("data-k");draw(O);return}ans=null;state2(O,mine(O));A.fit()}
function state2(o,p){ // nach dem Abgeben: Eingabe sperren
 if(ans!=null)offen="";var aend=o.f.aend&&o.q.t!=="g",da=ans!=null||p[5]&&offen!==o.k;
 var pad=document.querySelector(".pad"),n=document.querySelector(".nach");if(!pad||!n)return;var q=o.q;
 pad.className=pad.className.replace(" zu","");if(ans!=null){if(!aend||!/[cv]/.test(q.t))pad.className+=" zu";if(q.t==="g")pad.hidden=true;if(/[cv]/.test(q.t))Array.prototype.forEach.call(pad.querySelectorAll(".wahl"),function(b){b.className="wahl"+(+b.getAttribute("data-i")===ans?" on":aend?"":" weg")})}
 var L=[];if(da)L.push(el("p","gross",ans!=null&&q.t==="n"?"Dein Tipp: "+zahl(ans,q):ans!=null&&q.t==="g"?"Dein Ergebnis: "+SPIELE[q.g].wert(ans,q.d):"Abgegeben!"),aend&&A.missing(o).length===0?el("p","leise eng","Gleich wird aufgelöst …"):rest(o),!aend?null:ans!=null&&/[cv]/.test(q.t)?el("p","leise eng","Vertippt? Tippe einfach eine andere Antwort an."):btn("aendern",q.t==="o"?"Reihenfolge ändern":"Tipp ändern",aendern));
 if(da)L.push(chief(o,"Jetzt auflösen"));fill(n,L);
}
// ---------- Minispiele ----------
function minispiel(o,pad){
 var q=o.q,s=SPIELE[q.g],F=box("feldg",[]),k=o.k,stand=null,zu=false;
 function fertig(v){if(zu||!O||O.k!==k||ans!=null)return;zu=true;ans=Math.round(v*100)/100;put(ans);state2(O,mine(O));A.fit()}
 pad.appendChild(box("vor",[A.zeichen("g:"+q.g),el("p","gross",q.h),btn("big go","Los!",function(){
  pad.textContent="";pad.appendChild(F);stand=s.ui(F,q.d,fertig);A.fit();
  (function wacht(){if(zu||!O||O.k!==k||!document.body.contains(F))return;if(A.rest()<.7){var v=stand&&stand();if(v!=null)fertig(v);return}setTimeout(wacht,150)})(); // kurz vor Schluss den Zwischenstand abgeben
 })]));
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
// ---------- Reihenfolge: Zeilen mit dem Finger ziehen oder zwei nacheinander antippen, dann tauschen sie ----------
function folge(o,pad){
 var q=o.q,L,wahl=-1,liste=box("sortier",[]);if(sel.length!==4)sel=[0,1,2,3];
 var go=btn("big go","Abgeben",function(){if(ans!=null)return;ans=sel.slice();put(ans);state2(O,mine(O))});
 L=q.a.map(function(a,i){var b=el("div","zieh");b.setAttribute("role","button");b.setAttribute("tabindex","0");b.appendChild(el("b","",""));b.appendChild(el("span","",a));b.appendChild(A.html("griffz",'<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M5 8h14M5 12h14M5 16h14"/></svg>'));liste.appendChild(b);return b});
 function H(){return liste.clientHeight/4}
 function up(x){L.forEach(function(b,i){var j=sel.indexOf(i);b.firstChild.textContent=j+1;if(i!==x)b.style.transform="translateY("+j*100+"%)";b.classList.toggle("on",i===wahl);b.setAttribute("aria-label","Platz "+(j+1)+": "+q.a[i])})}
 L.forEach(function(b,i){
  var von=0;function tipp(){if(wahl<0)wahl=i;else{var a=sel.indexOf(wahl),c=sel.indexOf(i);sel[a]=i;sel[c]=wahl;wahl=-1}up()}
  b.onkeydown=function(e){if(e.keyCode===13||e.keyCode===32){e.preventDefault();if(ans==null)tipp()}};
  SPIELE.ziehen(b,{zu:function(){return ans!=null},an:function(){von=sel.indexOf(i)},mit:function(x,y){
    var h=H(),z=Math.max(0,Math.min(3*h,von*h+y));b.style.transform="translateY("+z+"px) scale(1.03)";var n=Math.max(0,Math.min(3,Math.round(z/h))),j=sel.indexOf(i);if(n!==j){sel.splice(j,1);sel.splice(n,0,i);wahl=-1;up(i);try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}}},
   los:function(x,y,zog){if(!zog)return tipp();wahl=-1;up()}});
 });
 pad.appendChild(el("p","leise eng","Zieh die Zeilen in die richtige Reihenfolge."));pad.appendChild(liste);pad.appendChild(go);up();
}
// ---------- Wortschwindel ----------
function write(o,p,m,fresh){
 m.className="";if(!fresh&&m.getAttribute("data-k")===o.k){var h=$("pmain").querySelector(".nach");if(h)fill(h,p[5]?[el("p","gross","Abgegeben! Du kannst sie noch ändern."),rest(o),chief(o,"Jetzt abstimmen")]:[]);return}
 m.setAttribute("data-k",o.k);var meme=o.q.t==="y",t=el("textarea");t.rows=3;t.maxLength=140;t.placeholder=meme?o.q.m?"Dein Spruch":"Deine Füllung für die Lücke":"Zum Beispiel: veraltetes Maß für Getreide";t.setAttribute("aria-label","Deine Erklärung");
 fill(m,meme?[o.h&&o.q.m?A.media(o.q.m,false,o):null,el("h2",o.q.q.length>50?"lang":"",o.q.q),o.q.m&&!o.h?el("p","leise eng","Das Bild ist auf dem Fernseher zu sehen."):null,t,btn("big go","Abgeben",function(){var v=tidy(t.value,140);if(v.length<2){t.focus();return}put(v);t.blur()}),box("nach",[])]:[el("p","leise","Was bedeutet das?"),el("h2","wort",o.q.w),el("p","","Erfinde eine Erklärung, die alle glauben. Weißt du die echte, schreib sie hin."),t,btn("big go","Abgeben",function(){var v=tidy(t.value,140);if(v.length<3){t.focus();return}put(v);t.blur()}),box("nach",[])]);
}
function vote(o,p,m){
 m.className="abst";var no=o.no.indexOf(my)>=0,v=pend&&pend.k===o.k?pend.v:null;
 fill(m,[o.h&&o.q.m?A.media(o.q.m,false,o):null,el("h2","lang",o.q.t==="y"?o.q.m?"Welcher Spruch ist der beste?":o.q.q:o.q.q),no?el("p","gross","Du hast die echte Erklärung getroffen: 800 Punkte! Schau zu, wie die anderen raten."):null,box("pad c eins"+(o.l.length>5?" viele":"")+(v!=null&&!o.f.aend?" zu":""),o.l.map(function(x,i){var own=o.by[i].indexOf(my)>=0,b=btn("wahl"+(v===i?" on":v!=null&&!o.f.aend||own?" weg":""),"",function(){if(!no&&!own&&(v==null||o.f.aend)){put(i);draw(O)}});b.disabled=no||own;b.appendChild(el("b","",A.LET.charAt(i)));var s=box("tx",[el("span","",x)]);if(own)s.appendChild(el("small","","von dir"));b.appendChild(s);return b})),v!=null||no?rest(o):null,v!=null||no?chief(o,"Jetzt auflösen"):null]);
}
// ---------- Auflösung ----------
function reveal(o,p,m,fresh){
 m.className="aufl";var r=o.res[my]||{p:0},q=o.q,L=[],gut=r.ok||r.p>=700;
 var titel=o.fi?r.up?r.up>1?"Zwei Stufen hoch!":"Eine Stufe hoch!":r.a==null?"Zu spät":q.t==="n"?"Nicht nah genug":"Leider falsch":r.p?"+"+dots(r.p)+" Punkte":r.a==null&&!/[xy]/.test(q.t)?"Keine Antwort":"Keine Punkte",why=[];
 if(q.t==="n"&&r.a!=null)why.push("Dein Tipp war "+zahl(r.a,q)+"."+(r.b?" Du warst am nächsten dran: 200 extra!":""));if(q.t==="o"&&r.a!=null)why.push(r.n===4?"Alles an der richtigen Stelle.":r.n+" von 4 an der richtigen Stelle.");
 if(q.t==="g"&&r.a!=null)why.push("Dein Ergebnis: "+SPIELE[q.g].wert(r.a,q.d)+"."+(r.b?" Das war das beste!":""));
 if(q.t==="v"&&r.a!=null)why.push(r.ok?"Du stimmst mit der Mehrheit.":"Die Mehrheit sieht das anders.");
 if(q.t==="y")why.push(r.tr?r.tr+(r.tr===1?" Stimme":" Stimmen")+" für deinen Spruch.":"Keine Stimme für deinen Spruch.");
 if(r.f&&!o.fi)why.push("Du warst zuerst richtig.");
 if(r.tr&&q.t==="x")why.push(r.tr===1?"Einer ist auf dich hereingefallen.":r.tr+" sind auf dich hereingefallen.");if(r.no)why.push("Du kanntest die echte Erklärung.");
 if(o.f.meme){if(!lachen[o.k])lachen[o.k]=Meme.ich(r,q);if(lachen[o.k])why.unshift(lachen[o.k])}
 L.push(box("rkopf",[A.figur(p[2],gut?"j":r.p<300?"t":"n"),box("",[el("h2","",titel),why.length?el("p","",why.join(" ")):null])]));
 var lo=q.t==="c"?q.a[o.y]:q.t==="n"?zahl(o.v,q):q.t==="x"?(o.l.filter(function(x){return x[3]})[0]||[""])[0]:q.t==="o"?o.y.map(function(i){return q.a[i]}).join(", "):(A.raster(o).filter(function(t){return t.art==="yes"}).map(function(t){return t.s+(q.t==="g"?" ("+t.u+")":q.t==="y"?" ("+t.u+")":"")}).slice(0,2).join(", ")||(q.t==="g"?"Niemand ist fertig geworden":q.t==="y"?"Keine Stimmen":"Keine Mehrheit"));
 L.push(box("panel",[el("small","",q.q),el("b","gross"+(lo.length>60?" lang":""),lo),o.i?el("p","eng",o.i):null]));
 if(o.h){if(q.m){var me1=A.media(q.m,true,o);me1.setAttribute("data-w",4);L.push(me1)}var kl=box("klein-l",A.loesung(o));kl.setAttribute("data-w",3);L.push(kl);if(o.cr){var cr=el("p","zusatz",A.zusatz(o));cr.setAttribute("data-w",1);L.push(cr)}}
 var ta=tabelle(o,o.h?3:5);ta.setAttribute("data-w",6);L.push(ta);
 if(!(o.fi||typeof o.f.go==="number")){L.push(rest(o));L.push(readyBtn(o,p,o.la===2&&!o.f.fin?"Zur Siegerehrung":"Bereit für die nächste"))}
 fill(m,L);
}
function finale(o,p,m){m.className="mid";fill(m,[A.html("thron",A.THRON),el("h2","","Der Weg zum Thron"),el("p","","Jede richtige Antwort bringt dich eine Stufe höher, die schnellste zwei. Du startest auf Stufe "+p[7]+" von "+o.f.fin+"."),readyBtn(o,p,"Bereit für das Finale"),rest(o)])}
function ende(o,p,m){
 m.className="mid schluss";var w=A.sieger(o),ich=w.some(function(x){return x[0]===my}),T=box("tab"+(o.pl.length>5?" zwei2":""),A.endList(o)),W=A.awards(o);T.setAttribute("data-w",6);W.setAttribute("data-w",4);
 fill(m,[ich?box("sitz",[A.html("thron",A.THRON),A.figur(p[2],"j")]):A.figur(p[2],"t"),el("h2","",ich?"Der Thron gehört dir!":A.names(w)+(w.length>1?" teilen sich den Thron":" besteigt den Thron")),T,W,rest(o),readyBtn(o,p,"Neue Runde")]);
}
drawJoin();A.screen("join");
if(!me.n)$("name").focus();
window.addEventListener("beforeunload",keep);
})();
