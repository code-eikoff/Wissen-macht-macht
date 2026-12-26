// Minispiele: laufen am Handy, der Fernseher zeigt Regeln und Ergebnis. Alle bekommen dieselbe Aufgabe (neu).
// Jedes Spiel: n Name, h so geht's, sek Spielzeit, neu() Aufgabe, gut(v,d) Güte 0 bis 1, wert(v,d) Ergebnis als Text, ui(F,d,fertig) baut die Bedienung.
// ui gibt eine Funktion zurück, die den Zwischenstand liefert, falls die Zeit abläuft (null = nichts gewertet).
var SPIELE=(function(){
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function clear(e){e.textContent="";return e}
function knopf(c,x,f){var b=el("button",c,x);b.type="button";if(f)b.onclick=f;return b}
function lebt(F){return document.body.contains(F)}
function jetzt(){return window.performance&&performance.now?performance.now():Date.now()}
function komma(x,n){return x.toFixed(n).replace(".",",")}
function sek(ms){return komma(ms/1000,ms<10000?2:1)+" s"}
function summt(ms){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}
function reihe(n,f){var l=[];for(var i=0;i<n;i++)l.push(f(i));return l}
function runter(e,f){e.addEventListener("pointerdown",function(ev){if(ev.button)return;ev.preventDefault();f(ev)})} // sofort beim Berühren, nicht erst beim Loslassen
// Läuft in jedem Bild, bis f false liefert oder das Feld verschwindet
function takt(F,f){(function r(){if(lebt(F)&&f(jetzt())!==false)requestAnimationFrame(r)})()}
// Countdown in der Kopfzeile des Spiels
function uhr(F,k,ms,ende){var t0=jetzt(),aus=false;takt(F,function(t){if(aus)return false;var r=ms-(t-t0);k.textContent=Math.ceil(Math.max(0,r)/1000)+" s";if(r<=0){aus=true;ende();return false}});return function(){aus=true}}
// Ziehen mit dem Finger: hält den Zeiger fest, unterscheidet Antippen und Ziehen
function ziehen(e,o){
 e.style.touchAction="none";
 e.addEventListener("pointerdown",function(a){
  if(a.button||o.zu&&o.zu())return;a.preventDefault();var x=a.clientX,y=a.clientY,zog=false,id=a.pointerId;try{e.setPointerCapture(id)}catch(q){}if(o.an)o.an(a);
  function mv(b){if(b.pointerId!==id)return;var dx=b.clientX-x,dy=b.clientY-y;if(!zog&&Math.abs(dx)+Math.abs(dy)>7){zog=true;e.classList.add("zieht")}if(zog||o.sofort)o.mit(dx,dy,b)}
  function up(b){if(b.pointerId!==id)return;e.removeEventListener("pointermove",mv);e.removeEventListener("pointerup",up);e.removeEventListener("pointercancel",up);e.classList.remove("zieht");if(o.los)o.los(b.clientX-x,b.clientY-y,zog,b,b.type==="pointercancel")}
  e.addEventListener("pointermove",mv);e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up);
 });
}
var FARBEN=[["Rot","#d8443c"],["Blau","#3f7fd6"],["Grün","#3fa866"],["Gelb","#e3b72e"]];
var BILDCHEN=["🍕","🦊","🎩","🚀","🌵","🍩","🐙","👑","🎸","🦖","🍉","⚓","🧀","🦉","🎈","🍄"];

var S={
t:{n:"Reaktionstest",h:"Tippt, sobald das Feld grün wird. Drei Versuche, der Schnitt zählt.",sek:28,
 neu:function(){return reihe(3,function(){return 1300+rnd(2600)})},gut:function(v){return 1-(v-230)/650},wert:function(v){return Math.round(v)+" ms"},
 ui:function(F,d,fertig){
  var f=el("div","blitz warte"),s=el("b","","Warten …"),n=0,ms=[],an=0,t=0,tot=false;f.appendChild(s);F.appendChild(f);
  function neu(){f.className="blitz warte";s.textContent="Warten …";an=0;tot=false;t=setTimeout(function(){if(!lebt(F))return;f.className="blitz los";s.textContent="JETZT!";requestAnimationFrame(function(){an=jetzt()})},d[n])}
  function weiter(x,txt,c){ms.push(x);n++;tot=true;f.className="blitz "+c;s.textContent=txt;if(n>=d.length)setTimeout(function(){if(lebt(F))fertig(ms.reduce(function(a,b){return a+b},0)/ms.length)},900);else setTimeout(function(){if(lebt(F))neu()},1000)}
  runter(f,function(){if(tot)return;if(!an){clearTimeout(t);summt(120);weiter(1000,"Zu früh!","frueh")}else{var x=Math.min(1000,jetzt()-an);summt(20);weiter(x,Math.round(x)+" ms","gut")}});
  neu();return function(){return ms.length?(ms.reduce(function(a,b){return a+b},0)+1000*(d.length-ms.length))/d.length:null}}},
s:{n:"Stoppuhr im Kopf",h:"Stoppt genau bei der gesuchten Zeit. Nach zwei Sekunden verschwindet die Uhr.",sek:26,
 neu:function(){return 5+rnd(13)/2},gut:function(v){return 1-v/2400},wert:function(v){return v<5?"auf den Punkt":sek(v)+" daneben"},
 ui:function(F,d,fertig){
  var z=el("p","zielz","Ziel: "+komma(d,1)+" Sekunden"),u=el("div","stopp","0,0"),b=knopf("rund go","Start"),t0=0,aus=false;F.appendChild(z);F.appendChild(u);F.appendChild(b);
  runter(b,function(){if(aus)return;if(!t0){t0=jetzt();b.textContent="Stopp";b.className="rund stop";takt(F,function(t){if(aus)return false;var s=(t-t0)/1000;u.textContent=s<2?komma(s,1):"?"});return}
   aus=true;var s=(jetzt()-t0)/1000;u.textContent=komma(s,2);b.disabled=true;summt(30);setTimeout(function(){if(lebt(F))fertig(Math.abs(s-d)*1000)},1100)});
  return function(){return null}}},
z:{n:"Zahlenjagd",h:"Tippt die Zahlen von 1 bis 16 der Reihe nach an. Jeder Fehler kostet eine Sekunde.",sek:45,
 neu:function(){return shuffle(reihe(16,function(i){return i+1}))},gut:function(v){return 1-(v-9000)/28000},wert:sek,
 ui:function(F,d,fertig){
  var k=el("div","kopfz2"),a=el("b","","Such die 1"),c=el("span","",""),g=el("div","gitter4"),n=1,t0=jetzt(),st=0;k.appendChild(a);k.appendChild(c);F.appendChild(k);F.appendChild(g);
  d.forEach(function(x){var b=knopf("zahl",x);runter(b,function(){if(b.className!=="zahl")return;if(x!==n){st+=1000;summt(80);b.className="zahl nein";c.textContent="+"+st/1000+" s";setTimeout(function(){b.className="zahl"},260);return}b.className="zahl weg";n++;a.textContent=n>16?"Geschafft!":"Such die "+n;if(n>16){var v=jetzt()-t0+st;setTimeout(function(){fertig(v)},400)}});g.appendChild(b)});
  return function(){return n>8?45000+(17-n)*1000:null}}},
f:{n:"Farbenfalle",h:"Welche Farbe hat die Schrift? Nicht lesen, hinsehen. 20 Sekunden lang.",sek:24,
 neu:function(){return reihe(45,function(){var a=rnd(4),b=rnd(4);return[a,Math.random()<.75&&a===b?(b+1)%4:b]})},gut:function(v){return v/22},wert:function(v){return v+" Punkte"},
 ui:function(F,d,fertig){
  var k=el("div","kopfz2"),p=el("b","","0"),t=el("span","",""),w=el("div","wortf",""),g=el("div","vier"),i=0,s=0,zu=false;k.appendChild(p);k.appendChild(t);F.appendChild(k);F.appendChild(w);F.appendChild(g);
  function zeig(){w.textContent=FARBEN[d[i][0]][0];w.style.color=FARBEN[d[i][1]][1]}
  FARBEN.forEach(function(f,x){var b=knopf("farb",f[0]);b.style.setProperty("--f",f[1]);runter(b,function(){if(zu)return;if(x===d[i][1])s++;else{s=Math.max(0,s-1);summt(70);w.classList.add("nein");setTimeout(function(){w.classList.remove("nein")},200)}p.textContent=s;i=(i+1)%d.length;zeig()});g.appendChild(b)});
  zeig();uhr(F,t,20000,function(){zu=true;fertig(s)});return function(){return s}}},
w:{n:"Wahr oder Quatsch",h:"Schiebt die Karte nach rechts, wenn es stimmt. Nach links, wenn es Quatsch ist.",sek:48,
 neu:function(){return Quellen.aussagen(8).map(function(a){return[a.s,a.w]})},gut:function(v){return(v-1.5)/6.5},wert:function(v){return Math.floor(v)+" von 8 richtig"},
 ui:function(F,d,fertig){
  var k=el("div","kopfz2"),p=el("b","","1 von "+d.length),h=el("span","",""),b=el("div","stapel"),g=el("div","zwei"),i=0,s=0,t0=jetzt(),zu=false,K=null;k.appendChild(p);k.appendChild(h);F.appendChild(k);F.appendChild(b);F.appendChild(g);
  function wahl(r){if(zu)return;zu=true;var ok=r===d[i][1];if(ok)s++;else summt(80);h.textContent=ok?"Richtig!":"Leider nein";h.className=ok?"ja":"nein";K.style.transition="transform .28s ease-in,opacity .28s";K.style.transform="translateX("+(r?130:-130)+"%) rotate("+(r?18:-18)+"deg)";K.style.opacity=0;
   setTimeout(function(){if(!lebt(F))return;i++;if(i>=d.length)return fertig(s+Math.max(0,.9-(jetzt()-t0)/60000));zu=false;zeig()},420)}
  function zeig(){p.textContent=(i+1)+" von "+d.length;clear(b);K=el("div","kartew",d[i][0]);var r=el("i","r","Wahr"),l=el("i","l","Quatsch");K.appendChild(r);K.appendChild(l);b.appendChild(K);
   ziehen(K,{zu:function(){return zu},an:function(){K.style.transition="none"},mit:function(x){K.style.transform="translateX("+x+"px) rotate("+x/18+"deg)";r.style.opacity=Math.max(0,Math.min(1,x/70));l.style.opacity=Math.max(0,Math.min(1,-x/70))},
    los:function(x,y,z,ev,ab){if(!ab&&Math.abs(x)>Math.min(90,b.clientWidth*.24))return wahl(x>0?1:0);K.style.transition="transform .2s";K.style.transform="";r.style.opacity=l.style.opacity=0}})}
  g.appendChild(knopf("quatsch","← Quatsch",function(){wahl(0)}));g.appendChild(knopf("wahr","Wahr →",function(){wahl(1)}));zeig();
  return function(){return i?s:null}}},
b:{n:"Augenmaß",h:"Zieht den Balken genau auf den gesuchten Anteil. Fünf Mal.",sek:42,
 neu:function(){return shuffle([12,18,23,27,34,38,43,57,62,66,71,78,83,88]).slice(0,5)},gut:function(v){return 1-v/14},wert:function(v){return komma(v,1)+" % daneben"},
 ui:function(F,d,fertig){
  var z=el("p","zielz",""),b=el("div","balken"),f=el("div","fuell"),g=el("div","griff"),m=el("div","soll2"),r=el("p","ergeb",NB),k=knopf("big go","Passt"),i=0,x=50,s=0,zu=false;b.appendChild(f);b.appendChild(m);b.appendChild(g);F.appendChild(z);F.appendChild(b);F.appendChild(r);F.appendChild(k);
  function setz(v){x=Math.max(0,Math.min(100,v));f.style.width=x+"%";g.style.left=x+"%"}
  function neu(){zu=false;z.textContent="Füllt "+d[i]+" %";m.style.opacity=0;setz(i%2?100:0);r.textContent=(i+1)+" von "+d.length;k.disabled=false}
  function hin(e){var q=b.getBoundingClientRect();setz((e.clientX-q.left)/q.width*100)}
  ziehen(b,{sofort:1,zu:function(){return zu},an:hin,mit:function(a,c,e){hin(e)}});
  k.onclick=function(){if(zu)return;zu=true;k.disabled=true;var e=Math.abs(x-d[i]);s+=e;m.style.left=d[i]+"%";m.style.opacity=1;r.textContent="Das waren "+komma(x,1)+" %";i++;setTimeout(function(){if(!lebt(F))return;if(i>=d.length)fertig(s/d.length);else neu()},1100)};
  neu();return function(){return i?(s+(d.length-i)*25)/d.length:null}}},
a:{n:"Buchstabensalat",h:"Tippt oder zieht die Buchstaben in die richtige Reihenfolge.",sek:50,
 neu:function(){var w=Quellen.salat(),l;do{l=shuffle(w.split(""))}while(l.join("")===w);return[w,l.join("")]},gut:function(v){return v<0?0:1-(v-3000)/42000},wert:function(v,d){return v<0?"nicht gelöst":sek(v)},
 ui:function(F,d,fertig){
  var n=d[0].length,o=el("div","plaetze"),u=el("div","steine"),r=el("p","ergeb","Wie heißt das Wort?"),S=reihe(n,function(){return null}),P=[],T=[],t0=jetzt(),zu=false;F.appendChild(r);F.appendChild(o);F.appendChild(u);o.style.setProperty("--n",n);u.style.setProperty("--n",Math.ceil(n/2));
  reihe(n,function(i){var p=el("div","platz");o.appendChild(p);P.push(p)});
  function frei(){return S.indexOf(null)}
  function ort(t){return S.indexOf(t)}
  function malen(){P.forEach(function(p,i){clear(p);p.className="platz";if(S[i]!=null)p.appendChild(T[S[i]].b)});T.forEach(function(t,i){t.h.className="heim"+(ort(i)>=0?" leer":"");if(ort(i)<0)t.h.appendChild(t.b)});
   if(frei()<0){var w=S.map(function(i){return d[1].charAt(i)}).join("");if(w===d[0]){zu=true;o.classList.add("ja");r.textContent="Gelöst!";summt(40);var v=jetzt()-t0;setTimeout(function(){fertig(v)},700)}else{o.classList.add("nein");summt(80);r.textContent="Noch nicht. Tippt einen Buchstaben an, um ihn zurückzulegen.";setTimeout(function(){o.classList.remove("nein")},350)}}}
  d[1].split("").forEach(function(c,i){
   var h=el("div","heim"),b=el("div","stein2",c);h.appendChild(b);u.appendChild(h);T.push({b:b,h:h});b.setAttribute("role","button");b.setAttribute("aria-label","Buchstabe "+c);
   ziehen(b,{zu:function(){return zu},mit:function(x,y){b.style.transform="translate("+x+"px,"+y+"px) scale(1.12)"},los:function(x,y,zog,ev,ab){
    b.style.transform="";if(ab)return;var j=ort(i);
    if(!zog){if(j>=0)S[j]=null;else if(frei()>=0)S[frei()]=i;return malen()}
    var z=-1,best=1e9;P.forEach(function(p,k){var q=p.getBoundingClientRect(),e=Math.abs(ev.clientX-(q.left+q.width/2))+Math.abs(ev.clientY-(q.top+q.height/2))*.8;if(e<best){best=e;z=k}});
    if(best>P[0].clientWidth*2.2){if(j>=0)S[j]=null;return malen()}
    var alt=S[z];if(j>=0)S[j]=alt;S[z]=i;malen()}})});
  return function(){return-1}}},
k:{n:"Kopfrechnen",h:"So viele Aufgaben wie möglich in 25 Sekunden. Falsch kostet einen Punkt.",sek:29,
 neu:function(){return reihe(30,function(i){var a,b,r,t,q=rnd(i<8?2:3);if(q===0){a=3+rnd(i<8?20:60);b=2+rnd(i<8?15:35);r=a+b;t=a+" + "+b}else if(q===1){a=12+rnd(i<8?20:60);b=2+rnd(10);r=a-b;t=a+" − "+b}else{a=3+rnd(8);b=3+rnd(8);r=a*b;t=a+" × "+b}var f=[r];while(f.length<3){var x=r+pick([-10,-3,-2,-1,1,2,3,10]);if(x>0&&f.indexOf(x)<0)f.push(x)}return[t,r,shuffle(f)]})},gut:function(v){return v/15},wert:function(v){return v+" Punkte"},
 ui:function(F,d,fertig){
  var k=el("div","kopfz2"),p=el("b","","0"),t=el("span","",""),w=el("div","rechne",""),g=el("div","drei"),i=0,s=0,zu=false,B=[];k.appendChild(p);k.appendChild(t);F.appendChild(k);F.appendChild(w);F.appendChild(g);
  function zeig(){w.textContent=d[i][0];B.forEach(function(b,j){b.textContent=d[i][2][j]})}
  reihe(3,function(j){var b=knopf("zahl2","");runter(b,function(){if(zu)return;if(d[i][2][j]===d[i][1])s++;else{s=Math.max(0,s-1);summt(70);w.classList.add("nein");setTimeout(function(){w.classList.remove("nein")},200)}p.textContent=s;i=(i+1)%d.length;zeig()});g.appendChild(b);B.push(b)});
  zeig();uhr(F,t,25000,function(){zu=true;fertig(s)});return function(){return s}}},
m:{n:"Merk dir was",h:"Merkt euch, welche Felder aufleuchten, und tippt sie in derselben Reihenfolge nach.",sek:70,
 neu:function(){var l=[],x=-1;return reihe(12,function(){var y;do{y=rnd(9)}while(y===x);return x=y})},gut:function(v){return v/9},wert:function(v){return v?v+" Felder gemerkt":"nichts gemerkt"},
 ui:function(F,d,fertig){
  var k=el("div","kopfz2"),a=el("b","","Schaut hin"),g=el("div","gitter3"),B=[],n=3,i=0,zu=true,best=0;k.appendChild(a);F.appendChild(k);F.appendChild(g);
  reihe(9,function(j){var b=knopf("feld","");b.setAttribute("aria-label","Feld "+(j+1));runter(b,function(){if(zu)return;if(j!==d[i]){zu=true;b.className="feld nein";summt(150);a.textContent="Daneben!";B[d[i]].className="feld an";setTimeout(function(){if(lebt(F))fertig(best)},1000);return}
   b.className="feld an";setTimeout(function(){if(b.className==="feld an")b.className="feld"},180);i++;if(i>=n){best=n;zu=true;if(n>=d.length)return setTimeout(function(){fertig(best)},500);n++;a.textContent="Stark! Jetzt "+n;setTimeout(zeig,800)}});g.appendChild(b);B.push(b)});
  function zeig(){if(!lebt(F))return;zu=true;i=0;a.textContent="Schaut hin";var j=0;(function z(){if(!lebt(F))return;if(j>=n){zu=false;a.textContent="Jetzt ihr: "+n+" Felder";return}var b=B[d[j]];b.className="feld an";setTimeout(function(){b.className="feld";j++;setTimeout(z,130)},360)})()}
  setTimeout(zeig,500);return function(){return best}}},
p:{n:"Paare finden",h:"Deckt immer zwei Karten auf und findet alle sechs Paare.",sek:60,
 neu:function(){var l=shuffle(BILDCHEN).slice(0,6);return shuffle(l.concat(l))},gut:function(v){return 1-(v-13000)/38000},wert:sek,
 ui:function(F,d,fertig){
  var g=el("div","memo"),o=[],n=0,t0=jetzt(),zu=false;F.appendChild(g);
  d.forEach(function(x,i){var b=knopf("mk",""),v=el("span","vorn"),im=el("img");im.alt="";im.draggable=false;var na=emojiNamen(x)[0];im.src="https://cdn.jsdelivr.net/npm/@twemoji/svg@15.0.0/"+na[0]+".svg";im.onerror=function(){clear(v).textContent=x};v.appendChild(im);b.appendChild(el("span","hint","?"));b.appendChild(v);b.setAttribute("aria-label","Karte "+(i+1));
   runter(b,function(){if(zu||b.className!=="mk")return;b.className="mk auf";o.push([x,b]);if(o.length<2)return;var a=o;o=[];if(a[0][0]===a[1][0]){n++;a.forEach(function(q){q[1].className="mk auf da"});summt(25);if(n===6){var z=jetzt()-t0;setTimeout(function(){fertig(z)},500)}}else{zu=true;setTimeout(function(){a.forEach(function(q){q[1].className="mk"});zu=false},620)}});g.appendChild(b)});
  return function(){return n>2?60000+(6-n)*2000:null}}},
l:{n:"Ballon-Zocker",h:"Haltet gedrückt, um den Ballon aufzublasen. Lasst rechtzeitig los, sonst platzt er.",sek:34,
 neu:function(){return reihe(3,function(){return 38+rnd(58)})},gut:function(v,d){return v/(d[0]+d[1]+d[2])/.92},wert:function(v){return Math.round(v)+" Punkte"},
 ui:function(F,d,fertig){
  var k=el("div","kopfz2"),a=el("b","","Ballon 1 von 3"),p=el("span","","0 Punkte"),f=el("div","luft"),b=el("div","ballon"),z=el("i","","0"),h=el("p","ergeb","Gedrückt halten"),i=0,s=0,g=0,an=0,zu=false;b.appendChild(z);f.appendChild(b);k.appendChild(a);k.appendChild(p);F.appendChild(k);F.appendChild(f);F.appendChild(h);
  function mal(){b.style.transform="scale("+(.3+g/100*.75)+")";z.textContent=Math.round(g)}
  function weiter(x,txt){zu=true;an=0;s+=x;p.textContent=Math.round(s)+" Punkte";h.textContent=txt;i++;setTimeout(function(){if(!lebt(F))return;if(i>=d.length)return fertig(s);g=0;zu=false;b.className="ballon b"+i;h.textContent="Gedrückt halten";a.textContent="Ballon "+(i+1)+" von 3";mal()},1100)}
  function los(){if(!an||zu)return;an=0;if(g<4){g=0;mal();return}weiter(g,"Gesichert: "+Math.round(g))}
  runter(f,function(e){if(zu||an)return;try{f.setPointerCapture(e.pointerId)}catch(q){}an=jetzt();var l=an;takt(F,function(t){if(!an||zu)return false;g+=(t-l)/1000*26;l=t;if(g>=d[i]){b.className="ballon platz";summt(200);z.textContent="Peng!";weiter(0,"Geplatzt! Null Punkte.");return false}mal()})});
  ["pointerup","pointercancel","lostpointercapture"].forEach(function(n){f.addEventListener(n,los)});mal();return function(){return i?s:null}}}
};
Object.defineProperty(S,"ziehen",{value:ziehen,enumerable:false});return S;
})();
