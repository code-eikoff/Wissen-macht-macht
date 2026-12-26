// Gedächtnis: merkt sich über alle Abende, was schon gezeigt wurde, damit es nach hinten rutscht.
// Gemerkt wird je Aufgabe ein kurzer Schlüssel mit Uhrzeit, dazu das Motiv (etwa „Drache“, ein Interpret oder ein Videokanal).
// Fernseher und Handys tauschen ihre Listen verschlüsselt aus: Vergisst der Browser am Fernseher alles, bringen die Handys es wieder mit.
var Gedaechtnis=(function(){
var M=null,neu={},MAX=7000,NULL=1767225600000; // Zeit in Zehntelminuten seit Anfang 2026
function jetzt(){return Math.max(1,Math.round((Date.now()-NULL)/6e3))}
function kurz(s){return hash(String(s)).slice(0,6)}
function lies(t,f){String(t||"").split(",").forEach(function(z){var i=z.indexOf(":"),k=z.slice(0,i),v=parseInt(z.slice(i+1),36);if(i>2&&i<9&&v>0)f(k,v)})}
function laden(){
 if(M)return M;M={};lies(store("wmm_ged"),function(k,v){M[k]=v});
 var alt=store("wmm_seen");if(alt&&alt.length&&!store("wmm_ged")){var n=jetzt()-alt.length-600;alt.forEach(function(s,i){M[kurz(s)]=Math.max(1,n+i)});sichern()} // bisherige Liste übernehmen
 return M;
}
function liste(n){laden();return Object.keys(M).sort(function(a,b){return M[b]-M[a]}).slice(0,n||MAX)}
function text(l){return l.map(function(k){return k+":"+M[k].toString(36)}).join(",")}
function sichern(){var l=liste();if(l.length>=MAX){var N={};l.slice(0,MAX-800).forEach(function(k){N[k]=M[k]});M=N;l=liste()}store("wmm_ged",text(l))}
return{
 // Wann war das zuletzt dran? 0 heißt: noch nie
 wann:function(s){return laden()[kurz(s)]||0},
 tage:function(s){var t=laden()[kurz(s)];return t?(jetzt()-t)/14400:1e9},
 merke:function(l){laden();l.forEach(function(s){var k=kurz(s);M[k]=jetzt();neu[k]=1});sichern()},
 alles:function(){return text(liste(3500))},
 frisches:function(){var l=Object.keys(neu).filter(function(k){return M[k]});neu={};return text(l)}, // seit dem letzten Verschicken dazugekommen
 dazu:function(t){ // Liste von einem anderen Gerät: je Schlüssel zählt die spätere Zeit
  if(typeof t!=="string"||t.length>90000||!/^[a-z0-9:,]*$/.test(t))return;laden();var j=jetzt(),n=0;lies(t,function(k,v){v=Math.min(v,j);if(!(M[k]>=v)){M[k]=v;n++}});if(n)sichern();
 }
};
})();
