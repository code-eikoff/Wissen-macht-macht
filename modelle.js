// Die 24 Figuren und der Herold als 3D-Modelle. Alles entsteht aus einfachen Körpern, jede Figur wird zu wenigen Netzen verschmolzen,
// damit auch ein Fernseher zehn Stück gleichzeitig schafft. Maß: etwa 2 breit und 2,6 hoch, Füße bei y = 0, Blick nach +z.
var Modelle=(function(){
"use strict";
var URL3="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js",SRI="sha384-CI3ELBVUz9XQO+97x6nwMDPosPR5XvsxW2ua7N1Xeygeh1IxtgqtCkGfQY9WWdHu",lade=null;
var INK=0x25061a,W=0xffffff,GOLD=0xffc83a,ROT=0xbc2a3f,HAUT=0xffd2b3,BLAU=0x25406e;
function laden(){ // three.js erst holen, wenn es gebraucht wird
 if(window.THREE)return Promise.resolve();
 if(!lade)lade=new Promise(function(ok,no){var s=document.createElement("script");s.src=URL3;s.integrity=SRI;s.crossOrigin="anonymous";s.onload=function(){window.THREE?ok():no(new Error("three"))};s.onerror=function(){lade=null;no(new Error("three"))};document.head.appendChild(s)});
 return lade;
}
// ---------- Studiolicht: warmes Hauptlicht, kühler Aufheller, Lichtkante von hinten. Gold und Silber spiegeln einen gedachten Saal ----------
var M=null;
function stoffe(){
 if(M)return M;
 var v="attribute vec3 color;attribute float aM;varying vec3 c;varying vec3 n;varying vec3 e;varying float m;void main(){c=color;m=aM;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=-p.xyz;gl_Position=projectionMatrix*p;}";
 var f="precision mediump float;varying vec3 c;varying vec3 n;varying vec3 e;varying float m;uniform float grau;uniform vec3 ton;uniform float glanz;"+
 "void main(){vec3 N=normalize(n),V=normalize(e),b=c*ton;vec3 L=vec3(-.44,.70,.56);float d=clamp((dot(N,L)+.3)/1.3,0.,1.);float h=N.y*.5+.5;"+
 "vec3 k=b*(mix(vec3(.23,.25,.27),vec3(.42,.42,.40),h)+vec3(.80,.73,.63)*d*d*(3.-2.*d)*.92+vec3(.10,.17,.16)*clamp(dot(N,vec3(.78,-.1,.6)),0.,1.));"+
 "vec3 H=normalize(V+L);float s=max(dot(N,H),0.);k+=glanz*(.10*pow(s,60.)+.06*pow(s,6.))*vec3(1.,.95,.86);"+
 "if(m>.5){vec3 R=reflect(-V,N);float q=smoothstep(-.75,.9,R.y*.8-R.x*.55),w=smoothstep(.55,.0,abs(R.x+.52))*smoothstep(-.5,.2,R.y);vec3 u=mix(b*.30,b*1.08,q)+vec3(1.,.93,.80)*(.34*w*w+.30*smoothstep(.75,.95,R.y));k=mix(k,u,.88);}"+
 "float r=pow(1.-max(dot(N,V),0.),3.2);k+=r*clamp(N.y*.6+.55+N.x*.25,0.,1.)*vec3(.62,.55,.42)*.7;"+
 "k=mix(k,vec3(dot(k,vec3(.3,.55,.15)))*.5,grau);gl_FragColor=vec4(k,1.);}";
 M={farbe:function(o){o=o||{};return new THREE.ShaderMaterial({vertexShader:v,fragmentShader:f,uniforms:{grau:{value:0},ton:{value:new THREE.Color(1,1,1)},glanz:{value:o.glanz==null?1:o.glanz}},side:o.doppelt?THREE.DoubleSide:THREE.FrontSide})}};
 return M;
}
// Metalle erkennt der Baukasten an der Farbe
var METALL={};[0xffc83a,0xdfe6ec,0xb7c3ce,0xeef3f6,0xc3ced9,0x9fb0c0,0xd99a1e,0xc9d3dc].forEach(function(h){METALL[h]=1});
// Farben der Figuren dämpfen: weniger Sättigung, etwas tiefer, Gelb und Gold Richtung Ocker
function gedeckt(C){
 var h={h:0,s:0,l:0};C.getHSL(h);if(h.s<.03)return C.setHSL(h.h,h.s,h.l>.9?.93:h.l);
 var g=h.h>.1&&h.h<.18?1:0;return C.setHSL(g?h.h-.012:h.h,Math.min(h.s*(g?.70:.58),.6),h.l>.86?h.l*.95:h.l*(g?.84:.84));
}
// ---------- Baukasten ----------
var WEG={0xff9f9f:1,0xff9f5a:1,0x6fcfff:1,0x4d7cff:1}; // Rouge und Tränen waren zu niedlich
function Bau(){this.g={k:[],n:[],j:[],t:[],x:[]};this.z="k"}
var P=Bau.prototype;
P.in=function(z){this.z=z;return this};
P.add=function(geo,x,y,z,c,o){
 o=o||{};if(WEG[c])return this;var m=new THREE.Matrix4(),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx||0,o.ry||0,o.rz||0));
 m.compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(o.sx||1,o.sy||1,o.sz||1));
 if(o.flach)geo=geo.toNonIndexed(),geo.computeVertexNormals();
 geo.applyMatrix4(m);this.g[o.g||this.z].push({g:geo,c:c,o:o.o==null?1:o.o,mos:o.mos});return this;
};
P.S=function(x,y,z,a,b,d,c,o){o=o||{};var s=o.s||(Math.max(a,b)>.45?17:Math.max(a,b)>.16?12:8);o.sx=a;o.sy=b;o.sz=d;return this.add(new THREE.SphereGeometry(1,s,Math.ceil(s*.7)),x,y,z,c,o)}; // Kugel
P.C=function(x,y,z,r1,r2,h,c,o){o=o||{};return this.add(new THREE.CylinderGeometry(r1,r2,h,o.s||(Math.max(r1,r2)>.4?20:10),1,!!o.offen),x,y,z,c,o)}; // Rolle, Kegel
P.T=function(x,y,z,R,r,c,o){o=o||{};return this.add(new THREE.TorusGeometry(R,r,6,o.s||18,o.arc||Math.PI*2),x,y,z,c,o)}; // Ring
P.B=function(x,y,z,w,h,d,c,o){ // Kasten mit runden Kanten
 o=o||{};var r=o.r==null?Math.min(w,h,d)*.18:o.r;if(r<.012)return this.add(new THREE.BoxGeometry(w,h,d),x,y,z,c,o);
 var s=eck(w-2*r,h-2*r,r*.9),g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:2});g.translate(0,0,-(d-2*r)/2);return this.add(g,x,y,z,c,o)};
function eck(w,h,r){var s=new THREE.Shape(),a=w/2,b=h/2;r=Math.min(r,a*.9,b*.9);s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);return s}
P.E=function(p,d,c,x,y,z,o){ // Umriss mit Tiefe
 var s=new THREE.Shape();p.forEach(function(q,i){i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1])});o=o||{};var r=o.r==null?.05:o.r;
 var g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:3});g.translate(0,0,-d/2);return this.add(g,x||0,y||0,z||0,c,o)};
P.R=function(p,r,c,o){o=o||{};var k=new THREE.CatmullRomCurve3(p.map(function(q){return new THREE.Vector3(q[0],q[1],q[2])}),!!o.zu);
 this.add(new THREE.TubeGeometry(k,o.n||Math.max(7,p.length*4),r,o.s||6,!!o.zu),0,0,0,c,o); // Schlauch mit runden Enden
 if(!o.zu&&!o.stumpf){var a=p[0],b=p[p.length-1];this.S(a[0],a[1],a[2],r,r,r,c,{s:7,o:o.o,g:o.g});this.S(b[0],b[1],b[2],r,r,r,c,{s:7,o:o.o,g:o.g})}return this};
P.L=function(p,c,o){o=o||{};return this.add(new THREE.LatheGeometry(p.map(function(q){return new THREE.Vector2(q[0],q[1])}),o.s||20),o.x||0,o.y||0,o.z||0,c,o)}; // Drehkörper
P.V=function(p,r,c,o){ // Schlauch mit wechselnder Dicke
 var k=new THREE.CatmullRomCurve3(p.map(function(q){return new THREE.Vector3(q[0],q[1],q[2])})),N=22,S=16,g=new THREE.TubeGeometry(k,N,1,S,false),a=g.attributes.position;
 for(var i=0;i<=N;i++){var m=k.getPointAt(i/N),t=k.getUtoTmapping(i/N)*(r.length-1),j=Math.min(r.length-2,Math.floor(t)),f=t-j;f=f*f*(3-2*f);var R=r[j]+(r[j+1]-r[j])*f;for(var q=0;q<=S;q++){var x=i*(S+1)+q;a.setXYZ(x,m.x+(a.getX(x)-m.x)*R,m.y+(a.getY(x)-m.y)*R,m.z+(a.getZ(x)-m.z)*R)}}
 return this.add(g,0,0,0,c,o)};
function bogen(x,y,z,w,h,n){var l=[];n=n||6;for(var i=0;i<=n;i++){var a=i/n*2-1;l.push([x+a*w/2,y+h*(1-a*a),z-(a*a)*.03])}return l}
// Gesicht mit drei Launen. e: Augenabstand, y/z Lage, s Größe, my/mz/mw Mund
P.G=function(e,y,z,s,my,mz,mw,o){
 o=o||{};s*=.94;var t=this,lid=t.lid;t.auge=[e,y,z,s,0,my,mz,mw]; /* für Sonnenbrille und Selfie */function A(g,x,px,py,zu,rz){ // Auge mit Lid: halb geschlossen wirkt es überlegen statt niedlich
  t.in(g).S(x,y,z,s,s*(o.hoch||1),s*.45,o.aug||0xf3ecdf);t.S(x+px,y+py,z+s*.37,s*.42,s*.46,s*.18,INK,{s:10});t.S(x+px-s*.14,y+py+s*.12,z+s*.53,s*.11,s*.11,s*.06,W,{s:7});
  if(lid)t.add(new THREE.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI*zu),x,y,z,lid,{sx:s*1.09,sy:s*(o.hoch||1)*1.1,sz:s*.62,rx:.34,rz:rz})}
 A("n",-e,s*.05,-s*.16,.44,.06);A("n",e,-s*.05,-s*.16,.44,-.06);A("t",-e,s*.42,-s*.1,.5,.2);A("t",e,s*.42,-s*.1,.5,-.2); // t: Blick zur Seite, unbeeindruckt
 if(lid){A("j",-e,0,-s*.3,.6,.1);A("j",e,0,-s*.3,.6,-.1);t.in("j");[-e,e].forEach(function(x,i){t.R(bogen(x,y+s*(i?1.35:1.1),z+s*.2,s*1.9,s*.5),s*.13,o.br||INK,{o:0})})} // j: genüsslich
 else{t.in("j");[-e,e].forEach(function(x){t.R(bogen(x,y-s*.3,z+s*.3,s*1.9,s*1),s*.2,INK,{o:0})})}
 this.in("t").R([[-e-s*1.1,y+s*.95,z+s*.1],[-e+s*.9,y+s*1.6,z+s*.15]],s*.16,o.br||INK,{o:0}).R([[e+s*1.1,y+s*.95,z+s*.1],[e-s*.9,y+s*1.6,z+s*.15]],s*.16,o.br||INK,{o:0});
 this.S(e+s*.5,y-s*1.5,z+s*.15,s*.26,s*.42,s*.2,0x6fcfff,{o:.4,s:9});
 if(!o.stumm){
  this.in("n").R(bogen(0,my,mz,mw*.8,-mw*.22),mw*.06,INK,{o:0});this.in("t").R([[-mw*.36,my-mw*.16,mz-.02],[0,my-mw*.1,mz],[mw*.36,my-mw*.02,mz-.02]],mw*.06,INK,{o:0});
  var h=[],i;for(i=0;i<=10;i++){var a=Math.PI+i/10*Math.PI;h.push([Math.cos(a)*mw*.52,Math.sin(a)*mw*.36])}
  this.in("j").E(h,.03,0x8f1433,0,my+mw*.1,mz-.01,{r:.02,o:.7}).B(0,my+mw*.05,mz+.025,mw*.8,mw*.1,.04,0xf3ecdf,{r:.015});
 }
 return this.in("k");
};
P.krone=function(x,y,z,r,c,o){ // Krone mit fünf Zacken
 o=o||{};var B=new THREE.Euler(o.rx||0,0,o.rz||0),t=this;c=c||GOLD;function w(a,b,d){var v=new THREE.Vector3(a,b,d).applyEuler(B);return[v.x+x,v.y+y,v.z+z]}
 var p=w(0,r*.3,0);this.C(p[0],p[1],p[2],r*1.04,r*.96,r*.6,c,{rx:o.rx,rz:o.rz,s:18});
 for(var i=0;i<5;i++){var a=i/5*Math.PI*2+Math.PI/2,q=w(Math.cos(a)*r*.82,r*.92,Math.sin(a)*r*.82),k=w(Math.cos(a)*r*.86,r*1.3,Math.sin(a)*r*.86);t.C(q[0],q[1],q[2],.01,r*.34,r*.8,c,{rx:o.rx,rz:o.rz,s:8});t.S(k[0],k[1],k[2],r*.15,r*.15,r*.15,i%2?0xb02a3a:0x1f6a55,{o:.6})}
 return this};
P.arme=function(c,h,o){o=o||{};var y=o.y||.95,b=o.b||.75,l=o.l||[[-b,y,0],[-b-.3,y-.18,.18],[-b-.2,y-.42,.42]],r=o.re||[[b,y,0],[b+.3,y-.18,.18],[b+.2,y-.42,.42]],d=o.d||.11;this.R(l,d,c,{n:9}).R(r,d,c,{n:9});var a=l[l.length-1],e=r[r.length-1];return this.S(a[0],a[1],a[2],d*1.5,d*1.5,d*1.5,h).S(e[0],e[1],e[2],d*1.5,d*1.5,d*1.5,h)};
P.mantel=function(c){this.L([[.02,.0],[1.02,.0],[.98,.12],[.72,.6],[.5,.78],[.02,.8]],c);this.T(0,.74,0,.52,.15,W,{rx:Math.PI/2,s:20});for(var i=0;i<7;i++){var a=i/7*Math.PI*2+.3;this.S(Math.cos(a)*.62,.76,Math.sin(a)*.62,.04,.07,.04,INK,{o:0,s:6})}return this}; // Hermelin
P.anzug=function(c,k){return this.L([[.02,0],[.86,0],[.84,.25],[.7,.62],[.42,.86],[.02,.9]],c).S(0,.72,.42,.2,.24,.16,k||W,{o:.6})};
P.fliege=function(y,z,c){return this.C(-.15,y,z,.03,.14,.26,c,{rz:-Math.PI/2,s:8}).C(.15,y,z,.03,.14,.26,c,{rz:Math.PI/2,s:8}).S(0,y,z+.04,.07,.07,.07,c)};
P.brille=function(e,y,z,r,c){return this.T(-e,y,z,r,.035,c,{o:.5}).T(e,y,z,r,.035,c,{o:.5}).R([[-e+r,y,z],[e-r,y,z]],.03,c,{o:.5,n:3})};
var PI=Math.PI;
// ---------- Die Figuren, Reihenfolge wie in figuren.js ----------
var LIDER=[0xb4bec8,HAUT,0xf2bd8a,0xe8bd38,0xe88fae,0x55a63a,0,0xd3dae3,0,0xc91f40,0x38a877,0xe8b07c,0xab7f45,0xc3cde6,HAUT,0xccd6ec,0xa8607f,0xe2b428,0xa85a47,0xe06d4f,0x6f778c,0xb5abe6,0xe4b824,0,0xe9b893]; // Farbe der Augenlider
var F=[
function(b){ // Dosenkönig Detlef
 b.C(0,1,0,.74,.74,1.7,0xdfe6ec).T(0,1.84,0,.72,.06,0xb7c3ce,{rx:PI/2}).T(0,.16,0,.72,.06,0xb7c3ce,{rx:PI/2}).C(0,.78,0,.76,.76,.74,ROT,{o:.5}).B(0,.62,.77,.3,.3,.05,GOLD,{rz:PI/4,r:.02,o:.5});
 b.krone(0,1.86,0,.56,0xeef3f6).arme(0xc9d3dc,0xdfe6ec,{b:.7,y:1.05}).G(.25,1.42,.7,.17,1.1,.77,.34)},
function(b){ // Oma Orkan
 b.anzug(0x6d3f9e,0xffd9ec).S(0,1.42,0,.56,.58,.54,HAUT).S(0,1.62,-.16,.68,.58,.6,0xe9e4f2).S(0,2.18,-.05,.34,.3,.34,0xe9e4f2).T(0,2.2,0,.24,.06,0xcfc6e0,{rx:PI/2,o:.5}).T(0,2.36,0,.13,.05,0xcfc6e0,{rx:PI/2,o:.5});
 b.R([[-.6,2.5,.05],[.45,2.02,.05]],.035,GOLD).R([[.6,2.5,.05],[-.45,2.02,.05]],.035,GOLD).S(-.6,2.5,.05,.08,.08,.08,ROT).S(.6,2.5,.05,.08,.08,.08,ROT);
 b.S(-.36,1.25,.42,.1,.08,.05,0xff9f9f,{o:0}).S(.36,1.25,.42,.1,.08,.05,0xff9f9f,{o:0}).G(.21,1.44,.5,.13,1.17,.52,.26).brille(.21,1.44,.6,.18,ROT);
 b.arme(0x6d3f9e,HAUT,{b:.62,y:.72}).S(.86,.42,.55,.26,.26,.26,ROT).T(.86,.42,.55,.26,.03,0xff7f96,{rx:.6,o:.4}).T(.86,.42,.55,.26,.03,0xff7f96,{ry:1.2,o:.4})},
function(b){ // Baron Brezel
 b.anzug(BLAU).fliege(.92,.48,ROT).S(0,1.4,0,.52,.56,.5,0xffcf9e).G(.2,1.5,.46,.13,1.2,.5,.2,{stumm:1});
 b.T(.2,1.5,.58,.18,.03,GOLD,{o:.5}).R([[.38,1.48,.56],[.5,1.2,.48],[.46,.95,.46]],.018,GOLD,{o:.3});
 b.R([[0,1.2,.6],[-.3,1.36,.58],[-.6,1.2,.5],[-.52,.98,.52],[-.2,1.02,.62],[0,1.2,.66],[.2,1.02,.62],[.52,.98,.52],[.6,1.2,.5],[.3,1.36,.58]],.095,0xb9682a,{zu:1,n:44});
 [[-.5,1.28],[-.3,1.03],[.3,1.03],[.5,1.28],[-.25,1.36],[.25,1.36]].forEach(function(q){b.S(q[0],q[1],.66,.035,.035,.03,W,{o:0,s:6})});
 b.C(0,1.86,0,.74,.74,.08,BLAU).C(0,2.24,0,.5,.46,.72,BLAU).C(0,2,0,.485,.475,.16,ROT,{o:.4}).arme(BLAU,W,{b:.64,y:.72})},
function(b){ // Käsekaiserin Karla
 b.mantel(ROT).E([[-.95,0],[.85,0],[.85,1.28],[.3,1.42],[-.95,.5]],.75,0xffd84d,.02,.78,0,{r:.07}).E([[-.86,.42],[.78,.98],[.78,1.2],[.3,1.32]],.1,0xffe98a,.02,.8,.4,{r:.01,o:0});
 [[.62,1.02,.12],[-.7,.98,.1],[.45,1.98,.09],[-.05,1.72,.08]].forEach(function(q){b.S(q[0],q[1],.46,q[2],q[2]*.8,.04,0xe0a21a,{o:.3})});
 b.S(.9,1.5,0,.05,.14,.14,0xe0a21a,{o:.3}).krone(.42,2.2,0,.3,0xff8a1f,{rz:-.16}).G(.22,1.42,.46,.14,1.08,.47,.26)},
function(b){ // Professor Pudding
 b.C(0,.05,0,1.05,.9,.1,0xeef3f6).L([[.02,.1],[.86,.1],[.84,.3],[.7,.95],[.58,1.42],[.5,1.52],[.02,1.55]],0xe39ab2).L([[.02,1.36],[.6,1.36],[.62,1.44],[.56,1.58],[.4,1.66],[.02,1.66]],0x8a4b1e);
 for(var i=0;i<9;i++){var a=i/9*PI*2+.2;b.S(Math.cos(a)*.6,1.34-(i*7%3)*.07,Math.sin(a)*.6,.12,.17+(i*7%3)*.05,.1,0x8a4b1e,{o:.5,s:9})}
 b.G(.23,1.02,.68,.14,.62,.78,.3).brille(.23,1.02,.79,.2,INK).C(0,1.74,0,.36,.36,.26,BLAU).B(0,1.92,0,1.15,.07,1.15,0x35568f,{ry:PI/4}).R([[0,1.96,0],[.5,1.96,.3],[.56,1.62,.36]],.025,GOLD,{o:.4}).S(.56,1.56,.36,.07,.1,.07,GOLD)},
function(b){ // Gurkengraf Gernot
 b.L([[.02,.0],[.95,.0],[.86,.2],[.62,1.05],[.5,1.12]],0x57268a,{z:-.12}).L([[.02,.02],[.5,.02],[.55,.4],[.55,1.6],[.46,1.95],[.28,2.12],[.02,2.18]],0x6cc04a,{z:.12});
 [[.42,1.75],[-.45,1.2],[.4,.75],[-.36,.55],[-.4,1.72],[.1,.4]].forEach(function(q){b.S(q[0],q[1],.12+Math.sqrt(Math.max(0,.3-q[0]*q[0])),.06,.06,.05,0x3f8a28,{o:0,s:7})});
 b.E([[0,0],[.42,-.18],[.5,.3]],.04,GOLD,.2,1.02,.4,{ry:-.5}).E([[0,0],[-.42,-.18],[-.5,.3]],.04,GOLD,-.2,1.02,.4,{ry:.5});
 b.G(.2,1.62,.6,.14,1.2,.66,.2,{stumm:1}).R([[0,1.33,.7],[-.2,1.38,.68],[-.36,1.28,.58],[-.42,1.42,.52]],.05,INK,{o:0}).R([[0,1.33,.7],[.2,1.38,.68],[.36,1.28,.58],[.42,1.42,.52]],.05,INK,{o:0}).in("j").S(0,1.17,.66,.12,.1,.05,0x8f1433,{o:.4}).in("k").krone(0,2.1,.1,.32)},
function(b){ // Disco-Diva Diana
 b.anzug(0x9a3565,GOLD).S(0,1.62,0,.78,.78,.78,0x9fe8f2,{flach:1,mos:[0x9fe8f2,0xffffff,0x6fd3e4,0xff9fd0,0xc9f6ff,0x58bcd6],s:15});
 b.in("n");gl(b,1.68);b.R(bogen(0,1.24,.76,.3,-.08),.03,INK,{o:0}).in("t");gl(b,1.68);b.R(bogen(0,1.18,.76,.28,.08),.03,INK,{o:0}).S(.36,1.36,.72,.05,.09,.04,0x4d7cff,{o:.4});
 b.in("j");gl(b,2);b.R(bogen(-.28,1.62,.76,.26,.13),.035,INK,{o:0}).R(bogen(.28,1.62,.76,.26,.13),.035,INK,{o:0}).S(0,1.28,.74,.17,.14,.06,0x8f1433,{o:.6}).in("k").arme(0x9a3565,0x9fe8f2,{b:.62,y:.72,re:[[.62,.72,0],[.98,1.02,.1],[1.06,1.5,.15]]});
 function gl(b,y){b.B(-.29,y,.74,.5,.34,.1,ROT,{rz:.14}).B(.29,y,.74,.5,.34,.1,ROT,{rz:-.14}).B(-.36,y+.05,.8,.16,.07,.02,0xff9fb0,{o:0,rz:.5}).B(.22,y+.05,.8,.16,.07,.02,0xff9fb0,{o:0,rz:.5})}},
function(b){ // Königin Kreisch, die Möwe
 b.mantel(0x2f55a8).L([[.02,.7],[.5,.72],[.58,1.1],[.52,1.75],[.34,2.02],[.02,2.08]],W).S(-.58,1.05,-.05,.14,.42,.34,0xb9c6d4,{rz:-.18}).S(.58,1.05,-.05,.14,.42,.34,0xb9c6d4,{rz:.18});
 ["n","t"].forEach(function(m){b.in(m).C(0,1.4,.78,.01,.16,.66,0xffb21f,{rx:PI/2+.12,s:10}).S(0,1.36,1.06,.05,.05,.08,ROT,{o:.3})});
 b.in("j").C(0,1.5,.76,.01,.15,.64,0xffb21f,{rx:PI/2-.35,s:10}).C(0,1.27,.72,.01,.13,.55,0xffb21f,{rx:PI/2+.45,s:10}).in("k").B(.12,1.36,.95,.07,.55,.07,0xffd84d,{rz:1.1,o:.6}).krone(0,2,0,.34).G(.24,1.68,.46,.13,1,.4,.1,{stumm:1})},
function(b){ // Regent R-0-LF
 b.B(0,.42,0,1.35,.8,.9,0x5f6a9c,{r:.14}).B(0,.42,.45,.6,.34,.08,BLAU,{o:.5}).S(-.14,.42,.51,.06,.06,.04,ROT,{o:0}).S(.14,.42,.51,.06,.06,.04,0x8fe07a,{o:0}).C(0,.92,0,.2,.2,.2,0x9aa6cf).B(0,1.5,0,1.45,1.05,.95,0x9aa6cf,{r:.18}).B(0,1.5,.46,1.12,.74,.08,0x17243f,{o:.5});
 b.C(-.82,1.5,0,.14,.14,.2,GOLD,{rz:PI/2}).C(.82,1.5,0,.14,.14,.2,GOLD,{rz:PI/2}).krone(0,2,0,.42).arme(0x5f6a9c,0x9aa6cf,{b:.72,y:.6});
 b.in("n").B(-.24,1.58,.53,.16,.24,.05,0x8ff5ff,{o:0}).B(.24,1.58,.53,.16,.24,.05,0x8ff5ff,{o:0}).B(0,1.28,.53,.32,.06,.04,0x8ff5ff,{o:0,r:.01});
 b.in("j").R([[-.36,1.5,.54],[-.24,1.68,.54],[-.12,1.5,.54]],.04,0x8ff5ff,{o:0}).R([[.36,1.5,.54],[.24,1.68,.54],[.12,1.5,.54]],.04,0x8ff5ff,{o:0}).R(bogen(0,1.36,.54,.4,-.14),.04,0x8ff5ff,{o:0});
 b.in("t");[-.24,.24].forEach(function(x){b.R([[x-.1,1.5,.54],[x+.1,1.7,.54]],.035,0x8ff5ff,{o:0,n:3}).R([[x+.1,1.5,.54],[x-.1,1.7,.54]],.035,0x8ff5ff,{o:0,n:3})});b.R(bogen(0,1.24,.54,.36,.1),.035,0x8ff5ff,{o:0}).in("k")},
function(b){ // Prinz Pommes
 b.E([[-.62,0],[.62,0],[.86,1.3],[.5,1.16],[0,1.1],[-.5,1.16],[-.86,1.3]],.72,ROT,0,.04,0,{r:.06});[-.42,.42].forEach(function(x){b.B(x,.55,.43,.14,1,.03,0xff9a9a,{rz:-x*.32,o:0,r:.01})});
 [[-.55,1.55,.1,.22],[-.3,1.75,-.1,.08],[-.05,1.62,.12,-.04],[.2,1.8,-.08,.02],[.42,1.6,.1,-.16],[.62,1.5,-.05,-.28],[-.18,1.5,.2,.12],[.1,1.42,.22,-.1],[-.42,1.45,-.2,.1],[.35,1.4,-.2,-.1]].forEach(function(q,i){b.B(q[0],q[1],q[2],.2,1.15,.2,i%3?0xffd84d:0xffe98a,{rz:q[3],r:.03})});
 b.G(.26,.86,.44,.16,.46,.46,.36).fliege(.14,.5,GOLD)},
function(b){ // Kaktus-Zarin Katinka
 b.C(0,.28,0,.72,.54,.56,0xff8a1f).C(0,.6,0,.8,.8,.18,GOLD);[0,1,2,3,4].forEach(function(i){var a=i*.62+.33;b.S(Math.cos(a)*.8,.6,Math.sin(a)*.8,.06,.06,.05,i%2?ROT:0x2f55a8,{o:.3})});
 b.L([[.02,.6],[.44,.62],[.52,1],[.52,1.7],[.4,2.05],[.2,2.2],[.02,2.22]],0x46c78f).R([[-.45,1.1,0],[-.82,1.12,0],[-.88,1.5,0]],.16,0x46c78f).R([[.45,1.3,0],[.8,1.32,0],[.86,1.75,0]],.15,0x46c78f);
 [[-.5,1.75,.1],[.5,1,.1],[.42,.85,.3],[-.46,.88,.25],[-1.03,1.4,0],[1,1.6,0],[0,.8,.52],[.36,1.98,.2],[-.34,2,.2]].forEach(function(q){b.C(q[0]*1.06,q[1],q[2]+.04,.005,.025,.16,W,{o:.3,s:5,rz:-q[0]*1.6,rx:q[2]*2})});
 b.S(0,2.26,.05,.2,.16,.2,0x9a3565).S(0,2.38,.1,.07,.06,.07,GOLD,{o:.4}).S(-.3,2.14,.05,.14,.12,.14,0xff9fc6).S(.3,2.14,.05,.14,.12,.14,0xff9fc6).G(.2,1.62,.49,.14,1.26,.52,.28)},
function(b){ // Schneckenfürst Schorsch
 b.S(-.05,.2,0,1,.2,.46,0xffcf9e).S(.3,.95,-.1,.78,.78,.5,0xd9713c).R(sp(.3,.95,.4,.62,2.1),.055,0x8f3f18,{o:.3,n:40}).krone(.42,1.68,-.1,.3,GOLD,{rz:-.2}).L([[.02,0],[.34,.05],[.34,.7],[.3,1.02],[.02,1.12]],0xffcf9e,{x:-.55,z:.2});
 b.R([[-.7,1.05,.25],[-.78,1.5,.3]],.06,0xffcf9e).R([[-.4,1.05,.25],[-.3,1.5,.3]],.06,0xffcf9e).fliege(.42,.56,0x2f55a8);b.off=[-.54,0,.2];gx(b,.25,1.62,.24,.17,.8,.36,.32);
 b.S(-.78,.68,.5,.07,.05,.04,0xff9f9f,{o:0}).S(-.32,.68,.5,.07,.05,.04,0xff9f9f,{o:0});
 function sp(x,y,z,r,n){var l=[];for(var i=0;i<=26;i++){var a=i/26*n*PI*2,q=r*(1-i/28);l.push([x+Math.cos(a)*q,y+Math.sin(a)*q,z-q*q*.35+.06])}return l}},
function(b){ // Kartoffelkönig Knut
 b.S(0,.98,0,.84,.98,.68,0xc99a5b).S(.36,1.35,.02,.5,.46,.5,0xc99a5b,{o:.9}).S(-.4,.6,.02,.5,.46,.5,0xc99a5b,{o:.9});
 [[-.55,1.4,.4],[.62,.75,.36],[.1,.35,.5],[-.7,.75,.36],[.62,1.6,.32],[-.2,1.72,.38]].forEach(function(q){b.S(q[0],q[1],q[2],.07,.05,.05,0x8d6330,{o:0,s:7})});
 b.R([[-.6,1.75,0],[-.72,2.02,0],[-.6,2.12,.05]],.05,0x7ccf5b).R([[.86,1.4,0],[1.02,1.5,0]],.05,0x7ccf5b).krone(0,1.86,0,.4,0xdfe6ec).G(.24,1.22,.62,.15,.84,.68,.34);
 b.in("x");[[-.95,1.7],[-1.12,1.45],[-.98,1.2],[1.02,1.95],[1.18,1.72],[1.05,.6],[-1.05,.45],[1.2,.85]].forEach(function(q,i){b.B(q[0],q[1],.15,.17,.17,.17,[0xc99a5b,0xe8c38a,0x8d6330,GOLD][i%4],{r:0,o:.7})});b.in("k")},
function(b){ // Lord Ladekreis
 b.anzug(0x2b3a67).fliege(.92,.48,0x4fb0bd).C(0,1.55,0,.62,.62,.34,0xf1f5ff,{rx:PI/2}).T(0,1.55,.17,.6,.05,0x8aa0d8,{o:.6}).arme(0x2b3a67,W,{b:.64,y:.72}).G(.2,1.62,.2,.13,1.32,.22,.28,{hoch:.8});
 b.in("x");for(var i=0;i<10;i++){var a=i/10*PI*2,q=.07+i*.0095;b.S(Math.cos(a)*.88,1.55+Math.sin(a)*.88,0,q,q,q,[0x3a4d80,0x41598f,0x48659f,0x4f73ae,0x5682bd,0x5c92cb,0x5fa5d6,0x5fb9df,0x5dcbe4,0x9ff2ff][i],{o:.7})}b.in("k")},
function(b){ // Captcha-Comtesse Cora
 b.L([[.02,0],[1.02,0],[1,.12],[.62,.62],[.34,.9],[.02,.92]],0x1f8076).T(0,.1,0,.98,.07,W,{rx:PI/2}).S(0,1.34,0,.48,.52,.46,HAUT).S(0,1.95,-.1,.52,.56,.44,0xdcd3f2).S(0,2.35,-.1,.36,.3,.34,0xdcd3f2);
 [-.46,.46].forEach(function(x){b.C(x,1.62,.02,.14,.14,.3,0xc7bbe8,{rx:PI/2}).C(x*1.12,1.36,.02,.13,.13,.28,0xc7bbe8,{rx:PI/2}).C(x*1.14,1.12,.02,.11,.11,.26,0xc7bbe8,{rx:PI/2})});
 b.S(.2,1.17,.4,.025,.025,.02,INK,{o:0,s:6}).G(.18,1.4,.4,.12,1.12,.44,.22).krone(0,2.52,-.1,.2).B(.78,.98,.5,.62,.62,.09,W,{rz:-.1}).B(.78,.98,.56,.4,.4,.03,0xe6ebf5,{rz:-.1,o:.5}).R([[.64,1,.62],[.75,.87,.62],[.98,1.2,.62]],.05,0x2fae5b,{o:.4}).arme(0x1f8076,HAUT,{b:.42,y:.82,re:[[.42,.82,.1],[.66,.64,.4],[.74,.66,.48]]})},
function(b){ // Pop-up-Prinz Paul
 [[-.42,1.72,-.4,0xffe08a,GOLD],[.46,1.86,-.28,0xc9f3dd,0x46c78f],[0,1.28,0,0xf4f7ff,0x2f55a8]].forEach(function(q,i){b.B(q[0],q[1],q[2],1.45,1.12,.22,q[3],{r:.06}).B(q[0],q[1]+.45,q[2]+.08,1.45,.24,.12,q[4],{r:.04,o:.6}).B(q[0]+.56,q[1]+.45,q[2]+.16,.16,.16,.04,ROT,{o:.4});if(i<2)b.B(q[0]*1.6,q[1]+.1,q[2]+.12,.4,.08,.03,INK,{o:0,r:.01})});
 b.C(0,.36,0,.3,.52,.72,0x2f55a8).R([[-.05,1.73,.2],[.05,1.73,.2]],.02,W,{o:0,n:2}).krone(-.05,2.36,0,.26).arme(0x2f55a8,W,{b:.32,y:.6,re:[[.32,.6,0],[.7,.72,.2],[.95,1.02,.3]]}).G(.24,1.34,.13,.15,1,.14,.34)},
function(b){ // Selfie-Sissi
 b.L([[.02,0],[1,0],[.96,.14],[.5,.72],[.32,.92],[.02,.94]],0xb9667f).S(0,1.4,-.12,.66,.72,.5,0x6a3d22).S(-.52,.95,-.15,.24,.5,.24,0x6a3d22).S(.52,.95,-.15,.24,.5,.24,0x6a3d22).S(0,1.38,.08,.47,.52,.44,HAUT).S(0,1.84,.12,.5,.2,.4,0x6a3d22);
 [[-.5,1.7],[.5,1.68],[-.56,1.25],[.6,1.2],[-.55,.8],[.55,.78],[-.25,2],[.28,1.99]].forEach(function(q){b.S(q[0],q[1],.26,.06,.06,.04,W,{o:.3,s:6})});
 b.G(.18,1.44,.48,.13,1.1,.5,.24,{stumm:1}).in("n").S(0,1.13,.52,.12,.055,.06,0xb0283d,{o:.5}).S(0,1.19,.52,.1,.045,.06,0xb0283d,{o:.5}).in("t").S(0,1.15,.52,.07,.09,.05,0xb0283d,{o:.5}).in("j").S(0,1.14,.5,.17,.1,.05,W,{o:.7}).in("k").krone(0,2.02,.06,.26);
 b.R([[.4,.8,.1],[.72,.86,.3],[.95,1.1,.5]],.09,HAUT).R([[.95,1.1,.5],[1.18,1.95,.62]],.03,INK).B(1.2,2.12,.62,.34,.56,.07,0x17243f,{rz:-.1,ry:-.5}).B(1.18,2.12,.67,.26,.44,.02,0x8ff5ff,{rz:-.1,ry:-.5,o:0}).R([[-.4,.8,.1],[-.62,.6,.3],[-.42,.42,.45]],.09,HAUT)},
function(b){ // Bananenbaronin Berta
 var p=[[.42,.08,0],[.02,.42,.06],[-.18,1,.1],[-.1,1.62,.06],[.28,2.15,0]],r=[.24,.44,.52,.46,.24];
 var i;b.V(p,r,0xffdc3f);
 b.C(.44,2.36,0,.08,.13,.3,0x7a4a1c,{rz:-.5}).S(.48,.06,0,.12,.1,.12,0x7a4a1c).S(-.52,1.25,.28,.05,.16,.05,0xc9962a,{o:0}).S(.3,1.05,.36,.05,.12,.05,0xc9962a,{o:0});
 b.off=[-.12,0,.1];gx(b,.2,1.42,.46,.14,1.05,.5,.3);b.off=null;b.T(.08,1.42,.68,.19,.03,GOLD,{o:.5}).krone(.2,2.16,.12,.24,ROT,{rz:-.3});
 b.B(.98,1.1,.1,.3,2.15,.08,0xf4d9a4);for(i=0;i<10;i++)b.B(.9,.2+i*.2,.15,i%5?.1:.16,.03,.02,INK,{o:0,r:0});b.R([[.25,1.05,.4],[.62,1.02,.42],[.84,1.12,.2]],.09,0xffdc3f)},
function(b){ // Leberwurst Lore
 b.L([[.02,.24],[.3,.26],[.58,.45],[.66,.8],[.66,1.5],[.56,1.88],[.3,2.08],[.02,2.1]],0xc4735f).S(-.3,1.5,.48,.12,.4,.06,0xe09a85,{o:0}).T(0,.24,0,.17,.05,W,{rx:PI/2}).T(0,2.12,0,.17,.05,W,{rx:PI/2}).C(0,.1,0,.1,.3,.22,0xe09a85).C(0,2.26,0,.3,.1,.22,0xe09a85).krone(0,2.34,0,.24);
 b.G(.23,1.5,.6,.15,1.1,.66,.26,{stumm:1}).in("n").R(bogen(0,1.1,.68,.26,.07),.03,INK,{o:0}).R([[-.42,1.66,.62],[-.12,1.6,.7]],.035,INK,{o:0}).R([[.42,1.66,.62],[.12,1.6,.7]],.035,INK,{o:0}).in("t").R(bogen(0,1.02,.68,.3,.13),.03,INK,{o:0}).S(-.33,1.24,.66,.045,.08,.04,0x6fcfff,{o:.4}).in("j").S(0,1.12,.64,.15,.12,.05,0x8f1433,{o:.5}).in("k");
 b.R([[-.62,1,.1],[-.7,.72,.5],[-.1,.74,.8],[.34,.86,.72]],.11,0xb05f4d).R([[.62,1,.1],[.7,.66,.5],[.1,.66,.84],[-.34,.84,.8]],.11,0xb05f4d)},
function(b){ // Sir Lachsalot
 b.S(0,1.05,0,.66,1.02,.5,0xff8a6b).S(0,.9,.2,.46,.78,.36,0xffe3d3,{o:.3}).E([[0,.1],[.55,-.12],[.42,.3],[.14,.42],[-.14,.42],[-.42,.3],[-.55,-.12]],.12,0xf26d4e,0,.02,0).E([[0,0],[.5,-.2],[.42,.26]],.1,0xf26d4e,.6,.95,0).E([[0,0],[-.5,-.2],[-.42,.26]],.1,0xf26d4e,-.6,.95,0);
 [[-.5,.8],[.5,.75],[-.45,1.2],[.48,1.15]].forEach(function(q){b.S(q[0],q[1],.34,.05,.05,.03,0xc94a30,{o:0,s:6})});
 b.S(0,1.72,-.02,.6,.52,.54,0xc3ced9).B(0,1.62,.5,1.0,.1,.1,0x9fb0c0,{o:.6}).C(0,2.2,0,.03,.06,.2,0x9fb0c0).S(.1,2.42,-.1,.13,.26,.2,ROT,{rz:-.5}).S(-.08,2.46,-.16,.12,.24,.2,0xff5f7d,{rz:.3});
 b.G(.24,1.36,.44,.15,.98,.54,.42).R([[.7,.9,.2],[.98,.8,.4]],.07,0xf26d4e).B(1.02,1.3,.42,.1,1.05,.05,0xdfe6ec,{r:.02}).B(1.02,.82,.42,.36,.08,.1,GOLD).C(1.02,.68,.42,.05,.05,.22,0x7a4a1c)},
function(b){ // Kater Karton
 b.B(0,.5,0,1.6,.98,1.15,0xd3a062,{r:.04}).B(0,.86,.585,.3,.5,.03,0xefd3a4,{o:0,r:.01}).B(-.98,1.02,0,.5,.05,1.1,0xc18e50,{rz:.5,r:.015}).B(.98,1.02,0,.5,.05,1.1,0xc18e50,{rz:-.5,r:.015}).B(0,.93,.78,1.5,.05,.42,0xc18e50,{rx:.5,r:.015});
 b.S(0,1.48,.05,.62,.54,.5,0x8b93a7).E([[-.2,0],[.2,0],[-.06,.42]],.12,0x8b93a7,-.38,1.86,0).E([[-.2,0],[.2,0],[.06,.42]],.12,0x8b93a7,.38,1.86,0).E([[-.1,0],[.1,0],[-.03,.22]],.02,0xff9fb0,-.38,1.9,.12,{o:0,r:.01}).E([[-.1,0],[.1,0],[.03,.22]],.02,0xff9fb0,.38,1.9,.12,{o:0,r:.01});
 b.S(0,1.28,.44,.26,.17,.16,W,{o:.4}).S(0,1.38,.6,.06,.045,.04,0xff7f96,{o:.4});[-1,1].forEach(function(s){[0,1,2].forEach(function(i){b.R([[s*.24,1.3-i*.05,.52],[s*.72,1.38-i*.12,.46]],.013,INK,{o:0,n:3})});b.S(s*.4,1.02,.66,.17,.13,.2,W)});
 [-.16,0,.16].forEach(function(x){b.B(x,1.94,.2,.07,.22,.1,0x5d6478,{rx:-.6,o:0,r:.02})});b.krone(0,1.95,-.05,.24,0xefd3a4).G(.26,1.56,.46,.15,1.2,.6,.18)},
function(b){ // Fürst Fehler 404
 b.L([[.62,.12],[.74,.3],[.7,.9],[.66,1.6],[.5,2],[.26,2.18],[.02,2.22]],0xd9d2ff);for(var i=0;i<9;i++){var a=i/9*PI*2;b.S(Math.cos(a)*.6,.2,Math.sin(a)*.6,.24,.24,.24,0xd9d2ff,{s:10})}
 b.B(-.74,1.72,.1,.5,.13,.3,0x4fb0bd,{r:.01}).B(.78,1.2,.1,.55,.11,.3,0x9a3565,{r:.01}).B(-.7,.7,.12,.36,.09,.3,GOLD,{r:.01}).krone(.12,2.12,0,.32,GOLD,{rz:-.32}).G(.25,1.58,.6,.17,1.14,.68,.3);
 [-.34,.34].forEach(function(x){b.B(x-.09,.76,.72,.06,.2,.05,INK,{o:0,r:0}).B(x+.06,.66,.72,.06,.4,.05,INK,{o:0,r:0}).B(x-.01,.66,.72,.24,.06,.05,INK,{o:0,r:0})});b.T(0,.67,.74,.13,.035,INK,{o:0,sy:1.35});
 b.R([[.6,.3,-.1],[1,.12,.1],[1.18,.4,.2]],.045,INK).B(1.2,.56,.22,.22,.2,.16,0x4fb0bd).B(1.15,.72,.22,.04,.14,.04,GOLD,{r:0}).B(1.25,.72,.22,.04,.14,.04,GOLD,{r:0})},
function(b){ // Quietsche-Herzogin Enta
 b.T(0,.16,0,.86,.16,0x4b87ad,{rx:PI/2}).S(0,.62,-.05,.84,.52,.76,0xffd93b).C(0,.92,-.86,.02,.26,.5,0xffd93b,{rx:-.9}).S(0,1.5,.12,.6,.6,.56,0xffd93b).S(-.8,.72,-.02,.16,.3,.42,0xf5bf1f,{rz:-.4}).S(.8,.72,-.02,.16,.3,.42,0xf5bf1f,{rz:.4});
 for(var i=0;i<9;i++){var a=i/8*PI;b.S(Math.cos(a)*.46,1.02-Math.sin(a)*.08,.12+Math.sin(a)*.44,.075,.075,.075,W,{o:.6})}
 ["n","t"].forEach(function(m){b.in(m).S(0,1.36,.7,.3,.09,.24,0xff8a1f).S(0,1.3,.68,.24,.07,.2,0xe8701a,{o:.7})});b.in("j").S(0,1.44,.7,.3,.08,.24,0xff8a1f,{rx:-.3}).S(0,1.24,.66,.25,.07,.22,0xe8701a,{rx:.35}).S(0,1.34,.6,.18,.1,.08,0x8f1433,{o:0}).in("k").krone(0,2.02,.08,.34).G(.26,1.66,.58,.14,1.3,.6,.1,{stumm:1}).S(-.45,1.45,.5,.09,.07,.05,0xff9f5a,{o:0}).S(.45,1.45,.5,.09,.07,.05,0xff9f5a,{o:0})},
function(b){ // Faultier-Fürst Fauli
 b.L([[.02,0],[.84,0],[.86,.3],[.72,.78],[.44,1],[.02,1.04]],0x5b8fd6).E([[-.2,0],[.2,0],[.07,.7],[-.07,.7]],.06,W,0,.12,.72,{rx:-.3,o:.5}).S(0,1.5,0,.62,.55,.52,0x9a7a5c).S(0,1.44,.2,.48,.4,.38,0xf0dcc0,{o:.6}).S(-.23,1.5,.5,.17,.12,.09,0x5f4632,{rz:.35,o:0}).S(.23,1.5,.5,.17,.12,.09,0x5f4632,{rz:-.35,o:0}).S(0,1.38,.6,.09,.065,.05,INK,{o:0});
 b.in("n");[-.22,.22].forEach(function(x){b.S(x,1.5,.57,.085,.05,.05,W,{o:.3}).S(x,1.485,.62,.04,.03,.02,INK,{o:0,s:7})});b.R(bogen(0,1.24,.58,.34,-.06),.025,INK,{o:0}).in("j");[-.22,.22].forEach(function(x){b.R(bogen(x,1.48,.6,.18,.09),.025,W,{o:0})});b.S(0,1.23,.56,.16,.09,.05,0x8f1433,{o:.5}).in("t");[-.22,.22].forEach(function(x){b.R(bogen(x,1.52,.6,.18,-.06),.025,W,{o:0})});b.R(bogen(0,1.18,.58,.26,.07),.025,INK,{o:0}).S(.34,1.36,.56,.04,.08,.04,0x6fcfff,{o:.4}).in("k");
 b.S(0,1.98,-.05,.34,.14,.3,0x7d6148).krone(.1,2,0,.28,GOLD,{rz:-.25}).R([[-.66,.8,0],[-1.02,1.3,.1],[-.92,1.95,.15]],.15,0x9a7a5c).R([[-.98,1.9,.3],[-.95,2.12,.32]],.03,W).R([[-.86,1.9,.3],[-.83,2.12,.32]],.03,W).R([[.66,.8,0],[.95,.5,.3],[.74,.4,.62]],.15,0x9a7a5c).C(.62,.56,.74,.17,.15,.3,ROT).T(.62,.56,.93,.09,.03,ROT,{ry:PI/2,o:.6}).C(.62,.7,.74,.14,.14,.03,0x5f3a1c,{o:0})},
function(b){ // Herold Trarabert, der Spielleiter
 b.L([[.02,0],[.88,0],[.86,.3],[.72,.68],[.46,.9],[.02,.94]],0x6a3fd0).E([[-.13,0],[.13,0],[.09,.72],[-.09,.72]],.05,GOLD,0,.1,.78,{rx:-.3,o:.5});[.26,.46,.64].forEach(function(y){b.S(0,y,.86-y*.36,.05,.05,.04,ROT,{o:.4})});
 for(var i=0;i<12;i++){var a=i/12*PI*2;b.S(Math.cos(a)*.44,.97,Math.sin(a)*.4,.17,.13,.17,W,{s:10,o:.8})}
 b.S(0,1.52,.02,.54,.55,.5,HAUT).S(0,1.5,.55,.12,.11,.12,0xff9f7a,{o:.5}).S(-.52,1.5,0,.09,.13,.08,HAUT).S(.52,1.5,0,.09,.13,.08,HAUT);
 [-1,1].forEach(function(s){b.V([[s*.02,1.36,.56],[s*.24,1.3,.56],[s*.44,1.36,.46],[s*.52,1.52,.42]],[.075,.095,.06,.025],0x7a4a1c)});
 b.C(0,1.93,-.02,.56,.55,.14,GOLD,{s:22}).S(0,2.05,-.04,.7,.22,.66,ROT).S(.34,2.12,.36,.1,.1,.08,GOLD).V([[.36,2.12,.3],[.66,2.5,.1],[.55,2.84,-.1],[.22,2.92,-.2]],[.05,.15,.13,.03],W);
 b.R([[-.74,.72,0],[-1,.5,.2],[-.8,.3,.5]],.12,0x6a3fd0).S(-.76,.3,.56,.17,.17,.17,W).R([[.74,.72,0],[1.04,.8,.2],[1.02,1.1,.42]],.12,0x6a3fd0).S(1.02,1.14,.46,.17,.17,.17,W);
 b.C(1.04,1.62,.48,.045,.045,1.1,GOLD,{rz:-.08}).C(1.09,2.26,.48,.28,.05,.36,GOLD,{rz:-.08,s:16}).B(1.27,1.66,.46,.4,.52,.04,ROT,{r:.01}).S(1.27,1.68,.5,.1,.1,.03,GOLD,{o:.4});
 b.G(.2,1.68,.44,.135,1.2,.5,.34,{br:0x7a4a1c})}
];
// Gesicht seitlich versetzt
function gx(b,e,y,z,s,my,mz,mw){var d=b.off,n={};["n","j","t"].forEach(function(k){n[k]=b.g[k].length});b.G(e,y,z,s,my,mz,mw);b.auge=[e,y+d[1],z+d[2],b.auge[3],d[0],my+d[1],mz+d[2],mw];["n","j","t"].forEach(function(k){b.g[k].slice(n[k]).forEach(function(p){p.g.translate(d[0],d[1],d[2])})})}
// ---------- Verschmelzen ----------
var cache={};
function schmelz(l,fig){ // viele Körper zu einem Netz mit Farbe und Metall-Kennung. fig: gedeckte Farben für Figuren
 if(!l.length)return null;var nv=0,ni=0;l.forEach(function(p){nv+=p.g.attributes.position.count;ni+=p.g.index?p.g.index.count:p.g.attributes.position.count});
 var pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Float32Array(nv*3),am=new Float32Array(nv),idx=nv>65535?new Uint32Array(ni):new Uint16Array(ni),v=0,k=0,C=new THREE.Color();
 l.forEach(function(p){
  var a=p.g.attributes.position,n=p.g.attributes.normal,i;C.setHex(p.c);if(fig&&!METALL[p.c])gedeckt(C);if(METALL[p.c]&&p.c===GOLD)C.setHex(0xd2a857);
  for(i=0;i<a.count;i++){
   var o=(v+i)*3;
   if(p.mos&&i%6===0)gedeckt(C.setHex(p.mos[(i*7/6+Math.floor(i/90)*3)%p.mos.length|0])); // Spiegelkacheln
   pos[o]=a.getX(i);pos[o+1]=a.getY(i);pos[o+2]=a.getZ(i);nor[o]=n.getX(i);nor[o+1]=n.getY(i);nor[o+2]=n.getZ(i);col[o]=C.r;col[o+1]=C.g;col[o+2]=C.b;am[v+i]=METALL[p.c]||p.mos?1:0;
  }
  if(p.g.index)for(i=0;i<p.g.index.count;i++)idx[k++]=p.g.index.getX(i)+v;else for(i=0;i<a.count;i++)idx[k++]=v+i;
  v+=a.count;p.g.dispose();
 });
 var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setAttribute("normal",new THREE.BufferAttribute(nor,3));g.setAttribute("color",new THREE.BufferAttribute(col,3));g.setAttribute("aM",new THREE.BufferAttribute(am,1));g.setIndex(new THREE.BufferAttribute(idx,1));g.computeBoundingSphere();return g;
}
function netz(geo,mat){var G=new THREE.Group();G.add(new THREE.Mesh(geo,mat));return G}
var AUGE={},LAGE={};
// Wo das Gesicht einer Figur sitzt: Mitte und halbe Höhe, das Selfie ist ein Oval im Verhältnis 4 zu 5
function gesicht(i){
 var a=AUGE[i]||{6:[.29,1.66,.6,.17,0,1.22,.74,.3],8:[.24,1.58,.4,.13,0,1.3,.5,.36],23:[.22,1.5,.46,.12,0,1.22,.56,.3]}[i];if(!a)return null;var e=a[0],y=a[1],s=a[3],my=a[5]==null?y-s*2:a[5],mw=a[7]||e*1.6,hr=Math.max((y-my)/2+s*1.75,(e+s*1.25)/.8,mw*.62/.8,.4)*1.1;return{x:a[4]||0,y:(y+my)/2+s*.12,z:Math.max(a[2],a[6]||0)+s*.5,h:hr};
}
function maske(i,cv){ // gewölbtes Netz mit dem Selfie
 var L=gesicht(i);if(!L)return null;var f=196/180,h=L.h*2*f,w=L.h*1.6*(160/144),g=new THREE.PlaneGeometry(w,h,12,14),p=g.attributes.position,k=.26/L.h;for(var j=0;j<p.count;j++){var x=p.getX(j),y=p.getY(j);p.setZ(j,-(x*x*1.25+y*y*.7)*k)}
 var t=new THREE.CanvasTexture(cv);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;var m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.05,side:THREE.DoubleSide}));m.material.onBeforeCompile=function(sh){sh.vertexShader=sh.vertexShader.replace("#include <project_vertex>","#include <project_vertex>\nvec4 vorn=projectionMatrix*(mvPosition+vec4(0.,0.,.9,0.));gl_Position.z=vorn.z/vorn.w*gl_Position.w;")}; /* liegt in der Tiefe vor Bart, Brille und Schnabel */m.position.set(L.x,L.y,L.z+.1);m.userData.weg=function(){t.dispose();g.dispose();m.material.dispose()};return m;
}
function bauen(i){ // fertige Figur: laune("n"|"j"|"t"), grau(0..1), zeit(t) für kleine Eigenbewegungen
 var c=cache[i];if(!c){var b=new Bau();b.lid=LIDER[i];F[i](b);c=cache[i]={};for(var k in b.g)c[k]=schmelz(b.g[k],1);AUGE[i]=b.auge}
 var G=new THREE.Group(),m=stoffe().farbe(),T={};["k","n","j","t","x"].forEach(function(k){if(c[k]){T[k]=netz(c[k],m);G.add(T[k])}});
 if(T.x&&FIGUREN[i]&&FIGUREN[i].id==="lade"){T.x.position.y=1.55;T.x.children.forEach(function(q){q.position.y=-1.55})}
 G.userData={auge:AUGE[i],laune:function(l){["n","j","t"].forEach(function(k){if(T[k])T[k].visible=k===l})},grau:function(v){m.uniforms.grau.value=v},
  zeit:function(t){if(!T.x)return;if(FIGUREN[i]&&FIGUREN[i].id==="lade")T.x.rotation.z=-Math.floor(t*10)/10*PI*2*.9;else T.x.children.forEach(function(q){q.position.y=Math.sin(t*2.2)*.06})},weg:function(){m.dispose()}};
 G.userData.laune("n");return G;
}
// ---------- Bilder der Figuren für Handys und Listen: einmal gerendert, dann wie ein Foto benutzt ----------
var foto={},R=null,scn,cam,FN={n:0,j:1,t:2};
function kannGL(){try{var c=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(c.getContext("webgl")||c.getContext("experimental-webgl")))}catch(e){return false}}
function apparat(cv,px){var a={alpha:true,antialias:true,preserveDrawingBuffer:!cv};if(cv)a.canvas=cv;var r=new THREE.WebGLRenderer(a);r.setPixelRatio(1);r.setSize(px,px,!cv);r.setClearColor(0,0);return r}
function kamera(){var c=new THREE.PerspectiveCamera(24,1,.1,50);c.position.set(0,1.75,7.35);c.lookAt(0,1.3,0);return c}
function knips(i,l){var k=i+l;if(foto[k])return foto[k];
 if(!R){R=apparat(null,232);scn=new THREE.Scene();cam=kamera()}
 var f=bauen(i);f.userData.laune(l);f.rotation.y=-.22;scn.add(f);R.render(scn,cam);if(!LAGE[i]){var ge=gesicht(i);if(ge){f.updateMatrixWorld(true);var pu=function(y){return new THREE.Vector3(ge.x,y,ge.z+.05).applyMatrix4(f.matrixWorld).project(cam)},pm=pu(ge.y),po=pu(ge.y+ge.h),pn=pu(ge.y-ge.h);LAGE[i]={x:(pm.x+1)/2,y:(1-pm.y)/2,h:(po.y-pn.y)/2}}}foto[k]=R.domElement.toDataURL("image/png");scn.remove(f);f.userData.weg();return foto[k]}
// Alle Fotos nacheinander machen, ohne die Seite anzuhalten. fertig() wird nach jedem Schwung gerufen
function fotos(schritt){
 if(!kannGL())return Promise.reject(new Error("webgl"));
 return laden().then(function(){return new Promise(function(ok){var l=[],i;["n","j","t"].forEach(function(m){for(i=0;i<F.length;i++)l.push([i,m])});
  (function los(){var t=Date.now();while(l.length&&Date.now()-t<24){var q=l.shift();knips(q[0],q[1])}if(schritt)schritt(l.length);if(l.length)setTimeout(los,8);else{R.dispose();if(R.forceContextLoss)R.forceContextLoss();R=null;cache={};ok()}})()})});
}
// ---------- Eine einzelne Figur live drehen (Figurenwahl am Handy) ----------
function schau(){
 var cv=document.createElement("canvas"),r=null,s,k,f=null,wer=-1,l="n",t0=0,lauf=false;cv.className="schau";cv.setAttribute("aria-hidden","true");
 function bild(t){if(!document.body.contains(cv)||!cv.offsetParent){lauf=false;return}requestAnimationFrame(bild);if(!f)return;var z=(t-t0)/1000,h=Math.max(0,1-z*1.6);f.rotation.y=Math.sin(z*.9)*.55+h*h*7;var q=l==="j"?Math.abs(Math.sin(z*5))*.16:0;f.position.y=q;f.scale.set(1-q*.2,1+Math.sin(z*2.4)*.012+q*.3,1);f.userData.zeit(z);r.render(s,k)}
 var ma=null,mg=null;
 return{canvas:cv,zeige:function(i,laune,ges){
  if(!kannGL())return false;
  laden().then(function(){if(!r){r=apparat(cv,320);s=new THREE.Scene();k=kamera()}if(wer!==i){if(f){s.remove(f);f.userData.weg()}f=bauen(i);s.add(f);wer=i;t0=performance.now()}if(ma&&(ma.parent!==f||mg!==ges)){if(ma.parent)ma.parent.remove(ma);ma.userData.weg();ma=null}if(ges&&!ma){ma=maske(i,ges);if(ma)f.add(ma)}mg=ges;l=laune||"n";f.userData.laune(l);if(!lauf){lauf=true;requestAnimationFrame(bild)}}).catch(function(){cv.style.display="none"});return true}};
}
return{maske:maske,lage:function(i){return LAGE[i]},schau:schau,laden:laden,kannGL:kannGL,bauen:bauen,fotos:fotos,foto:function(i,l){return foto[i+(l||"n")]||""},Bau:Bau,schmelz:schmelz,netz:netz,stoffe:function(){return stoffe()},eck:function(w,h,r){return eck(w,h,r)},apparat:apparat,kamera:kamera,anzahl:F.length};
})();
