// Spielleitung: läuft auf dem Fernseher oder, ohne Fernseher, auf dem ersten Handy.
// Die Ansichten (app.js) zeichnen nur, was publish() verschickt. Neue Einstellungen erscheinen von selbst auf der Einstellungsseite.
var MAXP=10;
var SETS=[
 ["rn","Runden",8,[[4,"4 (kurz)"],[6,"6"],[8,"8"],[12,"12"],[16,"16 (lang)"]]],
 ["qn","Fragen je Runde",2,[[1,"1"],[2,"2"],[3,"3"]]],
 ["wahl","Thema wählen","alle",[["alle","Alle stimmen ab"],["rum","Reihum"],["los","Zufall"]]],
 ["typ","Was gespielt wird","wbmkxsrgp",[["w","Wissen"],["b","Bilder"],["m","Musik"],["k","Klickschätzer"],["x","Wortschwindel"],["s","Schätzen"],["r","Reihenfolge"],["g","Minispiele"],["p","Partyrunden"]],1],
 // Feinauswahl der Bilderrätsel: erst die Arten, dann je Art die Themen. Die Einstellungsseite zeigt immer nur einen dieser Themenblöcke
 ["bart","Bilderrätsel: Arten","kgotpdzfu",[["k","Wer hat's gemalt?"],["g","Szenen"],["o","Orte"],["t","Tiere"],["p","Personen"],["d","Dinge"],["z","Ganz nah dran"],["f","Flaggen"],["u","Umrisse"]],1],
 ["emo","Emoji-Rätsel",0,[[0,"Aus"],[1,"An"]]],
 ["bk","Gemälde aus","1234",[["1","Impressionismus"],["2","Alte Meister"],["3","1700 bis 1880"],["4","Moderne"]],1],
 ["bg","Szenen aus","BHML",[["B","Bibel"],["H","Heiligenlegenden"],["M","Griechen und Römer"],["L","Alltag von früher"]],1],
 ["bo","Orte","bn",[["b","Städte und Bauwerke"],["n","Natur"]],1],
 ["bt","Tiere","vsk",[["v","Vögel"],["s","Säugetiere"],["k","Wasser, Insekten, Reptilien"]],1],
 ["bp","Personen","ukqd",[["u","US-Präsidenten"],["k","Herrscher"],["q","Berühmte Frauen"],["d","Denker und Künstler"]],1],
 ["be","Emojis zu","frmlb",[["f","Filmen"],["r","Redensarten"],["m","Märchen"],["l","Städten"],["b","Berufen"]],1],
 ["bl","Flaggen und Umrisse aus","esfao",[["e","Europa"],["s","Asien"],["f","Afrika"],["a","Amerika"],["o","Ozeanien"]],1],
 ["df","Schwierigkeit","mix",[["leicht","Leicht"],["mix","Gemischt"],["schwer","Schwer"]]],
 ["sec","Zeit zum Antworten",25,[[15,"15 s"],[25,"25 s"],[40,"40 s"],[60,"60 s"]]],
 ["tempo","Tempo zählt",1,[[1,"Ja, schnell bringt mehr"],[0,"Nein"]]],
 ["aend","Tipp noch ändern",1,[[1,"Ja, bis zur Auflösung"],[0,"Nein"]]],
 ["wt","Zeit zum Schwindeln",90,[[60,"1 min"],[90,"1½ min"],[150,"2½ min"]]],
 ["fin","Finale: Stufen bis zum Thron",10,[[0,"Kein Finale"],[7,"7"],[10,"10"],[13,"13"]]],
 ["mus","Musikauswahl","all",[["all","Alles"],["de","Deutsch"],["int","International"],["alt","Bis 1999"],["neu","Ab 2000"]]],
 ["d3","Bild am Fernseher",1,[[1,"Thronsaal in 3D"],[0,"Einfach, für ältere Fernseher"]]],
 ["zoom","Tiere und Dinge langsam aufzoomen",0,[[0,"Nein, gleich ganz zeigen"],[1,"Ja"]]],
 ["vid","Beim Klickschätzer","play",[["play","Video abspielen"],["pic","Nur Vorschaubild"]]],
 ["go","Weiter nach der Auflösung","all",[["all","Alle bereit"],["half","Mehrheit bereit"],[8,"Nach 8 s"],[15,"Nach 15 s"]]],
 ["hum","Humor","frech",[["frech","Frech"],["schwarz","Rabenschwarz"]]],
 ["mod","Spielleiter","auto",[["auto","Mit Stimme"],["handy","Stimme am Handy"],["text","Nur Text"],["aus","Aus"]]],
 ["plap","Zwischenrufe des Spielleiters",1,[[1,"An"],[0,"Aus"]]],
 ["snd","Geräusche",1,[[1,"An"],[0,"Aus"]]],
 ["meme","Memes und Sticker",1,[[1,"An"],[0,"Aus"]]],
 ["selfie","Selfies als Gesicht",1,[[1,"Erlaubt"],[0,"Aus"]]],
 ["gone","Handy gilt als weg nach",60,[[30,"30 s"],[60,"1 min"],[180,"3 min"]]]
];
function cleanSet(o){ // nur bekannte Werte übernehmen, sonst Standard
 var r={};o=o&&typeof o==="object"?o:{};if(o.typ==="wbmkxsr"&&o.selfie==null)o.typ=""; // früher „alles“: neue Spielarten dazunehmen

 SETS.forEach(function(s){var v=o[s[0]];
  if(s[4]){var t=typeof v==="string"?s[3].map(function(x){return v.indexOf(x[0])>=0?x[0]:""}).join(""):"";r[s[0]]=t||s[2]}
  else r[s[0]]=s[3].some(function(x){return x[0]===v})?v:s[2]});
 return r;
}
function tidy(s,n){return String(s||"").replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202f]+/g," ").replace(/\s+/g," ").trim().slice(0,n)}
function pretty(s,n){s=tidy(s,n||400).replace(/[.\s]+$/,"");return s.charAt(0).toUpperCase()+s.slice(1)}
function hash(s){var a=2166136261,b=5381;for(var i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619)>>>0;b=(Math.imul(b,33)^s.charCodeAt(i))>>>0}return a.toString(36)+b.toString(36)}
var Spiel=(function(){
var BROKERS=window.WMM_BROKERS||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"]; // 1. Zeichen des Codes: A oder B
var on=false,own="",emo=null,view=null,arm=null,vor=null,stop=null,qr=null,link=null,box=null,code="",S=cleanSet(store("wmm_set")),P=[],G=null,out={},endsAt=0,syncT=0,next=null,gen=0,autoT=0;
function blank(){G={p:"lobby",s:0,r:0,n:0,id:Math.random().toString(36).slice(2,8),t:"",c:0,doors:[],top:"",old:[],Q:null,nt:"",f:0,res:{},lv:0}}
function here(p){return p.id===own||Date.now()-p.seen<S.gone*1000}
function all(){return P.filter(here)}
function byId(i){return P.filter(function(p){return p.id===i})[0]}
function chef(){if(own)return own;var h=all();return h.length?h[0].id:""}
function tok(){return G.id+G.s+G.p}
function wait(p){return p==="lobby"||p==="reveal"||p==="fin"||p==="end"} // Phasen, in denen auf „bereit“ gewartet wird
function done(p){
 var g=G.p;if(wait(g))return p.rdy===tok();
 if(g==="door")return(G.t&&G.t!==p.id)||p.v!=null;
 return g==="load"||g==="intro"?false:p.v!=null&&!p.e; // ask, write, pick
}
function limit(){return{door:15,intro:10,ask:G.Q&&G.Q.t==="g"?SPIELE[G.Q.g].sek+12:G.f?(G.Q&&G.Q.t==="c"&&!(G.Q.m&&G.Q.m.k==="ton")?18:30):G.Q&&G.Q.t!=="c"?Math.max(30,S.sec):S.sec,write:S.wt,pick:Math.max(30,S.sec)}[G.p]||0}
function begin(p){clearTimeout(autoT);G.p=p;G.s++;G.at=Date.now();P.forEach(function(x){x.rdy="";x.e=0;if(p!=="load"&&p!=="reveal")x.v=null});ansage();endsAt=Date.now()+limit()*1000;sync()}
function sprecher(){return S.mod==="aus"||S.mod==="text"?S.mod:S.mod==="auto"&&Moderator.kann()?"tv":"handy"} // wer spricht: tv = das leitende Gerät
function ansage(){
 if(S.mod==="aus"||G.p==="load")return;if(G.p==="lobby"){G.sa=null;return}
 var neu="",l=P.slice().sort(function(a,b){return b.pts-a.pts});if(G.p==="reveal"&&!G.f&&l.length>1&&l[0].pts>l[1].pts){if(G.vorn&&G.vorn!==l[0].id)neu=l[0].name;G.vorn=l[0].id}
 var z={lauf:{},zeit:{}};P.forEach(function(p){z.lauf[p.id]=p.lauf||0;z.zeit[p.id]=p.t?(p.t-limit0[0])/1000:99});var t=Moderator.text(state(),neu,z);G.sa=t?[Date.now(),t[0],t[1]]:null;
}
// Wie lange der Herold noch spricht. Spricht dieses Gerät selbst, ist die Zeit genau, sonst geschätzt
function rest(){
 var w=sprecher();if(!G.sa||!G.sa[2]||w==="aus"||w==="text")return 0;
 if(w==="tv"||own){if(Date.now()-G.sa[0]<350)return Moderator.dauer(G.sa[2]);return Moderator.rest()}
 return Math.max(0,G.sa[0]+600+Moderator.dauer(G.sa[2])-Date.now());
}
function introMin(){return Math.min(4600,Math.max(2500,1300+(G.sa?G.sa[1].length*45:0)))} // Zeit, die Sprechblase zu lesen
// Zwischenrufe: Der Herold treibt an, wenn sich eine Weile nichts tut. Läuft viermal in der Sekunde mit
var zw={k:"",n:0,ruf:0};
function dazwischen(art,p,nurTon){
 if(!S.plap||S.mod==="aus"||nurTon&&S.mod==="text"||G.sa&&(rest()>0||Date.now()<G.sa[0]+3500))return false; // nie ins eigene Wort fallen
 var o=state(),e=Moderator.zwischen(o,art,p&&o.pl.filter(function(x){return x[0]===p.id})[0],nurTon);if(!e)return false;G.sa=[Date.now(),e[0],e[1]];sync();return true;
}
function plaudern(){
 var g=G.p,k=tok(),h=all(),off=h.filter(function(p){return!done(p)}),seit=(Date.now()-G.at)/1000,rest=(endsAt-Date.now())/1000,q=G.Q,einer=off.length===1&&h.length>2?off[0]:null;
 if(!S.plap||!h.length)return;if(zw.k!==k)zw={k:k,n:0,at:0,ruf:zw.ruf,w:Math.random()};
 function einmal(art,p,ton){if(dazwischen(art,p,ton))zw.at=Date.now();zw.n++}
 if(g==="lobby"||g==="reveal"&&!G.f&&S.go==="all"){ // höchstens dreimal, mit immer längeren Pausen
  var letzte=Math.max(zw.at||0,G.at||0,G.sa?G.sa[0]:0);if(zw.n<3&&off.length&&Date.now()-letzte>(g==="lobby"?30:20)*1000*(1+zw.n*.6))einmal(einer?"warte":g==="lobby"?"warte":"weiter",einer);
 }else if(g==="door"){if(!zw.n&&rest<5.5&&off.length)einmal("eile")}
 else if(g==="write"){if(!zw.n&&seit>S.wt*.5&&off.length)einmal("federn");else if(zw.n<2&&rest<11&&off.length){zw.n=1;einmal("zeit")}}
 else if(g==="ask"&&!zw.n&&!G.f&&q&&q.t!=="g"&&!(q.m&&/ton|vid/.test(q.m.k))){ // bei Musik und Video hält er den Mund
  if(einer&&seit>9&&rest>5&&zw.w<.45)einmal("warte",einer,1);else if(rest<10.5&&off.length&&S.sec>=25&&zw.w>.4)einmal("zeit",null,1);
 }
}
// ---------- Ablauf ----------
function start(){
 if(!all().length||!all().every(function(p){return p.rdy===tok()}))return;
 G.f=0;G.r=0;G.old=[];G.c=0;G.vorn="";G.mom={};G.blitzR=-9;P.forEach(function(p){p.lauf=0;p.pts=0;p.st=0;p.turn=0;p.z={ok:0,fast:0,trick:0}});verschicken(Gedaechtnis.alles());nextRound();
}
// Was schon dran war, merken sich auch die Handys (gedaechtnis.js)
function verschicken(t){if(t&&link&&box)link.send(box.t+"alle",{ged:t})}
function bildAn(k){return typ(k)!=="b"||(k==="b:e"?!!S.emo:S.bart.indexOf(k.charAt(2))>=0)} // Feinauswahl der Bilderrätsel
function typAn(y){return S.typ.indexOf(y)>=0&&(y!=="k"||Hinweis.yt())} // Klickschätzer nur, wenn dieses Gerät YouTube laden darf
function doors(){ // vier Karten mit verschiedenen Spielarten. Was in dieser Partie oder heute Abend schon dran war, kommt nicht noch einmal
 var n3=all().length>2,T=THEMEN.filter(function(t){return typAn(typ(t[0]))&&bildAn(t[0])&&(S.hum==="schwarz"||!dunkel(t[0]))&&(n3||typ(t[0])!=="p")}),H=Quellen.heute(),last=G.old.length?typ(G.old[G.old.length-1]):"",res=[];
 if(!T.length)T=THEMEN.filter(function(t){return typ(t[0])==="w"&&(S.hum==="schwarz"||!dunkel(t[0]))}); // Partyrunden brauchen drei Leute
 // Wissen, Bilder und Musik: jedes Thema nur einmal am Abend. Die anderen Spielarten haben immer neuen Inhalt, sie kommen einmal pro Partie
 var A=T.filter(function(t){return dunkel(t[0])?G.old.slice(-3).indexOf(t[0])<0:G.old.indexOf(t[0])<0&&(!/[wbmg]/.test(typ(t[0]))||H.t.indexOf(t[0])<0)});
 if(A.length<4){var rest=T.filter(function(t){return A.indexOf(t)<0}).sort(function(a,b){return H.t.lastIndexOf(a[0])-H.t.lastIndexOf(b[0])});A=A.concat(rest.slice(0,Math.max(4-A.length,Math.ceil(rest.length/3))));if(T.length>4)A=A.filter(function(t){return t[0]!==G.old[G.old.length-1]})}
 var frisch=A.filter(function(t){return H.g.slice(-8).indexOf(t[0])<0});if(frisch.length>6)A=frisch; // gerade erst angebotene, nicht gewählte Karten pausieren
 var types=shuffle("wbmkxsrgp".split("").filter(function(y){return A.some(function(t){return typ(t[0])===y})}));
 types.sort(function(a,b){function c(y){var n=function(l){return l.filter(function(k){return typ(k)===y}).length};return(y===last?9:0)+(n(G.old)+n(H.t))*(y==="w"?.2:y==="b"?.25:y==="g"?.4:.6)}return c(a)-c(b)+(Math.random()-.5)*1.4});
 types.slice(0,4).forEach(function(y){res.push(pick(A.filter(function(t){return typ(t[0])===y}))[0])});
 var D=A.filter(function(t){return dunkel(t[0])&&res.indexOf(t[0])<0});if(D.length&&!res.some(dunkel))res[Math.min(res.length,3)]=pick(D)[0]; // im schwarzen Modus liegt immer etwas Schwarzes auf dem Tisch
 shuffle(A).forEach(function(t){if(res.length<4&&res.indexOf(t[0])<0)res.push(t[0])});
 Quellen.angeboten(res);return shuffle(res);
}
function nextRound(){
 if(!all().length)return lobby();
 if(G.r>=S.rn)return S.fin&&all().length?finale():finish();
 G.r++;G.n=0;G.nt="";G.Q=null;G.top="";G.doors=doors();G.me=Meme.runde(G,all(),S.rn);
 if(S.wahl==="los"||G.doors.length<2){topic(pick(G.doors));return}
 G.t="";if(S.wahl==="rum"){var h=all().sort(function(a,b){return a.turn-b.turn||P.indexOf(a)-P.indexOf(b)})[0];h.turn=++G.c;G.t=h.id}
 begin("door");
}
function doorsDone(){
 var n=G.doors.map(function(){return 0});P.forEach(function(p){if(p.v!=null&&n[p.v]!=null)n[p.v]++});var m=Math.max.apply(null,n);
 topic(pick(G.doors.filter(function(d,i){return n[i]===m})));
}
function count(){return G.f?1:/^([xkg]|p:[ml])/.test(G.top)?1:S.qn}
function topic(k){
 G.top=k;G.old.push(k);Quellen.gespielt(k);load();begin("intro");
}
function ersatz(k){return Quellen.make("w:"+pick("ngefkswlmbupzotrcdijvxyq".split("")),S).then(function(q){q.nt=typ(k)==="m"?"Keine Hörprobe zu bekommen, dafür eine Wissensfrage.":"Das hat gerade nicht geladen, dafür eine Wissensfrage.";return q})}
function finThemen(){ // Auch das Finale hält sich an die gewählten Spielarten
 var h=typAn,l=[];
 if(h("w")){l="ngefkswlmbuphzotrcdijvxyq".split("").map(function(c){return"w:"+c});if(h("b"))l=l.concat(["b:f","b:e","b:p"].filter(bildAn));return l}
 if(h("b"))THEMEN.forEach(function(t){if(typ(t[0])==="b"&&bildAn(t[0]))l.push(t[0])});if(h("m"))l.push("m:a","m:t");if(h("x"))l.push("w:a"); // w:a fragt Fremdwörter mit vier Antworten ab
 if(!l.length&&h("g"))THEMEN.forEach(function(t){if(typ(t[0])==="g")l.push(t[0])});if(!l.length&&h("p"))l=["w:u","w:r","w:p","w:k"];
 if(!l.length)l=S.typ.split("").filter(typAn);return l.length?l:["w:u","w:r","w:p","w:k"];
}
function finNeu(){var l=finThemen(),f=l.filter(function(k){return G.old.indexOf(k)<0});return f.length>5?f:l} // im Finale lieber Themen, die noch nicht dran waren
function load(){var my=++gen,k=G.f?Quellen.reihum(finNeu(),"fin",String)[0]:G.top;next=Quellen.make(k,S).then(function(q){return q},function(){return ersatz(k)});next.my=my;if(!/ask|load/.test(G.p))vorher()}
function vorher(){var n=next;if(vor&&n)n.then(function(q){if(on&&next===n)vor(q)})} // Videos schon während der Ansage laden
function ask(){ // Frage laden, Bild oder Ton bereitstellen, dann läuft die Uhr
 if(stop)stop();if(!next)load();G.n++;G.res={};G.Q=null;P.forEach(function(p){p.v=null;p.t=0});begin("load");
 var pr=next,k=tok(),tries=0;next=null;
 function go(q){
  if(tok()!==k)return;
  if(q.t==="x"){ready(q);return}
  if(!arm||!q.m){ready(q);return}
  var over=false,t=setTimeout(function(){if(!over){over=true;ready(q)}},q.m.k==="vid"?60000:9000);
  arm(q,function(ok){if(over||tok()!==k)return;over=true;clearTimeout(t);if(ok)return ready(q);if(++tries>3)return ersatz(q.k).then(ready);Quellen.make(q.k,S).then(go,function(){ersatz(q.k).then(ready)})});
 }
 function ready(q){
  if(tok()!==k)return;G.Q=q;G.nt=q.nt||"";
  if(q.wer){var L=all();q.a=L.map(function(p){return p.name});q.id=L.map(function(p){return p.id})}
  begin(q.t==="x"||q.t==="y"?"write":"ask");if(G.f||G.n<count())load();
 }
 setTimeout(function(){if(tok()===k)ersatz(G.top||"w").then(ready)},G.top==="k"?70000:24000); // nie hängen bleiben
 pr.then(go,function(){ersatz(G.top||"w").then(ready)});
}
// ---------- Auflösung ----------
function speed(p){if(!S.tempo)return 500;var l=limit0;return Math.round(500*Math.max(0,Math.min(1,1-(p.t-l[0])/l[1])))}
var limit0=[0,1],warteT=0;
function near(q,v){if(q.log)return Math.max(0,1-Math.abs(Math.log(v/q.v))/Math.LN10/1.5);return Math.max(0,1-Math.abs(v-q.v)/((q.hi-q.lo)*.3))}
function reveal(){
 var q=G.Q,res={},A=P.filter(function(p){return p.v!=null});if(!q)return;
 limit0=[G.at,limit()*1000];if(stop)stop(1);
 P.forEach(function(p){res[p.id]={p:0,ok:0,a:p.v}});
 if(q.t==="c")A.forEach(function(p){var r=res[p.id];if(p.v===q.y){r.ok=1;r.p=500+speed(p)}});
 if(q.t==="o")A.forEach(function(p){var r=res[p.id],n=0;q.y.forEach(function(y,i){if(p.v[i]===y)n++});r.n=n;r.ok=n===4?1:0;r.p=n===4?1000:n*200});
 if(q.t==="n"){
  var best=1e99;A.forEach(function(p){var d=q.log?Math.abs(Math.log(p.v/q.v)):Math.abs(p.v-q.v);res[p.id].d=d;best=Math.min(best,d)});
  A.forEach(function(p){var r=res[p.id],c=near(q,p.v);r.p=Math.round(c*80)*10;if(r.d<=best*(1+1e-9)&&c>0){r.p+=200;r.b=1}r.ok=r.b||c>.85?1:0;delete r.d});
 }
 if(q.t==="x"){
  G.l.forEach(function(x){x.v=P.filter(function(p){return p.v===x.i&&x.by.indexOf(p.id)<0}).map(function(p){return p.id})});
  G.l.forEach(function(x){if(x.y)x.v.forEach(function(i){res[i].p+=800;res[i].ok=1});else x.by.forEach(function(i){if(res[i]&&x.v.length){res[i].p+=x.v.length*400;res[i].tr=x.v.length;byId(i).z.trick+=x.v.length}})});
  G.no.forEach(function(i){if(res[i]){res[i].p+=800;res[i].ok=1;res[i].no=1}});
 }
 if(q.t==="g"){ // Minispiel: Punkte nach Güte, die beste bekommt extra
  var sp=SPIELE[q.g],g0=-1;A.forEach(function(p){var g=sp.gut(p.v,q.d);res[p.id].g=g;g0=Math.max(g0,g)});
  A.forEach(function(p){var r=res[p.id],g=Math.max(0,Math.min(1,r.g));r.p=Math.round((.1+g*.7)*100)*10;if(r.g===g0&&g0>0){r.b=1;r.p+=200}r.ok=r.b||r.g>.85?1:0;delete r.g});
 }
 if(q.t==="v"){ // Mehrheit: wer mit den meisten stimmt, punktet
  var z=q.a.map(function(){return 0});A.forEach(function(p){z[p.v]++});var m0=Math.max.apply(null,z);G.top0=z.map(function(n,i){return n===m0&&m0>0?i:-1}).filter(function(i){return i>=0});
  A.forEach(function(p){if(z[p.v]===m0&&m0>1){res[p.id].ok=1;res[p.id].p=600}});
 }
 if(q.t==="y"){
  G.l.forEach(function(x){x.v=P.filter(function(p){return p.v===x.i&&x.by.indexOf(p.id)<0}).map(function(p){return p.id})});var m1=Math.max.apply(null,G.l.map(function(x){return x.v.length}).concat(1));
  G.l.forEach(function(x){x.by.forEach(function(i){var r=res[i];if(!r)return;r.tr=x.v.length;r.p=x.v.length*400+(x.v.length===m1?300:0);r.ok=x.v.length===m1?1:0})});
 }
 if(G.f){ // Finale: Stufen statt Punkte
  if(q.t==="o"){var mx=Math.max.apply(null,A.map(function(p){return res[p.id].n}).concat(1));A.forEach(function(p){res[p.id].ok=res[p.id].n===mx?1:0})} // sonst käme kaum jemand voran
  var f=A.filter(function(p){return res[p.id].ok}).sort(function(a,b){return(res[b.id].b||0)-(res[a.id].b||0)||a.t-b.t});
  P.forEach(function(p){res[p.id].p=0});f.forEach(function(p,i){var r=res[p.id];r.up=i?1:2;p.st+=r.up});
 }else{
  P.forEach(function(p){p.pts+=res[p.id].p});
 }
 var F=A.filter(function(p){return res[p.id].ok}).sort(function(a,b){return a.t-b.t});if(F[0]&&q.t==="c"){F[0].z.fast++;res[F[0].id].f=1}
 P.forEach(function(p){if(res[p.id].ok)p.z.ok++});
 G.res=res;G.me=Meme.aufloesung(G,P,res,q);begin("reveal");vorher();verschicken(Gedaechtnis.frisches());
 if(G.f)auto(4600,1300,10500);else if(typeof S.go==="number")auto(S.go*1000,300,S.go*1000+3500);
}
// Von selbst weiter: frühestens nach min, und wenn der Herold fertig ist, noch nach ms später. Spätestens nach max
function auto(min,nach,max){
 var k=tok(),t0=Date.now(),z=t0;
 (function lauf(){autoT=setTimeout(function(){if(!on||tok()!==k)return;var n=Date.now();if(rest()>0)z=n;if(n-t0>=max||n-t0>=min&&n-z>=nach)forward();else lauf()},150)})();
}
function forward(){
 if(stop)stop();
 if(G.p==="reveal"){
  if(G.f){if(P.some(function(p){return p.st>=S.fin})||G.n>=25)return finish();return ask()}
  if(G.n<count())return ask();nextRound();
 }else if(G.p==="fin")ask();
 else if(G.p==="end")lobby();
}
function lastOf(){return G.f?0:G.n>=count()?(G.r>=S.rn?2:1):0}
// ---------- Wortschwindel ----------
function toPick(){
 var q=G.Q,l=[],meme=q.t==="y";G.no=[];
 P.forEach(function(p){if(!p.v)return;var t=pretty(p.v,140);if(!meme&&plain(t)===plain(q.s)){G.no.push(p.id);return}
  var s=l.filter(function(x){return plain(x.t)===plain(t)})[0];if(s)s.by.push(p.id);else l.push({t:t,by:[p.id],v:[]})});
 var need=Math.max(0,3-l.length),D=WOERTER.split("\n");while(need>0&&!meme){var e=pick(D).split("|");if(e[1]&&e[1].length<130&&e[1]!==q.s&&e[0].charAt(0)!=="#"){l.push({t:pretty(e[1],140),by:[],v:[]});need--}} // auffüllen, falls zu wenige schreiben
 if(!meme)l.push({t:pretty(q.s,140),by:[],v:[],y:1});l=shuffle(l);l.forEach(function(x,i){x.i=i});G.l=l;begin("pick");P.forEach(function(p){if(G.no.indexOf(p.id)>=0||!l.some(function(x){return x.by.indexOf(p.id)<0}))p.v=-1});if(l.length<2&&meme)reveal();
}
// ---------- Finale ----------
function finale(){
 G.f=1;G.n=0;G.top="";G.t="";G.nt="";var h=all(),a=Math.min.apply(null,h.map(function(p){return p.pts})),b=Math.max.apply(null,h.map(function(p){return p.pts}));
 P.forEach(function(p){p.st=b>a?Math.max(0,Math.round(S.fin*.4*(p.pts-a)/(b-a))):0});load();G.me=Meme.finale();begin("fin");
}
function finish(){
 if(stop)stop();P.sort(function(a,b){return(S.fin?b.st-a.st:0)||b.pts-a.pts});var a=P[0];
 if(a&&P.length>1)P.forEach(function(p){if((!S.fin||p.st===a.st)&&p.pts===a.pts){var ab=abend();ab.s[p.id]=(ab.s[p.id]||0)+1;store("wmm_abend",ab)}});
 begin("end");
}
// Siege des Abends: bleiben auch nach dem Neuladen, nach zwölf Stunden Pause beginnt ein neuer Abend
var AB=null;
function abend(){if(!AB)AB=store("wmm_abend");if(!AB||!AB.s||Date.now()-AB.at>432e5)AB={s:{}};AB.at=Date.now();return AB}
function lobby(nt){gen++;next=null;if(stop)stop();var h=all();P=h;var s=G.s;blank();G.s=s+1;G.nt=nt||"";P.forEach(function(p){p.rdy="";p.v=null});begin("lobby")}
// Spielleiter: weiter, ohne auf alle zu warten
function force(){var g=G.p;if(g==="lobby")start();else if(g==="door")doorsDone();else if(g==="intro")ask();else if(g==="ask"||g==="pick")reveal();else if(g==="write")toPick();else if(g!=="load")forward()}
// ---------- Stand verschicken ----------
function pubQ(q){var o={t:q.t,q:q.q,k:q.k};if(q.a)o.a=q.a;if(q.t==="n"){o.lo=q.lo;o.hi=q.hi;o.u=q.u;if(q.log)o.log=1;if(q.dez)o.dez=1}if(q.t==="x")o.w=q.w;if(q.t==="g"){o.g=q.g;o.h=q.h;o.d=q.d}if(q.id)o.id=q.id;if(q.m){o.m={k:q.m.k};if(q.m.k!=="ton"){o.m.u=q.m.u;if(q.m.r)o.m.r=q.m.r;if(q.m.z){o.m.z=q.m.z;o.m.f=q.m.f}if(q.m.k==="vid")o.m.c=q.m.c}}return o}
function state(){
 var g=G.p,o={p:g,k:tok(),r:G.r,n:G.n,cn:G.top||G.f?count():1,f:S,c:chef(),nt:G.nt,h:own?1:0,pl:P.map(function(p){return[p.id,p.name,p.fig,p.pts,here(p)?1:0,done(p)?1:0,abend().s[p.id]||0,p.st||0,S.selfie&&BILD[p.id]?BILD[p.id].h:""]})};
 if(limit())o.e=Math.max(0,Math.round((endsAt-Date.now())/100)/10),o.lim=limit();
 if(g==="door"){o.d=G.doors;o.t=G.t;o.v=G.doors.map(function(x,i){return P.filter(function(p){return p.v===i}).map(function(p){return p.id})})}
 o.sw=sprecher();if(G.sa&&o.sw!=="aus")o.sa=G.sa;
 if(G.top)o.top=G.top;if(G.f)o.fi=1;
 if(G.Q&&/ask|write|pick|reveal/.test(g)){
  o.q=pubQ(G.Q);
  if(g==="pick"){o.l=G.l.map(function(x){return x.t});o.no=G.no;o.by=G.l.map(function(x){return x.by})}
  if(g==="reveal"){o.res=G.res;o.y=G.Q.y;o.v=G.Q.v;o.i=G.Q.i||"";o.dd=G.Q.d||null;if(G.Q.m){o.cr=G.Q.m.c||"";if(G.Q.m.k==="ton"){o.q.m.art=G.Q.m.art;o.q.m.l=G.Q.m.l}}if(G.Q.t==="v")o.tv=G.top0;if(G.Q.t==="x"||G.Q.t==="y"){o.l=G.l.map(function(x){return[x.t,x.by,x.v,x.y?1:0]});o.no=G.no}o.la=lastOf()}
 }
 if(g==="end"){o.aw=awards();if(S.meme)o.mo=Meme.rueckblick(G)}
 if(S.meme&&G.me&&(g==="reveal"||g==="door"&&G.r>1||g==="fin"))o.me=G.me;
 return o;
}
function awards(){
 function top(k,min){var h=P.filter(function(p){return p.z}),m=Math.max.apply(null,h.map(function(p){return p.z[k]}));var l=h.filter(function(p){return p.z[k]===m});return m>=min&&l.length===1?[l[0].id,m]:null}
 var a=[["ok","Schlaumeier","Die meisten richtigen Antworten",3],["fast","Schnelldenker","Am häufigsten zuerst richtig",2],["trick","Schwindler","Am besten geflunkert",1]],o=[];
 a.forEach(function(x){var t=top(x[0],x[3]);if(t)o.push([x[1],x[2],t[0],t[1]])});return o.slice(0,4);
}
function sync(){if(!syncT)syncT=setTimeout(function(){syncT=0;publish()},45)}
function publish(){if(!on)return;var o=state();if(link&&box)link.send(box.t+"alle",o);save();if(view)view(JSON.parse(JSON.stringify(o)))}
function save(){store("wmm_game",{at:Date.now(),G:G,P:P.map(function(p){var o={};for(var k in p)if(k!=="seen")o[k]=p[k];return o})})}
function restore(){
 var g=store("wmm_game");if(!g||!g.G||Date.now()-g.at>108e5||g.G.p==="end"||g.G.p==="lobby"||!g.P.length)return blank();
 G=g.G;P=g.P.map(function(p){p.seen=Date.now();return p});var x=G.p; // allen Zeit geben, sich wieder zu melden
 if(/load|ask|write|pick/.test(x)){var q=G.Q;G.n=Math.max(0,G.n-1);if(q)next=Promise.resolve(q);else load();ask()}
 else if(x==="fin"){load();begin("fin")}else if(x==="intro"){load();begin("intro")}else begin(x);
}
// ---------- Nachrichten der Handys ----------
var BILD={},fotoT=0,fotoCb=null;
function fotoAn(id){var d=BILD[id]?BILD[id].d:"";if(link&&box)link.send(box.t+"alle",{foto:[id,d]});if(fotoCb)fotoCb(id,d)}
function free(f,id){return!P.some(function(p){return p.fig===f&&p.id!==id&&(here(p)||G.p!=="lobby")})}
function anyFig(){var l=FIGUREN.map(function(f,i){return i}).filter(function(i){return free(i,"")});return pick(l)}
function okAns(q,v,p){
 if(q.t==="c")return v===(v|0)&&v>=0&&v<4;
 if(q.t==="v")return v===(v|0)&&v>=0&&v<q.a.length;
 if(q.t==="g")return typeof v==="number"&&isFinite(v)&&v>=-1&&v<1e6;
 if(q.t==="n")return typeof v==="number"&&isFinite(v)&&v>=q.lo*.99&&v<=q.hi*1.01;
 return Array.isArray(v)&&v.length===4&&[0,1,2,3].every(function(i){return v.indexOf(i)>=0});
}
function msg(m){
 if(!on||!m||typeof m.i!=="string"||m.i.length<8||m.i.length>40)return;
 var id=hash(m.i),p=byId(id),was=p&&here(p); // Die Kennung bleibt geheim, die anderen sehen nur ihren Fingerabdruck
 if(m.c==="join"){
  var n=tidy(m.n,12)||"Gast",f=FIGUREN[m.l|0]?m.l|0:0;
  if(!p){
   if(P.length>=MAXP){P=P.filter(function(x){return here(x)||G.p!=="lobby"})}
   if(P.length>=MAXP||(out[id]&&!m.x))return sync();delete out[id];
   var h=all(),mid=G.p!=="lobby"&&h.length;
   p={id:id,name:n,fig:free(f,id)?f:anyFig(),pts:mid?Math.min.apply(null,h.map(function(x){return x.pts})):0,st:mid?Math.min.apply(null,h.map(function(x){return x.st||0})):0,turn:G.c,v:null,rdy:"",t:0,seen:0,z:{ok:0,fast:0,trick:0}};P.push(p);if(G.p==="lobby"&&S.mod!=="aus"){var gr=Moderator.gruss(n,p.fig);G.sa=[Date.now(),gr[0],gr[1]]}
  }
  p.name=n;
 }
 if(!p)return sync();
 p.seen=Date.now();
 if(m.c==="emo"){ // Reaktion vom Handy: geht sofort weiter, ohne den Spielstand neu zu zeichnen
  var v=m.v|0;if(!S.meme||!Meme.RUFE[v]||Date.now()-(p.emo||0)<1400)return;p.emo=Date.now();
  if(link&&box)link.send(box.t+"alle",{emo:[id,v]});if(emo)emo(id,v);if(/lobby|reveal|end/.test(G.p)&&Date.now()-zw.ruf>40000&&Math.random()<.35&&dazwischen("ruf",p))zw.ruf=Date.now();return}
 if(m.c==="foto"){ // Selfie: kleines Bild, geht verschlüsselt an alle Geräte der Runde und wird nirgends gespeichert
  if(!S.selfie)return;if(!m.v)delete BILD[id];else if(typeof m.v==="string"&&m.v.length<30000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(m.v))BILD[id]={d:m.v,h:hash(m.v).slice(0,6)};else return;
  fotoAn(id);if(m.v&&G.p==="lobby"&&!p.sf&&dazwischen("selfie",p))p.sf=1;sync();return}
 if(m.c==="ged"){if(id!==own)Gedaechtnis.dazu(m.v);return}
 if(m.c==="fotos"){if(Date.now()-fotoT>2500){fotoT=Date.now();for(var f0 in BILD)fotoAn(f0)}return}
 if(m.c==="bye"&&id!==own){kick(id);delete out[id];return}
 var g=G.p,cur=m.k===tok();
 if(m.c==="fig"&&g==="lobby"&&FIGUREN[m.v|0]&&free(m.v|0,id))p.fig=m.v|0;
 if(m.c==="rdy"&&cur&&wait(g))p.rdy=m.v?tok():"";
 if(m.c==="v"&&cur){
  if(g==="door"&&(!G.t||G.t===id)&&G.doors[m.v|0])p.v=m.v|0;
  if(g==="ask"&&(p.v==null||S.aend&&G.Q.t!=="g")&&okAns(G.Q,m.v,p)){if(String(p.v)!==String(m.v)){p.t=Date.now();G.tl=p.t}p.v=m.v;p.e=0} // beim Ändern zählt die Zeit der letzten Fassung
  if(g==="write"){var t=pretty(m.v,140);p.v=t.length>2?t:null}
  if(g==="pick"&&(p.v==null||S.aend)&&G.l[m.v|0]&&G.no.indexOf(id)<0&&G.l[m.v|0].by.indexOf(id)<0){if(p.v!==(m.v|0))G.tl=Date.now();p.v=m.v|0}
 }
 if(m.c==="aend"&&cur&&g==="ask"&&S.aend&&p.v!=null&&G.Q.t!=="g")p.e=1; // ändert gerade: alle warten, der alte Tipp gilt, bis ein neuer kommt
 if(id===chef()){
  if(m.c==="go"&&g==="lobby"&&cur)start();
  if(m.c==="set"&&g==="lobby")change(m.s,m.v);
  if(m.c==="force"&&cur&&g!=="lobby")force();
  if(m.c==="lobby"&&cur)lobby();
  if(m.c==="kick")kick(m.h);
 }
 check();if(m.c==="hi"&&was)return; // nur ein Lebenszeichen, der Spielstand kommt ohnehin alle 5 Sekunden
 sync();
}
function kick(id){var p=byId(id);if(!p||id===own)return;P=P.filter(function(x){return x!==p});out[id]=Date.now();delete BILD[id];if(G.t===id&&G.p==="door")G.t="";check();sync()}
function change(k,v){if(k==="abend"){AB={s:{},at:Date.now()};store("wmm_abend",AB);sync();return}var o={};SETS.forEach(function(s){o[s[0]]=S[s[0]]});if(k==="*")o={};else{var s=SETS.filter(function(x){return x[0]===k})[0];if(!s)return;if(s[4]){var t=o[k],n=s[3].length;o[k]=v==="*"?s[2]:t.length===n?v:t.indexOf(v)>=0?t.replace(v,"")||s[2]:t+v}else o[k]=v}S=cleanSet(o);store("wmm_set",S);sync()}
// Sind alle fertig, geht es kurz darauf weiter
var chk="";
function ausreden(g){var r=rest();return/ask|pick|lobby/.test(g)||r>3300?0:r&&r+200} // den letzten Satz darf er noch beenden, mehr nicht
function check(){
 var h=all(),g=G.p,k=tok();if(g==="lobby"||g==="load"||!h.length||chk===k)return;
 var n=h.filter(done).length,ok=n===h.length;if(g==="intro")ok=false;
 if(wait(g)){ok=ok||(S.go==="half"&&g==="reveal"&&n>h.length/2);if(g==="reveal"&&(G.f||typeof S.go==="number"))ok=false}
 if(!ok)return;chk=k;var frist=S.aend&&/ask|pick/.test(g)&&!(G.Q&&G.Q.t==="g")?2600:0; // wer sich zuletzt vertippt hat, bekommt noch einen Moment
 setTimeout(function(){chk="";if(!on||tok()!==k)return;if(frist&&Date.now()-(G.tl||0)<frist-300)return check();var l=all();if(!wait(g)&&!l.every(done))return;if(wait(g))forward();else force()},Math.max(wait(g)?250:frist||(g==="ask"?600:900),ausreden(g)));
}
setInterval(function(){
 if(!on||!G)return;var l=limit();
 plaudern();
 if(G.p==="intro"&&Date.now()-G.at>introMin()&&!rest())return force();
 if(l&&Date.now()>endsAt+(G.p==="ask"||G.p==="write"?900:0))force();
 var t=byId(G.t);if(G.p==="door"&&G.t&&(!t||!here(t))){G.t="";sync()}
},250);
setInterval(function(){if(!on)return;if(G.p==="lobby")P=P.filter(function(p){return here(p)||Date.now()-p.seen<180000});check();publish()},5000);
// ---------- Verbindung ----------
var ABC="CDEFHJKLMNPRTUVWXY3479";
function open(n){
 if(!on)return;var s=store("wmm_code");
 if(!s||!/^[A-Z0-9]{8}$/.test(s.c)||Date.now()-s.at>864e5){var r=crypto.getRandomValues(new Uint32Array(8)),id="";for(var i=0;i<8;i++)id+=ABC.charAt(r[i]%ABC.length);s={c:id,at:Date.now()};store("wmm_code",s)} // jeden Tag ein neuer Code
 var c=code||"AB".charAt(n)+s.c;
 vault(c).then(function(v){if(!on)return;link=connect(BROKERS[n],v.k,v.t+"spiel",function(){box=v;if(code!==c){code=c;if(qr)qr(c)}publish()},msg,function(was){setTimeout(function(){open(code||was?n:(n+1)%BROKERS.length)},1500)})});
}
return{
 BROKERS:BROKERS,msg:msg,force:force,kick:kick,change:change,start:start,publish:publish,
 again:function(){lobby()},skip:function(){if(G.p==="ask"&&!G.f){P.forEach(function(p){p.v=null});load();G.n--;ask()}},
 warten:function(ms){if(on&&G.p==="ask"){endsAt+=ms;G.at+=ms;if(Date.now()-warteT>900){warteT=Date.now();sync()}}}, // Uhr anhalten, solange ein Video hängt
 set:function(){return S},code:function(){return code},on:function(){return on},song:function(){return G&&G.Q&&G.Q.m},
 // o: own = eigene Kennung ohne Fernseher, view = zeichnen, arm = Bild/Ton bereitstellen, stop = Medien anhalten, qr = Code anzeigen
 lead:function(o){own=o.own||"";emo=o.emo;fotoCb=o.foto;view=o.view;vor=o.vor;arm=o.arm;stop=o.stop;qr=o.qr;on=true;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}catch(e){}if(!G)restore();open(code?"AB".indexOf(code.charAt(0)):0);sync();Quellen.warm()},
 close:function(){on=false;if(stop)stop();G=null;P=[];BILD={};if(link)link.close();link=box=null}
};
})();
