// Der Thronsaal: das Bild am Fernseher als 3D-Szene (three.js). Zeichnet denselben Spielstand wie die einfache Ansicht in app.js.
// Bild, Flagge und Video liegen als normales HTML genau über dem Bilderrahmen in der Szene, denn ein YouTube-Video lässt sich nicht in 3D zeichnen.
// Die Kamera schaut immer gerade nach hinten und fährt nur, deshalb sitzt der Rahmen stets richtig.
var Welt=(function(){
"use strict";
var A,laeuft=false,ren,sc,cam,cv,M,B,V,akt={},dinge={},frei=[],zeit=0,letzt=0,O=null,modus="",rahmen=null,m3=null,konfetti=null,thron=null,kopfbild={},zeichenbild={},auf=null,guete=1,mess={n:0,t:0,lahm:0},wartend=[],blick={x:0,y:5.4,z:22},hand=null;
var PX=80,INK="#0f1d1a",PAPIER="#f1eadb",GOLD="#d2a857",GRUEN="#1e483f",TIEF="#102a25",MATT="#a9bfb4",BRAUN="#7d5c22",FOV=35;
// ---------- Bewegung: jedes Ding strebt federnd zu seinem Ziel ----------
function feder(o,ziel,opt){
 var f=o.userData.f;if(!f){f=o.userData.f={v:{},z:{},k:70,d:13,w:0};frei.push(o)}opt=opt||{};
 for(var a in ziel)f.z[a]=ziel[a];f.k=opt.k||70;f.d=opt.d||13;f.w=opt.w||0;return o;
}
function setz(o,z){for(var a in z){if(a.charAt(0)==="r")o.rotation[a.charAt(1)]=z[a];else if(a==="s")o.scale.set(z[a],z[a],z[a]);else o.position[a]=z[a]}return o}
function hol(o,a){return a.charAt(0)==="r"?o.rotation[a.charAt(1)]:a==="s"?o.scale.x:o.position[a]}
function federn(dt){
 for(var i=frei.length-1;i>=0;i--){var o=frei[i],f=o.userData.f;if(!f){frei.splice(i,1);continue}
  if(f.w>0){f.w-=dt;continue}var ruhe=true;
  for(var a in f.z){var x=hol(o,a),v=f.v[a]||0,s=0;while(s<2){v+=((f.z[a]-x)*f.k-v*f.d)*dt/2;x+=v*dt/2;s++}if(Math.abs(f.z[a]-x)<.002&&Math.abs(v)<.01){x=f.z[a];v=0}else ruhe=false;f.v[a]=v;var q={};q[a]=x;setz(o,q)}
  if(ruhe){if(f.ende){var e=f.ende;f.ende=null;e()}frei.splice(i,1);o.userData.f=null}
 }
}
function spaeter(s,f){wartend.push([zeit+s,f])}
// ---------- Schrift und Tafeln ----------
function fnt(px,d){return(d?"600 "+px+"px 'Brygada 1918',Georgia,serif":"600 "+px+"px Commissioner,Arial,sans-serif")}
// Text in ein Feld setzen: umbrechen und so weit verkleinern, dass er sicher hineinpasst
function text(g,s,x,y,w,h,px,o){
 o=o||{};s=String(s);var L,min=px*.34;
 for(;;){g.font=fnt(px,o.d);L=[];s.split("\n").forEach(function(ab){var z="";ab.split(" ").forEach(function(t){var n=z?z+" "+t:t;if(z&&g.measureText(n).width>w){L.push(z);z=t}else z=n});L.push(z)});
  var br=L.every(function(l){return g.measureText(l).width<=w}),zh=px*(o.d?1.12:1.24);if((br&&L.length*zh<=h)||px<=min)break;px*=.93}
 g.fillStyle=o.c||INK;g.textBaseline="middle";g.textAlign=o.a||"center";var X=o.a==="left"?x:o.a==="right"?x+w:x+w/2,Y=(o.oben?y+zh/2:y+h/2-(L.length-1)*zh/2);
 L.forEach(function(l,i){if(o.rand){g.lineJoin="round";g.lineWidth=px*.11;g.strokeStyle="rgba(8,20,17,.85)";g.strokeText(l,X,Y+i*zh)}g.fillText(l,X,Y+i*zh)});return{px:px,h:L.length*zh};
}
function rund(g,x,y,w,h,r,c){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fillStyle=c;g.fill()}
function bildchen(src,cache,k){if(!src)return null;var i=cache[k];if(!i){i=cache[k]=new Image();i.onload=function(){i.da=1;neu()};i.src=src}return i.da?i:null}
function neu(){for(var k in dinge)if(dinge[k].userData.nach)dinge[k].userData.nach();for(k in akt)if(akt[k].userData.nach)akt[k].userData.nach()}
function kopf(g,p,x,y,d){ // runder Kopf einer Figur
 g.save();g.beginPath();g.arc(x+d/2,y+d/2,d/2,0,7);g.fillStyle=FIGUREN[p[2]].c;g.fill();g.save();g.clip();var i=bildchen(A.figurBild(p[2],"n"),kopfbild,p[2]+"_"+(p[8]||"")+(Selfie.von(p[0])?1:0)+(A.figurBild(p[2],"n").length%997));if(i)g.drawImage(i,x-d*.34,y-d*.1,d*1.68,d*1.68);g.restore();g.lineWidth=Math.max(1.5,d*.035);g.strokeStyle=GOLD;g.stroke();g.restore();
}
function koepfe(g,l,xr,y,h,maxw){var d=Math.min(h,maxw/Math.max(1,1+(l.length-1)*.78));l.forEach(function(p,i){kopf(g,p,xr-d-(l.length-1-i)*d*.78,y+(h-d)/2,d)})}
function flaeche(w,h,px){ // durchsichtige Ebene, auf die mit dem 2D-Pinsel gemalt wird
 var c=document.createElement("canvas");px=px||PX;c.width=Math.round(w*px);c.height=Math.round(h*px);var t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;
 var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
 m.userData.mal=function(f){var g=c.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);f(g,c.width,c.height);t.needsUpdate=true};
 m.userData.weg=function(){t.dispose();m.geometry.dispose();m.material.dispose()};return m;
}
function platte(w,h,d,farbe,r){var b=new Modelle.Bau();b.B(0,0,0,w,h,d,0xffffff,{r:Math.min(r||.045,d*.38)});var m=M.farbe({glanz:.35}),G=Modelle.netz(Modelle.schmelz(b.g.k),m);m.uniforms.ton.value.set(farbe);G.userData.ton=function(c){m.uniforms.ton.value.set(c)};G.userData.weg=function(){G.children[0].geometry.dispose();m.dispose()};return G}
function tafel(w,h,farbe,mal,o){ // Kasten mit beschrifteter Vorderseite
 o=o||{};var G=new THREE.Group(),k=platte(w,h,o.d||.14,farbe),f=flaeche(w,h,o.px);f.position.z=(o.d||.14)/2+.02;G.add(k);G.add(f);
 G.userData={maler:mal,nach:function(){f.userData.mal(function(g,W,H){g.fillStyle=farbe;g.fillRect(0,0,W,H);if(o.linie!==0&&H>110){var hell=farbe===PAPIER||farbe===GOLD,e=Math.min(9,H*.09);g.strokeStyle=hell?"rgba(94,66,18,.5)":"rgba(210,168,87,.34)";g.lineWidth=1.6;g.strokeRect(e,e,W-2*e,H-2*e)}G.userData.maler(g,W,H)})},ton:k.userData.ton,weg:function(){k.userData.weg();f.userData.weg()}};G.userData.nach();
 if(o.seil){[-w*.38,w*.38].forEach(function(x){var s=new THREE.Mesh(B.seil,B.gold);s.position.set(x,h/2+6,0);G.add(s)})}
 return G;
}
// ---------- Dinge auf der Bühne: nur was gebraucht wird, bleibt, der Rest fliegt hinaus ----------
function soll(wunsch){
 var k;for(k in dinge)if(!wunsch[k])hinaus(k);
 for(k in wunsch)(function(k,w){
  var d=dinge[k];
  if(d&&w.key!=null&&d.userData.key!==w.key){hinaus(k);d=null}
  if(!d){d=w.bau();d.userData.key=w.key;dinge[k]=d;setz(d,{x:w.x||0,y:w.y,z:w.z||0});setz(d,w.von||{y:w.y+11});sc.add(d)}
  var z={x:w.x||0,y:w.y,z:w.z||0,rx:w.rx||0,ry:w.ry||0,rz:w.rz||0,s:w.s||1};feder(d,z,{w:w.w||0,k:w.k,d:w.d});if(w.bei)w.bei(d);
 })(k,wunsch[k]);
}
function hinaus(k){var d=dinge[k];delete dinge[k];if(!d)return;feder(d,d.userData.fort||{y:d.position.y+13},d.userData.fort&&d.userData.fort.s?{k:320,d:34}:{k:70,d:13});spaeter(.65,function(){sc.remove(d);d.userData.f=null;frei_geben(d)})}
function frei_geben(d){d.traverse(function(o){var m=o.material;if(!m)return;if(o.geometry!==B.seil)o.geometry.dispose();if(m===B.gold||m===M.kontur)return;if(m.map)m.map.dispose();m.dispose()})} // Speicher der Grafikkarte zurückgeben
// ---------- Saal ----------
function saal(){
 M=Modelle.stoffe();B={};
 B.gold=new THREE.MeshBasicMaterial({color:0x7d6230});B.seil=new THREE.CylinderGeometry(.022,.022,12,5);
 var c=document.createElement("canvas");c.width=c.height=256;var g=c.getContext("2d");g.fillStyle="#0c1f1b";g.fillRect(0,0,256,256);g.fillStyle="#12302a";g.beginPath();g.moveTo(128,0);g.lineTo(256,128);g.lineTo(128,256);g.lineTo(0,128);g.fill();g.strokeStyle="rgba(196,154,76,.34)";g.lineWidth=2.4;g.stroke();
 var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(22,16);t.anisotropy=4;var bo=new THREE.Mesh(new THREE.PlaneGeometry(90,60),new THREE.MeshBasicMaterial({map:t}));bo.rotation.x=-Math.PI/2;bo.position.set(0,-.3,8);sc.add(bo);
 // Lichtkegel auf dem Boden, zu den Rändern hin wird es dunkel
 var lc=document.createElement("canvas");lc.width=lc.height=256;var lg=lc.getContext("2d"),vl=lg.createRadialGradient(128,128,8,128,128,128);vl.addColorStop(0,"rgba(255,226,170,.30)");vl.addColorStop(.42,"rgba(255,214,150,.10)");vl.addColorStop(.62,"rgba(6,17,14,.10)");vl.addColorStop(1,"rgba(6,17,14,.86)");lg.fillStyle=vl;lg.fillRect(0,0,256,256);
 var li=new THREE.Mesh(new THREE.PlaneGeometry(46,30),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(lc),transparent:true,depthWrite:false}));li.rotation.x=-Math.PI/2;li.position.set(0,-.285,1);sc.add(li);
 // Vorhang mit Falten
 var v=new THREE.PlaneGeometry(64,26,150,12),a=v.attributes.position,i;for(i=0;i<a.count;i++)a.setZ(i,Math.sin(a.getX(i)*2.1)*.85+Math.sin(a.getX(i)*.7)*.3);v.computeVertexNormals();
 var col=new Float32Array(a.count*3),C=new THREE.Color();for(i=0;i<a.count;i++){var vx=a.getX(i),vy=a.getY(i)+12,he=.42+.95*Math.exp(-(vx*vx/150+(vy-4.5)*(vy-4.5)/95));C.set("#1d4f44").multiplyScalar(he); // Samt, in der Mitte vom Licht getroffen
 col[i*3]=C.r;col[i*3+1]=C.g;col[i*3+2]=C.b}v.setAttribute("color",new THREE.BufferAttribute(col,3));
 var vm=new THREE.Mesh(v,M.farbe({glanz:0}));vm.position.set(0,12,-9);sc.add(vm);
 var b=new Modelle.Bau();
 [-15.5,-11.2,11.2,15.5].forEach(function(x,i){var z=i%3?-5.5:-3;b.C(x,8.5,z,.75,.85,18,0x20332f,{s:20}).C(x,.2,z,1.25,1.35,.9,0xffc83a,{s:16}).T(x,.85,z,.95,.16,0xffc83a,{rx:Math.PI/2})});
 [0,1,2].forEach(function(i){b.C(0,-.05+i*.42,-4.6,5.2-i*.95,5.4-i*.95,.44,i%2?0x1c302b:0x24403a,{s:44}).T(0,.17+i*.42,-4.6,5.2-i*.95,.045,0xffc83a,{rx:Math.PI/2,s:40})});
 sc.add(Modelle.netz(Modelle.schmelz(b.g.k),M.farbe({glanz:.7})));
 thron=thronbau();setz(thron,{x:0,y:1.05,z:-4.6,s:1.25});sc.add(thron);
}
function thronbau(){
 var b=new Modelle.Bau(),G=0xffc83a,R=0xb3262e,i;
 b.B(0,1.1,0,2.7,.5,2,G).B(0,1.42,.06,2.2,.3,1.7,R,{r:.12}).B(0,3,-.85,2.7,3.6,.4,G).B(0,2.95,-.62,2.1,2.8,.2,R,{r:.08});
 [-1.35,1.35].forEach(function(x){b.B(x,1.95,.05,.42,.3,2,G).S(x,1.98,1.05,.3,.3,.3,G).C(x*.88,.45,.8,.2,.14,.9,G).C(x*.88,.45,-.8,.2,.14,.9,G).C(x,4.95,-.85,.02,.24,.6,G).S(x,5.3,-.85,.16,.16,.16,0xffc83a)});
 b.krone(0,4.75,-.85,.75,G);for(i=0;i<6;i++)b.S((i%3-1)*.62,2.45+Math.floor(i/3)*.95,-.5,.1,.1,.06,G,{o:.5});
 return Modelle.netz(Modelle.schmelz(b.g.k),M.farbe());
}
// ---------- Mitspieler ----------
function akteur(p,x){
 var R=new THREE.Group(),f=Modelle.bauen(p[2]),pod=sockel(FIGUREN[p[2]].c),t=flaeche(1.95,1.2,120),h=haken(),pl=flaeche(3,1,96),st=null;
 t.position.set(0,.55,.6);f.position.y=1.2;f.scale.set(1,1,1);h.position.set(1.02,1.3,.6);h.scale.set(.001,.001,.001);pl.position.set(0,1.42,1.1);pl.visible=false;
 [pod,t,f,h,pl].forEach(function(q){R.add(q)});R.position.set(x,9,4);sc.add(R);
 var U=R.userData;U.p=p;U.fig=f;U.badge=h;U.laune="n";U.hop=0;U.ph=Math.random()*6;U.gr=U.grz=1;
 U.zeig=function(p,o){
  U.p=p;var s=p[1]+"|"+p[3]+"|"+p[4]+"|"+(o.p==="lobby"?p[5]+"/"+p[6]:"")+(o.fi||0)+p[7];
  if(U.txt!==s){U.txt=s;t.userData.mal(function(g,w,h){text(g,p[1],22,h*.12,w-44,h*.36,40,{c:PAPIER});text(g,o.p==="lobby"?!p[4]?"weg":(p[6]?p[6]+(p[6]>1?" Siege, ":" Sieg, "):"")+(p[5]?"bereit":p[6]?"wählt":"wählt noch"):o.fi?"Stufe "+Math.min(o.f.fin,p[7]):dots(p[3]),22,h*.47,w-44,h*.42,o.p==="lobby"?32:50,{d:o.p!=="lobby",c:o.p==="lobby"&&!p[5]?MATT:GOLD})})}
  f.userData.grau(p[4]?0:1);U.gesicht();
 };
 var ma=null,mh="";
 U.gesicht=function(){var g=U.p[8]?Selfie.von(U.p[0]):null,h=g?g.h:"";if(h===mh)return;mh=h;if(ma){f.remove(ma);ma.userData.weg();ma=null}if(g){ma=Modelle.maske(U.p[2],g.c);if(ma)f.add(ma)}};
 U.laun=function(l){if(U.laune!==l){U.laune=l;f.userData.laune(l);if(ma)ma.rotation.z=l==="t"?-.13:l==="j"?.07:0;if(l==="j")U.hop=zeit+2.6}};
 U.hak=function(v){if(U.hv!==v){U.hv=v;feder(h,{s:v?1:.001},{k:160,d:12})}};
 U.plus=function(s,eng){if(U.pk===s)return;U.pk=s;pl.visible=!!s;if(s){pl.userData.mal(function(g,w,h){text(g,s,0,0,w,h,eng?54:66,{d:1,c:PAPIER,rand:1})});var ky=U.grz<1?2.75:3.9;setz(pl,{y:ky-1,s:.4});feder(pl,{y:ky,s:1},{k:90,d:12})}};
 var kp=flaeche(1.9,1.05,96),br=null;kp.position.set(0,1.42,1.3);kp.visible=false;R.add(kp);
 U.kleb=function(s,i){if(U.kk===s)return;U.kk=s;kp.visible=!!s;if(!s)return;var ky=U.grz<1?2.55:3.75;
  kp.userData.mal(function(g,w,h){g.save();g.translate(w/2,h/2);g.rotate(i%2?.12:-.12);g.font="400 58px Anton, Impact, sans-serif";g.textAlign="center";g.textBaseline="middle";var b=Math.min(w-8,g.measureText(s).width+36);g.fillStyle=PAPIER;g.fillRect(-b/2,-38,b,76);g.fillStyle=TIEF;g.fillText(s,0,4,w-30);g.restore()});setz(kp,{y:ky-.4,s:.01});feder(kp,{y:ky,s:1},{k:170,d:12,w:.3+i*.08})};
 U.cool=function(v){ // Pixel-Sonnenbrille fällt von oben auf die Nase
  if(!!br===v)return;if(!v){f.remove(br);br.userData.weg();br=null;return}var a=f.userData.auge;if(!a)return;
  var b=new Modelle.Bau(),e=a[0],s=a[3],px=s*.5,hb=Math.max(e*.86,s*1.5),z=0;
  [-e,e].forEach(function(x){b.B(x,px*.45,z,hb*2-px*.3,px*.9,.05,0x0b0b0b,{r:0,o:0}).B(x,-px*.35,z,hb*1.5,px*.75,.05,0x0b0b0b,{r:0,o:0}).B(x,-px*.95,z,hb*.9,px*.5,.05,0x0b0b0b,{r:0,o:0}).B(x-px*.8,px*.4,z+.03,px*.45,px*.4,.02,0xffffff,{r:0,o:0}).B(x-px*.35,0,z+.03,px*.45,px*.4,.02,0xffffff,{r:0,o:0})});
  b.B(0,px*.7,z,e*2+hb*1.9,px*.4,.06,0x0b0b0b,{r:0,o:0});var m=M.farbe();br=Modelle.netz(Modelle.schmelz(b.g.k),m);br.userData.weg=function(){br0.geometry.dispose();m.dispose()};var br0=br.children[0];
  br.position.set(a[4]||0,a[1]+1.3,a[2]+s*.85+(ma?1:0));f.add(br);feder(br,{y:a[1]+s*.1},{k:70,d:13,w:.25});
 };
 U.stapel=function(N,u){ // Finale: Stufenblöcke unter dem Podest, der Boden verdeckt, was noch nicht erreicht ist
  if(U.sn===N)return;U.sn=N;if(st){R.remove(st);st.userData.weg();st=null}if(!N)return;
  var b=new Modelle.Bau(),c=new THREE.Color(FIGUREN[p[2]].c),d=c.clone().multiplyScalar(.8);for(var i=0;i<N+1;i++)b.B(0,-(i+.5)*u,0,1.95,u*.93,1.1,(i%2?c:d).getHex(),{r:.05});var m=M.farbe({glanz:.3});st=Modelle.netz(Modelle.schmelz(b.g.k),m);st.userData.weg=function(){st.children[0].geometry.dispose();m.dispose()};R.add(st)};
 U.weg=function(){U.cool(false);if(ma){f.remove(ma);ma.userData.weg();ma=null}kp.userData.weg();pod.userData.weg();t.userData.weg();pl.userData.weg();f.userData.weg();U.stapel(0)};
 U.nach=function(){};return R;
}
function sockel(c){ // Marmorblock mit Messingrand, obenauf ein Samtkissen
 var b=new Modelle.Bau(),k=new THREE.Color(c),m=M.farbe({glanz:.6});b.B(0,.55,0,1.95,1.1,1.1,0x1a2f2a,{r:.03}).B(0,1.06,0,2.0,.05,1.15,0xffc83a,{r:.01}).B(0,.04,0,2.0,.08,1.15,0x14241f,{r:.02}).B(0,1.15,0,1.8,.15,.98,k.getHex(),{r:.065});
 var G=Modelle.netz(Modelle.schmelz(b.g.k),m);G.userData.weg=function(){G.children[0].geometry.dispose();m.dispose()};return G}
function haken(){if(!B.hk){var b=new Modelle.Bau();b.C(0,0,0,.34,.34,.1,0xffc83a,{rx:Math.PI/2}).R([[-.14,0,.09],[-.03,-.12,.09],[.16,.13,.09]],.04,0x0f1d1a);B.hk=Modelle.schmelz(b.g.k);B.hm=M.farbe()}return Modelle.netz(B.hk,B.hm)}
// Plätze: gleichmäßig verteilt, im Finale rechts, am Ende rund um den Thron
function plaetze(n,x0,x1,max,eng){var a=Math.min(max||3.3,(x1-x0)/Math.max(1,n)),m=(x0+x1)/2;return{a:a,s:Math.min(.96,a/(eng||2.35)),x:function(i){return m+(i-(n-1)/2)*a}}}
function truppe(o){
 var P=o.pl,L=o.fi&&o.p!=="end",i,da={},N=o.f.fin||10,u=4.9/N,rg=o.p==="end"?A.rank(o):null,W=o.p==="end"?A.sieger(o).map(function(p){return p[0]}):[];
 var q=L?plaetze(P.length,-2.2,11.5,2.6,2.1):plaetze(P.length,-9.6,9.6);
 var kl=!L&&(/^[bk]/.test(o.top||"")&&/load|ask|reveal/.test(o.p)||o.top==="p:m"&&/write|pick|reveal/.test(o.p)); // Bei Bildern und Videos machen sich die Figuren klein, damit mehr zu sehen ist
 P.forEach(function(p,i){
  var R=akt[p[0]],nur=!R||R.userData.p[2]!==p[2];da[p[0]]=1;
  if(nur){if(R)tilg(p[0]);R=akt[p[0]]=akteur(p,q.x(i));setz(R,{y:9,s:q.s})}
  var U=R.userData;U.grz=kl?.56:1;U.zeig(p,o);U.stapel(L?N:0,u/q.s);
  var r=o.p==="reveal"&&o.res&&o.res[p[0]];
  U.laun(o.p==="lobby"?p[5]&&p[4]?"j":"n":o.p==="end"?W.indexOf(p[0])>=0?"j":rg.indexOf(p)===rg.length-1&&rg.length>1?"t":"n":A.mood(o,p));if(o.p==="end"&&W.indexOf(p[0])>=0)U.hop=zeit+999;else if(U.hop>zeit+9)U.hop=0;
  U.hak(!!(p[4]&&p[5]&&/lobby|door|ask|write|pick|reveal|fin/.test(o.p)&&!(o.fi&&o.p==="reveal")));
  var kleb=o.p==="reveal"&&o.me&&o.me.k[p[0]];U.plus(r?r.up?"+"+r.up:r.p?"+"+dots(r.p):"":"",P.length>8);U.kleb(kleb||"",i);U.cool(!!(o.p==="reveal"&&o.me&&o.me.b===p[0]));
  var z={x:q.x(i),y:-.3,z:4,s:q.s,ry:0};
  if(A.gross(o))z.y=-8;else if(L){var h=Math.min(N,p[7]);if(r&&r.up&&modus!==o.k){z.y=Math.min(N,p[7]-r.up)*u;spaeter(.7,function(){feder(R,{y:h*u},{k:40,d:9})})}else z.y=h*u;z.z=2}
  if(o.p==="end"){var w=W.indexOf(p[0]),rest=P.filter(function(x){return W.indexOf(x[0])<0}),j=rest.indexOf(p),e=plaetze(rest.length,rest.length>6?-2.8:-3.5,4.6,1.9);
   if(w>=0)z={x:(w-(W.length-1)/2)*2.2,y:2.1,z:-3.6,s:1.35,ry:0};else z={x:e.x(j),y:.1,z:4.4,s:Math.min(.66,e.s*.86),ry:0}}
  U.thront=o.p==="end"&&W.indexOf(p[0])>=0;R.children[0].visible=R.children[1].visible=!U.thront;U.fig.position.y=U.thront?.2:1.2;U.fuss=U.fig.position.y;
  feder(R,z,{k:o.p==="reveal"&&L?40:60,d:12,w:nur?i*.08:0});
 });
 for(i in akt)if(!da[i])tilg(i);
}
function tilg(id){var R=akt[id];delete akt[id];if(!R)return;feder(R,{y:-7},{k:30,d:10});spaeter(1,function(){sc.remove(R);R.userData.f=null;R.userData.weg()})}
var takte=[];
function konf(an){
 if(!an){if(konfetti){sc.remove(konfetti);konfetti.geometry.dispose();konfetti=null}return}if(konfetti)return;
 var n=150,g=new THREE.BufferGeometry(),p=new Float32Array(n*18),c=new Float32Array(n*18),F=["#d2a857","#f1eadb","#d2a857","#b3262e","#e6cf9a","#f1eadb"],C=new THREE.Color(),T=[],i,j;
 for(i=0;i<n;i++){C.set(F[i%6]);for(j=0;j<6;j++){c[(i*6+j)*3]=C.r;c[(i*6+j)*3+1]=C.g;c[(i*6+j)*3+2]=C.b}T.push([Math.random()*24-12,Math.random()*16,Math.random()*9-4,1.6+Math.random()*2,Math.random()*6,.12+Math.random()*.1])}
 g.setAttribute("position",new THREE.BufferAttribute(p,3));g.setAttribute("color",new THREE.BufferAttribute(c,3));konfetti=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));konfetti.frustumCulled=false;
 konfetti.userData.takt=function(dt){for(var i=0;i<n;i++){var q=T[i];q[1]-=q[3]*dt;if(q[1]<-.3)q[1]=15;var a=zeit*3+q[4],s=q[5],x=q[0]+Math.sin(a*.6)*.4,u=Math.cos(a)*s,v=Math.sin(a*1.3)*s,o=i*18,y=q[1],z=q[2];[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(function(e,j){p[o+j*3]=x+e[0]*u;p[o+j*3+1]=y+e[1]*s*.7+e[0]*v*.4;p[o+j*3+2]=z+e[0]*v})}g.attributes.position.needsUpdate=true};sc.add(konfetti);
}
// ---------- Bühnenbilder ----------
function brett(s,x,y,w,h,o){o=o||{};return{key:s+w+h+(o.key||""),x:x,y:y,z:o.z||0,w:o.w||0,bau:function(){return tafel(w,h,o.f||PAPIER,o.mal||function(g,W,H){text(g,s,W*.04,H*.06,W*.92,H*.88,(o.px||.95)*PX,{d:o.d!==0,c:o.c})},{seil:o.seil})}}}
function karte(k,o,i,w,x,y,s){
 var t=thema(k),y1=TYPEN[typ(k)],st=o.v?o.v[i].map(function(id){return A.who(o,id)}).filter(Boolean):[];
 function mal(g,W,H){
  var ic=bildchen("data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 100 100" color="#5e4212">'+A.sym(k)+"</svg>"),zeichenbild,k);
  g.strokeStyle="rgba(94,66,18,.3)";g.lineWidth=1.2;g.strokeRect(17,17,W-34,H-34);if(ic)g.drawImage(ic,W/2-78,H*.15,156,156);
  text(g,t[1],30,H*.52,W-60,H*.21,54,{d:1});text(g,t[1]===y1[0]?y1[2]||y1[1]:y1[0],32,H*.735,W-64,H*.1,34,{c:"#4d5c55"});koepfe(g,K.st,Math.min(W-74,W/2+Math.min(W*.36,(K.st.length*.39+.11)*52)),H*.865,52,W-150);
 }
 var K={st:st};
 return{key:k,x:x,y:y,z:1,s:s||1,w:w,k:50,d:11,von:{y:y+10,ry:Math.PI*1.2},bau:function(){var G=tafel(4.5,5.7,PAPIER,mal,{d:.09,px:84}),h=flaeche(4.2,5.4,20);h.rotation.y=Math.PI;h.position.z=-.07;h.userData.mal(function(g,W,H){g.fillStyle=TIEF;g.fillRect(0,0,W,H);g.strokeStyle="rgba(210,168,87,.6)";g.lineWidth=1;for(var a=-8;a<9;a++){g.beginPath();g.moveTo(a*14,0);g.lineTo(a*14+H,H);g.moveTo(a*14+H,0);g.lineTo(a*14,H);g.stroke()}g.strokeRect(3,3,W-6,H-6)});G.add(h);G.userData.K=K;return G},bei:function(d){var n=st.map(function(p){return p[0]}).join();if(d.userData.n!==n){d.userData.n=n;d.userData.K.st=st;d.userData.nach()}}};
}
function kachel(o,t,x,y,w,h,i){ // Antwort: t={z:Zeichen,s:Text,u:Unterzeile,l:Köpfe,art:""|"yes"|"no"}
 return{key:t.s+t.art+w+h,x:x,y:y,z:t.art==="yes"?.22:0,rx:0,w:i*.07,k:90,d:12,von:{y:y-9,rx:-1.2},bau:function(){return tafel(w,h,t.art==="yes"?GOLD:t.art==="no"?TIEF:GRUEN,function(g,W,H){var fc=t.art==="yes"?INK:t.art==="no"?"#b9c6bd":PAPIER,uc=t.art==="yes"?"#3a2c0e":MATT;
  var q=Math.min(H*.66,64),kw=t.l&&t.l.length?Math.min(W*.42,H*.7*(1+(t.l.length-1)*.78)):0;text(g,t.z,22,(H-q)/2,q,q,q*.8,{d:1,c:t.art==="yes"?INK:GOLD});
  var X=q+36,B=W-X-kw-(kw?34:20);if(t.u&&H<84){text(g,t.s+" ("+t.u+")",X,H*.08,B,H*.84,.5*PX,{a:"left",c:fc})}else if(t.u){text(g,t.s,X,H*.06,B,H*.58,Math.min(.74*PX,Math.max(.56*PX,H*.36)),{a:"left",c:fc});text(g,t.u,X,H*.63,B,H*.3,.36*PX,{a:"left",c:uc})}else text(g,t.s,X,H*.06,B,H*.88,Math.min(.8*PX,Math.max(.62*PX,H*.4)),{a:"left",c:fc});
  if(kw)koepfe(g,t.l,W-18,H*.15,H*.7,kw)})}};
}
function rahm(x,y,w,h){ // goldener Bilderrahmen, dahinter liegt das HTML-Bild
 return{key:"r"+w+h,x:x,y:y,z:0,von:{s:1},bau:function(){var b=new Modelle.Bau(),G=0xffc83a,d=.34;b.B(0,h/2+.08,0,w+.7,.36,d,G).B(0,-h/2-.08,0,w+.7,.36,d,G).B(-w/2-.17,0,0,.36,h+.2,d,G).B(w/2+.17,0,0,.36,h+.2,d,G).B(0,0,-.1,w,h,.06,0x0a1512,{r:0});[[0,h/2+.02,w+.09,.05],[0,-h/2-.02,w+.09,.05],[-w/2-.02,0,.05,h+.09],[w/2+.02,0,.05,h+.09]].forEach(function(e){b.B(e[0],e[1],.16,e[2],e[3],.05,0x2a1d0c,{r:0})});
  var m=M.farbe(),R=Modelle.netz(Modelle.schmelz(b.g.k),m);[-w*.36,w*.36].forEach(function(q){var s=new THREE.Mesh(B.seil,B.gold);s.position.set(q,h/2+6.2,-.1);R.add(s)});R.userData={weg:function(){R.children[0].geometry.dispose();m.dispose()}};return R},bei:function(d){rahmen={o:d,w:w,h:h}}};
}
function plattenspieler(x,y){return{key:"ton",x:x,y:y,z:0,bau:function(){
 var b=new Modelle.Bau();b.B(0,0,-.3,7,6.6,.5,0x4a2e1d,{r:.08}).C(0,0,0,3,3,.12,0x121212,{rx:Math.PI/2,s:52});[2.6,2.2,1.8,1.4].forEach(function(r){b.T(0,0,.07,r,.018,0x3a3a3a,{o:0,s:44})});b.C(0,0,.04,1.05,1.05,.12,0xffc83a,{rx:Math.PI/2,s:30}).C(0,0,.1,.1,.1,.2,0x121212,{rx:Math.PI/2}).B(0,.5,.13,.9,.05,.03,0x2a1d0c,{r:0}).B(0,-.5,.13,.6,.05,.03,0x2a1d0c,{r:0});
 var G=new THREE.Group(),m=M.farbe(),dr=new THREE.Group(),b2=new Modelle.Bau(),arm=new Modelle.Bau();
 b2.B(0,0,-.3,7,6.6,.5,0x4a2e1d,{r:.08}).B(0,0,-.02,6.7,6.3,.03,0x5a3a26,{r:.02});G.add(Modelle.netz(Modelle.schmelz(b2.g.k),m));b.g.k.shift();dr.add(Modelle.netz(Modelle.schmelz(b.g.k),m));G.add(dr);
 arm.R([[3,2.7,.3],[2.7,.4,.4],[1.5,-1.1,.35]],.09,0xeef3f6).C(3,2.7,.2,.3,.34,.5,0xeef3f6,{rx:Math.PI/2}).B(1.42,-1.22,.3,.26,.46,.18,0x121212,{rz:-.75});G.add(Modelle.netz(Modelle.schmelz(arm.g.k),m));
 [-2.5,2.5].forEach(function(q){var s=new THREE.Mesh(B.seil,B.gold);s.position.set(q,9.2,-.3);G.add(s)});
 G.userData={dreh:dr,weg:function(){m.dispose()}};return G}}}
function lineal(o,x,y,w,hh){ // Zahlenstrahl mit Köpfen
 var l=A.linie(o);hh=hh||2.7;return{key:"lin"+o.k,x:x,y:y,z:.3,von:{y:y-9},bau:function(){
  var G=new THREE.Group(),b=new Modelle.Bau(),sx=function(p){return(p/100-.5)*w};b.B(0,0,0,w+.4,.1,.2,0xc9d3dc,{r:.02});for(var i=0;i<=10;i++)b.B((i/10-.5)*w,-.14,0,.035,.18,.08,0xc9d3dc,{r:0,o:.5});b.C(sx(l.soll),.3,.05,.17,.01,.44,0xffc83a,{s:4,ry:Math.PI/4}).B(sx(l.soll),0,.06,.05,.42,.24,0xffc83a,{r:0});
  var m=M.farbe(),N=Modelle.netz(Modelle.schmelz(b.g.k),m);G.add(N);var f=flaeche(w+2.4,hh,78);f.position.set(0,-.2-hh/2,.16);G.add(f);
  G.userData={nach:function(){f.userData.mal(function(g,W,H){var u=78;l.tips.forEach(function(t){var X=W/2+sx(t.x)*u,Z=H/l.n,Y=t.row*Z+4,d=Z*.55;if(t.b){g.beginPath();g.arc(X,Y+d/2,d/2+6,0,7);g.fillStyle=GOLD;g.fill()}kopf(g,t.p,X-d/2,Y,d);text(g,t.s,X-100,Y+d,200,Z-d-4,36,{c:t.b?GOLD:PAPIER,rand:1})})})},weg:function(){N.children[0].geometry.dispose();m.dispose();f.userData.weg()}};G.userData.nach();return G}};
}
function zeile(s,y,x,w){return s?{key:s,x:x||0,y:y,z:1.2,w:.25,von:{s:.01},bau:function(){return tafel(w||19,.78,TIEF,function(g,W,H){text(g,s,20,4,W-40,H-8,30,{c:"#d6ddd3"})},{d:.06,linie:0})}}:null}
function dazu(w,k,v){if(v)w[k]=v}
function szene(o){
 var hx=o.sw==="aus"?0:1.9,gw=hx?19.2:22.4,g2,W={},q=o.q,t=o.top&&o.p!=="door"?thema(o.top):null,m=null;auf=null;
 if(o.p==="door"){
  var tp=A.who(o,o.t);W.kopf=brett(tp?tp[1]+" zieht das nächste Thema":"Welches Thema soll es sein?",hx,9.95,15,1.05,{seil:1,px:.72});
  o.d.forEach(function(k,i){W["k"+k]=karte(k,o,i,.15+i*.13,hx+(i-(o.d.length-1)/2)*(o.d.length>3?4.6:5.7),6.45,.92)});
 }else if(o.p==="intro"){
  W["k"+o.top]=karte(o.top,o,0,0,hx?-4.6:-6.3,6.85,1.04);W["k"+o.top].bei=function(d){d.userData.K.st=[];if(d.userData.n!=="-"){d.userData.n="-";d.userData.nach()}};
  W.kopf=brett(TYPEN[typ(o.top)][1]+(/[.?!]$/.test(TYPEN[typ(o.top)][1])?"":"."),hx?5:4,7.6,hx?12:12.6,3.4,{seil:1,px:1.05});
 }else if(o.p==="load"){
  if(o.top==="k"&&o.f.vid==="play"){W.rahmen=riesig([20.89,11.75]);m=A.box("media vidslot",[])}
  else if(!o.fi)W.kopf=brett(o.f.meme?Meme.laden():"Gleich geht's los …",0,7.5,o.f.meme?14:9,1.5,{seil:1,px:.8});
 }else if(o.p==="write"){
  if(q.t==="y"&&!q.m){W.frage=brett(q.q,hx,8,hx?18.6:20,3.9,{seil:1,px:1.2});W.sub=brett("Füllt am Handy die Lücke. Danach stimmen alle ab: 400 Punkte pro Stimme.",hx,4.95,17,1.2,{px:.5,d:0,f:TIEF,c:"#d6ddd3",w:.15})}
  else if(q.t==="y"){g2=A.mass(q.m,o,11.7,7.6);W.rahmen=rahm(-6.35,6.4,g2[0],g2[1]);m=A.media(q.m,false,o);W.frage=brett(q.q,6.6,8.2,10.6,3.2,{seil:1,px:.95});W.sub=brett("Schreibt am Handy den besten Spruch dazu. Danach stimmen alle ab: 400 Punkte pro Stimme.",6.6,5.1,10.6,1.9,{px:.5,d:0,f:TIEF,c:"#d6ddd3",w:.15})}
  else{W.kopf=brett("Was bedeutet das?",hx,9.9,8.4,.95,{px:.6,d:0});W.wort={key:q.w,x:hx,y:7.7,bau:function(){return tafel(18.6,2.9,GOLD,function(g,X,H){text(g,q.w,30,10,X-60,H-20,150,{d:1})},{seil:1})}};
  W.sub=brett("Erfindet am Handy eine Erklärung, die alle glauben. 400 Punkte für jeden, der darauf hereinfällt, 800 fürs Erkennen der echten.",hx,4.9,17,1.75,{px:.5,d:0,w:.15})}
 }else if(o.p==="pick"){
  if(q.t==="y"&&q.m){g2=A.mass(q.m,o,11.7,7.6);W.rahmen=rahm(-6.35,6.4,g2[0],g2[1]);m=A.media(q.m,false,o);W.frage=brett("Welcher Spruch ist der beste?",6.8,9.95,11.2,1.05,{seil:1,px:.7});gitter(W,o.l.map(function(s,i){return{z:A.LET.charAt(i),s:s,art:""}}),6.8,6.3,11.2,5.9,o.l.length>6?2:1)}
  else{W.kopf=brett(q.q,hx,9.9,17,1.05,{seil:1,px:.72});gitter(W,o.l.map(function(s,i){return{z:A.LET.charAt(i),s:s,art:""}}),hx,o.l.length>8?6.5:6.7,gw,o.l.length>8?5.6:5,2)}
 }else if((o.p==="ask"&&!A.gross(o)||o.p==="reveal")&&o.fi){
  W.frage=brett(q.q,-7.2,o.p==="ask"?7.2:9.3,9.8,q.m&&o.p==="ask"?1.7:o.p==="ask"?4.6:2.5,{seil:1,px:.95,key:o.p});
  if(o.p==="ask"){if(q.m){g2=A.mass(q.m,o,9.6,6);if(q.m.k==="ton"){W.platte=plattenspieler(-7.2,5.4);W.platte.s=.88}else W.rahmen=rahm(-7.2,5.5,g2[0],g2[1]);W.frage.y=9.75;m=q.m.k==="ton"?null:A.media(q.m,false,o)}W.sub=zeile("Antwortet am Handy.",q.m?1.75:4.3,-7.2,9.4)}
  else{if(/[gvy]/.test(q.t))gitter(W,A.raster(o),-7.2,5.4,9.8,4.9,o.pl.length>5?2:1);if(q.t==="c")gitter(W,q.a.map(function(s,i){return{z:i===o.y?"✓":A.LET.charAt(i),s:s,art:i===o.y?"yes":"no",l:tipp(o,i)}}),-7.2,5.4,9.8,4.9,1);if(q.t==="o")gitter(W,folge(o),-7.2,5.4,9.8,4.9,1);if(q.t==="n"){W.wert=wert(o,-7.2,6.9,9.8);W.lin=lineal(o,-7.2,5.4,8.2,3)}dazu(W,"zus",zeile(o.i,q.t==="n"?1.55:2.45,-7.2,9.4))}
 }else if(o.p==="ask"&&A.gross(o)){W.rahmen=riesig(A.mass(q.m,o,23.4,11.75));m=A.media(q.m,false,o);
 }else if(o.p==="ask"){
  var hi=o.nt||({c:"Die Antworten stehen auf eurem Handy.",n:"Schätzt am Handy. Wer am nächsten dran ist, bekommt extra.",o:"Bringt die vier Dinge am Handy in die richtige Reihenfolge.",v:q.id?"Stimmt am Handy ab. Wer mit der Mehrheit stimmt, bekommt 600 Punkte.":"Wählt am Handy, was die meisten nehmen."}[q.t]);
  if(q.t==="g"){W.frage=brett(q.q,hx,8.7,hx?16:18,2.5,{seil:1,px:1.5});W.sub=brett(q.h,hx,5.75,hx?16:18,2.3,{px:.72,d:0,f:TIEF,c:"#d6ddd3",w:.15})}
  else if(q.m){
   W.platte=plattenspieler(hx?-3.9:-6,7.15);
   W.frage=brett(q.q,hx?6.7:7.1,8.3,10.2,3.8,{seil:1,px:1.05});W.sub=brett(hi,hx?6.7:7.1,5.2,10.2,1.6,{px:.5,d:0,f:TIEF,c:"#d6ddd3",w:.15});
  }else{W.frage=brett(q.q,hx,7.95,hx?18.8:20.5,4.3,{seil:1,px:1.25});W.sub=zeile(hi,4.95,hx,14)}
 }else if(o.p==="reveal"){
  var M2=q.m,kl=M2&&M2.k!=="ton",bx=kl?6.9:M2?hx?6.5:6.6:hx,bw=kl?11.2:M2?hx?10.8:11.6:gw;
  if(M2){if(M2.k==="ton"&&!M2.art)W.platte=plattenspieler(hx?-4.3:-6.3,7.1);else{g2=kl?A.mass(M2,o,11.7,7.3):[6.2,6.2];W.rahmen=rahm(kl||!hx?-6.35:-4.4,kl?6.6:7.1,g2[0],g2[1]);m=A.media(M2,true,o)}}
  W.frage=brett(q.q,bx,9.85,M2?bw:hx?18.6:20,1.1,{seil:1,px:.68,key:"r"});
  if(q.t==="c")gitter(W,q.a.map(function(s,i){return{z:i===o.y?"✓":A.LET.charAt(i),s:s,art:i===o.y?"yes":"no",l:tipp(o,i)}}),bx,kl?6.2:M2?6.75:6.72,bw,kl?5.3:M2?4.3:3.8,M2?1:2);
  if(/[gvy]/.test(q.t)){var ra=A.raster(o);gitter(W,ra,bx,kl?6.2:6.6,bw,kl?5.6:4.7,M2&&ra.length<7||ra.length<3?1:2)}
  if(q.t==="o")gitter(W,folge(o),bx,6.72,Math.min(bw,16),4.4,1);
  if(q.t==="x")gitter(W,o.l.map(function(x,i){return{z:x[3]?"✓":A.LET.charAt(i),s:x[0],u:x[3]?"Die echte Erklärung":x[1].length?"erfunden von "+A.names(x[1].map(function(i){return A.who(o,i)}).filter(Boolean)):"aus dem Hut gezaubert",art:x[3]?"yes":"no",l:x[2].map(function(i){return A.who(o,i)}).filter(Boolean)}}),hx,o.l.length>8?6.45:6.8,gw,o.l.length>8?5.6:4.6,2);
  if(q.t==="n"){W.wert=wert(o,bx,kl?7.95:8.1,M2?bw:13);W.lin=lineal(o,bx,kl?6.3:6.55,M2?hx&&!kl?9:9.6:hx?16.6:19,kl?3.4:0)}
  var zu=A.zusatz(o);dazu(W,"zus",zeile(zu,kl?2.45:q.t==="n"&&!M2?4.05:M2?3.65:4.1,q.t==="n"&&M2&&!kl?hx?-4.4:-6.3:kl?0:hx,q.t==="n"&&M2&&!kl?hx?7:10.6:kl||!hx?22:19));
 }else if(o.p==="fin"){
  W.kopf=brett("Der Weg zum Thron",-7.2,9.6,9.4,1.6,{seil:1,px:.9,f:GOLD});W.sub=brett("Richtige Antwort: eine Stufe höher.\nDie schnellste: zwei Stufen.\nWer zuerst oben ist, gewinnt.\nEure Punkte geben den Vorsprung.",-7.2,5.9,9.4,4.3,{px:.52,d:0,w:.12});
 }
 if(o.fi&&/fin|ask|load|reveal/.test(o.p)&&!A.gross(o))W.ziel=ziellinie(o);
 if(hx&&/door|intro|write|pick/.test(o.p)&&!W.rahmen||hx&&!o.fi&&(o.p==="ask"&&!A.gross(o)||o.p==="reveal"&&!kl||o.p==="load"&&!W.rahmen))herold(W,o,-10.7,4.35,0,1);
 if(!W.rahmen)rahmen=null;soll(W);bild3(m);
}
function ziellinie(o){return{key:"ziel",x:4.65,y:4.65,z:.4,von:{y:16},bau:function(){var b=new Modelle.Bau();b.B(0,0,-.4,13.6,.2,.5,0xffc83a,{r:.05});var m=M.farbe(),G=Modelle.netz(Modelle.schmelz(b.g.k),m),t=thronbau();setz(t,{y:.02,z:-1.2,s:.82});G.add(t);G.userData={weg:function(){m.dispose()}};return G}}}
function wert(o,x,y,w){return{key:"w"+o.v,x:x,y:y,z:.12,von:{s:.01},w:.15,k:120,d:10,bau:function(){return tafel(w,1.6,GOLD,function(g,X,H){text(g,zahl(o.v,o.q),20,4,X-40,H-8,108,{d:1})})}}}
function folge(o){var q=o.q;return o.y.map(function(y,i){return{z:String(i+1),s:q.a[y],u:o.dd?o.dd[i]:"",art:"yes",l:o.pl.filter(function(p){var r=o.res[p[0]];return r&&r.a&&r.a[i]===y})}})}
function tipp(o,i){return o.pl.filter(function(p){var r=o.res[p[0]];return r&&r.a===i})}
function gitter(W,l,x,y,w,h,sp){var n=Math.ceil(l.length/sp),lw=.18,kh=Math.min(2.15,(h-(n-1)*lw)/n),kw=(w-(sp-1)*.3)/sp;l.forEach(function(t,i){var r=Math.floor(i/sp),c=i%sp;W["a"+i]=kachel(null,t,x+(c-(sp-1)/2)*(kw+.3),y+((n-1)/2-r)*(kh+lw),kw,kh,i)})}
function riesig(g){var s=.66,r=rahm(0,5+(4.3-5)*s,g[0]*s,g[1]*s);r.z=8;return r} // näher an der Kamera, sonst verschwindet der untere Rand im Boden
// ---------- Herold Trarabert in seiner Loge, dazu die Sprechblase ----------
var redet=false;
function herold(W,o,x,y,z,s){
 W.herold={key:"herold",x:x,y:y,z:z,s:s,k:60,d:12,von:{x:x-7,y:y},bau:function(){
  var G=new THREE.Group(),f=Modelle.bauen(HEROLD);G.add(f);
  {f.position.y=-.55;var b=new Modelle.Bau();b.C(0,-.75,.1,1.5,1.32,1.5,0x3a2417,{s:32}).T(0,.02,.1,1.5,.09,0xffc83a,{rx:Math.PI/2,s:30}).T(0,-1.45,.1,1.34,.06,0xffc83a,{rx:Math.PI/2,s:30}).C(0,-1.85,.1,1.2,.15,.75,0x2a1910,{s:28});[-1,-.5,0,.5,1].forEach(function(a){b.B(Math.sin(a)*1.44,-.72,.1+Math.cos(a)*1.44,.05,1.1,.05,0xffc83a,{ry:a,r:.01})});G.add(Modelle.netz(Modelle.schmelz(b.g.k),M.farbe({glanz:.4})))}
  G.userData={fig:f,basis:f.position.y,fort:{x:x-8,y:y}};return G}};
 if(o.sa&&o.sa[1]&&o.p!=="end")W.blase={key:o.sa[1],x:x+.35,y:9.35,z:.4,w:.3,k:110,d:12,von:{s:.01},bau:function(){var G=tafel(4.4,2.3,PAPIER,function(g,X,H){text(g,o.sa[1],12,10,X-24,H-20,44,{})},{d:.06,linie:0}),dr=new THREE.Shape();dr.moveTo(-.2,0);dr.lineTo(.2,0);dr.lineTo(.02,-.34);G.add(new THREE.Mesh(new THREE.ShapeGeometry(dr),new THREE.MeshBasicMaterial({color:0xf1eadb,side:THREE.DoubleSide})));G.children[2].position.set(0,-1.14,.02);G.userData.fort={s:.001};return G}};
}
function herolden(d){var f=d.userData.fig,a=redet?Math.floor(zeit*7.5)%2:0,l=a?"j":O&&O.p==="end"?"j":"n";if(d.userData.l!==l){d.userData.l=l;f.userData.laune(l)}var h=redet?Math.abs(Math.sin(zeit*6)):0;f.position.y=d.userData.basis+h*.07;f.scale.set(1-h*.015,1+Math.sin(zeit*2)*.012+h*.02,1);f.rotation.y=.28+Math.sin(zeit*.8)*.1;f.rotation.z=redet?Math.sin(zeit*3.1)*.04:0}
// ---------- HTML-Bild in den Rahmen legen ----------
function bild3(m){if(m3.firstChild)m3.textContent="";m3.hidden=true;auf=m;if(m)m3.appendChild(m)}
function pos(x,y,z){var d=cam.position.z-z,h=2*d*Math.tan(FOV*Math.PI/360),H=cv.clientHeight,W=cv.clientWidth,k=H/h;return{x:W/2+(x-cam.position.x)*k,y:H/2-(y-cam.position.y)*k,k:k}}
function decken(){
 if(!rahmen||!auf)return;var r=rahmen,p=r.o.position,a=pos(p.x-r.w/2,p.y+r.h/2,p.z+.05),b=pos(p.x+r.w/2,p.y-r.h/2,p.z+.05),ruht=!r.o.userData.f||Math.abs(r.o.userData.f.z.y-p.y)<.004&&Math.abs(r.o.userData.f.v.y||0)<.05,s=[a.x,a.y,b.x-a.x,b.y-a.y].map(Math.round).join();
 if(m3.hidden===ruht)m3.hidden=!ruht;if(m3.lage!==s){m3.lage=s;m3.style.left=a.x+"px";m3.style.top=a.y+"px";m3.style.width=b.x-a.x+"px";m3.style.height=b.y-a.y+"px"}if(ruht)A.placeVid();
}
function knoepfe(){ // unsichtbare Knöpfe der Lobby über die Figuren legen, damit man sie mit der Fernbedienung trifft
 if(!O||O.p!=="lobby"||!hand)return;O.pl.forEach(function(p,i){var b=hand.children[i],R=akt[p[0]];if(!b||!R)return;var s=R.scale.x,a=pos(R.position.x-1*s,-.3+3.9*s,4),c=pos(R.position.x+1*s,-.25,4),k=[a.x,a.y,c.x-a.x,c.y-a.y].map(Math.round).join();if(b.lage!==k){b.lage=k;b.style.cssText="left:"+a.x+"px;top:"+a.y+"px;width:"+(c.x-a.x)+"px;height:"+(c.y-a.y)+"px"}});
}
// ---------- Kamera ----------
function kamera(){
 var W=cv.clientWidth||1,H=cv.clientHeight||1,p=O?O.p:"start",z={x:0,y:5,z:23.5};
 if(p==="lobby")z={x:0,y:4.9,z:23};if(p==="end")z={x:0,y:3.95,z:18};if(p==="start")z={x:0,y:6.8,z:25};
 z.z+=Math.max(0,(16/9)/(W/H)-1)*z.z*.95;blick=z;cam.aspect=W/H;cam.updateProjectionMatrix();
}
// ---------- Takt ----------
function takt(t){
 if(!laeuft)return;requestAnimationFrame(takt);var dt=Math.min(.05,(t-letzt)/1000||.016),echt=(t-letzt)/1000;letzt=t;zeit+=dt;tempo(echt);if(!laeuft)return;
 for(var i=wartend.length-1;i>=0;i--)if(wartend[i][0]<=zeit){var f=wartend[i][1];wartend.splice(i,1);f()}
 federn(dt);var k=1-Math.pow(.02,dt);cam.position.x+=(blick.x-cam.position.x)*k;cam.position.y+=(blick.y-cam.position.y)*k;cam.position.z+=(blick.z-cam.position.z)*k;
 for(var id in akt)leben(akt[id],dt);takte.slice().forEach(function(q){q.userData.takt(dt)});if(konfetti)konfetti.userData.takt(dt);
 if(dinge.platte)dinge.platte.userData.dreh.rotation.z-=dt*2.4;
 if(dinge.herold)herolden(dinge.herold);
 ren.render(sc,cam);decken();knoepfe();
}
function leben(R,dt){ // atmen, wippen, hüpfen, zusammenzucken
 var U=R.userData,f=U.fig,t=zeit+U.ph,h=0;if(U.hop>zeit)h=Math.abs(Math.sin((U.hop>zeit+99?zeit*3.2:(U.hop-zeit)*5)));
 var y=U.fuss==null?1.2:U.fuss,s=U.laune==="t"?.94:1;f.position.y=y+h*.42;U.gr+=(U.grz-U.gr)*Math.min(1,dt*6);f.scale.set((1+(1-s)*.6-h*.06)*U.gr,(s+Math.sin(t*2.1)*.014+h*.07)*U.gr,U.gr);f.rotation.y=Math.sin(t*.7)*.16;f.rotation.x=U.laune==="t"?.12:0;f.rotation.z=h?Math.sin(t*5)*.05:0;f.userData.zeit(t);U.badge.visible=U.badge.scale.x>.05;
}
// Zu langsam? Erst die Auflösung senken, dann auf die einfache Ansicht wechseln
function tempo(dt){
 if(window.WMM_LANGSAM||dt>1)return;mess.t+=dt;mess.n++;if(mess.t<2.5)return;var fps=mess.n/mess.t;mess.t=mess.n=0;if(zeit<3)return;
 if(fps<24&&guete>.5){guete=guete>.8?.75:.5;groesse();mess.lahm=0}else if(fps<13){if(++mess.lahm>2)aus("Der Fernseher ist für den Thronsaal in 3D zu langsam. Es geht mit dem einfachen Bild weiter.")}else mess.lahm=0;
}
function groesse(){if(!ren)return;var W=window.innerWidth,H=window.innerHeight,f=Math.min(1.25,window.devicePixelRatio||1)*guete;if(W*f>1920)f=1920/W*Math.min(1,guete*1.0);ren.setPixelRatio(f);ren.setSize(W,H,true);kamera()}
var beiAus=null;
function aus(warum){if(!laeuft)return;ende();if(beiAus)beiAus(warum)}
function ende(){
 laeuft=false;document.documentElement.classList.remove("d3");if(m3){m3.textContent="";m3.hidden=true}try{ren.dispose();if(ren.forceContextLoss)ren.forceContextLoss()}catch(e){}if(cv&&cv.parentNode)cv.parentNode.removeChild(cv);
 ren=sc=cam=cv=null;akt={};dinge={};frei=[];takte=[];wartend=[];konfetti=null;rahmen=auf=null;O=null;modus="";B=null;
}
return{
 an:function(){return laeuft},sprich:function(v){redet=v},
 ort:function(id){var R=laeuft&&akt[id];if(!R)return null;var q=pos(R.position.x,R.position.y+3.1*R.scale.x,R.position.z);return{x:q.x,y:q.y}},
 start:function(o){ // o.aus(warum) wird gerufen, wenn 3D nicht geht
  A=window.WMM;beiAus=o&&o.aus;if(laeuft)return Promise.resolve(true);if(!Modelle.kannGL())return Promise.reject(new Error("webgl"));
  return Promise.all([Modelle.laden(),document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load("600 40px 'Brygada 1918'"),document.fonts.load("600 40px Commissioner"),document.fonts.load("400 40px Anton")]),new Promise(function(r){setTimeout(r,2500)})]).catch(function(){}):0]).then(function(){
   if(laeuft)return true;
   cv=document.createElement("canvas");cv.id="welt";cv.setAttribute("aria-hidden","true");document.body.insertBefore(cv,document.body.firstChild);
   ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:"high-performance"});ren.setClearColor(0x081512);sc=new THREE.Scene();cam=new THREE.PerspectiveCamera(FOV,16/9,.5,80);cam.position.set(0,6.5,30);
   cv.addEventListener("webglcontextlost",function(e){e.preventDefault();aus("Das 3D-Bild ist ausgefallen. Es geht mit dem einfachen Bild weiter.")});
   m3=document.getElementById("m3");hand=document.getElementById("who");guete=1;mess={n:0,t:0,lahm:0};zeit=0;laeuft=true;saal();groesse();document.documentElement.classList.add("d3");letzt=performance.now();requestAnimationFrame(takt);return true;
  }).catch(function(e){if(laeuft)ende();throw e});
 },
 parade:function(){ // Startseite: ein paar Figuren vertreiben sich die Zeit
  if(!laeuft||O)return;var l=shuffle(FIGUREN.map(function(f,i){return i})).slice(0,9),q=plaetze(9,-9.6,9.6,2.2);l.forEach(function(f,i){var p=["s"+i,FIGUREN[f].n.split(" ").pop(),f,0,1,0,0,0],R=akt[p[0]]=akteur(p,q.x(i));setz(R,{y:9,s:q.s});R.children[0].visible=R.children[1].visible=false;R.userData.fuss=0;feder(R,{y:-.2,z:i%2?2.1:1.2},{w:.2+i*.1,k:60,d:11})});
  (function los(){if(!laeuft||O)return;var k=Object.keys(akt),R=akt[k[rnd(k.length)]];if(R){R.userData.laun("j");R.userData.hop=zeit+1.4;spaeter(1.6,function(){R.userData.laun("n")})}spaeter(1.1,los)})();kamera();
 },
 zeige:function(o){ // neuer Spielstand
  if(!laeuft)return;var erst=!O||modus!==o.k;if(!O)for(var i in akt)tilg(i);O=o;truppe(o);thron.visible=/door|intro|write|end/.test(o.p);
  if(o.p==="lobby"||o.p==="end"){rahmen=null;var w={};if(o.p==="end"&&o.sw!=="aus")herold(w,o,8.1,3.1,-1,.86);soll(w);bild3(null)}else if(erst||o.p==="door"||o.p==="intro")szene(o);
  konf(o.p==="end");modus=o.k;kamera();
 },
 gesichter:function(){if(!laeuft)return;for(var i in akt)if(akt[i].userData.gesicht)akt[i].userData.gesicht();neu()}, // ein Selfie ist angekommen
 leer:function(){if(!laeuft)return;for(var i in akt)tilg(i);soll({});rahmen=null;bild3(null);konf(false);O=null;modus="";spaeter(1.1,Welt.parade)},
 info:function(){return ren?{g:ren.info.memory.geometries,t:ren.info.memory.textures,d:ren.info.render.calls,n:ren.info.render.triangles,frei:frei.length}:null},stopp:function(){if(laeuft)ende()},groesse:function(){if(laeuft)groesse()}
};
})();
