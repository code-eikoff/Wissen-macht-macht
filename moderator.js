// Herold Trarabert, der Spielleiter: was er wann sagt und womit er spricht. Die Sprüche selbst stehen in sprueche.js.
// Er spricht mit fertigen Aufnahmen (stimme/ton, Verzeichnis in toene.js). Fehlt eine Aufnahme, steht der Satz nur in der Sprechblase.
// Die Stimme des Browsers springt nur ein, wenn eine Aufnahme nicht lädt oder es gar keine gibt.
var Moderator=(function(){
var SY=window.speechSynthesis||null,TON={},AC=null,quelle=null,regler=null,stimmen=[],spricht=0,schluss=0;
function sammeln(){try{stimmen=SY?SY.getVoices().filter(function(v){return/^de/i.test(v.lang)}):[]}catch(e){stimmen=[]}return stimmen}
if(SY){sammeln();try{if(SY.addEventListener)SY.addEventListener("voiceschanged",sammeln);else SY.onvoiceschanged=sammeln}catch(e){}}
(window.TOENE||"").split(" ").forEach(function(n){if(n)TON[n]=1});var VIELE=Object.keys(TON).length>0;
function kann(){return VIELE&&!!(window.AudioContext||window.webkitAudioContext)||kannBrowser()}
function kannBrowser(){return!!(SY&&window.SpeechSynthesisUtterance&&(stimmen.length||sammeln().length))}
function guete(v){var n=v.name+" "+(v.voiceURI||"");return(/natural|neural|premium|enhanced|erweitert|siri/i.test(n)?6:0)+(/google/i.test(n)?4:0)+(/^de.DE/i.test(v.lang)?2:0)+(/markus|conrad|killian|martin|stefan|viktor|yannick/i.test(n)?1:0)-(/eloquence|espeak|compact|grandma|grandpa|rocko|shelley|flo|reed|sandy|eddy/i.test(n)?5:0)}
// So schreiben, dass es sich gut anhört
function lautschrift(s){return String(s).replace(/\u00a0/g," ").replace(/Mio\./g,"Millionen").replace(/Mrd\./g,"Milliarden").replace(/km²/g,"Quadratkilometer").replace(/m²/g,"Quadratmeter").replace(/°\s?C/g," Grad Celsius").replace(/[„“”"»«]/g,"").replace(/…/g,".").replace(/\s*&\s*/g," und ").replace(/\s+/g," ").trim()}
function dauer(s){return Math.min(14000,700+String(s).length*68)}
var bis=0; // bis wann er voraussichtlich spricht. Sobald die Aufnahmen geladen sind, ist die Zeit genau
function rest(){return Math.max(0,bis-Date.now())}
function still(){spricht++;bis=0;if(quelle){try{quelle.onended=null;if(regler)regler.gain.setTargetAtTime(0,AC.currentTime,.045);quelle.stop(AC.currentTime+.22)}catch(e){}quelle=null}schluss=0;clearTimeout(warte);if(SY)try{SY.cancel()}catch(e){}}
var warte=0;
function hole(n){return fetch("stimme/ton/"+n+".mp3").then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(ok,no){var p=AC.decodeAudioData(b,ok,no);if(p&&p.catch)p.catch(no)})})}
// Mehrere Sätze sind durch Zeilenwechsel getrennt und werden nacheinander abgespielt. an/aus: für Mundbewegung und leisere Musik
// pause: so viele Millisekunden wartet er mindestens, damit er nicht in Gong und Fanfare hineinredet
function sag(s,an,aus,pause){
 if(!VIELE)return browser(s,an,aus,pause);still();if(!AC)wecken();pause=pause||0;var t0=Date.now();
 var ich=spricht,l=String(s).split("\n").filter(function(x){return TON[tonname(x)]}),lief=false;if(!l.length||!AC)return false;
 if(l.length===1&&nurName(l[0]))return false; // nie bloß einen Namen rufen
 var ton=[],i=0;bis=t0+pause+dauer(s);
 function ende(){clearTimeout(warte);if(ich===spricht){bis=0;if(aus)aus()}}
 function weiter(){
  if(ich!==spricht)return;if(i>=ton.length)return ende();var satz=l[i];
  ton[i++].then(function(b){
   if(ich!==spricht)return;if(!b){if(lief||!browser(satz,an,aus))weiter();return}
   if(AC.state==="suspended"&&AC.resume)AC.resume();quelle=AC.createBufferSource();quelle.buffer=b;regler=AC.createGain();quelle.connect(regler);regler.connect(AC.destination);quelle.onended=function(){quelle=null;setTimeout(weiter,140)};quelle.start();
   if(!lief&&an)an();lief=true;clearTimeout(warte);warte=setTimeout(ende,b.duration*1000+4000); // falls das Gerät das Ende nicht meldet
  });
 }
 // erst alles laden, dann sprechen: So entsteht keine Lücke, und fehlt der Spruch, bleibt auch der Name weg
 Promise.all(l.map(function(x){return hole(tonname(x)).catch(function(){return null})})).then(function(b){
  if(ich!==spricht)return;var m=l.filter(function(x,j){return b[j]});if(m.length!==l.length&&(!m.length||nurName(m[m.length-1])||m.length===1&&nurName(m[0])))return ende();
  b=b.filter(Boolean);ton=b.map(function(x){return Promise.resolve(x)});l=m;var los=Math.max(0,t0+pause-Date.now());bis=Date.now()+los+b.reduce(function(a,x){return a+x.duration*1000+140},0);setTimeout(weiter,los);
 });return true;
}
var NAMSATZ=null;function nurName(x){if(!NAMSATZ){NAMSATZ={};NAMEN.concat(FIGUREN.map(function(f){return f.n})).forEach(function(n){NAMSATZ[tonname(n)]=1})}return!!NAMSATZ[tonname(x)]}
function browser(s,an,aus,pause){
 still();bis=Date.now()+(pause||0)+dauer(s);var ich=spricht,fertig=false,ende=function(){if(!fertig&&ich===spricht){fertig=true;bis=0;clearTimeout(warte);if(aus)aus()}};if(!kannBrowser())return false;
 var u=new SpeechSynthesisUtterance(lautschrift(s).slice(0,320)),v=stimmen.slice().sort(function(a,b){return guete(b)-guete(a)})[0];
 u.voice=v;u.lang=v.lang||"de-DE";u.rate=1.04;u.pitch=1;u.volume=1;u.onstart=function(){if(ich===spricht&&an)an()};u.onend=u.onerror=ende;sag.u=u; // festhalten, sonst räumt mancher Browser den Satz mitten im Sprechen weg
 warte=setTimeout(ende,(pause||0)+dauer(s)*1.7+2500);
 setTimeout(function(){if(ich===spricht)try{SY.speak(u)}catch(e){ende()}},Math.max(60,pause||0));return true;
}
function wecken(){ // Browser erlauben Ton erst nach einem Antippen
 if(VIELE)try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}
 if(!SY||!window.SpeechSynthesisUtterance)return;try{var u=new SpeechSynthesisUtterance(" ");u.volume=0;u.lang="de-DE";SY.speak(u);sammeln()}catch(e){}
}
// ---------- Texte. Rückgabe: [Sprechblase, gesprochener Text] ----------
var alt=null,vorrat={},opfer={}; // vorrat: solange noch nicht alles aufgenommen ist, nur Sprüche nehmen, die er auch sprechen kann
// Jeder Spruch kommt erst wieder dran, wenn fast alle anderen seiner Sorte dran waren, auch über mehrere Abende (alt merkt sich die Reihenfolge)
function mitTon(l){var m=l.filter(function(x){return TON[tonname(x.s)]});return m.length?m:l}
var lesen=false; // Einstellung „Nur Text“: dann sind alle Sprüche recht
function hat(k){return!VIELE||lesen||!!SPRUECHE[k]&&SPRUECHE[k].some(function(z){return TON[tonname(z.s)]})} // gibt es dazu schon eine Aufnahme?
function fuell(s,n,x){x=x||{};return s.replace(/\{n\}/g,function(){return n||""}).replace(/\{a\}/g,function(){return kurz(x.a||"Tja")}).replace(/\{y\}/g,function(){return x.y||""})}
function kurz(s){s=String(s);return s.length>28?s.slice(0,26).replace(/\s+\S*$/,"")+" …":s}
var schwarz=false; // Modus Rabenschwarz: meistens die dunkle Fassung eines Spruchs
function eins(k,n,x){
 if(schwarz&&SPRUECHE[k+"#"]&&(hat(k+"#")||!hat(k))&&Math.random()<(SPRUECHE[k+"#"].length>3?.8:.6))k+="#";
 if(!alt)alt=store("wmm_spruch")||[];
 var l=lesen?SPRUECHE[k]:vorrat[k]||(vorrat[k]=mitTon(SPRUECHE[k])),r=shuffle(l).map(function(z){return[alt.lastIndexOf(tonname(z.s)),z]}).sort(function(a,b){return a[0]-b[0]}); // -1 = noch nie
 var neu=r.filter(function(z){return z[0]<0}),z=neu.length?pick(neu)[1]:r[0][1],stumm=false;
 // Lieber einmal nur die Sprechblase als denselben Satz zweimal am Abend: Dann kommt ein Spruch, der noch nicht aufgenommen ist, ohne Ton
 if(VIELE&&!lesen&&!neu.length&&alt.length-r[0][0]<FRISCH){
  stumm=true;var o=SPRUECHE[k].filter(function(y){return!TON[tonname(y.s)]}).map(function(y){return[alt.lastIndexOf(tonname(y.s)),y]}).sort(function(a,b){return a[0]-b[0]});if(o.length)z=o[0][1];
 }
 merk(z.s);return[fuell(z.b,n,x),stumm?"":satz(z.s)];
}
var FRISCH=130; // so viele andere Sprüche liegen mindestens dazwischen, das reicht für etwa drei Partien
function merk(s){if(!alt)alt=store("wmm_spruch")||[];alt.push(tonname(s));if(alt.length>1700)alt=alt.slice(-1400);store("wmm_spruch",alt)}
// ---------- Persönlich: wen nimmt er sich vor, und was ist dort schiefgegangen? ----------
var klaenge=null; // Clara und Klara klingen gleich, dafür reicht eine Aufnahme
function klang(n){return String(n).toLowerCase().replace(/ph/g,"f").replace(/th/g,"t").replace(/ck/g,"k").replace(/c(?!h)/g,"k").replace(/y/g,"i").replace(/ie/g,"i").replace(/([aeiouäöü])h/g,"$1").replace(/(.)\1/g,"$1").replace(/[^a-zäöüß]/g,"")}
function anrede(p){ // Name, wenn er aufgenommen ist, sonst der Name der Figur
 var n=p[1],e=n.split(/[\s-]/)[0];if(TON[tonname(n)])return n;if(TON[tonname(e)])return e;
 if(!klaenge){klaenge={};NAMEN.forEach(function(x){if(TON[tonname(x)])klaenge[klang(x)]=x})}
 return klaenge[klang(n)]||klaenge[klang(e)]||FIGUREN[p[2]].n;
}
// Kurze Bausteine davor oder dahinter, aber nur, wenn sie schon aufgenommen sind. In der Sprechblase stehen sie nicht
function klein(k){return SPRUECHE[k].some(function(z){return TON[tonname(z.s)]})?eins(k)[1]:""} // schweigt, wenn alle erst vor Kurzem dran waren
// Fehlt die Aufnahme zu einem persönlichen Spruch noch, ruft er den Namen mit einem kurzen Einwurf statt den Namen allein
var LOB=["Applaus, bitte!","Hört, hört!","Ich fasse es nicht."],TADEL=["Nicht dein Ernst.","Du meine Güte, was war das?","Ach, Mensch.","Bitte nicht weinen.","Oh weh, oh weh.","Ich fasse es nicht."],RUF=["Komm mal kurz her.","Schau mich an.","Ganz ehrlich?","Halt, stopp!"];
function notnagel(k){var l=(/sieg|meme|vorn|auf|fast|schnell|glueck|allein|lauf/.test(k)?LOB:/warte|ruf|selfie|gewaehlt/.test(k)?RUF:TADEL).filter(function(t){return TON[tonname(t)]&&(!alt||alt.length-alt.lastIndexOf(tonname(t))>=FRISCH||alt.lastIndexOf(tonname(t))<0)});if(!l.length)return"";var t=pick(l);merk(t);return t}
function du(k,p,x,ohne){
 if(!hat(k)&&!(schwarz&&hat(k+"#"))){var e0=eins(k,p[1],x),nn=notnagel(k);opfer[p[0]]=(opfer[p[0]]||0)+1;return[e0[0],nn?anrede(p)+"\n"+nn:""]}
 var e=eins(k,p[1],x);opfer[p[0]]=(opfer[p[0]]||0)+1;if(!e[1])return[e[0],""];
 var w=ohne?1:Math.random(),v=w<.22?klein("auf"):"",h=w>=.22&&w<.42?klein("ab"):"";
 return[e[0],[anrede(p),v,e[1],h].filter(Boolean).join("\n")];
}
// Zwischenrufe, während gewartet wird. nurTon: ohne Sprechblase, also nur mit fertiger Aufnahme sinnvoll
function zwischen(o,art,p,nurTon){
 schwarz=o.f.hum==="schwarz";lesen=o.f.mod==="text";var e=p?du("du:"+art,p,null,1):eins(art);
 if(nurTon){if(!e[1]||!hat(p?"du:"+art:art)||!e[1].split("\n").every(function(x){return TON[tonname(x)]}))return null;e=["",e[1]]}
 return e;
}
// Neue Runde: erst ein Wort zum Stand, dann die Themenwahl
function stand(o){
 var l=o.pl.filter(function(p){return p[4]}).sort(function(a,b){return b[3]-a[3]}),n=l.length,a=l[0],z=l[n-1],e=null,W=[];if(n<2||a[3]<=0)return null;
 if(o.f.rn>=4&&o.r===Math.floor(o.f.rn/2)+1)e=eins("halb");
 else{
  if(a[3]===l[1][3])W.push(function(){return eins("gleich")});else W.push(function(){return du("du:vorn",a,null,1)});
  if(n>2&&z[3]<l[n-2][3])W.push(function(){return du("du:hinten",z,null,1)});
  l.forEach(function(p,i){var w=rang[p[0]];if(w==null)return;if(w-i>1)W.push(function(){return du("du:auf",p,null,1)},function(){return du("du:auf",p,null,1)});if(i-w>1)W.push(function(){return du("du:ab",p,null,1)},function(){return du("du:ab",p,null,1)})});
  if(Math.random()<.6)e=pick(W)();
 }
 rang={};l.forEach(function(p,i){rang[p[0]]=i});if(!e)return null;var v=eins("vor");return[e[0],[e[1],v[1]].filter(Boolean).join("\n")];
}
var rang={};
function persoenlich(o,z,n){ // z.lauf: Serie je Spieler, z.zeit: Sekunden bis zur Antwort
 var r=o.res,q=o.q,W=[],da=o.pl.filter(function(p){return p[4]&&r[p[0]]}),ok=da.filter(function(p){return r[p[0]].ok}),falsch=da.filter(function(p){return!r[p[0]].ok}),
  rang=da.slice().sort(function(a,b){return o.fi?b[7]-a[7]:b[3]-a[3]}),erst=rang[0],letzt=rang[n-1],st=function(p){return o.fi?p[7]:p[3]};
 function w(k,p,g,x){if(SPRUECHE[k]&&(hat(k)||schwarz&&hat(k+"#")))W.push([k,p,g/(1+1.4*(opfer[p[0]]||0)),x])} // wer schon viel abbekommen hat, wird eher verschont
 falsch.forEach(function(p){
  var v=r[p[0]],lauf=z.lauf[p[0]]||0,x={};if(v.a==null){if(q.t!=="x")w("du:lahm",p,3);return}
  if(q.t==="c"){
   x={a:q.a[v.a],y:q.a[o.y]};w("du:falsch",p,2.2,x);w("d:"+q.k,p,2.6,x);if(z.zeit[p[0]]<3.2)w("du:blitz",p,4,x);if(falsch.length===1&&n>2)w("du:nur",p,6,x);
  }else if(q.t==="n"){x={a:zahl(v.a,q),y:zahl(o.v,q)};w(v.a>o.v?"du:hoch":"du:tief",p,2+4*(1-Math.min(1,v.p/800)),x)}
  else if(q.t==="x"){w("du:rein",p,4);return}
  else if(q.t==="o")w("du:ord",p,3);
  if(lauf<=-3)w("du:serie",p,3.5,x);if(n>2&&p===letzt&&st(letzt)<st(rang[n-2])&&(o.r>1||o.fi))w("du:letzt",p,2,x);if(p===erst&&n>1&&st(erst)>st(rang[1])&&(o.r>1||o.fi))w("du:erst",p,2.6,x);
 });
 if(q.t!=="n")ok.forEach(function(p){
  var lauf=z.lauf[p[0]]||0;if(ok.length===1&&n>2)w("du:allein",p,5);if(lauf>=3)w("du:lauf",p,2.5);if(n>2&&p===letzt&&o.r>2)w("du:glueck",p,2.5);if(r[p[0]].f&&n>1)w("du:schnell",p,.9);
 });
 if(!W.length)return null;var s=0;W.forEach(function(x){s+=x[2]});s*=Math.random();for(var i=0;i<W.length-1&&(s-=W[i][2])>0;i++);
 return du(W[i][0],W[i][1],W[i][3],o.fi);
}
function und(l){l=l.map(function(p){return p[1]});return l.length>3?l.length+" Leute":l.join(", ").replace(/, ([^,]*)$/," und $1")}
function text(o,neu,z){
 schwarz=o.f.hum==="schwarz";lesen=o.f.mod==="text";
 var f=o.f,l=o.pl.filter(function(p){return p[4]}),n=l.length,q=o.q,wer=function(id){return o.pl.filter(function(p){return p[0]===id})[0]};
 if(o.p==="door"){var t=wer(o.t);if(o.r===1)rang={};var sd=o.r>1&&o.r<f.rn&&!t?stand(o):null;if(sd)return sd;return o.r===1?eins("start"):o.r===f.rn&&f.rn>1?eins("letzte"):t?eins("wahl1",t[1]):eins("wahl")}
 if(o.p==="intro")return eins(SPRUECHE[o.top]?(typ(o.top)==="g"&&Math.random()<.35?"g":o.top):SPRUECHE[typ(o.top)]?typ(o.top):"wahl");
 if(o.p==="ask"&&q.t==="g")return["",q.h];if(o.p==="ask"&&q.t==="v"&&!q.id)return["","Was nimmt die Mehrheit hier?"];
 if(o.p==="ask")return q.m&&/ton|vid/.test(q.m.k)?null:["",q.q];
 if(o.p==="write")return eins(q.t==="y"?"schreibm":"schreib");
 if(o.p==="pick")return eins(q.t==="y"?"wortm":"wort");
 if(o.p==="fin")return eins("finale");
 if(o.p==="end"){
  var top=o.pl.slice().sort(function(a,b){return(f.fin?b[7]-a[7]:0)||b[3]-a[3]}),w=top.filter(function(p){return(!f.fin||p[7]===top[0][7])&&p[3]===top[0][3]});
  var en=w.length>1?eins("endeviele",und(w)):eins("ende",w[0][1]),un=top.filter(function(p){return p[4]}).pop();
  if(un&&top.length>2&&w.indexOf(un)<0){var u2=du("du:unten",un,null,1);en=[en[0],[en[1],u2[1]].filter(Boolean).join("\n")]}return en;
 }
 if(o.p==="reveal"){
  var r=o.res,ok=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].ok}),e;
  if(o.fi&&f.fin&&n>1){var fa=o.pl.filter(function(p){return p[7]===f.fin-1&&r[p[0]]&&r[p[0]].up})[0];if(fa&&!o.pl.some(function(p){return p[7]>=f.fin})&&Math.random()<.7)return du("du:fast",fa,null,1)}
  if(n>1&&z&&!neu&&!/[gvy]/.test(q.t)&&Math.random()<(ok.length&&ok.length<n?.85:.5)){var pe=persoenlich(o,z,n);if(pe)return pe} // meistens trifft es jemanden persönlich
  if(n===1&&!ok.length&&z&&!/[gvy]/.test(q.t)&&Math.random()<.8){pe=persoenlich(o,z,1);if(pe)return pe}
  if(q.t==="v"){
   var ge=o.tv&&o.tv.length===1&&q.id?wer(q.id[o.tv[0]]):null;e=ge?du("du:gewaehlt",ge):eins(ok.length?"mehrheit":"uneinig");
  }else if(q.t==="y"){
   var be=ok[0],st=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].a!=null&&!r[p[0]].p});e=!be?eins("memenull"):st.length&&Math.random()<.4?du("du:stumm",pick(st)):Math.random()<.6?du("du:meme",be):eins("meme",und(ok));
  }else if(q.t==="g"&&n>1){
   var gs=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].b})[0],gv=o.pl.filter(function(p){return p[4]&&r[p[0]]&&!r[p[0]].ok}).sort(function(a,b){return r[a[0]].p-r[b[0]].p});
   e=gv.length&&(!gs||Math.random()<.6)?du(r[gv[0][0]].a==null?"du:lahm":"du:spiel",gv[0]):gs?du("du:sieg",gs):null;
  }
  else if(q.t==="n"){var nah=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].b});e=nah.length&&n>1?eins("nah",und(nah)):nah.length?eins("solo"):eins("weit")}
  else if(q.t==="x"){
   var best=o.pl.slice().sort(function(a,b){return(r[b[0]].tr||0)-(r[a[0]].tr||0)})[0],k=best&&r[best[0]].tr||0;
   e=k>1?eins("lug",best[1]):!ok.length&&n>1?eins("rein"):ok.length===n&&n>1?eins("keiner"):null;
  }else if(q.t==="o"&&!ok.length)e=eins("ordfalsch");
  if(!e)e=!ok.length?eins("null"):n===1?eins("solo"):ok.length===n?eins("alle"):ok.length>1?eins("paar",und(ok)):n===2?eins("eine",ok[0][1]):eins("einer",ok[0][1]);
  if(VIELE&&!lesen&&n>1&&z&&!/[gvy]/.test(q.t)&&!e[1].split("\n").some(function(x){return TON[tonname(x)]&&!nurName(x)})){pe=persoenlich(o,z,n);if(pe)e=pe} // lieber etwas Persönliches mit Ton als ein stummer Spruch
  if(neu){var s=eins("spitze",neu);e=[e[0]+" "+s[0],[e[1],s[1]].filter(Boolean).join("\n")]}
  return e;
 }
 return null;
}
function gruss(name,fig){return eins(SPRUECHE["f"+fig]&&Math.random()<.75?"f"+fig:"gruss",name)}
return{zwischen:zwischen,kann:kann,wecken:wecken,sag:sag,still:still,text:text,gruss:gruss,dauer:dauer,rest:rest};
})();
