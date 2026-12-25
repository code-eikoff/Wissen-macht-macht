// Die 24 Figuren samt ihrer Macht: Kürzel, Name, Farbe, Macht, Schlüssel der Macht, 1 = Angriff, Erklärung, Zeichnung.
// Zu sehen sind normalerweise die 3D-Modelle aus modelle.js. Die flachen Zeichnungen hier sind die Reserve für Geräte ohne 3D.
// Jede Figur hat drei Gesichter: n normal, j jubelt, t traurig. Welches zu sehen ist, steuert die Klasse am Rahmen.
var FIGUREN=(function(){
var K="#25061a",W="#fff",L='stroke="'+K+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
function p(d,f,x){return'<path d="'+d+'" fill="'+(f||"none")+'" '+L+(x?" "+x:"")+'/>'}
function c(x,y,r,f,e){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e===0?"":L)+'/>'}
function o(x,y,a,b,f,e){return'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+(e===0?"":L)+'/>'}
function r(x,y,w,h,q,f,e){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'" '+(e===0?"":L)+'/>'}
function z(d,f){return'<path d="'+d+'" fill="'+f+'"/>'} // ohne Rand
// Gesicht: Augen bei x1/x2 auf Höhe y mit Größe s, Mund bei mx/my mit Breite w
function g(x1,x2,y,s,mx,my,w,opt){
 opt=opt||{};var a=function(x,q){return c(x,y,s,W)+c(x+q,y+s*.12,s*.45,K,0)+c(x+q+s*.16,y-s*.08,s*.15,W,0)};
 var h=w/2,bz=opt.br||K;
 return'<g class="n">'+a(x1,s*.18)+a(x2,-s*.18)+(opt.nm?"":p("M"+(mx-h*.7)+" "+my+"q"+h*.7+" "+h*.55+" "+h*1.4+" 0"))+'</g>'+
 '<g class="j">'+p("M"+(x1-s)+" "+(y+s*.3)+"q"+s+" "+(-s*1.6)+" "+s*2+" 0")+p("M"+(x2-s)+" "+(y+s*.3)+"q"+s+" "+(-s*1.6)+" "+s*2+" 0")+(opt.nm?"":p("M"+(mx-h)+" "+(my-3)+"h"+w+"q"+(-h*.1)+" "+h*1.25+" "+(-h)+" "+h*1.25+"t"+(-h)+" "+(-h*1.25)+"z","#8f1433")+z("M"+(mx-h*.5)+" "+(my+h*.75)+"q"+h*.5+" "+(-h*.6)+" "+h+" 0q"+(-h*.5)+" "+h*.7+" "+(-h)+" 0z","#ff7f96"))+'</g>'+
 '<g class="t">'+a(x1,0)+a(x2,0)+'<path d="M'+(x1-s*1.1)+" "+(y-s*.7)+"l"+s*2.1+" "+(-s*.7)+"M"+(x2+s*1.1)+" "+(y-s*.7)+"l"+(-s*2.1)+" "+(-s*.7)+'" fill="none" stroke="'+bz+'" stroke-width="6" stroke-linecap="round"/>'+(opt.nm?"":p("M"+(mx-h*.6)+" "+(my+h*.5)+"q"+h*.6+" "+(-h*.8)+" "+h*1.2+" 0"))+'<path class="tr" d="M'+(x2+s*.5)+" "+(y+s*1.1)+"q"+s*.6+" "+s*.9+" 0 "+s*1.1+"q"+(-s*.6)+" "+(-s*.2)+" 0 "+(-s*1.1)+'z" fill="#7fd6ff"/></g>';
}
function krone(x,y,w,f){var h=w*.55;return p("M"+(x-w/2)+" "+y+"l"+(-w*.06)+" "+(-h)+"l"+w*.29+" "+h*.45+"L"+x+" "+(y-h*1.15)+"l"+w*.27+" "+h*.6+"l"+w*.29+" "+(-h*.45)+"L"+(x+w/2)+" "+y+"z",f||"#ffc83a")}
function hermelin(y,f){return p("M14 206q4-"+(200-y)*.9+" 60-"+(200-y)+"h52q56 "+(200-y)*.1+" 60 "+(200-y)+"z",f)+p("M62 "+(y-2)+"q38 26 76 0q14 6 16 20q-54 34-108 0q2-14 16-20z",W)+z("M72 "+(y+14)+"l4 10l4-9zM97 "+(y+20)+"l4 10l4-10zM122 "+(y+14)+"l4 9l4-10z",K)}
function b(f){return p("M22 206q4-60 60-64h36q56 4 60 64z","#25406e")+c(100,96,56,f)+g(80,120,92,13,100,116,28)+krone(100,48,54)} // schlichte Büste
var F=[
["dose","Dosenkönig Detlef","#c9d3dc","Innen hohl, außen hart. Rostet nur bei Regen.",
 p("M34 122q-22 14-14 44M166 122q22 14 14 44")+c(20,168,10,"#c9d3dc")+c(180,168,10,"#c9d3dc")+
 p("M44 62v128q0 16 56 16t56-16V62z","#dfe6ec")+z("M52 66v126q6 5 14 7V70z","#fff")+p("M44 132v44q56 22 112 0v-44q-56 20-112 0z","#e8274b")+p("M88 162l12-15 12 15-12 15z","#ffc83a")+
 o(100,62,56,15,"#b7c3ce")+p("M52 60l-8-36 26 14 8-26 22 20 22-20 8 26 26-14-8 36q-48 20-96 0z","#eef3f6")+c(100,44,6,"#e8274b")+g(80,120,92,13,100,116,30)],
["oma","Oma Orkan","#c79bff","Strickt schneller, als du denkst.",
 p("M18 206q2-58 52-66h60q50 8 52 66z","#8d4bd6")+p("M78 140l22 28 22-28z","#ffd9ec")+c(100,178,5,"#ffc83a")+c(100,196,5,"#ffc83a")+
 p("M126 20l34-16M70 22L38 2")+c(162,4,5,"#e8274b")+c(37,2,5,"#e8274b")+
 p("M100 4q42 0 40 26q-2 20-36 20t-40-18q0-18 24-18q20 0 18 12q-2 9-14 7","#e9e4f2")+
 p("M44 96q-8-58 56-58t56 58q0 16-10 20H54q-10-4-10-20z","#e9e4f2")+p("M56 88q8-26 44-26t44 26v14q0 44-44 44T56 102z","#ffd2b3")+
 c(68,112,8,"#ff9f9f",0)+c(132,112,8,"#ff9f9f",0)+g(80,120,94,12,100,120,28)+'<g fill="none" stroke="#e8274b" stroke-width="5"><circle cx="80" cy="94" r="18"/><circle cx="120" cy="94" r="18"/><path d="M98 92h4"/></g>'],
["brezel","Baron Brezel","#e09a4a","Adel verpflichtet. Vor allem zum Verknoten.",
 p("M16 206q4-56 56-62h56q52 6 56 62z","#25406e")+p("M84 144l16 20 16-20 10 8-14 24-12-10-12 10-14-24z","#e8274b")+
 p("M58 78h84v32q0 40-42 40t-42-40z","#ffcf9e")+c(58,104,9,"#ffcf9e")+c(142,104,9,"#ffcf9e")+
 g(82,118,92,11,100,140,16,{nm:1})+'<circle cx="118" cy="92" r="17" fill="none" stroke="#ffc83a" stroke-width="5"/><path d="M133 100q10 20 4 40" fill="none" stroke="#ffc83a" stroke-width="3"/>'+
 '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M100 122q-30-22-48-4t2 32q22 8 46-14q24 22 46 14q20-14 2-32t-48 4" stroke="'+K+'" stroke-width="20"/><path d="M100 122q-30-22-48-4t2 32q22 8 46-14q24 22 46 14q20-14 2-32t-48 4" stroke="#b9682a" stroke-width="11"/><path d="M58 118l3 2M66 140l3-1M134 140l3 1M140 119l3-1M84 116l2 2M114 118l2-2" stroke="#fff" stroke-width="5"/></g>'+
 p("M64 60V10q36-14 72 0v50z","#25406e")+p("M64 46v14h72V46q-36 10-72 0z","#e8274b")+o(100,64,58,10,"#25406e")],
["kaese","Käsekaiserin Karla","#ffc83a","Regiert streng, hat aber Gedächtnislücken.",
 hermelin(148,"#e8274b")+p("M22 128L112 34q58 14 66 66v44q-78 16-150 6q-8-10-6-22z","#ffd84d")+p("M22 128q80-14 156-28","none")+z("M30 124L112 42q46 12 58 54q-70 6-140 28z","#ffe98a")+
 o(118,62,12,8,"#e5a81f")+o(152,84,9,6,"#e5a81f")+o(46,140,8,6,"#e5a81f")+o(160,128,9,8,"#e5a81f")+o(82,84,7,5,"#e5a81f")+g(82,122,118,12,102,138,24)+
 '<g transform="rotate(14 128 34)">'+krone(128,38,48,"#ff8a1f")+'</g>'+p("M70 106l-8-7M76 101l-5-9M134 101l5-9M140 106l8-7")],
["pudding","Professor Pudding","#ff9fc2","Hat einen Doktortitel in Wackelphysik.",
 o(100,190,86,16,"#dfe6ec")+p("M30 184q4-24 16-74q8-44 54-44t54 44q12 50 16 74q-70 22-140 0z","#ffb3cf")+z("M40 180q4-22 14-66q2-14 10-24q-6 60-8 96z","#ffd9e7")+
 p("M50 98q6-34 50-34t50 34q2 14-8 14t-9-9q-6-2-7 8t-10 9-9-13-9-6-8 8-10 14-10-14-8-6-7 6-8 5-9-16z","#8a4b1e")+
 g(78,122,132,13,100,158,28)+'<g fill="none" stroke="'+K+'" stroke-width="5"><circle cx="78" cy="132" r="20"/><circle cx="122" cy="132" r="20"/><path d="M98 130h4"/></g>'+
 p("M76 60v-22h48v22q-24 10-48 0z","#25406e")+p("M46 32l54-20 54 20-54 20z","#35568f")+p("M100 32l44 8v20")+c(144,64,6,"#ffc83a")],
["gurke","Gurkengraf Gernot","#7ccf5b","Sauer seit 1874.",
 p("M6 206q0-66 50-84l44 20 44-20q50 18 50 84z","#6a1fa8")+p("M56 124q-18-8-20-26q26 6 38 32zM144 124q18-8 20-26q-26 6-38 32z","#ffc83a")+
 p("M56 206V72q0-50 44-50t44 50v134z","#6cc04a")+z("M66 200V74q0-28 18-38q-8 20-6 162z","#97dd74")+
 c(130,60,4,"#3f8a28",0)+c(70,118,4,"#3f8a28",0)+c(132,132,5,"#3f8a28",0)+c(118,40,4,"#3f8a28",0)+c(74,156,5,"#3f8a28",0)+c(126,166,4,"#3f8a28",0)+
 g(82,118,82,13,100,124,22)+p("M100 106q-10-10-26-2q-10 6-20-2q4 20 24 18q14-2 22-10q8 8 22 10q20 2 24-18q-10 8-20 2q-16-8-26 2z","#25061a")+krone(100,30,44)],
["disco","Disco-Diva Diana","#5bd6e6","Dreht sich nur um sich selbst.",
 p("M20 206q6-54 56-60h48q50 6 56 60z","#ff4f9a")+p("M76 146l24 34 24-34q14 4 12 16l-36 44-36-44q-2-12 12-16z","#ffc83a")+
 c(100,82,64,"#9fe8f2")+'<g fill="none" stroke="'+K+'" stroke-width="2.5" opacity=".55"><path d="M100 18v128M36 82h128M44 50q56 18 112 0M44 114q56-18 112 0M72 26q-26 56 0 112M128 26q26 56 0 112"/></g>'+
 z("M62 34l18-6 2 14-18 6zM106 46l20-2 2 16-20 1zM44 60l14-4 0 18-16 2z","#fff")+z("M126 106l20-6-6 20-16 4zM78 118l16-4 2 18-16-2z","#ff9fd0")+
 '<g class="n t">'+p("M48 74l22-14 26 6 4 6 4-6 26-6 22 14-10 22q-26 12-36-10h-12q-10 22-36 10z","#e8274b")+z("M60 74l14-6 4 10-12 6zM112 74l14-6 4 10-12 6z","#ff9fb0")+'</g>'+
 '<g class="j">'+p("M48 60l22-14 26 6 4 6 4-6 26-6 22 14-10 22q-26 12-36-10h-12q-10 22-36 10z","#e8274b")+p("M58 90q10-14 20 0M122 90q10-14 20 0")+p("M76 108h48q-4 26-24 26t-24-26z","#8f1433")+'</g>'+
 '<g class="n">'+p("M84 116q16 14 32 0")+'</g><g class="t">'+p("M86 124q14-14 28 0")+'<path class="tr" d="M140 100q8 12 0 16q-8-4 0-16z" fill="#4d7cff"/></g>'],
["moewe","Königin Kreisch","#dfe9f2","Dein Fischbrötchen gehört ihr.",
 hermelin(150,"#3b6ef5")+p("M54 160V92q0-56 48-56t48 56v68q-48 22-96 0z",W)+z("M136 160V84q0-26-14-40q22 10 22 48v64z","#dfe6ec")+
 '<g class="n t">'+p("M72 104q-34-6-62 8q20 14 62 12z","#ffb21f")+p("M12 112q30-2 58 2")+z("M12 111q6-4 14-4l-2 12q-8-2-12-8z","#e8274b")+'</g><g class="j">'+p("M72 98q-34-22-64-14q18 22 62 26z","#ffb21f")+p("M72 112q-30 0-52 20q26 8 54-6z","#ffb21f")+'</g>'+
 p("M34 100l-14-38 9-3 14 40zM46 98l-4-42 10-1 3 42z","#ffd84d")+g(94,128,82,12,100,130,1,{nm:1})+krone(104,42,54)],
["robo","Regent R-0-LF","#a9b7ff","Rechnet mit allem, nur nicht mit Gefühlen.",
 p("M22 206v-34q0-20 22-20h112q22 0 22 20v34z","#6f7ff0")+r(74,166,52,30,6,"#25406e")+c(88,181,6,"#e8274b",0)+c(112,181,6,"#8fe07a",0)+r(84,138,32,18,3,"#a9b7ff")+
 r(20,76,18,34,7,"#ffc83a")+r(162,76,18,34,7,"#ffc83a")+r(34,46,132,96,20,"#a9b7ff")+r(48,60,104,68,12,"#17243f")+
 '<g class="n" fill="#8ff5ff"><rect x="68" y="76" width="16" height="22" rx="5"/><rect x="116" y="76" width="16" height="22" rx="5"/><rect x="84" y="110" width="32" height="6" rx="3"/></g>'+
 '<g class="j" fill="none" stroke="#8ff5ff" stroke-width="7" stroke-linecap="round"><path d="M64 94l12-14 12 14M112 94l12-14 12 14M82 106q18 16 36 0"/></g>'+
 '<g class="t" fill="none" stroke="#8ff5ff" stroke-width="7" stroke-linecap="round"><path d="M66 80l18 16M84 80L66 96M116 80l18 16M134 80l-18 16M84 116q16-12 32 0"/></g>'+
 p("M58 46l-6-26 22 12 0-26 26 18 26-18 0 26 22-12-6 26z","#ffc83a")+c(74,6,6,"#e8274b")+c(126,6,6,"#e8274b")],
["pommes","Prinz Pommes","#ff6a4d","Verlässt das Schloss nie ohne Mayo.",
 p("M54 90L40 22l17-4 14 68zM74 88L68 8h18l2 78zM94 86l2-80h18l-4 80zM112 88l14-76 17 4-14 72zM132 92l22-62 16 6-20 60z","#ffd84d")+p("M62 92l2-60 14 0 2 58zM104 90l8-58 15 2-6 58z","#ffe98a")+
 p("M38 82q62 24 124 0l-14 124H52z","#e8274b")+z("M58 93l8 113h16l-6-110zM142 93l-8 113h-16l6-110z","#ff8f8f")+g(80,120,130,14,100,160,32)+
 p("M66 188l-4 18h24zM134 188l4 18h-24z","#ffc83a")+p("M88 190h24v14H88z","#ffc83a")],
["kaktus","Kaktus-Zarin Katinka","#46c78f","Umarmungen nur auf eigene Gefahr.",
 p("M34 206l-6-34h144l-6 34z","#ff8a1f")+r(20,156,160,22,8,"#ffc83a")+c(48,167,5,"#e8274b",0)+c(100,167,5,"#3b6ef5",0)+c(152,167,5,"#e8274b",0)+
 p("M62 124H42q-16 0-16-18V84q0-10 10-10t10 10v14h18z","#46c78f")+p("M138 112h16q8 0 8-10V72q0-10 10-10t10 10v34q0 26-26 26h-18z","#46c78f")+
 p("M56 156V82q0-48 44-48t44 48v74z","#46c78f")+z("M68 154V84q0-22 12-32q-4 30-2 102z","#7fe3b6")+p("M62 142l-7-4M60 74l-7-4M138 64l8-4M140 146l8-3M34 90l-7-2M172 78l7-3M100 152v-7")+
 g(82,118,94,13,100,122,26)+z("M74 82l-8-8 12 2-3-10 9 10zM126 82l8-8-12 2 3-10-9 10z",K)+
 c(76,38,11,"#ff7ab0")+c(124,38,11,"#ff7ab0")+c(100,26,15,"#ff4f9a")+c(100,26,5,"#ffc83a",0)+c(76,38,4,"#ffc83a",0)+c(124,38,4,"#ffc83a",0)],
["schnecke","Schneckenfürst Schorsch","#ffb37a","Kommt immer an. Irgendwann.",
 p("M12 206q-2-26 26-28h122q34 0 34 28z","#ffcf9e")+c(124,114,62,"#d9713c")+'<path d="M124 114q0-14 14-14t18 18-20 28-38-14-6-42 38-26 42 34" fill="none" stroke="'+K+'" stroke-width="6" stroke-linecap="round"/>'+z("M84 76q10-14 28-18l4 10q-16 4-24 14z","#f0a070")+
 '<g transform="rotate(16 134 52)">'+krone(134,56,50)+'</g>'+
 p("M22 196V122q0-28 30-28t32 28q2 34 6 62","#ffcf9e")+p("M40 98l-8-38M66 98l8-38")+'<g transform="translate(0 0)">'+g(31,75,54,15,54,136,28)+'</g>'+c(34,126,6,"#ff9f9f",0)+c(74,126,6,"#ff9f9f",0)+p("M36 166l18 12-18 12zM72 166l-18 12 18 12z","#3b6ef5")],
// Neu, mit Humor aus dem Internet. Flach gibt es sie nur als schlichte Büste
["kartoffel","Kartoffelkönig Knut","#d9b27a","Sieht auf jedem Foto leicht unscharf aus.",b("#d9b27a")],
["lade","Lord Ladekreis","#8fb4e8","Gleich fertig. Wirklich gleich. Fast.",b("#8fb4e8")],
["captcha","Captcha-Comtesse Cora","#4fd1c0","Erkennt jede Ampel auf jedem Bild.",b("#4fd1c0")],
["popup","Pop-up-Prinz Paul","#7ea2ff","Taucht immer im falschen Moment auf.",b("#7ea2ff")],
["selfie","Selfie-Sissi","#ff9fd0","Regiert nur bei gutem Licht.",b("#ff9fd0")],
["banane","Bananenbaronin Berta","#ffe36b","Misst die ganze Welt in Bananen.",b("#ffe36b")],
["wurst","Leberwurst Lore","#d98b76","Beleidigt seit dem Frühstück.",b("#d98b76")],
["lachs","Sir Lachsalot","#ff9d82","Lacht über alles, vor allem über sich.",b("#ff9d82")],
["kater","Kater Karton","#aeb6c8","Passt in jeden Karton, aber auf nichts auf.",b("#aeb6c8")],
["fehler","Fürst Fehler 404","#cfc6ff","Beschreibung nicht gefunden.",b("#cfc6ff")],
["ente","Quietsche-Herzogin Enta","#8fd0ff","Hört sich jedes Problem an und quietscht.",b("#8fd0ff")],
["faul","Faultier-Fürst Fauli","#c2a78a","Macht beim Referat immer das Deckblatt.",b("#c2a78a")]
];
return F.map(function(f){return{id:f[0],n:f[1],c:f[2],t:f[3],s:f[4]}});
})();
function figurSVG(i){return'<svg viewBox="0 0 200 206" aria-hidden="true" focusable="false">'+FIGUREN[i].s+'</svg>'}
// Die Mächte: Kürzel, Name, Stärke (1 harmlos, 2 mittel, 3 fies), Wirkung. Verteilt werden sie zufällig in spiel.js
var MAECHTE=[
["wackel","Wackelpudding",1,"Bei deinem Opfer wackelt und schwabbelt alles."],
["klein","Banane zum Vergleich",1,"Die Antworten deines Opfers schrumpfen. Zum Größenvergleich liegt eine Banane daneben."],
["mimimi","Mimimi",1,"Bei deinem Opfer wird jeder Vokal zum i. Mimimi!"],
["spiegel","Frontkamera",1,"Dein Opfer sieht alles in Spiegelschrift."],
["popup","Fensterplage",1,"Fünf Werbefenster springen bei deinem Opfer auf. Jedes muss einzeln weg."],
["loch","Löcherkäse",2,"Bei deinem Opfer fehlen in allen Antworten Buchstaben."],
["pixel","Kartoffelqualität",2,"Die Antworten deines Opfers sind so unscharf wie ein Handyfoto von 2004. Sie werden nur langsam klar."],
["captcha","Kein Roboter?",2,"Dein Opfer muss erst alle Kronen antippen und beweisen, dass es kein Roboter ist."],
["dreh","Verdreht",2,"Der ganze Bildschirm deines Opfers steht kopf."],
["tausch","Tanzfieber",2,"Die Antworten deines Opfers tanzen und tauschen ständig die Plätze."],
["lade","99 Prozent",3,"Dein Opfer sieht erst einmal nur einen Ladekreis. Er hängt bei 99 Prozent."],
["wolle","Wollsturm",3,"Ein Gewitter aus Wollknäueln bedeckt die Antworten deines Opfers. Es muss sie erst wegwischen."],
["glas","Eingelegt",3,"Dein Opfer sitzt im Gurkenglas. Erst nach acht Klopfern geht der Deckel auf."],
["schubs","Vom Tisch",3,"Ein Kater schubst die erste Antwort deines Opfers vom Tisch. Es muss noch einmal ran."],
["fehlt","Nicht gefunden",3,"Zwei Antworten deines Opfers sind leider nicht auffindbar."],
["klau","Mundraub",3,"Liegst du richtig, schnappst du dir die halben Punkte deines Opfers."]
].map(function(m){return{k:m[0],m:m[1],s:m[2],t:m[3]}});
function macht(k){return MAECHTE.filter(function(m){return m.k===k})[0]}
