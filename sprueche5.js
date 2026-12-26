// Nachschub für alles, was an einem Abend oft vorkommt: Übergänge, Stand, Themenwahl, Auflösung. Gleiche Schreibweise wie in sprueche2.js
(function(){
var R={
vor:`Bitte wählen.|So. Bitte wählen.
Vier Karten, los.|Vier Karten liegen bereit. Los.
Weiter im Text.|Weiter im Text. Welches Thema?
Neue Runde!|Neue Runde! Daumen bereit machen.
Eure Wahl.|Ihr habt die Wahl. Ausnahmsweise.
Das nächste Thema wartet.|Das nächste Thema wartet schon. Ungeduldiger als ich.`,
wahl:`Die Karten sind gemischt.|Die Karten sind gemischt. Eure Chancen eher nicht so.
Bitte einmal einig werden.|Bitte einmal einig werden. Nur dieses eine Mal.
Rechts sieht gut aus. Links auch.|Rechts sieht gut aus. Links auch. Ihr merkt, ich bin keine Hilfe.
Demokratie! Das kann dauern.|Es wird abgestimmt. Demokratie. <sigh> Das kann dauern.
Nehmt, was ihr könnt.|Nehmt einfach das, was ihr könnt. <short pause> Gut, dann nehmt irgendetwas.
Der Thron ist geduldig.|Der Thron ist geduldig. Ich bin es nicht.
Wer hat hier noch Ehrgeiz?|Wer von euch hat hier noch Ehrgeiz? Der darf zuerst.
Neues Thema, alte Lücken.|Neues Thema, alte Wissenslücken. Was darf es sein?`,
letzte:`Letzte Runde!|Letzte Runde! Wer jetzt noch etwas weiß, sollte es dringend sagen.
Letzte Runde. Endlich.|Die letzte Runde. Ich habe schon den Mantel an.
Jetzt wird abgerechnet.|Letzte Runde. Jetzt wird abgerechnet, und zwar ohne Trinkgeld.
Einmal noch!|Einmal noch! Danach dürft ihr alle wieder googeln.`,
finale:`Jetzt zählt es.|Das Finale! Alles bisher war nur zum Aufwärmen. Falls jemand warm geworden ist.
Der Thron ist frisch poliert.|Das Finale. Der Thron ist frisch poliert. Bitte nicht mit fettigen Fingern.
Treppe frei!|Das Finale! Bitte rechts gehen, links überholen, und niemanden schubsen.
Wer stolpert, fällt weich. Auf andere.|Es geht hinauf zum Thron. Wer stolpert, fällt weich. Nämlich auf die anderen.`,
halb:`Halbzeit. Kein Grund zu feiern.|Halbzeit! Kein Grund zu feiern, aber auch kein Grund, sich ernsthaft vorzubereiten.
Halbzeit. Taktik wäre jetzt gut.|Halbzeit! Wer eine Taktik hat, sollte sie jetzt langsam mal zeigen.
Halbzeit. Bitte Getränke nachfüllen.|Halbzeit! Bitte Getränke nachfüllen. An den Getränken liegt es übrigens nicht.
Bergfest!|Bergfest! Ab hier geht es abwärts. Bei manchen schon länger.`,
gleich:`Oben wird es kuschelig.|Oben wird es richtig kuschelig. Mehrere Hintern, ein Thron.
Niemand führt. Alle behaupten es.|Es führt gerade niemand allein. Behaupten werden es trotzdem alle.
Punktgleich vorn!|Punktgleich an der Spitze! Ich empfehle Fingerhakeln.
Ein Kopf-an-Kopf-Rennen im Schritttempo.|Ein Rennen, Kopf an Kopf. Im Schritttempo, aber immerhin.`,
"du:vorn":`{n} führt und merkt es kaum.|Du führst. Nein, das ist kein Anzeigefehler.
{n} grinst schon.|Hör auf zu grinsen. Der Abend ist noch lang und dein Vorsprung nicht.
{n}: Tabellenführung.|Tabellenführung! Mach ein Foto, sonst glaubt es dir morgen niemand.
{n} zieht davon.|Du ziehst davon. Dreh dich ruhig um, die anderen winken mit Fäusten.`,
"du:hinten":`{n} hält die Laterne.|Du hältst tapfer die rote Laterne. Einer muss ja Licht machen.
{n} spielt auf Zeit.|Spielst du auf Zeit? Oder ist das schon alles?
{n}: sicher auf dem letzten Platz.|Den letzten Platz kann dir so schnell keiner nehmen. Glückwunsch.
{n} macht es spannend. Von unten.|Du machst es spannend. Allerdings nur von unten.`,
"du:auf":`{n} überholt!|Du hast überholt! Und sogar geblinkt.
{n} auf dem Weg nach oben.|Es geht aufwärts mit dir. Ich hatte das Gegenteil schon ausgedruckt.
{n} ist plötzlich da.|Wo kommst du denn plötzlich her? Aus der Kategorie hoffnungslos?
{n} macht Plätze gut.|Du machst Plätze gut. Weiter so, dann wird es fast noch peinlich für die anderen.
{n} dreht auf.|Du drehst ja auf! Hat dir jemand das Handy richtig herum gegeben?`,
"du:ab":`{n} winkt den anderen nach.|Die anderen ziehen vorbei, und du winkst. Das ist immerhin höflich.
{n} gibt großzügig Plätze ab.|Du verschenkst Plätze. So großzügig war hier noch niemand.
{n} hatte schon bessere Runden.|Du hattest schon bessere Runden. Ehrlich gesagt fast nur bessere.
{n} auf Talfahrt.|Es geht bergab. Genieß die Aussicht, sie wird gleich schlechter.
{n}: Rückwärtsgang gefunden.|Du hast den Rückwärtsgang gefunden. Den Vorwärtsgang erkennt man am Nachdenken.`,
weiter:`Bereit? Dann drücken.|Wer bereit ist, drückt. Wer nicht bereit ist, auch.
Der Applaus ist vorbei.|Der Applaus ist vorbei. Falls ihr auf ihn gewartet habt.
Genug gelitten.|Genug gelitten. Die nächste Frage möchte auch noch falsch beantwortet werden.
Der Thron staubt ein.|Der Thron staubt langsam ein. Bitte auf Bereit drücken.
Atmen. Drücken. Weiter.|Einatmen. Ausatmen. Drücken. So einfach kann ein Leben sein.`,
eile:`Der Daumen, bitte!|Der Daumen, bitte! Er weiß, was zu tun ist.
Schnell jetzt.|Schnell jetzt! Falsch entscheiden könnt ihr auch zügig.
Ene, mene, muh.|Ene, mene, muh. So entscheidet ihr doch sonst auch.
Noch jemand ohne Meinung?|Hat hier noch jemand keine Meinung? Das ist ja ganz neu.
Gleich entscheidet das Los.|Gleich entscheidet das Los. Das hat wenigstens Erfahrung.`,
null:`Keiner. Wirklich keiner.|Keiner wusste es. <short pause> Ich lasse das kurz im Raum stehen.
Null Treffer. Volle Überzeugung.|Null Treffer. Aber mit voller Überzeugung getippt, das muss man euch lassen.
Kollektives Nein.|Ein kollektives Nein. So viel Zusammenhalt hätte ich euch gar nicht zugetraut.`,
alle:`Alle richtig. Gruselig.|Alle richtig. Das ist mir nicht geheuer.
Alle? Einfach so?|Alle richtig? Einfach so? Dann war die Frage wohl für Kinder.
Geschlossen gewusst.|Alle haben es gewusst. Ich werde den Schwierigkeitsgrad an eure Eltern melden.
Kein einziger Fehler.|Kein einziger Fehler. Ich weiß gar nicht, wohin mit meinem Spott.`,
paar:`Einige wussten es.|Einige wussten es. Die anderen dürfen kurz so tun, als ob.
Gemischtes Ergebnis.|Ein gemischtes Ergebnis. Wie der Salat, den hier niemand bestellt hat.
Halb Hof, halb Hofnarr.|Die einen glänzen, die anderen spiegeln sich darin.`,
k:`Internet-Quoten raten!|Jetzt wird geschätzt, was das Internet sich so ansieht. <sigh> Fürchtet euch.
Wer schaut denn so etwas?|Gleich seht ihr ein Video. Fragt nicht nach dem Sinn, fragt nach den Klicks.
Klicks, Klicks, Klicks.|Irgendjemand hat das hochgeladen. Und irgendjemand hat es angesehen. Aber wie viele?`,
x:`Zeit für schöne Lügen.|Ein Fremdwort! Lügt bitte so schön, dass es die anderen lernen.
Klugscheißen erlaubt.|Heute ist Klugscheißen ausdrücklich erlaubt. Auch ohne Ahnung. Gerade ohne Ahnung.
Wer am besten schwindelt, gewinnt.|Erfindet eine Bedeutung. Ihr kennt das aus euren Lebensläufen.`,
s:`Daumen in den Wind!|Jetzt wird geschätzt. Daumen in den Wind und Augen zu.
Zahlen, bitte.|Zahlen, bitte. Irgendeine habt ihr sicher schon einmal gehört.
Knapp daneben zählt.|Beim Schätzen zählt auch knapp daneben. Also genau euer Fachgebiet.`,
r:`Ordnung, bitte!|Ordnung, bitte! Denkt an euren Kleiderschrank und macht dann das Gegenteil.
Eins, zwei, drei, vier.|Vier Dinge, eine Reihenfolge. Bis vier zählen setze ich voraus.
Sortieren für Fortgeschrittene.|Jetzt wird sortiert. Wer Socken paart, ist klar im Vorteil.`,
g:`Schluss mit Denken.|Schluss mit Denken, jetzt wird gedrückt. Ich höre das kollektive Aufatmen.
Daumen vor Hirn.|Ein Minispiel! Hier zählt der Daumen, nicht das Hirn. Ihr seid gerettet.
Handy fest, Zähne zusammen.|Handy festhalten, Zähne zusammenbeißen. Es wird albern.`
};
for(var k in R){SPRUECHE[k]=(SPRUECHE[k]||[]).concat(R[k].split("\n").map(function(z){var t=z.split("|");return{b:t[0],s:t[1]||t[0]}}))}
})();
