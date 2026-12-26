// Meme-Momente: Sprüche, Sticker und Reaktionen. Alles selbst geschrieben, keine fremden Bilder.
// spiel.js berechnet den Moment einmal, Fernseher und Handys zeigen dasselbe.
var Meme=(function(){
var zuletzt={};
function eins(n,l){var b=zuletzt[n];if(!b||!b.length){var v=b&&b.war;b=shuffle(l);if(b.length>1&&b[b.length-1]===v)b.unshift(b.pop());zuletzt[n]=b}return b.war=b.pop()} // erst wenn alle dran waren, geht es von vorn los
function kurz(s){s=String(s);return s.length>34?s.slice(0,32).replace(/\s+\S*$/,"")+" …":s}
// Ein Moment: t = obere Zeile, u = große Zeile, w = wessen Figur, l = Laune, s = Ton
function m(t,u,w,l,s){return{t:t,u:u,w:w||"",l:l||"n",s:s||"",k:{},b:""}}

function aufloesung(G,P,res,q){
 var da=P.filter(function(p){return res[p.id]&&res[p.id].a!=null}),ok=da.filter(function(p){return res[p.id].ok}),
  falsch=da.filter(function(p){return!res[p.id].ok}),n=da.length,M=null,
  name=function(p){return p.name};
 P.forEach(function(p){if(!res[p.id])return;p.lauf=res[p.id].ok?Math.max(0,p.lauf||0)+1:Math.min(0,p.lauf||0)-1});
 var heiss=ok.filter(function(p){return p.lauf===3||p.lauf===6||p.lauf===10})[0],kalt=falsch.filter(function(p){return p.lauf===-4||p.lauf===-8})[0];

 if(q.t==="g"&&n){
  var sg=SPIELE[q.g],L=da.slice().sort(function(a,b){return sg.gut(res[b.id].a,q.d)-sg.gut(res[a.id].a,q.d)}),e1=L[0],l1=L[L.length-1];
  if(res[e1.id].b&&(n<3||Math.random()<.55))M=m(e1.name+": "+sg.wert(res[e1.id].a,q.d),eins("gg",["Bitte Autogramme geben","Das Handy raucht noch","Heimlich trainiert","Olympia hat angerufen","Daumen aus Stahl","Bitte zur Dopingprobe","Profi. Oder arbeitslos","Tastengott"]),e1.id,"j","horn");
  else if(n>1)M=m(l1.name+": "+sg.wert(res[l1.id].a,q.d),eins("gv",["Der Daumen war im Urlaub","Dabei sein ist alles","Bitte noch mal ohne Handschuhe","Grobmotorik mit Hingabe","Hat das Handy verkehrt herum gehalten","Zwei linke Daumen","War kurz woanders","Gebt der Person Zeit"]),l1.id,"t","oje");
 }
 else if(q.t==="v"){
  if(q.wer&&G.top0&&G.top0.length===1){var wp=P.filter(function(p){return p.id===q.id[G.top0[0]]})[0];if(wp)M=m("Der Hof hat entschieden:",wp.name+". Eindeutig "+eins("gw",["schuldig","verdächtig","ertappt","überführt","nicht zu retten","aktenkundig"]),wp.id,"t","horn")}
  else M=m("Der Hof ist sich",G.top0&&G.top0.length===1?"erstaunlich einig":"überhaupt nicht einig","","n","kratz");
 }
 else if(q.t==="y"){var me0=P.filter(function(p){return res[p.id]&&res[p.id].ok})[0];if(me0&&res[me0.id].tr)M=m(me0.name+" liefert:",eins("ym",["Kommt an den Kühlschrank","Der Hofnarr kündigt","Bitte einrahmen","Bitte sofort ausdrucken","Kunst. Echte Kunst","Das Internet verneigt sich"]),me0.id,"j","horn")}
 else if(!n)M=m("Niemand:","Absolut niemand:","","n","oje");
 else if(q.t==="x"){
  var lu=P.filter(function(p){return res[p.id]&&res[p.id].tr}).sort(function(a,b){return res[b.id].tr-res[a.id].tr})[0];
  if(lu&&res[lu.id].tr>1)M=m(lu.name+" lügt",eins("lug",["mit Doktortitel","ohne zu blinzeln","und schläft trotzdem gut","wie gedruckt","ohne rot zu werden","hauptberuflich"]),lu.id,"j","horn");
  else if(ok.length===n&&n>2)M=m("Niemand reingefallen.",eins("nix",["Alle Lügen hatten kurze Beine","Misstrauen zahlt sich aus","Schlechte Zeiten für Schwindler","Hier glaubt keiner mehr was"]),"","n","kratz");
  else if(!ok.length&&n>1)M=m("Alle reingefallen.",eins("rein",["Bitte keine Haustürgeschäfte","Der Enkeltrick wartet schon","Vertrauen ist gut …","Leichtgläubig, aber sympathisch"]),"","n","oje");
 }
 else if(q.t==="n"){
  var weit=null,wd=0;da.forEach(function(p){var a=res[p.id].a,d=q.log?Math.abs(Math.log(a/q.v))/Math.LN10:Math.abs(a-q.v)/(q.hi-q.lo);if(d>wd){wd=d;weit=p}});
  var genau=da.filter(function(p){return res[p.id].a===q.v})[0];
  if(genau)M=m(genau.name+": exakt getroffen.",eins("genau",["Bitte Lottozahlen notieren","Das ist verboten gut","Bist du aus der Zukunft?","Gegoogelt. Sicher.","Hellseher im Haus"]),genau.id,"j","horn");
  else if(weit&&wd>(q.log?.7:.28))M=m(weit.name+" erwartet: "+zahl(res[weit.id].a,q),"Realität: "+zahl(q.v,q),weit.id,"t","oje");
 }
 else if(q.t==="o"){
  if(!ok.length&&n>1)M=m("Die Reihenfolge:",eins("ord",["einmal gut durchgemischt","alphabetisch, nur ohne Alphabet","Chaos mit System","frei interpretiert","eher so nach Gefühl","künstlerisch wertvoll"]),"","n","oje");
  else if(ok.length===1&&n>1)M=m("Nur "+ok[0].name+":",eins("ordnur",["sortiert auch Büroklammern","bügelt bestimmt Socken","Ordnung ist das halbe Leben","hat einen Aktenschrank daheim"]),ok[0].id,"j","horn");
 }
 else{
  var gleich=null;if(falsch.length>2)[0,1,2,3].forEach(function(i){if(falsch.filter(function(p){return res[p.id].a===i}).length>n/2)gleich=i});
  var blitz=G.blitzR>G.r-3?null:falsch.filter(function(p){return p.t&&p.t-G.at<2600}).sort(function(a,b){return a.t-b.t})[0];
  if(!ok.length&&n>1)M=gleich!=null?m(falsch.length+" Leute, eine Meinung:","„"+kurz(q.a[gleich])+"“ (falsch)","","n","oje"):m(eins("nt",["Schweigeminute","Fehler 404:","Alle zusammen:","Eilmeldung:","Der Hof meldet:"]),eins("nu",["Licht an, keiner da","kein Empfang im Oberstübchen","geschlossen danebengelegen","Wissen nicht gefunden","für das Allgemeinwissen","völlig ahnungslos"]),"","n","oje");
  else if(ok.length===n&&n>2)M=m("Alle richtig.",eins("alle",["Bitte einmal in die Dopingkontrolle","Wer hat die Lösung verraten?","So war das nicht gedacht","Verdächtig. Sehr verdächtig","Wer hat hier gegoogelt?","Zu leicht, sagt der Hof"]),"","j","horn");
  else if(falsch.length===1&&ok.length>1){var f=falsch[0];M=m("Alle: „"+kurz(q.a[q.y])+"“",f.name+": „"+kurz(q.a[res[f.id].a])+"“",f.id,"t","kratz")}
  else if(ok.length===1&&n>2)M=m("Nur "+ok[0].name+":",eins("nur",["rettet die Ehre des Hofes","allein unter Ratenden","hat früher aufgepasst","Hauptfigur-Moment","Gehirn auf Maximum","trägt die ganze Runde"]),ok[0].id,"j","horn");
  else if(blitz&&(G.blitzR=G.r))M=m(blitz.name+", blitzschnell:",eins("blitz",["schnell daneben ist auch daneben","Tempo ja, Ziel nein","mit Vollgas in die Hecke","selbstbewusst falsch","erst klicken, dann denken","Lesen wird überbewertet"]),blitz.id,"t","kratz");
 }
 if(!M&&heiss)M=m(heiss.name+" hat einen Lauf:",heiss.lauf+eins("heiss",[" in Folge. Dopingprobe!"," in Folge. Unheimlich"," in Folge. Bitte bremsen"," in Folge. Wer hält das auf?"]),heiss.id,"j","horn");
 if(!M&&kalt)M=m(kalt.name+", "+(-kalt.lauf)+"-mal daneben:",eins("kalt",["treu bis zum Schluss","konsequent, immerhin","das Glück ist im Stau","Charakterentwicklung folgt","bleibt optimistisch","sammelt Erfahrung"]),kalt.id,"t","oje");
 if(!M&&n>1&&!/[gvy]/.test(q.t)&&Math.random()<.45)M=m(ok.length+" von "+n+" richtig.",eins("mittel",["Halb voll oder halb leer","Der Thron zuckt mit den Schultern","Reicht für eine Teilnahmeurkunde","Es war ein Versuch","Solide Leistung. Fast","Mittelmaß mit Stil","Der Hof hat Fragen","Kann man so machen"]),"","n","");
 if(!M)M=m("","");
 // Sticker für alle, die leer ausgehen, Sonnenbrille für die schnellste oder beste Antwort
 P.forEach(function(p){var r=res[p.id];if(!r)return;if(r.a==null){if(!/[xy]/.test(q.t))M.k[p.id]="Zzz"}else if(!r.ok&&!r.p&&!r.up&&!/[vy]/.test(q.t))M.k[p.id]=eins("kl",["OOF","NÖ","HÄ?","UPS","AUA","PFFT","TJA","AUTSCH"])});
 var cool=ok.filter(function(p){return res[p.id].f||res[p.id].b})[0];if(cool)M.b=cool.id;
 merke(G,P,res,q,da,falsch);
 return M;
}
// Für den Rückblick am Ende
function merke(G,P,res,q,da,falsch){
 var R=G.mom||(G.mom={});
 if(q.t==="n")da.forEach(function(p){var a=res[p.id].a,d=q.log?Math.abs(Math.log(a/q.v))/Math.LN10:Math.abs(a-q.v)/(q.hi-q.lo);if(d>(q.log?.5:.2)&&(!R.weit||d>R.weit.d))R.weit={d:d,p:p.id,x:zahl(a,q)+" statt "+zahl(q.v,q)}});
 if(q.t==="c")falsch.forEach(function(p){var s=(p.t-G.at)/1000;if(p.t&&s<6&&(!R.blitz||s<R.blitz.d))R.blitz={d:s,p:p.id,x:"„"+kurz(q.a[res[p.id].a])+"“ nach "+Math.max(1,Math.round(s))+" s"}});
 if(q.t==="x"&&G.l)G.l.forEach(function(x){if(!x.y&&x.by.length&&x.v.length&&(!R.luege||x.v.length>R.luege.d))R.luege={d:x.v.length,p:x.by[0],x:"„"+kurz(x.t)+"“"}});
}
function rueckblick(G){
 var R=G.mom||{};return[["luege","Lüge des Abends"],["weit","Erwartung und Realität"],["blitz","Schnell, aber falsch"]].filter(function(t){return R[t[0]]}).map(function(t){return[t[1],R[t[0]].p,R[t[0]].x]}).slice(0,2);
}
// Zwischendurch: Halbzeit, letzte Runde, Finale
function runde(G,P,rn){
 var l=P.slice().sort(function(a,b){return b.pts-a.pts});if(l.length<2)return null;
 if(rn>=4&&G.r===Math.floor(rn/2)+1&&l[0].pts>l[l.length-1].pts)return m("Halbzeit. "+l[0].name+" führt,",l[l.length-1].name+" hat noch Potenzial",l[l.length-1].id,"t","horn");
 if(rn>=4&&G.r===rn)return m("Letzte Runde.",eins("lr",["Alles auf eine Karte","Schuldzuweisungen ab jetzt erlaubt","Jetzt oder nie","Ausreden bitte vorbereiten"]),"","n","kratz");
 return null;
}
function finale(){return m("Ab jetzt:",eins("boss",["Treppe statt Aufzug","Freundschaft auf Pause","Boss-Level","Keine Freundschaften mehr","Schwitzen erlaubt"]),"","n","horn")}
function laden(){return eins("laden",["Der Herold sucht seine Brille …","Gehirne werden vorgeglüht …","Die Krone wird noch poliert …","Bitte nicht googeln …","Lädt. Anders als euer Wissen …","Kurz so tun, als wüsste man's …","Ein Rechenzentrum schwitzt für euch …","Ein See wird kurz abgesenkt …","Die KI sucht deinen Job … gefunden …","Der Strom kommt aus der Wand, sagt der Herold …","Der echte Sprecher sitzt beim Amt …"])}
function ich(r,q){return q.t==="v"||q.t==="y"?"":r.a==null&&q.t!=="x"?eins("iz",["Eingeschlafen?","War was?","Funkstille.","Akku leer?","Der Daumen streikt.","Schweigen ist auch eine Antwort.","Noch da?"]):r.ok||r.p>=700?eins("ig",["Sauber.","Der Hof nickt.","Das hat gesessen.","Heimlich gelernt?","Bitte weiter so.","Angeben erlaubt.","Big Brain.","Läuft bei dir.","Genie, laut eigener Aussage.","Das saß."]):r.p?eins("im",["Fast gewusst.","Besser als nichts.","Da ging noch was.","Solide danebengelegen.","Nah dran zählt auch.","Halb gewusst, ganz gefeiert."]):eins("if",["Klang aber überzeugend.","Falsch, aber schnell vergessen.","Der Daumen war schuld.","Nächstes Mal würfeln.","Schwamm drüber.","Das merkt sich keiner. Fast.","Das Gehirn lädt noch.","Mut war da.","Knapp. Also gar nicht.","Sag einfach, du hast dich vertippt."])}
return{aufloesung:aufloesung,rueckblick:rueckblick,runde:runde,finale:finale,laden:laden,ich:ich,
 // Reaktionen, die man vom Handy auf den Fernseher werfen kann
 RUFE:["Ehre!","Bruh","LOL","Skill!","Betrug!","Oha"]};
})();
