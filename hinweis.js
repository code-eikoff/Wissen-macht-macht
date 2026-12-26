// KI-Hinweis, wechselnde Sprüche dazu und die Erlaubnis für YouTube. Die ausführlichen Hinweise stehen in hinweise.html.
// Der sachliche Hinweis steht immer allein und unverändert da, der Spruch kommt daneben. So bleibt klar, was Ernst ist.
var Hinweis=(function(){
var WITZE=[
"Für diesen Spruch wurde ein Rechenzentrum gekühlt. Der Fluss daneben ist jetzt ein Bach.",
"Der Herold hat den Job eines echten Sprechers. Der hat jetzt sehr viel Zeit für Quizabende.",
"Die KI nimmt dir den Job nicht weg. Du darfst sie vorher noch einarbeiten.",
"Das neue Rechenzentrum schafft drei Arbeitsplätze. Zwei davon sind der Zaun.",
"Irgendwo läuft ein Kraftwerk, damit der Herold „Och nö“ sagen kann.",
"Früher bekam der Hofnarr eine Suppe. Heute braucht er ein Umspannwerk.",
"Die KI hat deinen Lebenslauf gelesen. Sie hat kurz gelacht und dann die Stelle genommen.",
"Eisbären wurden zu diesem Spiel nicht befragt. Die Scholle war schon weg.",
"„KI schafft neue Berufe“, sagte der Berater. Es war sein letzter Satz im alten.",
"Deine Abteilung wird nicht ersetzt. Sie wird zusammengefasst. In einem Satz.",
"Das Grundwasser hat sich geopfert, damit hier eine Pointe danebengehen kann.",
"Keine Fenster, keine Pausen, kein Tageslicht: Der Server hat sich gut im Büro eingelebt.",
"Wer heute verliert, tröstet sich: Morgen verliert er gegen eine Maschine.",
"Die KI macht Fehler. Das habt ihr gemeinsam, nur kündigt ihr keiner.",
"Dein Nachfolger braucht keinen Urlaub, kein Gehalt und keinen Stuhl. Nur einen halben See.",
"Ein Mensch hätte das auch einsprechen können. Er hätte aber Mittagessen gewollt.",
"Früher gab es zum Abschied eine Uhr. Heute gibt es ein Probeabo deines Nachfolgers.",
"Die Maschinen übernehmen die Macht nicht. Sie haben die Stromrechnung gesehen.",
"Dürre in der Region, aber der Herold ist gut gelaunt. Prioritäten.",
"Die KI hat gefragt, ob man dich noch braucht. Wir haben schnell das Thema gewechselt.",
"Künstliche Intelligenz, natürliche Kündigung.",
"Gekühlt mit Trinkwasser, betrieben mit Restwürde.",
"Dein Arbeitsplatz ist sicher. Er steht jetzt in einer Halle und brummt.",
"Zum Teamabend kommt die KI nicht. Es wäre auch niemand mehr da.",
"Mit der Abwärme dieser Ansage ließe sich ein Freibad heizen. Leider fehlt inzwischen das Wasser."
],beutel=[];
function witz(){if(!beutel.length)beutel=shuffle(WITZE);return beutel.pop()}
function yt(){return store("wmm_yt")===1}
function setYt(an){store("wmm_yt",an?1:0)}
var LEER="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360"><rect width="480" height="360" fill="#1a4038"/><path d="M205 135l80 45-80 45z" fill="#a9bfb4"/></svg>'); // steht da, solange nichts von YouTube geladen werden darf
var $=function(i){return document.getElementById(i)},T=0;
function neu(){var d=$("kiw");if(d)d.textContent=witz()}
function zeigen(n){ // Leiste unten auf Start und Lobby, kleines Schild während des Spiels
 var an=n==="start"||n==="lobby";$("kih").hidden=!an;$("kihb").hidden=n!=="start";$("kis").hidden=!(n==="stage"||n==="end");
 clearInterval(T);if(an){neu();T=setInterval(neu,12000)}
}
return{witz:witz,yt:yt,setYt:setYt,LEER:LEER,zeigen:zeigen,gefragt:function(){var v=store("wmm_yt");return v===0||v===1}};
})();
