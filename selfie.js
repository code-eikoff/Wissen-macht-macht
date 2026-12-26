// Selfies als Gesicht der Figur. Das Bild (144 x 180) bleibt auf dem Handy und geht nur Ende-zu-Ende verschlüsselt
// an die Geräte der laufenden Runde. Fernseher und andere Handys behalten es nur im Arbeitsspeicher.
var Selfie=(function(){
var BW=144,BH=180,G={},mixe={},neu=function(){},wer=function(){return null};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function kurz(d){return d?hash(d).slice(0,6):""}
// Oval ausschneiden, mit hellem Rand wie ein Aufkleber
function oval(img){
 var c=el("canvas"),r=8,g;c.width=BW+r*2;c.height=BH+r*2;g=c.getContext("2d");
 function e(d){g.beginPath();g.save();g.translate(c.width/2,c.height/2);g.scale(1,(BH/2+d)/(BW/2+d));g.arc(0,0,BW/2+d,0,7);g.restore()}
 g.fillStyle="#1a1410";e(r-1);g.fill();g.fillStyle="#f6efe0";e(r-3);g.fill();g.save();e(0);g.clip();g.drawImage(img,r,r,BW,BH);g.restore();return c;
}
function setz(id,d){ // Bild einer Person übernehmen oder entfernen
 if(!d){if(G[id]){delete G[id];neu()}return}
 if(!/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(d)||d.length>30000)return;var h=kurz(d);if(G[id]&&G[id].h===h)return;
 var i=new Image();i.onload=function(){G[id]={h:h,c:oval(i)};neu()};i.src=d;
}
function von(id){return G[id]||null}
// Figurenfoto mit aufgesetztem Gesicht. Gibt sofort das Beste zurück, was da ist
function mix(i,m,src){
 var id=wer(i),g=id&&G[id],L=g&&Modelle.lage(i);if(!g||!L||!src)return src;var k=i+(m||"n")+g.h;if(mixe[k])return mixe[k]===1?src:mixe[k];
 mixe[k]=1;var b=new Image();b.onload=function(){
  var c=el("canvas"),x=c.getContext("2d");c.width=c.height=b.naturalWidth;x.drawImage(b,0,0);x.save();x.translate(L.x*c.width,L.y*c.height);x.rotate(m==="t"?.12:m==="j"?-.07:0);var h=L.h*c.height*(g.c.height/BH),w=h*g.c.width/g.c.height*.97;if(m==="t"&&"filter"in x)x.filter="grayscale(.65) brightness(.9)";x.drawImage(g.c,-w/2,-h/2,w,h);x.restore();
  mixe[k]=c.toDataURL("image/png");neu()};b.src=src;return src;
}
// ---------- Aufnehmen ----------
function machen(o){ // o: da (schon ein Bild vorhanden), fertig(daten oder ""), zu()
 var S=el("div","selfie"),kopf=el("h2","","Dein Gesicht für den Thron"),B=el("div","buehne"),V=el("video"),I=el("canvas"),M=el("div","oval"),txt=el("p","leise",""),z=el("input"),R=el("div","selr"),inp=el("input"),strom=null,bild=null,lage={x:0,y:0,s:1},P={};
 V.muted=true;V.playsInline=true;V.setAttribute("playsinline","");V.setAttribute("autoplay","");inp.type="file";inp.accept="image/*";inp.hidden=true;z.type="range";z.min=100;z.max=400;z.value=100;z.setAttribute("aria-label","Größe");
 S.setAttribute("role","dialog");S.setAttribute("aria-label","Selfie aufnehmen");[V,I,M].forEach(function(x){B.appendChild(x)});[kopf,B,z,txt,R,inp].forEach(function(x){S.appendChild(x)});document.body.appendChild(S);
 function aus(){if(strom){strom.getTracks().forEach(function(t){t.stop()});strom=null}V.srcObject=null}
 function weg(){aus();window.removeEventListener("resize",mal);if(S.parentNode)S.parentNode.removeChild(S);if(o.zu)o.zu()}
 function knopf(t,c,f){var b=el("button",c,t);b.type="button";b.onclick=f;return b}
 function leiste(l){R.textContent="";l.forEach(function(b){if(b)R.appendChild(b)})}
 function kamera(){
  bild=null;S.className="selfie";V.hidden=false;I.hidden=true;z.hidden=true;txt.textContent="Kamera wird gestartet …";
  var g=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia;
  leiste([g?knopf("Foto machen","big go",schuss):null,knopf(g?"Bild auswählen":"Kamera oder Bild öffnen",g?"":"big go",function(){inp.click()}),o.da?knopf("Selfie entfernen","",function(){o.fertig("");weg()}):null,knopf("Abbrechen","klein",weg)]);
  if(!g){txt.textContent="Dieses Handy zeigt hier keine Live-Kamera. Nimm ein Foto auf oder wähle eins aus.";V.hidden=true;return}
  R.firstChild.disabled=true;
  navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:"user",width:{ideal:960},height:{ideal:960}}}).then(function(s){if(!S.parentNode){s.getTracks().forEach(function(t){t.stop()});return}strom=s;V.srcObject=s;var p=V.play();if(p&&p.catch)p.catch(function(){});txt.textContent="Gesicht ins Oval halten, von vorn und mit Licht.";R.firstChild.disabled=false})
  .catch(function(){V.hidden=true;txt.textContent="Die Kamera ist nicht freigegeben. Du kannst stattdessen ein Bild auswählen.";R.removeChild(R.firstChild);R.firstChild.className="big go"});
 }
 function schuss(){var w=V.videoWidth,h=V.videoHeight;if(!w)return;var c=el("canvas"),q=Math.min(w,h),g=c.getContext("2d");c.width=c.height=Math.min(900,q);g.translate(c.width,0);g.scale(-1,1);g.drawImage(V,(w-q)/2,(h-q)/2,q,q,0,0,c.width,c.width);aus();rein(c)}
 function rein(c){bild=c;lage={x:0,y:0,s:1};z.value=100;V.hidden=true;I.hidden=false;z.hidden=false;S.className="selfie schiebt";txt.textContent="Zieh das Bild, bis dein Gesicht das Oval füllt. Größer mit zwei Fingern oder dem Regler.";leiste([knopf("Übernehmen","big go",nehmen),knopf("Noch mal","",kamera),knopf("Abbrechen","klein",weg)]);mal()}
 function grund(){var s=B.clientWidth;return s/Math.min(bild.width,bild.height)}
 function mal(){if(!bild)return;var s=B.clientWidth,d=Math.min(2,window.devicePixelRatio||1),g=I.getContext("2d"),k=grund()*lage.s,w=bild.width*k,h=bild.height*k;
  var mx=Math.max(0,w/2-s*.24),my=Math.max(0,h/2-s*.3);lage.x=Math.max(-mx,Math.min(mx,lage.x));lage.y=Math.max(-my,Math.min(my,lage.y));
  I.width=I.height=s*d;g.scale(d,d);g.drawImage(bild,s/2+lage.x-w/2,s/2+lage.y-h/2,w,h)}
 function nehmen(){ // Oval ist 56 % breit und 70 % hoch, siehe .oval in stil.css
  var s=B.clientWidth,k=grund()*lage.s,c=el("canvas"),q=.85,d;c.width=BW;c.height=BH;var g=c.getContext("2d"),f=BW/(s*.56);g.fillStyle="#222";g.fillRect(0,0,BW,BH);g.translate(BW/2,BH/2);g.scale(f,f);g.drawImage(bild,lage.x-bild.width*k/2,lage.y-bild.height*k/2,bild.width*k,bild.height*k);
  do{d=c.toDataURL("image/jpeg",q);q-=.1}while(d.length>24000&&q>.2);o.fertig(d);weg()}
 z.oninput=function(){lage.s=z.value/100;mal()};
 B.addEventListener("pointerdown",function(e){if(!bild)return;e.preventDefault();try{B.setPointerCapture(e.pointerId)}catch(x){}P[e.pointerId]=[e.clientX,e.clientY]});
 B.addEventListener("pointermove",function(e){var a=P[e.pointerId];if(!a||!bild)return;var ids=Object.keys(P),n=[e.clientX,e.clientY];if(ids.length===1){lage.x+=n[0]-a[0];lage.y+=n[1]-a[1]}else{var b=P[ids.filter(function(i){return+i!==e.pointerId})[0]],ab=function(p){return Math.sqrt(Math.pow(p[0]-b[0],2)+Math.pow(p[1]-b[1],2))},v=ab(n)/Math.max(20,ab(a));lage.s=Math.max(1,Math.min(4,lage.s*v));z.value=lage.s*100}P[e.pointerId]=n;mal()});
 ["pointerup","pointercancel"].forEach(function(n){B.addEventListener(n,function(e){delete P[e.pointerId]})});
 inp.onchange=function(){var f=inp.files&&inp.files[0];if(!f)return;var u=URL.createObjectURL(f),i=new Image();i.onload=function(){var k=Math.min(1,1200/Math.max(i.naturalWidth,i.naturalHeight)),c=el("canvas");c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);aus();rein(c)};i.onerror=function(){txt.textContent="Dieses Bild lässt sich nicht öffnen. Bitte ein anderes wählen."};i.src=u;inp.value=""};
 window.addEventListener("resize",mal);kamera();return{zu:weg};
}
return{setz:setz,von:von,mix:mix,machen:machen,kurz:kurz,leer:function(){G={};mixe={}},binde:function(n,w){neu=n;wer=w}};
})();
