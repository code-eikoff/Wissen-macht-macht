// Woher die Fragen kommen: baut aus den Datendateien fertige Fragen. Jede Fassung liefert ein Versprechen (Promise).
// Frage: t = Art (c Auswahl, n Zahl, o Reihenfolge, x Wortschwindel), q = Text, a = Antworten, y = Lösung, m = Bild/Ton/Video, i = Zusatz
function rnd(n){return Math.floor(Math.random()*n)}
function pick(a){return a[rnd(a.length)]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x}return a}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function plain(s){s=String(s).toLowerCase();if(s.normalize)s=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");return s.replace(/ß/g,"ss").replace(/[^a-z0-9]/g,"")}
function dots(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,".")}
// Zahl lesbar machen. Jahre ohne Punkt, Aufrufe in Millionen. NB ist ein Leerzeichen, an dem nie umgebrochen wird
var NB="\u00a0";
function zahl(v,q){
 if(q.log){if(v<1e6)return dots(v)+(q.u?NB+q.u:"");var g=v>=9.95e8,x=Math.round(v/(g?1e8:1e5))/10;return String(x).replace(".",",")+(g?NB+"Mrd.":NB+"Mio.")+(q.u?NB+q.u:"")}
 var s=q.u||v>=2100||v<1000?(v%1?String(v).replace(".",","):dots(v)):String(v);return s+(q.u?NB+String(q.u).replace(/ /g,NB):"");
}
function ohneEinheit(v,q){var s=zahl(v,q);return q.u?s.slice(0,-String(q.u).length-1):s}
var TYPEN={w:["Wissen","Vier Antworten, eine stimmt"],b:["Bilderrätsel","Schaut genau hin"],m:["Musik","Hört hin und erkennt den Song"],k:["Klickschätzer","Wie viele Aufrufe hat das Video?","YouTube"],x:["Wortschwindel","Erfindet Erklärungen und führt die anderen aufs Glatteis","Fremdwörter"],s:["Schätzen","Wer am nächsten dran ist, bekommt extra","Zahlen"],r:["Reihenfolge","Vier Dinge, richtig sortiert","Sortieren"],g:["Minispiele","Alle spielen gleichzeitig am Handy"],p:["Partyrunde","Jetzt geht es um euch"]};
// Themen: Schlüssel, Name, kurzer Hinweis
var THEMEN=[["w:n","Natur & Tiere"],["w:g","Geschichte"],["w:e","Erdkunde"],["w:f","Film & Serie"],["w:k","Essen & Trinken"],["w:s","Sport"],["w:w","Wissenschaft & Technik"],["w:l","Sprache & Bücher"],["w:m","Musikwissen"],["w:b","Körper & Medizin"],["w:u","Unnützes Wissen"],["w:z","Bar & Genuss"],["w:o","Politik & Geld"],["w:t","Kunst & Kultur"],["w:r","Redensarten"],["w:p","Games & Internet"],["w:a","Fremdwörter"],["w:h","Länder & Hauptstädte"],["w:c","Auto & Verkehr"],["w:d","Deutschland"],["w:i","Marken & Werbung"],["w:j","Feste & Bräuche"],["w:v","Krimi & Verbrechen"],["w:x","Weltall"],["w:y","Mythen & Sagen"],["w:q","Rekorde"],
["b:k","Wer hat's gemalt?"],["b:o","Orte auf Bildern"],["b:t","Tiere in alten Zeichnungen"],["b:d","Dinge vom Dachboden"],["b:g","Was passiert hier?"],["b:p","Wer ist das?"],["b:z","Ganz nah dran"],["b:e","Emoji-Rätsel"],["b:f","Flaggen"],["b:u","Länderumrisse"],
["m:a","Wer singt das?"],["m:t","Wie heißt der Song?"],["m:j","Aus welchem Jahr?"],["k","Klickschätzer"],["x","Wortschwindel"],["s","Schätzfragen"],["r","Reihenfolge"],
["p:w","Wer von euch?"],["p:e","Entweder oder"],["p:m","Meme-Schmiede"],["w:Z","Morbides Wissen"],["p:l","Böser Lückentext"],["p:s","Wer von euch? Rabenschwarz"]].concat(Object.keys(SPIELE).map(function(k){return["g:"+k,SPIELE[k].n]}));
function thema(k){return THEMEN.filter(function(t){return t[0]===k})[0]||THEMEN[0]}
function typ(k){return k.charAt(0)}
function dunkel(k){return k==="w:Z"||k==="p:l"||k==="p:s"} // nur im Modus Rabenschwarz
var Quellen=(function(){
// Aus einer Liste ziehen. id: Schlüssel der Aufgabe, mo: ihr Motiv, name und gr: Gruppen, die sich abwechseln sollen.
// Erst kommt, was noch nie da war (Aufgabe und Motiv), danach immer das, was am längsten her ist.
function take(l,id,mo,name,gr){
 if(!l.length)return null;var G=Gedaechtnis,R=function(x){return"M"+mo(x)},f=l.filter(function(x){return!G.wann(id(x))&&!(mo&&G.wann(R(x)))}),x;
 if(!f.length){
  if(mo){ // alle Motive waren schon dran: die ältesten nehmen, davon möglichst ein ungesehenes Bild
   var z={},A=[];l.forEach(function(y){var k=R(y);if(z[k]==null){z[k]=G.wann(k);A.push(k)}});A=shuffle(A).sort(function(a,b){return z[a]-z[b]});A=A.slice(0,Math.ceil(A.length/6));f=l.filter(function(y){return A.indexOf(R(y))>=0});var u=f.filter(function(y){return!G.wann(id(y))});if(u.length)f=u;
  }else f=shuffle(l).sort(function(a,b){return G.wann(id(a))-G.wann(id(b))}).slice(0,Math.ceil(l.length/6));
 }
 if(gr)f=reihum(f,name,gr);
 if(mo){var W={};f.forEach(function(y){(W[R(y)]=W[R(y)]||[]).push(y)});f=W[pick(Object.keys(W))]} // jedes Motiv hat dieselbe Chance, egal wie viele Bilder es davon gibt
 x=pick(f);G.merke(mo?[id(x),R(x)]:[id(x)]);return x;
}
// Der Abend: gespielte Themen (t), angebotene Karten (g) und Lösungen (a). Nach sechs Stunden Pause beginnt ein neuer
var H=store("wmm_heute");
function heute(){if(!H||!H.t||Date.now()-H.at>216e5)H={t:[],g:[],a:[]};H.at=Date.now();return H}
function merke(k,l,n){var h=heute();h[k]=h[k].concat(l).slice(-n);store("wmm_heute",h)}
// Für eine gute Mischung: aus jeder Gruppe (Epoche, Maler, Erdteil, Jahrzehnt) kommt zuerst dran, was am längsten nicht dran war
var mix=store("wmm_mix");if(!mix||!mix.l)mix={n:0,l:{}};
function reihum(l,name,key){
 var v=[],h={};l.forEach(function(x){var k=String(key(x));if(!h[k]){h[k]=1;v.push(k)}});
 v=shuffle(v).sort(function(a,b){return(mix.l[name+a]||0)-(mix.l[name+b]||0)});
 var k=v[rnd(Math.ceil(v.length/3))];mix.l[name+k]=++mix.n;store("wmm_mix",mix);
 return l.filter(function(x){return String(key(x))===k});
}
function erdteil(y){return{oz:"as",na:"am",sa:"am"}[y.r]||y.r} // kleine Erdteile zusammenlegen
function hard(l,df){var f=l.filter(function(x){return df==="leicht"?x.d<3:df==="schwer"?x.d>1:true});if(df==="leicht"){var e=f.filter(function(x){return x.d<2});if(e.length&&Math.random()<.55)f=e}return f.length?f:l}
function quiz(q,a,w,o){o=o||{};var l=shuffle([a].concat(w.slice(0,3)));o.t="c";o.q=q;o.a=l;o.y=l.indexOf(a);return o}
// ---------- Wissen ----------
function wissen(c,S){var x=take(hard(FRAGEN.filter(function(f){return f.c===c}),S.df),function(f){return f.q+f.a[0]});return quiz(x.q,x.a[0],x.a.slice(1),{i:x.i})}
var DICT=null;
function dict(){if(!DICT)DICT=WOERTER.split("\n").map(function(l){var p=l.split("|"),e=p[2]||"";return{w:p[0],a:p[1],t:e.charAt(0),d:e.indexOf("!")>=0?1:2}}).filter(function(x){return x.w&&x.a&&x.w.charAt(0)!=="#"});return DICT}
function up(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function fremd(S){
 var D=dict().filter(function(x){return x.a.length<85&&x.w.length<22}),x=take(S.df==="leicht"?D.filter(function(y){return y.d<2}):S.df==="schwer"?D.filter(function(y){return y.d>1}):D,function(y){return"w"+y.w});
 var w=shuffle(D.filter(function(y){return y.t===x.t&&y.w!==x.w&&Math.abs(y.a.length-x.a.length)<30&&y.w.slice(0,4)!==x.w.slice(0,4)})).slice(0,3).map(function(y){return up(y.a)});
 return quiz("Was bedeutet „"+x.w+"“?",up(x.a),w);
}
function land(k){return LAENDER.filter(function(l){return l.k===k})[0]}
var TWIN=["td ro","id mc","id pl","mc pl","nl lu","ie ci","si sk","si ru","sk ru","au nz","ml gn","sn ml","no is","co ec","ec ve","co ve","hn sv","hn ni","sv ni","qa bh","in ne","it ie","it mx","hr py","hr nl","py nl","rs sk","rs si"];
function near(x,l,n){ // ähnliche Länder: gleicher Erdteil zuerst, keine zum Verwechseln gleichen Flaggen
 var ok=l.filter(function(y){return y!==x&&TWIN.indexOf(x.k+" "+y.k)<0&&TWIN.indexOf(y.k+" "+x.k)<0}),a=shuffle(ok.filter(function(y){return y.r===x.r&&Math.abs(y.d-x.d)<2})),b=shuffle(ok.filter(function(y){return a.indexOf(y)<0&&y.d<3}));
 return a.concat(b).slice(0,n);
}
function haupt(S){
 var r=Math.random(),l=hard(LAENDER,S.df),x;
 if(r<.2){
  x=take(l.filter(function(y){return y.g.length>1&&y.d<3}),function(y){return"g"+y.k});
  var g=x.g.map(land).filter(Boolean),n=g.filter(function(y){return y.d<3});if(n.length)g=n;var a=pick(g),w=shuffle(LAENDER.filter(function(y){return y.r===x.r&&y!==x&&x.g.indexOf(y.k)<0&&y.d<3})).slice(0,3);
  if(w.length===3)return quiz("Welches Land grenzt an "+art(x)+"?",a.n,w.map(function(y){return y.n}));
 }
 x=take(l.filter(function(y){return y.h}),function(y){return"h"+y.k},null,"h",erdteil);var o=near(x,LAENDER.filter(function(y){return y.h}),3);
 return r>.65?quiz("Zu welchem Land gehört die Hauptstadt "+x.h+"?",x.n,o.map(function(y){return y.n})):quiz("Hauptstadt gesucht: "+x.n,x.h,o.map(function(y){return y.h}));
}
function art(x){return({ch:"die Schweiz",tr:"die Türkei",ua:"die Ukraine",sk:"die Slowakei",mn:"die Mongolei",us:"die USA",nl:"die Niederlande",ae:"die Vereinigten Arabischen Emirate",cf:"die Zentralafrikanische Republik",cd:"die DR Kongo",cg:"die Republik Kongo",ci:"die Elfenbeinküste",lb:"den Libanon",sd:"den Sudan",ss:"den Südsudan",td:"den Tschad",ne:"den Niger",iq:"den Irak",ir:"den Iran",xk:"den Kosovo",va:"den Vatikan",do:"die Dominikanische Republik"})[x.k]||x.n}
// ---------- Bilder ----------
var ARTQ={o:"Welcher Ort ist hier zu sehen?",d:"Was ist das?",g:"Was ist hier zu sehen?",p:"Wer ist das?",z:"Was ist das, ganz nah dran?"};
// Feinauswahl aus den Einstellungen. Gibt sie zu wenig her, zählt wieder alles
function fein(l,w,f){var r=w?l.filter(function(x){return w.indexOf(f(x))>=0}):l;return r.length>3?r:l}
var ERDE={eu:"e",as:"s",af:"f",na:"a",sa:"a",oz:"o"};
function teil(b){ // zu welchem Thema der Feinauswahl gehört ein Bild?
 var c=b.c.charAt(0),g=b.g||"",a=b.a;
 if(c==="k")return b.c.charAt(1);
 if(c==="g")return g?/[AN]/.test(g)?"B":g:/Daniel|David|Paradies|Abendmahl|Saba/.test(a)?"B":/heilige/.test(a)?"H":/Laokoon|Phaeton/.test(a)?"M":"L";
 if(c==="o")return g==="n"||/fälle|Tal\b|Vesuv|küste|Canyon|Yellowstone|fall\b|Alpen|Gletscher/i.test(a)?"n":"b";
 if(c==="t")return b.k==="v"?"v":b.k==="s"||g==="z"?"s":g?"k":"s";
 return g;
}
function bild(c,S){
 if(c==="f"){var f=take(hard(fein(LAENDER,S.bl,function(y){return ERDE[y.r]}),S.df),function(y){return"f"+y.k},null,"f",erdteil);return quiz("Zu welchem Land gehört diese Flagge?",f.n,near(f,LAENDER,3).map(function(y){return y.n}),{m:{k:"flag",u:"https://cdn.jsdelivr.net/npm/flag-icons@7.10.0/flags/4x3/"+f.k+".svg"}})}
 if(c==="u"){var U=LAENDER.filter(function(y){return y.u}),u=take(hard(fein(U,S.bl,function(y){return ERDE[y.r]}),S.df),function(y){return"u"+y.k},null,"u",erdteil);return umriss(u).then(function(d){return quiz("Welches Land hat diesen Umriss?",u.n,near(u,U,3).map(function(y){return y.n}),{m:{k:"form",u:d}})})}
 if(c==="e"){
  var e=take(fein(EMOJI,S.be,function(y){return y.s}),function(y){return"e"+y.e},null,"e",function(y){return y.s});
  return quiz(EMOJIQ[e.s],e.a,shuffle(EMOJI.filter(function(y){return y.s===e.s&&y!==e})).map(function(y){return y.a}),{m:{k:"emo",u:e.e}});
 }
 var nah=c==="z",B=bilder().filter(function(b){return nah?b.c==="d":b.c.charAt(0)===c}); // „Ganz nah dran“ nimmt die Dinge vom Dachboden
 var x=take(fein(B,{k:S.bk,g:S.bg,o:S.bo,t:S.bt,p:S.bp}[c],teil),function(b){return b.u.slice(0,13)},motiv,"b"+c,/[kop]/.test(c)?function(b){return b.c+(b.g||"")}:null),w=x.w,q=ARTQ[c];
 if(c==="k")q="Wer hat das gemalt oder gezeichnet?";
 if(c==="t")q=x.k==="v"?"Welcher Vogel ist das?":"Welches Tier ist das?";
 if(w.length<3){var n={},W=B.filter(function(b){return b.c===x.c&&(b.g||"")===(x.g||"")}),N=function(L){return shuffle(L).map(function(b){return b.a}).filter(function(a){var p=a.toLowerCase(),r=x.a.toLowerCase();return p.indexOf(r)<0&&r.indexOf(p)<0&&!n[a]&&(n[a]=1)})};w=w.concat(N(W));if(w.length<3)w=w.concat(N(B))}
 return quiz(q,x.a,shuffle(w),{m:{k:"img",z:nah?2:S.zoom&&/[td]/.test(c)?1:0,u:"https://api.nga.gov/iiif/"+x.u+"/full/!1200,1200/0/default.jpg",c:x.i,r:rand(x),f:nah?[38+rnd(24),38+rnd(24)]:[25+rnd(50),25+rnd(45)]}});
}
// Bilder mit derselben Geschichte zählen als ein Motiv, auch wenn die Antwort etwas anders heißt
var MOTIVE=[[/drache/i,"drache"],[/martin.*mantel/i,"martin"],[/laokoon/i,"laokoon"],[/phaeton/i,"phaeton"],[/karten(spiel|haus)/i,"karten"],[/l(ö|oe)wenjagd|mit dem löwen|einen löwen/i,"loewe"]];
function motiv(b){var c=b.c.charAt(0);if(c==="g")for(var i=0;i<MOTIVE.length;i++)if(MOTIVE[i][0].test(b.a))return MOTIVE[i][1];return c+plain(b.a)}
// Zuschnitt (schnitt.js): welcher Rand wird abgeschnitten, damit keine Schrift die Lösung verrät?
var RAND=null;
function rand(b){if(!RAND){RAND={};Object.keys(SCHNITT).forEach(function(k){SCHNITT[k][1].split(" ").forEach(function(u){RAND[u]=SCHNITT[k][0]})});EXAKT.split(";").forEach(function(z){var y=z.split(":"),r=y[0].split(",").map(Number);y[1].split(" ").forEach(function(u){RAND[u]=r})})}return RAND[b.u.slice(0,8)]||0}
// Handverlesene Bilder (bilder.js) und der große Katalog (bilder2.js bis bilder5.js) in einer Liste
var ALLE=null;
function bilder(){
 if(ALLE)return ALLE;ALLE=BILDER.slice();
 MEHR.forEach(function(z){var p=z.split("|"),c=p[0].charAt(0),g=p[0].slice(1);p[3].split("~").forEach(function(b){ALLE.push({c:c==="k"?p[0]:c,g:c==="k"?"":g,a:p[1],w:p[2]?p[2].split(";"):[],k:c==="t"&&/^[wrexsmbgoh]$/.test(g)?"v":"",u:b.slice(0,36),i:b.slice(37)||(c==="d"?"Index of American Design, um 1935 bis 1942":"")})})});
 ALLE=ALLE.filter(function(b){return(" "+RAUS+" ").indexOf(" "+b.c.charAt(0)+b.u.slice(0,8)+" ")<0});return ALLE;
}
// Umrisse: Landkarte von Natural Earth (gemeinfrei) aus dem Paket world-atlas, wird erst bei Bedarf geladen und hier in SVG-Pfade verwandelt
var atlas=null,AURL=window.WMM_ATLAS||"https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json";
var INSELN=/^(id|ph|jp|nz|my|gb|dk|gr|ca|cl|fj|bs)$/; // Inselstaaten: auch kleine Teile zeigen
function karte(){
 if(!atlas)atlas=fetch(AURL).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(t){
  var s=t.transform.scale,o=t.transform.translate,A=t.arcs.map(function(a){var x=0,y=0;return a.map(function(p){x+=p[0];y+=p[1];return[x*s[0]+o[0],y*s[1]+o[1]]})}),R={};
  t.objects.countries.geometries.forEach(function(g){if(!g.id||!g.arcs)return;var n=("00"+g.id).slice(-3),N=(g.type==="Polygon"?[g.arcs]:g.arcs).map(function(p){var l=[];p[0].forEach(function(i){var a=i<0?A[~i].slice().reverse():A[i];l=l.concat(l.length?a.slice(1):a)});return l});if(!R[n]||groesste(N)>groesste(R[n]))R[n]=N}); // manche Nummern gibt es doppelt (Australien und eine kleine Insel)
  return R;
 }).catch(function(e){atlas=null;throw e});
 return atlas;
}
function flaeche(r){var a=0;for(var i=0;i<r.length-1;i++)a+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(a/2)}
function groesste(l){return Math.max.apply(null,l.map(flaeche))}
function rahmen(r){var b=[1e9,1e9,-1e9,-1e9];r.forEach(function(q){b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[0]);b[3]=Math.max(b[3],q[1])});return b}
function glatt(p,e){ // überflüssige Punkte weglassen (Douglas-Peucker)
 if(p.length<3)return p;var m=0,k=0,a=p[0],b=p[p.length-1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.sqrt(dx*dx+dy*dy);
 for(var i=1;i<p.length-1;i++){var d=L?Math.abs(dy*p[i][0]-dx*p[i][1]+b[0]*a[1]-b[1]*a[0])/L:Math.sqrt(Math.pow(p[i][0]-a[0],2)+Math.pow(p[i][1]-a[1],2));if(d>m){m=d;k=i}}
 return m<=e?[a,b]:glatt(p.slice(0,k+1),e).slice(0,-1).concat(glatt(p.slice(k),e));
}
function umriss(x){return karte().then(function(K){
 var k=x.k,R=K[x.u];if(!R)throw 0;
 if(/^(ru|fj|nz|us)$/.test(k))R=R.map(function(r){return r.map(function(q){return[k==="us"?q[0]>0?q[0]-360:q[0]:q[0]<0?q[0]+360:q[0],q[1]]})}); // Datumsgrenze
 R=R.slice().sort(function(a,b){return flaeche(b)-flaeche(a)});var B=rahmen(R[0]),F=flaeche(R[0]),m=Math.max(B[2]-B[0],B[3]-B[1]),v=INSELN.test(k);
 R=R.filter(function(r){var b=rahmen(r);if(k==="us")return b[0]>-130&&b[1]>24;if(k==="no"&&b[1]>73)return false;return Math.max(B[0]-b[2],b[0]-B[2],B[1]-b[3],b[1]-B[3],0)<m*(v?1.2:.35)&&flaeche(r)>F*(v?.006:.01)});
 R=R.map(function(r){return r.map(function(q){var y=Math.max(-80,Math.min(83.6,q[1]));return[q[0],-180/Math.PI*Math.log(Math.tan(Math.PI/4+y*Math.PI/360))]})}); // Mercator, so sieht es wie auf der Karte aus
 var G=rahmen([].concat.apply([],R)),s=1000/Math.max(G[2]-G[0],G[3]-G[1]),ox=(1000-(G[2]-G[0])*s)/2,oy=(1000-(G[3]-G[1])*s)/2;
 return R.map(function(r){var p=r.map(function(q){return[(q[0]-G[0])*s+ox,(q[1]-G[1])*s+oy]}),h=Math.floor(p.length/2);p=glatt(p.slice(0,h+1),3).slice(0,-1).concat(glatt(p.slice(h),3)).slice(0,-1);
  return p.length<3?"":"M"+p.map(function(q){return Math.round(q[0])+" "+Math.round(q[1])}).join("L")+"z"}).join("");
})}
// ---------- Musik: Hörprobe von Apple (iTunes Search API, ohne Schlüssel) ----------
var jn=0;
function jsonp(u){return new Promise(function(ok,no){
 var n="wmcb"+(++jn),s=document.createElement("script"),t=setTimeout(function(){done();no(new Error("late"))},9000);
 function done(){clearTimeout(t);window[n]=function(){};if(s.parentNode)s.parentNode.removeChild(s)}
 window[n]=function(j){done();ok(j)};s.onerror=function(){done();no(new Error("net"))};
 s.src=u+"&callback="+n;document.head.appendChild(s);
})}
function first(a){return a.split(/ & | feat|, /)[0].replace(/^\*/,"")}
function preview(s){
 var na=plain(first(s.a)),nt=plain(s.t);
 return jsonp("https://itunes.apple.com/search?country=DE&media=music&entity=song&limit=15&term="+encodeURIComponent(first(s.a)+" "+s.t.replace(/[()?!]/g,""))).then(function(j){
  var best=null,bs=-1;
  (j.results||[]).forEach(function(r){
   var a=plain(r.artistName||""),t=plain(r.trackName||""),raw=(r.trackName+" "+r.collectionName+" "+r.artistName).toLowerCase();
   if(!r.previewUrl||!(a.indexOf(na)>=0||(a.length>3&&na.indexOf(a)>=0))||t.indexOf(nt)<0||/karaoke|tribute|originally|made famous|instrumental|lullaby|8-bit/.test(raw))return;
   var p=t===nt?10:t.indexOf(nt)===0?6:2;if(a===na)p+=3;if(/live|unplugged/.test(raw)&&!/live/.test(s.t.toLowerCase()))p-=5;if(/remix|acoustic|demo|sped up|slowed|re-?recorded|new version|mix\)/.test(raw))p-=5;
   if(p>bs){bs=p;best=r}
  });
  return best&&{u:best.previewUrl,art:(best.artworkUrl100||"").replace("100x100","400x400"),l:best.trackViewUrl||""};
 });
}
function songs(S){return SONGS.filter(function(s){
 if(!s.y||/w|z|l/.test(s.f)||(/x/.test(s.f)))return false;var de=/[dgj]/.test(s.f);
 return S.mus==="de"?de:S.mus==="int"?!de:S.mus==="alt"?s.y<2000:S.mus==="neu"?s.y>=2000:true})}
function musik(c,S,n){
 var L=songs(S),s=take(L,function(x){return"m"+x.a+x.t},function(x){return"i"+plain(first(x.a))},"m",function(x){return Math.floor(Math.max(1960,x.y)/10)});n=n||0;
 return preview(s).then(function(p){if(!p)throw 0;return p}).catch(function(e){if(n>3||(e&&e.message==="net"&&n>1))throw new Error("musik");return musik(c,S,n+1).then(function(q){return{q:q}})}).then(function(p){
  if(p.q)return p.q;
  var m={k:"ton",u:p.u,art:p.art,l:p.l,c:s.t+", "+s.a.replace(/^\*/,"")+", "+s.y};
  if(c==="j")return{t:"n",q:"Aus welchem Jahr ist dieser Song?",lo:1955,hi:2026,u:"",v:s.y,m:m};
  var de=/[dgj]/.test(s.f),sung={};SONGS.forEach(function(x){if(plain(x.t)===plain(s.t))sung[plain(first(x.a))]=1});
  var l=shuffle(L.filter(function(x){return/[dgj]/.test(x.f)===de&&Math.abs(x.y-s.y)<13})),seen={},w=[];if(l.length<30)l=l.concat(shuffle(L));
  seen[plain(c==="a"?first(s.a):s.t)]=1;
  l.forEach(function(x){var k=plain(c==="a"?first(x.a):x.t);if(w.length>2||seen[k]||(c==="a"?sung[k]:plain(first(x.a))===plain(first(s.a))&&false))return;seen[k]=1;w.push(c==="a"?x.a.replace(/^\*/,""):x.t)});
  return quiz(c==="a"?"Wer singt das?":"Wie heißt dieser Song?",c==="a"?s.a.replace(/^\*/,""):s.t,w,{m:m});
 });
}
// ---------- Minispiele und Partyrunden ----------
function aussagen(n){var l=[];for(var i=0;i<n;i++)l.push(take(AUSSAGEN.filter(function(a){return l.indexOf(a)<0}),function(a){return"a"+a.s}));return l}
function salat(){return take(SALAT,function(w){return"sa"+w})}
function minispiel(c){var s=SPIELE[c];return{t:"g",g:c,q:s.n,h:s.h,d:s.neu()}}
function party(c,S){
 if(c==="w"){var w=take(WERVON,function(x){return"wv"+x});return{t:"v",wer:1,q:"Wer von euch "+w+"?",a:[]}}
 if(c==="s"){var bo=take(BOESE,function(x){return"bo"+x});return{t:"v",wer:1,q:"Wer von euch "+bo+"?",a:[]}}
 if(c==="l")return{t:"y",q:take(LUECKE,function(x){return"lu"+x})};
 if(c==="e"){var l=take(LIEBER,function(x){return"li"+x[0]+x[1]});return{t:"v",q:"Was nimmt die Mehrheit: "+l[0]+" oder "+l[1]+"?",a:l}}
 var b=bild(pick(["g","t","p","g"]),S);return{t:"y",q:take(MEMEAUF,function(x){return"mm"+x}),m:{k:"img",u:b.m.u,c:b.m.c,r:b.m.r}};
}
// ---------- Klicks: Videoliste vom Klickschätzer, wird dort zweimal täglich erneuert ----------
var vids=null,VURL=window.WMM_VIDEOS||["../klicksch-tzen/videos.json","https://code-eikoff.github.io/klicksch-tzen/videos.json"];
function videos(i){
 if(vids)return Promise.resolve(vids);i=i||0;if(i>=VURL.length)return Promise.reject(new Error("klicks"));
 return fetch(VURL[i]).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j.v||!j.v.length)throw 0;vids=j;return j}).catch(function(){return videos(i+1)});
}
// Videos ähneln sich oft (zehnmal Spielzeugzug). Deshalb zählen auch Kanal, Stichworte im Titel und ob es ein Kindervideo ist
var KIND=/kids|nursery|toddler|kinder|children|blippi|cocomelon|baby|rhymes|pororo|peppa|preschool|for babies|cartoon|spielzeug|\btoys?\b/i,FUELL=/^(video|official|with|from|this|that|your|what|when|full|best|shorts?|music|feat|the|and|der|die|das|und|mit|von|fuer|eine?r?|auf|wie|ist|new|202\d|201\d|how|you|for|live|part|episode)$/;
function worte(v){var n={},l=v.t.split(/[^A-Za-z0-9À-ž]+/).map(plain).filter(function(w){return w.length>2&&!/^\d{1,3}$/.test(w)&&!FUELL.test(w)&&!n[w]&&(n[w]=1)});return l.slice(0,9).map(function(w){return"vw"+w.replace(/s$/,"")})}
function klicks(){return videos().then(function(j){
 var G=Gedaechtnis,L=j.v.filter(function(v){return v.n>=100}),B={};
 L.forEach(function(v){
  var s=0,t=G.tage("v"+v.id),kind=KIND.test(v.t+" "+v.c);if(t<1e8)s+=1000-Math.min(900,t); // schon gesehen: nur, wenn sonst nichts mehr da ist, dann das älteste
  t=G.tage("vc"+(plain(v.c)||v.c));if(t<120)s+=6;if(kind)s+=G.tage("vkind")<2?8:1;worte(v).forEach(function(w){var a=G.tage(w);if(a<.5)s+=4;else if(a<14)s+=1});v.s=s;
 });
 L=shuffle(L).sort(function(a,b){return a.s-b.s});L=L.filter(function(v,i){return i<Math.max(40,L.length*.12)||v.s<=L[0].s}).filter(function(v){return v.s<L[0].s+4}); // nur die unverbrauchtesten
 L.forEach(function(v){var k=Math.floor(Math.log(v.n)/Math.LN10+1e-9);(B[k]=B[k]||[]).push(v)});
 var K=Object.keys(B),sum=0,W=K.map(function(k){var w=Math.pow(B[k].length,.4);sum+=w;return w}),z=Math.random()*sum,i=0;while(i<K.length-1&&(z-=W[i])>0)i++; // Größenordnung losen, seltene etwas seltener
 var v=pick(reihum(B[K[i]],"vk",function(v){return v.k||""}));G.merke(["v"+v.id,"vc"+(plain(v.c)||v.c)].concat(worte(v),KIND.test(v.t+" "+v.c)?["vkind"]:[]));var d=new Date(j.at);
 return{t:"n",q:"Wie oft wurde dieses Video angeklickt?",log:1,lo:100,hi:1e10,u:"Aufrufe",v:v.n,i:"Stand "+d.getDate()+"."+(d.getMonth()+1)+"."+d.getFullYear(),m:{k:"vid",u:v.id,c:v.t+(v.c?", "+v.c:"")}};
})}
// ---------- Schätzen, Reihenfolge, Wortschwindel ----------
function schaetz(){var x=take(SCHAETZ,function(s){return s.q});return{t:"n",q:x.q,lo:x.lo,hi:x.hi,u:x.u,v:x.v,i:x.i,dez:x.v%1?1:0}}
function ordnen(q,l,d){var idx=shuffle([0,1,2,3]);if(idx.join()==="0,1,2,3")idx=[2,0,3,1];return{t:"o",q:q,a:idx.map(function(i){return l[i]}),y:[0,1,2,3].map(function(i){return idx.indexOf(i)}),d:d||null}}
function spread(l,val,gap){var out=[],g=0;l=shuffle(l);l.forEach(function(x){if(out.length<4&&out.every(function(y){return gap(val(x),val(y))}))out.push(x)});out.sort(function(a,b){return val(a)-val(b)});return out}
function reihe(S){
 var r=Math.random();
 if(r<.25){var l=spread(LAENDER.filter(function(x){return x.d<(S.df==="schwer"?3:2)&&x.f>2000}),function(x){return x.f},function(a,b){return Math.max(a,b)/Math.min(a,b)>1.5});if(l.length===4)return ordnen("Nach Fläche, das kleinste Land zuerst",l.map(function(x){return x.n}),l.map(function(x){return dots(x.f)+" km²"}))}
 if(r<.5){var s=spread(songs(S),function(x){return x.y},function(a,b){return Math.abs(a-b)>5});if(s.length===4)return ordnen("Welcher Song kam zuerst heraus? Der älteste zuerst",s.map(function(x){return x.t+" ("+first(x.a)+")"}),s.map(function(x){return String(x.y)}))}
 var x=take(REIHE,function(y){return y.a.join()});return ordnen(x.q,x.a);
}
function wort(){var x=take(dict().filter(function(y){return y.d>1&&y.a.length<130&&y.a.length>12}),function(y){return"w"+y.w});return{t:"x",q:"Was bedeutet „"+x.w+"“?",w:x.w,s:up(x.a)}}
function roh(k,S){
 var c=k.charAt(2);return new Promise(function(ok){
  ok(k.charAt(0)==="w"?c==="a"?fremd(S):c==="h"?haupt(S):wissen(c,S):k.charAt(0)==="b"?bild(c,S):k.charAt(0)==="m"?musik(c,S):k==="k"?klicks():k==="s"?schaetz():k==="r"?reihe(S):k.charAt(0)==="g"?minispiel(c):k.charAt(0)==="p"?party(c,S):wort());
 });
}
function make(k,S,n){ // Kam dieselbe Lösung heute schon vor (etwa Paris als Hauptstadt und als Bild), wird eine andere Frage gezogen
 return roh(k,S).then(function(q){
  if(q.t==="c"){var a=plain(q.a[q.y]);if(a.length>2&&heute().a.indexOf(a)>=0&&(n||0)<6)return make(k,S,(n||0)+1);merke("a",[a],400)}
  q.k=k;return q});
}
return{make:make,aussagen:aussagen,salat:salat,reihum:reihum,heute:heute,gespielt:function(k){merke("t",[k],200)},angeboten:function(l){merke("g",l,12)},warm:function(){videos().catch(function(){})}};
})();
