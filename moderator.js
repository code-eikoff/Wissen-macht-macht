// Herold Trarabert, der Spielleiter: was er wann sagt und womit er spricht. Die Sprüche selbst stehen in sprueche.js.
// Er spricht mit fertigen Aufnahmen (stimme/ton, Verzeichnis in toene.js). Fehlt eine Aufnahme, steht der Satz nur in der Sprechblase.
// Die Stimme des Browsers springt nur ein, wenn eine Aufnahme nicht lädt oder es gar keine gibt.
var Moderator=(function(){
var SY=window.speechSynthesis||null,TON={},AC=null,quelle=null,stimmen=[],spricht=0,schluss=0;
function sammeln(){try{stimmen=SY?SY.getVoices().filter(function(v){return/^de/i.test(v.lang)}):[]}catch(e){stimmen=[]}return stimmen}
if(SY){sammeln();try{if(SY.addEventListener)SY.addEventListener("voiceschanged",sammeln);else SY.onvoiceschanged=sammeln}catch(e){}}
(window.TOENE||"").split(" ").forEach(function(n){if(n)TON[n]=1});var VIELE=Object.keys(TON).length>0;
function kann(){return VIELE&&!!(window.AudioContext||window.webkitAudioContext)||kannBrowser()}
function kannBrowser(){return!!(SY&&window.SpeechSynthesisUtterance&&(stimmen.length||sammeln().length))}
function guete(v){var n=v.name+" "+(v.voiceURI||"");return(/natural|neural|premium|enhanced|erweitert|siri/i.test(n)?6:0)+(/google/i.test(n)?4:0)+(/^de.DE/i.test(v.lang)?2:0)+(/markus|conrad|killian|martin|stefan|viktor|yannick/i.test(n)?1:0)-(/eloquence|espeak|compact|grandma|grandpa|rocko|shelley|flo|reed|sandy|eddy/i.test(n)?5:0)}
// So schreiben, dass es sich gut anhört
function lautschrift(s){return String(s).replace(/\u00a0/g," ").replace(/Mio\./g,"Millionen").replace(/Mrd\./g,"Milliarden").replace(/km²/g,"Quadratkilometer").replace(/m²/g,"Quadratmeter").replace(/°\s?C/g," Grad Celsius").replace(/[„“”"»«]/g,"").replace(/…/g,".").replace(/\s*&\s*/g," und ").replace(/\s+/g," ").trim()}
function dauer(s){return Math.min(14000,700+String(s).length*68)}
function still(){spricht++;if(quelle){try{quelle.onended=null;quelle.stop()}catch(e){}quelle=null}schluss=0;clearTimeout(warte);if(SY)try{SY.cancel()}catch(e){}}
var warte=0;
function hole(n){return fetch("stimme/ton/"+n+".mp3").then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(ok,no){var p=AC.decodeAudioData(b,ok,no);if(p&&p.catch)p.catch(no)})})}
// Mehrere Sätze sind durch Zeilenwechsel getrennt und werden nacheinander abgespielt. an/aus: für Mundbewegung und leisere Musik
function sag(s,an,aus){
 if(!VIELE)return browser(s,an,aus);still();if(!AC)wecken();
 var ich=spricht,l=String(s).split("\n").filter(function(x){return TON[tonname(x)]}),lief=false;if(!l.length||!AC)return false;
 var ton=l.map(function(x){return hole(tonname(x)).catch(function(){return null})}),i=0;
 function ende(){clearTimeout(warte);if(ich===spricht&&aus)aus()}
 function weiter(){
  if(ich!==spricht)return;if(i>=ton.length)return ende();var satz=l[i];
  ton[i++].then(function(b){
   if(ich!==spricht)return;if(!b){if(lief||!browser(satz,an,aus))weiter();return}
   if(AC.state==="suspended"&&AC.resume)AC.resume();quelle=AC.createBufferSource();quelle.buffer=b;quelle.connect(AC.destination);quelle.onended=function(){quelle=null;setTimeout(weiter,140)};quelle.start();
   if(!lief&&an)an();lief=true;clearTimeout(warte);warte=setTimeout(ende,b.duration*1000+4000); // falls das Gerät das Ende nicht meldet
  });
 }
 weiter();return true;
}
function browser(s,an,aus){
 still();var ich=spricht,fertig=false,ende=function(){if(!fertig&&ich===spricht){fertig=true;clearTimeout(warte);if(aus)aus()}};if(!kannBrowser())return false;
 var u=new SpeechSynthesisUtterance(lautschrift(s).slice(0,320)),v=stimmen.slice().sort(function(a,b){return guete(b)-guete(a)})[0];
 u.voice=v;u.lang=v.lang||"de-DE";u.rate=1.04;u.pitch=1;u.volume=1;u.onstart=function(){if(ich===spricht&&an)an()};u.onend=u.onerror=ende;sag.u=u; // festhalten, sonst räumt mancher Browser den Satz mitten im Sprechen weg
 warte=setTimeout(ende,dauer(s)*1.7+2500);
 setTimeout(function(){if(ich===spricht)try{SY.speak(u)}catch(e){ende()}},60);return true;
}
function wecken(){ // Browser erlauben Ton erst nach einem Antippen
 if(VIELE)try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}
 if(!SY||!window.SpeechSynthesisUtterance)return;try{var u=new SpeechSynthesisUtterance(" ");u.volume=0;u.lang="de-DE";SY.speak(u);sammeln()}catch(e){}
}
// ---------- Texte. Rückgabe: [Sprechblase, gesprochener Text] ----------
var beutel={},vorrat={}; // vorrat: solange noch nicht alles aufgenommen ist, nur Sprüche nehmen, die er auch sprechen kann
// Jeder Spruch kommt erst wieder dran, wenn alle anderen seiner Sorte dran waren
function mitTon(l){var m=l.filter(function(x){return TON[tonname(x.s)]});return m.length?m:l}
function eins(k,n){
 var l=vorrat[k]||(vorrat[k]=mitTon(SPRUECHE[k]));if(!beutel[k]||!beutel[k].length){var z=beutel[k]&&beutel[k].z;beutel[k]=shuffle(l.map(function(x,i){return i}));if(l.length>1&&beutel[k][0]===z)beutel[k].push(beutel[k].shift())}
 var i=beutel[k].shift();beutel[k].z=i;return[l[i].b.replace("{n}",function(){return n||""}),satz(l[i].s)];
}
function und(l){l=l.map(function(p){return p[1]});return l.length>3?l.length+" Leute":l.join(", ").replace(/, ([^,]*)$/," und $1")}
function text(o,neu){
 var f=o.f,l=o.pl.filter(function(p){return p[4]}),n=l.length,q=o.q,wer=function(id){return o.pl.filter(function(p){return p[0]===id})[0]};
 if(o.p==="door"){var t=wer(o.t);return o.r===1?eins("start"):o.r===f.rn&&f.rn>1?eins("letzte"):t?eins("wahl1",t[1]):eins("wahl")}
 if(o.p==="intro")return eins(SPRUECHE[o.top]?o.top:SPRUECHE[typ(o.top)]?typ(o.top):"wahl");
 if(o.p==="ask")return q.m&&/ton|vid/.test(q.m.k)?null:["",q.q];
 if(o.p==="write")return eins("schreib");
 if(o.p==="pick")return eins("wort");
 if(o.p==="fin")return eins("finale");
 if(o.p==="end"){
  var top=o.pl.slice().sort(function(a,b){return(f.fin?b[7]-a[7]:0)||b[3]-a[3]}),w=top.filter(function(p){return(!f.fin||p[7]===top[0][7])&&p[3]===top[0][3]});
  return w.length>1?eins("endeviele",und(w)):eins("ende",w[0][1]);
 }
 if(o.p==="reveal"){
  var r=o.res,ok=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].ok}),e;
  if(q.t==="n"){var nah=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].b});e=nah.length&&n>1?eins("nah",und(nah)):nah.length?eins("solo"):eins("weit")}
  else if(q.t==="x"){
   var best=o.pl.slice().sort(function(a,b){return(r[b[0]].tr||0)-(r[a[0]].tr||0)})[0],k=best&&r[best[0]].tr||0;
   e=k>1?eins("lug",best[1]):!ok.length&&n>1?eins("rein"):ok.length===n&&n>1?eins("keiner"):null;
  }else if(q.t==="o"&&!ok.length)e=eins("ordfalsch");
  if(!e)e=!ok.length?eins("null"):n===1?eins("solo"):ok.length===n?eins("alle"):ok.length>1?eins("paar",und(ok)):n===2?eins("eine",ok[0][1]):eins("einer",ok[0][1]);
  if(neu){var s=eins("spitze",neu);e=[e[0]+" "+s[0],e[1]+"\n"+s[1]]}
  return e;
 }
 return null;
}
function gruss(name,fig){return eins(SPRUECHE["f"+fig]&&Math.random()<.75?"f"+fig:"gruss",name)}
return{kann:kann,wecken:wecken,sag:sag,still:still,text:text,gruss:gruss,dauer:dauer};
})();
