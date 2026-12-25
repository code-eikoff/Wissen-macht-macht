// Herold Trarabert, der Spielleiter: was er sagt und womit er spricht.
// Er nutzt die Stimme, die im Browser eingebaut ist (Sprachausgabe). Kann der Fernseher das nicht, spricht das Handy, das die Runde leitet.
var Moderator=(function(){
var SY=window.speechSynthesis||null,stimmen=[],spricht=0,schluss=0;
function sammeln(){try{stimmen=SY?SY.getVoices().filter(function(v){return/^de/i.test(v.lang)}):[]}catch(e){stimmen=[]}return stimmen}
if(SY){sammeln();try{if(SY.addEventListener)SY.addEventListener("voiceschanged",sammeln);else SY.onvoiceschanged=sammeln}catch(e){}}
function kann(){return!!(SY&&window.SpeechSynthesisUtterance&&(stimmen.length||sammeln().length))}
function guete(v){var n=v.name+" "+(v.voiceURI||"");return(/natural|neural|premium|enhanced|erweitert|siri/i.test(n)?6:0)+(/google/i.test(n)?4:0)+(/^de.DE/i.test(v.lang)?2:0)+(/markus|conrad|killian|martin|stefan|viktor|yannick/i.test(n)?1:0)-(/eloquence|espeak|compact|grandma|grandpa|rocko|shelley|flo|reed|sandy|eddy/i.test(n)?5:0)}
// So schreiben, dass es sich gut anhört
function lautschrift(s){return String(s).replace(/\u00a0/g," ").replace(/Mio\./g,"Millionen").replace(/Mrd\./g,"Milliarden").replace(/km²/g,"Quadratkilometer").replace(/m²/g,"Quadratmeter").replace(/°\s?C/g," Grad Celsius").replace(/[„“”"»«]/g,"").replace(/…/g,".").replace(/\s*&\s*/g," und ").replace(/\s+/g," ").trim()}
function dauer(s){return Math.min(14000,700+String(s).length*68)}
function still(){spricht++;schluss=0;clearTimeout(warte);if(SY)try{SY.cancel()}catch(e){}}
var warte=0;
function sag(s,an,aus){ // an/aus: für Mundbewegung und leisere Musik
 still();var ich=spricht,fertig=false,ende=function(){if(!fertig&&ich===spricht){fertig=true;clearTimeout(warte);if(aus)aus()}};if(!kann())return false;
 var u=new SpeechSynthesisUtterance(lautschrift(s).slice(0,320)),v=stimmen.slice().sort(function(a,b){return guete(b)-guete(a)})[0];
 u.voice=v;u.lang=v.lang||"de-DE";u.rate=1.04;u.pitch=1;u.volume=1;u.onstart=function(){if(ich===spricht&&an)an()};u.onend=u.onerror=ende;sag.u=u; // festhalten, sonst räumt mancher Browser den Satz mitten im Sprechen weg
 warte=setTimeout(ende,dauer(s)*1.7+2500);
 setTimeout(function(){if(ich===spricht)try{SY.speak(u)}catch(e){ende()}},60);return true;
}
function wecken(){ // Browser erlauben das Sprechen erst nach einem Antippen
 if(!SY||!window.SpeechSynthesisUtterance)return;try{var u=new SpeechSynthesisUtterance(" ");u.volume=0;u.lang="de-DE";SY.speak(u);sammeln()}catch(e){}
}
// ---------- Texte. Rückgabe: [Sprechblase, gesprochener Text] ----------
var zuletzt={};
function eins(n,l){var i;do{i=rnd(l.length)}while(l.length>1&&i===zuletzt[n]);zuletzt[n]=i;return l[i]}
function und(l){l=l.map(function(p){return p[1]});return l.length>3?l.length+" Leute":l.join(", ").replace(/, ([^,]*)$/," und $1")}
var INTRO={
 w:["Köpfchen an!","Jetzt wird geprüft, wer aufgepasst hat.","Raten ist erlaubt. Wissen auch."],
 b:["Augen auf!","Schaut genau hin. Nein, noch genauer.","Kunst kommt von Können. Raten von Raten."],
 m:["Ohren auf!","Mitsingen ist ausdrücklich erwünscht.","Der Hof bittet zum Tanz."],
 k:["Wie oft wurde da geklickt?","Das halbe Internet war schon da. Oder niemand.","Schätzt, was das Zeug hält."],
 x:["Jetzt wird gelogen!","Lügt, dass sich die Balken biegen.","Wer am schönsten schwindelt, gewinnt."],
 s:["Pi mal Daumen, bitte.","Wer am nächsten dran ist, kassiert.","Schätzen ist Wissen mit Selbstvertrauen."],
 r:["Ordnung muss sein!","Bringt mal Ordnung in den Saal.","Eins, zwei, drei, vier. Aber richtig herum."]};
function text(o,neu){
 var f=o.f,l=o.pl.filter(function(p){return p[4]}),n=l.length,q=o.q,wer=function(id){return o.pl.filter(function(p){return p[0]===id})[0]},b,s;
 if(o.p==="door"){
  if(o.r===1)return["Willkommen im Thronsaal!","Willkommen im Thronsaal! Ich bin Herold Trarabert und führe euch durch den Abend. Stimmt am Handy ab: Welches Thema soll es sein?"];
  var t=wer(o.t);b=t?t[1]+" darf wählen!":o.r===f.rn?"Letzte Runde!":eins("door",["Was darf es sein?","Der Hof verlangt ein Thema.","Drei Karten, eine Wahl.","Wählt weise. Oder schnell."]);
  var m=Math.max.apply(null,l.map(function(p){return p[3]})),v=l.filter(function(p){return p[3]===m});
  return[b,(o.r===f.rn&&t?"Letzte Runde! ":"")+b+(o.r>2&&v.length===1&&n>1&&!t?" "+v[0][1]+" führt mit "+dots(m)+" Punkten.":"")];
 }
 if(o.p==="intro"){b=eins("i"+typ(o.top),INTRO[typ(o.top)]);return[b,(thema(o.top)[1]+". ").replace("?. ","? ")+b]}
 if(o.p==="ask"){if(q.m&&/ton|vid/.test(q.m.k))return null;return["",(o.nt?o.nt+" ":"")+q.q]}
 if(o.p==="write")return["Erfindet etwas Glaubhaftes!","Das Wort heißt: "+q.w+". Erfindet eine Erklärung, die alle glauben."];
 if(o.p==="pick")return["Nur eine stimmt!","Was bedeutet "+q.w+"? Nur eine Erklärung stimmt."];
 if(o.p==="fin")return["Auf zum Thron!","Das Finale! Jede richtige Antwort bringt euch eine Stufe höher, die schnellste sogar zwei. Wer zuerst oben ankommt, gewinnt."];
 if(o.p==="end"){
  var top=o.pl.slice().sort(function(a,b){return(f.fin?b[7]-a[7]:0)||b[3]-a[3]}),w=top.filter(function(p){return(!f.fin||p[7]===top[0][7])&&p[3]===top[0][3]});
  b=w.length>1?und(w)+" teilen sich den Thron!":w[0][1]+" besteigt den Thron!"+(w[0][6]>1?" Das ist heute Abend schon Sieg Nummer "+w[0][6]+".":"");return["Lang lebe die Krone!","Trara! "+b+" "+eins("end",["Verneigt euch!","Ein Hoch auf die neue Majestät!","Alle anderen räumen bitte die Gläser weg."])];
 }
 if(o.p==="reveal"){
  var r=o.res,ok=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].ok}),z="";
  s=q.t==="c"?"Richtig ist: "+q.a[o.y]+".":q.t==="n"?(q.u?"Es sind ":"Es war ")+zahl(o.v,q)+".":q.t==="o"?"So stimmt die Reihenfolge.":"Die echte Erklärung: "+(o.l.filter(function(x){return x[3]})[0]||[""])[0]+".";
  if(q.t==="n"){var nah=o.pl.filter(function(p){return r[p[0]]&&r[p[0]].b});b=nah.length?n>1?"Am nächsten dran: "+und(nah)+"!":"Gut geschätzt!":eins("weit",["Knapp daneben. Also so gar nicht.","Da lag niemand auch nur in der Nähe."])}
  else if(q.t==="x"){
   var best=o.pl.slice().sort(function(a,b){return(r[b[0]].tr||0)-(r[a[0]].tr||0)})[0],k=best&&r[best[0]].tr||0;
   b=k>1?best[1]+" hat "+k+" Leute reingelegt!":!ok.length?"Alle reingefallen. Herrlich!":ok.length===n&&n>1?"Niemand fällt hier auf etwas herein.":und(ok)+(ok.length>1?" lagen richtig.":" lag richtig.");
  }else b=!ok.length?eins("null",["Niemand. Ich bin sprachlos. Fast.","Kein Treffer. Der Thron weint.","Das war wohl nichts.","Darüber reden wir morgen nicht mehr."]):ok.length===n&&n>1?eins("alle",["Alle richtig! Der Hof staunt.","Alle! Wer hat hier gespickt?","So viel Weisheit in einem Raum."]):ok.length===1&&n>1?eins("nur",["Nur "+ok[0][1]+" wusste es. Verneigt euch!",ok[0][1]+" rettet die Ehre des Hofes.",ok[0][1]+" allein auf weiter Flur."]):und(ok)+(ok.length>1?" lagen richtig.":" liegt richtig.");
  if(neu)z=" Neue Spitze: "+neu+"!";
  return[b+z,s+" "+b+z];
 }
 return null;
}
function gruss(name,fig){return["Willkommen, "+name+"!",eins("gruss",["Willkommen, "+name+"!","Trara! "+name+" betritt den Saal.","Macht Platz für "+name+"!"])+" "+FIGUREN[fig].n+", eine ausgezeichnete Wahl."]}
return{kann:kann,wecken:wecken,sag:sag,still:still,text:text,gruss:gruss,dauer:dauer};
})();
