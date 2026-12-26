// Sprüche zu den neuen Themen, Minispielen und Partyrunden. Gleiche Schreibweise wie in sprueche2.js
(function(){
var R={
"w:c":`Auto und Verkehr. Bitte rechts ranfahren.|Auto und Verkehr! Die meisten hier parken ja nach Gehör.
Auto und Verkehr. Blinken hilft.|Auto und Verkehr! Der Blinker ist übrigens kein Zierlicht.`,
"w:d":`Deutschland. Ihr wohnt hier. Angeblich.|Deutschland! Ihr wohnt hier. Das heißt aber offensichtlich nichts.
Deutschland. Mit Kehrwoche.|Deutschland! Das Land der Dichter und Denker. <short pause> Und euch.`,
"w:i":`Marken und Werbung. Hirngewaschen?|Marken und Werbung! Endlich lohnt sich das Fernsehen in der Werbepause.
Marken und Werbung. Ihr kauft ja alles.|Marken und Werbung! Ihr fallt doch auf jedes Sonderangebot herein.`,
"w:j":`Feste und Bräuche. Prost Mahlzeit.|Feste und Bräuche! Feiern könnt ihr ja. Wissen, warum, das ist die Frage.
Feste und Bräuche. Mit Verwandtschaft.|Feste und Bräuche! Also Streit mit der Verwandtschaft, nur mit Kerzen.`,
"w:v":`Krimi und Verbrechen. Alibi bereit?|Krimi und Verbrechen! Wo wart ihr gestern Abend zwischen acht und zehn?
Krimi und Verbrechen. Der Gärtner war's nicht.|Krimi und Verbrechen! Und wieder seid ihr euer eigener schlimmster Feind.`,
"w:x":`Weltall. Viel leerer Raum. Kennt ihr ja.|Das Weltall! Unendliche Leere. Einige von euch tragen sie zwischen den Ohren.
Weltall. Houston, wir haben Probleme.|Das Weltall! Houston, wir haben gleich zehn Probleme. Sie sitzen auf dem Sofa.`,
"w:y":`Mythen und Sagen. Alles erfunden. Wie euer Lebenslauf.|Mythen und Sagen! Alles frei erfunden. Also wie euer Lebenslauf.
Mythen und Sagen. Götter, hilf!|Mythen und Sagen! Selbst die Götter schauen hier gleich weg.`,
"w:q":`Rekorde. Schneller, höher, ahnungsloser.|Rekorde! Schneller, höher, weiter. Und ihr: langsamer, tiefer, ahnungsloser.
Rekorde. Ihr haltet auch einen.|Rekorde! Ihr haltet auch einen. Aber den verrate ich erst am Schluss.`,
g:`Minispiel! Handy gerade halten.|Minispiel! Jetzt zählt nicht mehr der Kopf. Eure Chance!
Minispiel! Daumen aufwärmen.|Minispiel! Bitte einmal die Daumen dehnen. Verletzungen zahlt die Kasse nicht.
Minispiel! Finger weg vom Nachbarn.|Minispiel! Alle gleichzeitig, alle am eigenen Handy. Schubsen ist verboten. Offiziell.
Minispiel! Endlich ohne Bildung.|Minispiel! Ganz ohne Allgemeinbildung. Ich höre euch bis hierher aufatmen.
Minispiel! Zeigt, was ihr könnt. Also kurz.|Minispiel! Zeigt, was ihr könnt. Das dürfte schnell gehen.`,
"g:t":`Reaktionstest. Wach werden!|Reaktionstest! Tippt, sobald es grün wird. Nicht vorher. Ja, ich meine genau dich.
Reaktionstest. Faultiere haben Startverbot.|Reaktionstest! Grün heißt drücken. Rot heißt warten. Mehr müsst ihr heute nicht verstehen.`,
"g:s":`Stoppuhr im Kopf. Tick, tack.|Stoppuhr im Kopf! Stoppt genau bei der gesuchten Zeit. Die Uhr verschwindet, eure Hoffnung gleich auch.`,
"g:z":`Zahlenjagd. Zählen könnt ihr ja. Oder?|Zahlenjagd! Von eins bis sechzehn, der Reihe nach. Das ist Stoff der ersten Klasse. Viel Glück!`,
"g:f":`Farbenfalle. Nicht lesen!|Farbenfalle! Nicht lesen, nur hinsehen. Nicht lesen, das müsste euch doch liegen.`,
"g:w":`Wahr oder Quatsch? Wischen!|Wahr oder Quatsch! Rechts ist wahr, links ist Quatsch. Wischen könnt ihr ja, das weiß ich aus euren Dating-Apps.`,
"g:b":`Augenmaß. Wie beim Einparken.|Augenmaß! Zieht den Balken auf den richtigen Anteil. Wer so einparkt, der hat auch Beulen.`,
"g:a":`Buchstabensalat. Mit Dressing.|Buchstabensalat! Bringt die Buchstaben in Ordnung. Euer Leben machen wir später.`,
"g:k":`Kopfrechnen. Ohne Finger!|Kopfrechnen! Und nein, die Finger zählen nicht als Kopf.`,
"g:m":`Merk dir was. Irgendwas.|Merk dir was! Felder leuchten auf, ihr tippt sie nach. Ein Goldfisch schafft übrigens vier.`,
"g:p":`Paare finden. Hier klappt's vielleicht.|Paare finden! Vielleicht klappt es ja wenigstens hier mit dem Partner fürs Leben.`,
"g:l":`Ballon-Zocker. Gier ist gut. Bis zum Knall.|Ballon-Zocker! Gedrückt halten pumpt ihn auf. Wer zu gierig ist, steht mit nichts da. Wie an der Börse.`,
"p:w":`Wer von euch? Jetzt wird's persönlich.|Wer von euch? Jetzt wird abgestimmt, und zwar übereinander. Ich liebe diesen Teil!
Wer von euch? Freundschaften in Gefahr.|Wer von euch? Danach redet hier vielleicht keiner mehr miteinander. Herrlich.`,
"p:e":`Entweder oder. Denkt wie die Masse.|Entweder oder! Es gewinnt die Mehrheit. Eigene Meinung ist hier ausnahmsweise hinderlich.
Entweder oder. Schwarm ohne Intelligenz.|Entweder oder! Testen wir mal eure Schwarmintelligenz. Also den Schwarm.`,
"p:m":`Meme-Schmiede. Seid lustig. Bitte.|Meme-Schmiede! Schreibt einen Spruch zum Bild. Er sollte lustig sein. Ich weiß, das ist viel verlangt.
Meme-Schmiede. Kunst trifft Quatsch.|Meme-Schmiede! Jahrhunderte alte Kunst, und gleich kommt ihr und macht sie kaputt.`,
schreibm:`Schreibt den besten Spruch!|Her mit euren Sprüchen! Die Latte hängt niedrig. Sie liegt eigentlich auf dem Boden.
Seid witzig. Jetzt.|Und jetzt: witzig sein. Auf Knopfdruck. Kein Druck. <short pause> Doch, Druck.
Was fällt euch dazu ein?|Schreibt auf, was euch dazu einfällt. Und dann denkt noch mal kurz darüber nach, ob ihr das wirklich abschickt.`,
wortm:`Welcher Spruch ist der beste?|Stimmt ab! Welcher ist der beste? Für den eigenen stimmen geht nicht. Netter Versuch.
Wählt das kleinste Übel.|Stimmt ab. Wenn alle schlecht sind, nehmt den kürzesten.
Humor ist Geschmackssache. Leider.|So, das ist also euer Humor. <sigh> Stimmt trotzdem ab.`,
meme:`{n} hat Humor. Beweisbar.|Der Saal hat gelacht! Oder gehustet. Auf jeden Fall gibt es Punkte.
Publikumsliebling: {n}.|Das Publikum hat gewählt. Über Geschmack streiten wir später.
{n} liefert ab.|Das war tatsächlich lustig. Ich bin selbst überrascht.`,
memenull:`Keine Stimme. Kein Lacher.|Keine einzige Stimme. Das war also der Humor des Abends. Er ruhe in Frieden.`,
mehrheit:`Die Masse hat gesprochen.|Die Mehrheit hat entschieden. Das heißt nicht, dass sie recht hat. Schaut euch an, wer hier sitzt.
So viel Einigkeit. Unheimlich.|Sieh an, ihr seid euch mal einig. Rot im Kalender anstreichen.
Mit dem Strom geschwommen.|Punkte fürs Mitlaufen! Eine Schafherde wäre stolz auf euch.`,
uneinig:`Völlig zerstritten. Wunderbar.|Keine Mehrheit! So stelle ich mir eure Urlaubsplanung vor.
Jeder will was anderes.|Alle wollen etwas anderes. Wie habt ihr euch heute nur auf Pizza geeinigt?`,
"du:gewaehlt":`{n}. Der Saal ist sich einig.|Der ganze Saal hat dich gewählt. Widerspruch zwecklos.
{n}, sie kennen dich zu gut.|Sie haben nicht mal gezögert. Sie kennen dich einfach zu gut.
Eindeutig {n}.|Ganz eindeutig du. Und du weißt es auch.
{n}: Glückwunsch? Beileid?|Herzlichen Glückwunsch! Oder mein Beileid. Such dir etwas aus.
{n} schaut ganz unschuldig.|Schau nicht so überrascht. Alle anderen sind es auch nicht.`,
"du:spiel":`{n}: zwei linke Daumen.|Zwei linke Daumen. Und beide sind eingeschlafen.
{n} kam, sah und verhedderte sich.|Du kamst, du sahst, du hast dich verheddert.
{n}: Das Handy ist nicht schuld.|Nein, es lag nicht am Handy. Nein, auch nicht am Licht.
{n} hat das Tutorial übersprungen.|Hast du die Anleitung übersprungen? Es waren zwei Sätze.
{n}: Opa wäre schneller.|Dein Opa wäre schneller gewesen. Mit Handschuhen.
{n} spielt im Energiesparmodus.|Läufst du im Energiesparmodus?
{n}, das war Zeitlupe.|Ich dachte erst, das ist die Zeitlupe. Dann war es doch dein Tempo.
{n} hat gekämpft. Gegen sich.|Du hast tapfer gekämpft. Vor allem gegen dich selbst.`,
"du:sieg":`{n}: Fingerfertig!|Diese Finger! Klavierspieler oder Taschendieb?
{n} hat zu viel Freizeit.|Beeindruckend. So gut wird man nur mit sehr viel Freizeit.
{n}: Handy angewachsen.|Bei dir ist das Handy wohl angewachsen. Heute zahlt es sich aus.
{n} zockt alle ab.|Du zockst hier alle ab. Eigentlich müsste ich dich sperren.
{n}: Profi ohne Vertrag.|Ganz großes Daumenkino! Wo kann man dich buchen?`,
"du:meme":`{n}, der Humor sitzt.|Das war richtig gut. Von wem hast du es geklaut?
{n}: Komiker im Nebenberuf.|Du solltest auf die Bühne. Also weit weg von hier.
Lacher für {n}.|Die meisten Stimmen für dich! Dein Therapeut hatte recht, du kompensierst mit Humor.`,
"du:stumm":`{n}: keine Stimme. Autsch.|Keine einzige Stimme für dich. Selbst Mitleid war aus.
{n} fand es bestimmt lustig.|Du fandest das bestimmt lustig. Damit warst du allein.`,
gruss:`{n} mit neuem Gesicht. Mutig.|Und da kommt schon der Nächste, der glaubt, er hätte hier Chancen.
{n}. Der Hof seufzt.|Der Hof begrüßt dich. Er tut wenigstens so.
{n} ist gelandet.|Neuer Gast, neue Hoffnung. Ich gebe ihr zehn Minuten.`,
wahl:`Wählt mit Verstand. Falls vorhanden.|Wählt mit Verstand. Oder nehmt den vom Nachbarn.
Die Qual der Wahl. Meine Qual.|Man nennt es die Qual der Wahl. Und ich muss dabei zusehen.
Eins davon könnt ihr. Vielleicht.|Statistisch gesehen könnt ihr eins davon. Die Statistik kennt euch aber nicht.
Zögern hilft euch auch nicht.|Zögern bringt nichts. Wissen wächst nicht in fünfzehn Sekunden.
Nehmt das, was ihr aussprechen könnt.|Nehmt einfach das Thema, das ihr aussprechen könnt.`,
null:`Bildungsministerium am Apparat.|Moment, das Telefon. <short pause> Es ist das Bildungsministerium. Sie weinen.
Setzen, sechs. Alle.|Setzen. Sechs. Alle miteinander.
Das bleibt unter uns.|Ich erzähle das niemandem. Man würde es mir auch nicht glauben.
Neue Antwortmöglichkeit: E wie Elend.|Ich ergänze eine fünfte Antwort. E, wie Elend.
Ihr habt es wenigstens versucht. Haben wir?|Ihr habt es wenigstens versucht. <short pause> Habt ihr doch, oder?`,
paar:`{n} retten den Abend.|Ein paar retten den Abend. Die anderen retten das Buffet.
{n} dürfen grinsen.|Die Richtigen dürfen jetzt grinsen. Die anderen bitte so tun, als wäre nichts.
{n}: ja. Der Rest: äh.|Die einen sagen ja, die anderen sagen äh.
Treffer: {n}.|Volltreffer für die einen. Volle Deckung für die anderen.`,
alle:`Alle richtig. Ist Schulung heute?|Alle richtig! Hat hier jemand heimlich Volkshochschule gemacht?
Alle. Ich bin gerührt. Kurz.|Alle richtig. Ich habe da etwas im Auge. <short pause> Nein, doch nicht.`,
"du:falsch":`{n} hat Google enttäuscht.|Sogar deine Suchmaschine schämt sich für dich.
{n}: Hauptsache selbstbewusst.|Kein Wissen, aber viel Selbstbewusstsein. So wird man Chef.
{n}, das üben wir noch.|Das üben wir noch. Du hast ja noch ein paar Jahrzehnte.
{n} hat es gefühlt. Falsch gefühlt.|Du hast auf dein Gefühl gehört. Dein Gefühl hat dich angelogen.
{n}: Diagnose Halbwissen.|Diagnose: Halbwissen. Und zwar die falsche Hälfte.
{n} macht Mut. Den Gegnern.|Du machst allen Mut. Vor allem deinen Gegnern.
„{a}“. Klar, {n}.|Klar. Und die Erde ist eine Scheibe.
{n}: Verirrt auf hohem Niveau.|Du hast dich verirrt. In einer Frage mit vier Antworten.
{n} braucht einen Telefonjoker.|Du bräuchtest einen Telefonjoker. Am besten für den ganzen Abend.
{n}: schlau geguckt, daneben getippt.|Dein Gesicht sah so klug aus. Und dann kam der Daumen.`,
"du:nur":`{n} macht sein eigenes Ding.|Alle gehen nach links, du gehst nach rechts. Gegen die Wand.
{n}: exklusive Fehlanzeige.|Diese falsche Antwort gehört dir ganz allein. Ein Einzelstück!`,
"du:lauf":`{n} spielt allein weiter.|Sollen wir anderen gehen? Du kommst ja offenbar ohne uns zurecht.
{n}: unaushaltbar gut.|Du bist unausstehlich gut. Ich betone: unausstehlich.`,
"du:letzt":`{n} bewacht die rote Laterne.|Die rote Laterne steht dir. Sie bringt deine Verzweiflung zum Leuchten.
{n}: Ehrenplatz neben der Tür.|Von deinem Platz aus hast du es wenigstens nicht weit zur Tür.`
};
Object.keys(R).forEach(function(k){SPRUECHE[k]=(SPRUECHE[k]||[]).concat(R[k].split("\n").map(function(z){var i=z.indexOf("|");return{b:z.slice(0,i),s:z.slice(i+1)}}))});
})();
