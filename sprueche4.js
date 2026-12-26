// Zwischenrufe, Übergänge und Nachschub für den Herold. Gleiche Schreibweise wie in sprueche2.js
// auf / ab: kurze Bausteine, die vor oder hinter einen persönlichen Spruch gehängt werden. So klingt derselbe Spruch jedes Mal anders.
(function(){
var R={
auf:`Meine Güte!
Och nö.
Ganz ehrlich?
Halt, stopp!
Ach du liebe Zeit.
Moment mal.
Nicht dein Ernst.
Na, na, na.
Hört, hört!
Aha.
Tja.
Du meine Güte, was war das?
Ich fasse es nicht.
Augen zu und durch.
Oh weh, oh weh.
Komm mal kurz her.
Schau mich an.
Setz dich lieber.
Jetzt mal unter uns.
Soll ich ehrlich sein?
Atme tief durch.
Bitte nicht weinen.
Ich sage es, wie es ist.
Ach, Mensch.`,
ab:`Applaus, bitte!
Ich notiere das.
Weitermachen.
Nichts für ungut.
Mit freundlichen Grüßen, der Hof.
Ist nur Spaß. Teilweise.
Das bleibt hängen.
Der Nächste, bitte.
Trotzdem schön, dass du da bist.
So. Das musste mal raus.
Ich habe dich gewarnt.
Kein Kommentar.
Darauf einen Schluck Wasser.
Und das vor allen Leuten.
Das kommt in den Jahresrückblick.
Ich leide mit. Ein bisschen.
Bitte lächeln!
Und jetzt alle so tun, als wäre nichts.
Meine Mutter schaut zu!
Ich habe auch Gefühle.`,
warte:`Kommt noch jemand?|Kommt noch jemand? Oder war das schon die ganze Elite?
Ich stehe hier. In Strumpfhosen.|Ich stehe hier übrigens in Strumpfhosen. Es zieht. Könnten wir bitte anfangen?
Warteschleife. Nur ohne Musik.|Sie befinden sich in der Warteschleife. Der nächste freie Herold ist gleich für Sie da.
Der Thron setzt Staub an.|Der Thron setzt langsam Staub an. Drückt doch einfach mal auf Bereit.
Bereit? Bereit! Bereit?|Seid ihr bereit? <short pause> Das war keine Stilfrage. Da ist ein Knopf.
Ich zähle Kerzen. Es sind acht.|Ich habe jetzt alle Kerzen im Saal gezählt. Zweimal.
Figur aussuchen, nicht heiraten.|Ihr sollt euch eine Figur aussuchen. Nicht heiraten.
Snacks holen gilt nicht als Taktik.|Wer jetzt noch schnell Snacks holt, bringt mir bitte etwas mit.
Früher war mehr Tempo.|Früher wurden Königreiche schneller erobert, als ihr hier auf Bereit drückt.
Ich übe schon mal Mitleid.|Ich nutze die Zeit und übe schon mal meinen mitleidigen Blick.`,
"du:warte":`Alle warten auf {n}.|Alle warten auf dich. Ja, alle. Dreh dich ruhig um.
{n}, Knopf drücken. Einer reicht.|Da ist ein Knopf auf deinem Handy. Ein einziger. Du schaffst das.
{n} braucht eine Extraeinladung.|Brauchst du eine schriftliche Einladung? Mit Wachssiegel?
{n}, wir altern.|Wir altern hier. Drück bitte, solange wir noch alle Zähne haben.
{n} hält den Hof auf.|Du hältst gerade ein ganzes Königreich auf. Wie fühlt sich das an?
{n}: Rechtes Ende vom Arm benutzen.|Am Ende deines Arms ist ein Finger. Benutze ihn.
{n}, noch wach?|Hallo? Klopf, klopf. Ist da oben jemand zu Hause?
{n} macht wohl gerade Kaffee.|Wenn du gerade Kaffee machst: schwarz, ohne Zucker, danke.`,
weiter:`Weiter geht's. Theoretisch.|Es könnte weitergehen. Theoretisch. Praktisch müsstet ihr drücken.
Genug gestaunt?|Genug gestaunt? Dann bitte einmal auf Bereit.
Die Antwort ändert sich nicht mehr.|Ihr könnt die Lösung noch so lange anstarren. Sie ändert sich nicht mehr.
Diskutiert ihr noch? Ich habe recht.|Falls ihr noch diskutiert: Ich habe recht. Immer. Weiter bitte.
Der Hof gähnt.|Der Hof gähnt. Der Thron gähnt. Sogar die Kerzen gähnen.
Pause? Wer hat Pause gesagt?|Hat irgendjemand Pause gesagt? Ich nämlich nicht.`,
zeit:`Zehn Sekunden!|Noch zehn Sekunden!
Die Zeit läuft. Ihr nicht.|Die Zeit läuft! Ihr offensichtlich nicht.
Gleich ist Schluss!|Gleich ist Schluss! Irgendetwas drücken ist besser als nichts.
Tick, tack.|Tick. Tack. Tick. Tack. Das ist übrigens euer Puls.
Letzte Chance!|Letzte Chance! Im Zweifel die Antwort, die am teuersten klingt.
Beeilung!|Beeilung! Nachdenken hat bisher ja auch nicht geholfen.
Wer jetzt nicht tippt, hat schon verloren.|Wer jetzt nicht tippt, hat schon verloren. Wer tippt, vermutlich auch.
Endspurt!|Endspurt! Daumen raus und Augen zu.`,
eile:`Wählt! Irgendwas!|Wählt jetzt! Sonst wähle ich. Und ich bin nachtragend.
Unentschlossen wie vor dem Kühlschrank.|So steht ihr auch nachts vor dem Kühlschrank, oder?
Fünf Sekunden. Mehr nicht.|Noch fünf Sekunden! Drei Karten, ein Daumen, los.
Ich lose gleich aus.|Ich lose gleich aus. Und mein Los ist nie auf eurer Seite.`,
federn:`Halbzeit beim Lügen.|Die halbe Zeit ist um. Und? Schon glaubhaft gelogen?
Kratz, kratz. Die Federn kratzen.|Ich höre Federn kratzen. Und Gehirne.
Rechtschreibung zählt nicht. Zum Glück.|Rechtschreibung zählt nicht. Das dürfte einige sehr erleichtern.
Kürzer ist besser. Meistens.|Haltet euch kurz. Lügen haben schließlich kurze Beine.
Nicht spicken beim Nachbarn!|Nicht beim Nachbarn abschreiben! Der hat auch nichts.
Es muss kein Roman werden.|Das muss kein Roman werden. Ein Satz. Subjekt, Prädikat, Peinlichkeit.`,
"du:ruf":`{n} wirft mit Zwischenrufen.|Danke für den Zwischenruf. Die Beschwerdestelle hat leider geschlossen.
{n} hat etwas zu sagen. Leider.|Du hast ja viel zu sagen. Wenn du nur beim Antworten auch so flott wärst.
{n}, Ruhe auf den billigen Plätzen!|Ruhe da hinten auf den billigen Plätzen!
{n} kann Knöpfe drücken. Sieh an.|Ach, Knöpfe drücken kannst du also doch.
{n}: Zwischenruf des Abends.|Sehr geistreich. Hast du das selbst geschrieben? Ach nein, das war ein Knopf.
{n} macht Stimmung.|Endlich macht hier mal jemand Stimmung. Es ist nur die falsche.
{n}, der Hofnarr bin ich.|Vorsicht, für die Witze hier bin ich zuständig.
{n} stört. Charmant.|Ich lasse mich nicht unterbrechen. <short pause> So. Jetzt habe ich den Faden verloren. Danke.`,
"du:selfie":`{n} zeigt Gesicht. Mutig!|Oh, ein Selfie! Mutig. Sehr, sehr mutig.
{n}: Das ist also das Gesicht.|Das ist also dein Gesicht. Gut. Damit können wir arbeiten.
{n} ohne Filter. Respekt.|Ganz ohne Filter? Respekt. Und mein Beileid an die Kamera.
{n}: Passfoto für den Pranger.|Wunderbar. Das hängen wir in den Thronsaal. Neben den Notausgang.
{n} war beim Hofmaler.|Der Hofmaler hat gekündigt. Er sagt, das war sein Limit.
{n}: Krone sitzt, Blick nicht.|Die Krone sitzt perfekt. Am Rest arbeiten wir noch.`,
vor:`Nächstes Thema!|Also, nächstes Thema! Wählt.
Handys raus, wählen!|Handys hoch und wählen, bitte!
Neue Karten, neues Unglück.|Neue Karten, neues Unglück. Wählt!
Und jetzt: abstimmen.|Und jetzt wird abgestimmt.`,
halb:`Halbzeit!|Halbzeit! Die gute Nachricht: Ihr habt schon die Hälfte geschafft. Die schlechte: So sah es auch aus.
Halbzeit. Der Trainer schweigt.|Halbzeit! Wäre ich euer Trainer, ich würde jetzt einfach nach Hause fahren.
Halbzeit. Noch ist alles drin.|Halbzeit! Rechnerisch kann hier noch jeder gewinnen. Menschlich habe ich Zweifel.
Halbzeit. Kurz die Würde sortieren.|Halbzeit! Kurz trinken, kurz schütteln, kurz die Würde sortieren.`,
gleich:`Gleichstand an der Spitze!|Gleichstand an der Spitze! Zwei Dickköpfe, ein Thron. Ich hole Popcorn.
Oben ist es eng.|Ganz oben ist es verdammt eng. Bitte nicht schubsen. Oder doch, das wäre unterhaltsam.
Kopf an Kopf!|Kopf an Kopf! Zumindest von den Köpfen sind genug da.`,
"du:vorn":`{n} liegt vorn. Noch.|Du liegst vorn. Genieß es. Von da oben fällt man am schönsten.
{n} hat schon die Krone poliert.|Du hast doch heimlich schon die Krone poliert. Ich sehe Fingerabdrücke.
Alle gegen {n}!|Du führst. Damit kennen alle anderen jetzt ihr gemeinsames Ziel.
{n} thront. Fast.|Sitz gerade! So gut wie heute wird es für dich nie wieder.
{n} führt. Der Hof ist verwirrt.|Du führst tatsächlich. Ich habe dreimal nachgerechnet.
{n}: ganz oben, dünne Luft.|Dünne Luft da oben, nicht wahr? Das erklärt auch deinen Blick.`,
"du:hinten":`{n}, von hinten sieht man alles.|Von deinem Platz aus hat man alle gut im Blick. Vor allem ihre Rücken.
{n} startet die Aufholjagd. Irgendwann.|Wann genau beginnt eigentlich deine Aufholjagd? Ich frage für den ganzen Saal.
{n}: Ruhepuls ausgezeichnet.|Letzter Platz und trotzdem so entspannt. Das muss diese Achtsamkeit sein.
{n} spart Kräfte. Alle.|Du sparst deine Kräfte. Sehr klug. Wofür eigentlich?
{n} braucht ein Wunder. Kleines Wunder.|Mathematisch hast du noch Chancen. Aber mit Mathematik war es ja auch schwierig.
Kopf hoch, {n}!|Kopf hoch! Dann sieht man wenigstens die Tränen nicht.`,
"du:auf":`{n} klettert!|Du kletterst ja! Und das ganz ohne Räuberleiter.
{n} kommt von hinten.|Von ganz hinten nach vorn. Hast du etwa angefangen, die Fragen zu lesen?
{n} wacht auf.|Guten Morgen! Schön, dass du jetzt auch mitspielst.
{n}: Aufzug gefunden.|Du hast wohl den Aufzug gefunden. Die anderen nehmen noch die Treppe.`,
"du:ab":`{n} rutscht ab.|Eben warst du doch noch weiter oben. Hast du etwas verloren? Zum Beispiel den Faden?
{n} im freien Fall.|Das nennt man freien Fall. Bitte die Arme anlegen.
{n} nimmt die Rutsche.|Andere nehmen die Treppe nach unten. Du nimmst die Rutsche.
{n}: Abstieg mit Stil.|Man muss auch absteigen können. Und das kannst du wirklich.`,
"du:fast":`{n} steht kurz vorm Thron!|Nur noch eine Stufe! Jetzt bloß nicht nachdenken. Das ging bisher immer schief.
{n} riecht schon den Samt.|Du riechst schon das Samtkissen, oder? Finger weg, noch gehört es dir nicht.
Haltet {n} auf!|Haltet diese Person auf! Sonst muss ich nachher Majestät sagen.
{n}: eine Stufe noch.|Eine Stufe noch! Historisch gesehen stolpert man genau da.`,
"du:unten":`{n}: der Hof dankt fürs Mitspielen.|Und ein besonderer Dank an den letzten Platz. Ohne dich hätten die anderen niemanden zum Hinabschauen.
{n} bekommt den Trostpreis. Trost.|Für dich gibt es den Trostpreis. Er besteht aus Trost. Und selbst der ist knapp.
{n}: Sieger der Herzen. Ganz knapp nicht.|Du bist der Sieger der Herzen. Ach nein, ich lese gerade: auch da nur Platz zwei.
{n} fegt den Saal.|Wer verliert, fegt den Saal. Der Besen steht hinten links.
{n}, nächstes Mal. Vielleicht.|Beim nächsten Mal wird es besser. Es kann ja kaum anders.
{n}: Dabei gewesen!|Du warst dabei. Das ist auch schon das Netteste, was mir einfällt.`,
start:`Der Hof tagt. Bitte aufrecht sitzen.|Der Hof tagt! Bitte aufrecht sitzen und den Bauch einziehen. Wer am Ende die meisten Stufen schafft, bekommt den Thron. Welches Thema wollt ihr?
Willkommen zur Volksbelustigung.|Willkommen zur heutigen Volksbelustigung. Das Volk bin ich. Und nun belustigt mich. Wählt ein Thema!
Guten Abend, Hoheiten in Ausbildung.|Guten Abend, ihr Hoheiten in Ausbildung! Probezeit ist heute, übernommen wird höchstens einer. Womit fangen wir an?
Ich habe eure Lebensläufe gelesen.|Ich habe vorab eure Lebensläufe gelesen. <laugh> Verzeihung. Wählt bitte das erste Thema.`,
wahl:`Links, Mitte, rechts. Wie beim Einparken.|Links, Mitte oder rechts. Wie beim Einparken, nur mit weniger Blechschaden.
Der Koch empfiehlt nichts davon.|Der Küchenchef empfiehlt heute: nichts davon. Wählt trotzdem.
Wählt etwas, das ihr könnt. Haha.|Wählt doch mal etwas, das ihr könnt. <laugh> Entschuldigung. Der war gemein.
Ich sehe Schweiß.|Ich sehe Schweißperlen. Dabei ist das erst die Themenwahl.
Bauchgefühl! Kopfgefühl habt ihr ja nicht.|Hört auf euren Bauch. Der hat heute schon mehr geleistet als der Kopf.
Das Orakel sagt: autsch.|Ich habe das Orakel befragt. Es sagte nur: autsch.
Neue Runde. Alte Schwächen.|Neue Runde, alte Schwächen. Wo darf ich den Finger hineinlegen?
Eure Wahl. Eure Schuld.|Eure Wahl. Eure Schuld. Das halten wir schriftlich fest.`,
wahl1:`{n} hat die Macht. Kurz.|Eine Person, eine Entscheidung, viele Opfer. So mag ich das.
{n} wählt. Flehen erlaubt.|Ihr anderen dürft jetzt flehen. Knien ist freiwillig, macht aber Eindruck.
{n} am Steuer. Anschnallen.|Bitte anschnallen. Jemand Neues sitzt am Steuer.`,
letzte:`Letzte Runde! Jetzt oder nie.|Letzte Runde! Jetzt oder nie. Bei den meisten tippe ich auf nie.
Letzte Runde. Taschentücher bereit.|Letzte Runde! Legt schon mal die Taschentücher bereit. Und die Ausreden.
Letzte Runde. Endspurt im Schlafanzug.|Letzte Runde! Zeigt noch einmal alles, was ihr habt. Danach haben wir ja noch Zeit übrig.`,
schreib:`Dichtung und Wahrheit. Mehr Dichtung.|Dichtung und Wahrheit! Um die Wahrheit kümmere ich mich. Ihr dichtet.
Stellt euch vor, ihr wärt schlau.|Stellt euch vor, ihr wärt ein Lexikon. Ich weiß, das verlangt Fantasie.
Wer lügt, gewinnt. Wie im Leben.|Heute gilt: Wer am besten lügt, gewinnt. Also alles wie immer.
Schreibt etwas mit Latein.|Kleiner Tipp vom Profi: Es muss langweilig klingen. Dann glaubt es jeder.`,
wort:`Findet die Wahrheit. Viel Glück.|Irgendwo hier versteckt sich die Wahrheit. Sie schämt sich ein bisschen.
Misstraut allen. Vor allem links.|Misstraut allen. Vor allem denen, die gerade so unschuldig aufs Handy schauen.
Alles gelogen. Fast alles.|Fast alles davon ist gelogen. Von Menschen, die euch angeblich mögen.
Einer kichert schon.|Achtet darauf, wer gerade kichert. Das ist meistens der Täter.`,
finale:`Finale! Knie durchdrücken.|Das Finale! Ab jetzt zählen nur noch Stufen. Richtig heißt eine hinauf, am schnellsten richtig heißt zwei. Bitte nicht auf die Schleppe treten.
Das Finale. Oben ist nur ein Kissen.|Das große Finale! Oben steht ein Thron, und darauf liegt genau ein Kissen. Macht das unter euch aus.
Finale. Treppensteigen fürs Gehirn.|Das Finale! Treppensteigen, nur mit dem Kopf. Für manche hier ein ganz neuer Muskel.`,
ende:`{n} ist gekrönt. Umtausch ausgeschlossen.|Und damit steht es fest! Wir haben eine neue Majestät. Umtausch leider ausgeschlossen.
Verneigt euch vor {n}!|Verneigt euch! Tiefer. Noch tiefer. Danke, das reicht, jetzt wird es albern.
{n} auf dem Thron. Kissen ist noch warm.|Der Thron ist besetzt! Ab morgen gilt das neue Gesetz: Die Verlierer spülen ab.
{n} regiert. Möge es kurz sein.|Es lebe die neue Regierung! Möge sie weise sein, gerecht und vor allem: kurz.`,
endeviele:`{n} auf einem Stuhl. Wird eng.|Mehrere Sieger auf einem Thron! Ich hoffe, ihr mögt euch. Sehr.
{n} teilen. Wie süß.|Ein geteilter Sieg! Also die Sorte Sieg, bei der keiner richtig angeben darf.`,
null:`Ich schaue mal nach Stellenanzeigen.|Entschuldigt mich kurz. Ich schaue nach Stellenanzeigen für Herolde.
War das Mikro an? Leider ja.|Keiner. Nicht einer. Und das wurde alles aufgezeichnet.
Schwarmdummheit. Erforscht.|Es gibt Schwarmintelligenz. Und dann gibt es euch.
Vier Antworten. Drei falsche. Alle gefunden.|Es gab vier Antworten. Ihr habt zielsicher alle falschen gefunden.
Der Hofnarr war näher dran.|Selbst der Hofnarr lag näher dran. Und der hat geschlafen.
Kurz durchlüften, bitte.|Kann bitte mal jemand ein Fenster aufmachen? Hier fehlt eindeutig Sauerstoff.
Das war Teamarbeit im Danebenliegen.|Alle zusammen daneben. Endlich mal ein Wirgefühl.
Zeugen gesucht.|Falls jemand fragt: Ich war heute gar nicht hier.`,
alle:`Alle richtig. Wer ist hier der Souffleur?|Alle richtig! Wer von euch flüstert? Ich höre doch Geflüster.
Alle! Ich muss die Fragen schwerer machen.|Alle richtig. Gut, dann ziehe ich jetzt andere Saiten auf.
Alle richtig. Und keiner war es.|Alle richtig! Ich bin fast stolz. Vergesst das sofort wieder.
Alle richtig. Der Hof fällt vom Stuhl.|Hört ihr das dumpfe Geräusch? Das war der Hof. Er ist vom Stuhl gefallen.`,
paar:`{n} richtig. Der Rest war körperlich anwesend.|Einige wussten es. Die anderen waren immerhin körperlich anwesend.
Licht und Schatten. Licht: {n}.|Licht und Schatten. Und einige von euch haben sehr viel Schatten.
{n} haben zugehört. Damals, in der Schule.|Manche haben in der Schule zugehört. Andere haben die Tafel bewundert.
Richtig: {n}. Beim Rest war Montag.|Ein paar Treffer. Beim Rest war im Kopf wohl gerade Montag.
{n} jubeln. Leise bitte.|Die Richtigen dürfen jubeln. Leise, bitte. Die anderen trauern.
{n} kennen sich aus. Verdächtig.|Schön, dass wenigstens einige hier Internet haben. Ich meine, Wissen.`,
einer:`Nur {n}. Einsam an der Spitze.|Nur eine richtige Antwort. Einsam ist es da oben. Und so herrlich ruhig.
{n} wusste es. Der Rest googelt noch.|Eine Person wusste es. Alle anderen tun jetzt so, als hätten sie es fast gewusst.
Nur {n}. Bitte alle abschreiben.|Eine richtige Antwort. Ihr anderen: Setzt euch beim nächsten Mal daneben.`,
eine:`{n} hat es. Die andere Seite schweigt.|Eins zu null. Und ich höre von der anderen Seite: gar nichts.
Punkt für {n}. Das gibt Diskussionen.|Einer richtig, einer falsch. Das wird heute Abend noch diskutiert.`,
nah:`{n} hat ein Lineal verschluckt.|Hervorragend geschätzt! Da hat jemand ein Lineal verschluckt.
{n} trifft fast. Fast zu gut.|So nah dran! Entweder Genie oder Spicker. Ich nehme beides.
Gut gezielt, {n}.|Gut gezielt! Alle anderen haben immerhin die Richtung getroffen. Teilweise.`,
weit:`Schätzen heißt nicht würfeln.|Schätzen heißt nicht würfeln. Obwohl, würfeln wäre genauer gewesen.
Alle Zahlen liegen im Nachbarland.|Eure Zahlen liegen nicht daneben. Die liegen im Nachbarland.`,
ordfalsch:`Sortiert wie meine Sockenschublade.|Das ist sortiert wie meine Sockenschublade. Und ich trage Strumpfhosen.
Alphabetisch war es auch nicht.|Falsche Reihenfolge. Von vorn, von hinten und auch rückwärts gelesen.`,
keiner:`Niemand reingefallen. Peinlich fürs Lügen.|Niemand ist hereingefallen. Lügen will gelernt sein. Fragt mal eure Chefs.`,
memenull:`Stille. Eine Grille zirpt.|Hört ihr die Grille? Das war die einzige Reaktion.
Der Witz braucht wohl Anlauf.|Keine Stimme. Vielleicht zündet der Witz ja morgen. In der Dusche.`,
spitze:`{n} überholt. Ohne zu blinken.|Und da wird überholt! Rechts. Ohne zu blinken.
{n} vorn. Die Buchmacher weinen.|Neue Führung! Irgendwo weint gerade ein Buchmacher.`,
"du:falsch":`{n}: Fachkräftemangel, live.|Jetzt verstehe ich endlich das Wort Fachkräftemangel.
{n}: Auf dem Papier sah das gut aus.|Theoretisch hättest du es wissen können. Praktisch sitzt du ja hier.
{n} hat den Plot nicht verstanden.|Du bist wie eine Serie ab Staffel sechs. Viel Aufwand, kein Sinn.
{n}: Mein Toaster hätte das gewusst.|Mein Toaster hätte das gewusst. Und der kann nur Toast.
{n} hat WLAN, aber keinen Empfang.|Volles WLAN, null Empfang. Also bei dir, nicht beim Handy.
„{a}“. {n}, wer tut so was?|Wer tut so etwas? Und warum so selbstbewusst?
{n}: Akku im Kopf bei zwei Prozent.|Dein Kopf meldet: Akku bei zwei Prozent. Bitte anschließen.
{n} war kurz davor. Vor gar nichts.|Du warst ganz kurz davor. <short pause> Vor gar nichts, aber kurz davor.
{n}: Kein Wissen, viel Haltung.|Falsch, aber mit einer Körperhaltung wie ein Professor.
{n} gibt Rätsel auf. Löst keine.|Du gibst uns Rätsel auf. Lösen wäre heute die Aufgabe gewesen.
{n}: Bitte neu starten.|Hast du schon versucht, dich aus- und wieder einzuschalten?
{n} hat auf die Uhr getippt. Oder so.|Ich glaube, du wolltest nur eine Fliege erschlagen. Sag einfach ja.
{n}: Ich hatte gehofft.|Ich hatte so gehofft. <sigh> Mein Fehler.
{n}: Zeugnis der achten Klasse, erklärt.|Langsam verstehe ich dein altes Zeugnis. Und deine Lehrer.`,
"du:lahm":`{n}: Ladebalken bei elf Prozent.|Dein Ladebalken steht bei elf Prozent. Seit einer Minute.
{n} schweigt. Weise oder ratlos?|Schweigen kann weise wirken. Bei dir wirkt es ratlos.
{n} spart Datenvolumen.|Sparst du Datenvolumen? Eine Antwort kostet fast nichts.
{n}: Handy am Ohr gehabt?|Man tippt mit dem Finger drauf. Vorn. Auf die leuchtende Seite.`,
"du:serie":`{n}: Falsch im Abo.|Hast du die falschen Antworten im Abo? Die Kündigungsfrist wäre jetzt.
{n} sammelt sie alle.|Du sammelst falsche Antworten wie andere Leute Briefmarken.
{n}: Statistisch unmöglich.|So oft daneben ist statistisch fast unmöglich. Die Wissenschaft möchte dich kennenlernen.`,
"du:nur":`Alle hier. {n} dort.|Alle anderen sind richtig abgebogen. Du stehst jetzt im Acker.
{n}: einsame Spitze. Falsche Spitze.|Einsame Spitze! Nur leider am falschen Ende.`,
"du:hoch":`{n}: {a}. Mit Trinkgeld?|War das mit Trinkgeld, Steuern und Versand?
{n} schätzt wie ein Angler.|So reden Angler. Der Fisch wird mit jedem Satz größer.
{n}: {a}. Bitte den Taschenrechner abgeben.|Ein paar Nullen weniger hätten es auch getan. Du bist ja schon da.`,
"du:tief":`{n}: {a}. Rabattaktion?|War das der Preis nach Rabatt?
{n} rundet ab. Alles.|Du rundest offenbar alles ab. Auch die Erwartungen.
{n}: {a}. Bitte mehr Fantasie.|Trau dich ruhig! Zahlen beißen nicht. Du hättest noch viele zur Auswahl gehabt.`,
"du:rein":`{n} kauft auch Brücken.|Ich hätte da noch eine Brücke zu verkaufen. Fast neu. Interesse?
{n}: Der Prinz aus der Spam-Mail wartet.|Hast du dem Prinzen aus der E-Mail auch schon Geld geschickt?
{n} glaubt an den Osterhasen.|Setz dich. Es geht um den Osterhasen. Du musst jetzt stark sein.`,
"du:ord":`{n} wirft es einfach hin.|Du hast das einfach hingeworfen, oder? Wie Wäsche.
{n}: Zufallsgenerator bestätigt.|Vier Dinge, vierundzwanzig Möglichkeiten. Du hast eine besonders schöne falsche gefunden.
{n} sortiert auch Besteck so.|Ich möchte deine Besteckschublade nicht sehen.`,
"du:allein":`{n} weiß es. Der Rest nickt.|Nur du! Die anderen nicken jetzt wissend. Glaub ihnen kein Wort.
{n} trägt das Team. Das kein Team ist.|Du trägst hier alle auf dem Rücken. Schade, dass es kein Mannschaftsspiel ist.`,
"du:lauf":`{n}: zur Kontrolle, bitte.|Einmal zur Kontrolle, bitte. So viel Wissen ist nicht natürlich.
{n} nervt. Mit richtigen Antworten.|Du nervst langsam. Mit richtigen Antworten. Das ist die schlimmste Sorte.
{n} spielt auf leicht.|Hast du heimlich den leichten Modus eingestellt?`,
"du:glueck":`{n}: Es bewegt sich!|Es bewegt sich! Holt die Kinder rein, das müssen sie sehen.
{n} trifft! Ruft die Presse!|Eine richtige Antwort! Ruft die Presse! Ruft deine Mutter!`,
"du:schnell":`{n}: Finger wie ein Kolibri.|Finger wie ein Kolibri. Und diesmal war sogar der Kopf dabei.
{n} hat Vorsprung. Und Kaffee.|Wie viel Kaffee war das heute? Sei ehrlich.`,
"du:erst":`{n} stolpert über die Krone.|Platz eins und trotzdem falsch. Majestät, eure Krone ist verrutscht.
{n}: Auch die Spitze ist stumpf.|Selbst die Spitze ist manchmal stumpf. Die Verfolger danken.`,
"du:letzt":`{n}: unten, aber stabil.|Unten, aber stabil. Wie ein sehr guter Keller.
{n} verteidigt den letzten Platz.|Du verteidigst den letzten Platz mit allem, was du hast. Also mit wenig.`,
"du:spiel":`{n} hat gegen den Touchscreen verloren.|Du gegen einen Touchscreen. Und der Touchscreen hat gewonnen.
{n}: Fahrschule für Finger.|Es gibt Fahrschulen für Finger. Ich gebe dir gern eine Nummer.
{n}: Gerät versteht dich auch nicht.|Selbst dein Handy hat sich eben kurz weggedreht.`,
"du:sieg":`{n} gewinnt. Mit nur zwei Daumen!|Unglaublich! Und das mit nur zwei Daumen!
{n} hat dafür trainiert. Traurig.|Du hast dafür trainiert, oder? Das ist großartig. Und ein bisschen traurig.
{n}: Daumenolympiasieg.|Gold im Daumenturnen! Die Hymne sparen wir uns.`,
"du:gewaehlt":`{n}: Das Volk hat gesprochen.|Das Volk hat gesprochen. Und es hat mit dem Finger auf dich gezeigt.
{n}, Einspruch abgelehnt.|Einspruch? Abgelehnt. Die Beweislage ist erdrückend.
{n}. Keiner war überrascht.|Niemand im Saal war überrascht. Sogar ich wusste es, und ich kenne dich seit einer Stunde.`,
"du:meme":`{n} bringt den Hof zum Grunzen.|Da hat gerade jemand gegrunzt vor Lachen. Ich verrate nicht, wer.
{n}: Pointe sitzt. Frisur nicht.|Die Pointe sitzt! Respekt. Über die Frisur reden wir später.`,
"du:stumm":`{n}: Der Witz kommt noch an. Bestimmt.|Der Witz ist bestimmt noch unterwegs. Die Post streikt ja gern.
{n} erklärt den Witz gleich. Bitte nicht.|Bitte erkläre den Witz jetzt nicht. Bitte. Ich flehe dich an.`,
mehrheit:`Eine Mehrheit! Ohne Koalitionsstreit.|Eine klare Mehrheit! Und das ganz ohne Koalitionsverhandlungen.
Ihr denkt alle gleich. Gruselig.|Ihr denkt ja alle das Gleiche. Teilt ihr euch ein Gehirn? Das würde einiges erklären.`,
uneinig:`Keine Einigung. Wie bei der Fernbedienung.|Keine Mehrheit. Ich möchte nicht dabei sein, wenn ihr einen Film aussucht.`,
schreibm:`Humor ist, wenn man trotzdem schreibt.|Humor ist, wenn man trotzdem schreibt. Los geht's!
Tiefpunkt gesucht. Und zwar von euch.|Es gibt kein Niveau, das man nicht unterschreiten kann. Zeigt es mir!`,
wortm:`Lachen ist erlaubt. Fremdschämen auch.|Lachen ist erlaubt. Fremdschämen auch. Entscheidet euch.
Einer davon ist fast lustig.|Einer davon ist fast lustig. Findet ihn.`,
"w:n":`Natur und Tiere. Nicht füttern.|Natur und Tiere! Bitte nicht füttern. Weder die Tiere noch die Mitspieler.`,
"w:g":`Geschichte. Es war einmal ein Wissen.|Geschichte! Wer sie nicht kennt, muss sie wiederholen. Also bis gleich.`,
"w:e":`Erdkunde. Links ist Westen. Meistens.|Erdkunde! Ihr findet ja manchmal nicht mal das Bad.`,
"w:f":`Film und Serie. Popcorn weglegen.|Film und Serie! Endlich eine Rechtfertigung für die letzten drei Wochenenden.`,
"w:k":`Essen und Trinken. Voller Einsatz.|Essen und Trinken! Euer Spezialgebiet. Man sieht es am Sofa.`,
"w:s":`Sport. Schon beim Wort außer Puste.|Sport! Ich sehe, einige sind schon beim Wort außer Atem.`,
"w:w":`Wissenschaft. Bitte Schutzbrille auf.|Wissenschaft und Technik! Schutzbrillen auf. Gleich raucht hier irgendein Kopf.`,
"w:l":`Sprache und Bücher. Zuletzt gelesen: AGB.|Sprache und Bücher! Zuletzt gelesen habt ihr vermutlich eine Speisekarte.`,
"w:m":`Musikwissen. Luftgitarre weg.|Musikwissen! Luftgitarren bitte an der Garderobe abgeben.`,
"w:b":`Körper und Medizin. Ziehen im Knie?|Körper und Medizin! Wem gerade etwas zwickt: Das ist nur das Wissen, das hinauswill.`,
"w:u":`Unnützes Wissen. Platzhalter im Kopf.|Unnützes Wissen! Also alles, was bei euch Platz weggenommen hat für das Nützliche.`,
"w:z":`Bar und Genuss. Prost!|Bar und Genuss! Hier haben einige sehr teuer studiert.`,
"w:o":`Politik und Geld. Bitte keine Wahlplakate.|Politik und Geld! Zwei Dinge, über die alle reden und von denen keiner etwas versteht.`,
"w:t":`Kunst und Kultur. Das kann mein Neffe auch.|Kunst und Kultur! Der Satz, das kann mein Neffe auch, ist ab jetzt verboten.`,
"w:r":`Redensarten. Kirche, Dorf, Tassen, Schrank.|Redensarten! Mal schauen, wer hier noch alle Tassen im Schrank hat.`,
"w:p":`Games und Internet. Ohne Cheatcodes.|Games und Internet! Heute ohne Schummelcodes und ohne Mama, die das Essen bringt.`,
"w:a":`Fremdwörter. Bitte nicht wegnicken.|Fremdwörter! Wer jetzt nur klug nickt, ist sofort enttarnt.`,
"w:h":`Länder und Hauptstädte. Ohne Handgepäck.|Länder und Hauptstädte! Und nein, Dubai ist kein Kontinent.`,
"w:c":`Auto und Verkehr. Rechts vor links!|Auto und Verkehr! Wer jetzt lenkt, statt zu denken, landet im Kreisverkehr.`,
"w:d":`Deutschland. Bitte Formular ausfüllen.|Deutschland! Für diese Fragen brauchen wir euren Antrag in dreifacher Ausfertigung.`,
"w:i":`Marken und Werbung. Kaufreflex aus.|Marken und Werbung! Alles, was ihr nicht braucht, aber zu Hause habt.`,
"w:j":`Feste und Bräuche. Onkel erzählt Witze.|Feste und Bräuche! Alles, wofür man sich schick macht und dann Kartoffelsalat isst.`,
"w:v":`Krimi. Niemand verlässt den Raum.|Krimi und Verbrechen! Niemand verlässt den Raum. Auch nicht aufs Klo.`,
"w:x":`Weltall. Luft anhalten.|Das Weltall! Da oben gibt es keine Luft. Ihr werdet kaum einen Unterschied merken.`,
"w:y":`Mythen. Götter mit Beziehungsproblemen.|Mythen und Sagen! Götter, Monster und vor allem Beziehungsprobleme.`,
"w:q":`Rekorde. Der größte sitzt vorm Fernseher.|Rekorde! Alles, was andere geschafft haben, während ihr auf dem Sofa saßt.`,
"w:Z":`Morbides Wissen. Sterbenslangweilig? Nein.|Morbides Wissen! Zum Sterben schön. Und ja, das kommt in der Prüfung dran.`,
k:`Klickschätzer. Wer schaut so was?|Klickschätzer! Wie viele Menschen hatten an diesem Tag wirklich nichts Besseres vor?`,
x:`Wortschwindel. Pinocchio wäre stolz.|Wortschwindel! Bitte achtet auf eure Nasen. Die wachsen gleich.`,
s:`Schätzfragen. Alle Angaben ohne Gewähr.|Schätzfragen! Sagt einfach eine Zahl. So arbeiten Behörden auch.`,
r:`Reihenfolge. Hinten anstellen!|Reihenfolge! Wer an der Supermarktkasse drängelt, hat hier schlechte Karten.`,
"b:k":`Wer hat's gemalt? Tipp: tot.|Wer hat das gemalt? Kleiner Tipp: Die Person ist inzwischen tot.`,
"b:o":`Orte auf Bildern. Noch ohne Parkhaus.|Orte auf Bildern! Aus einer Zeit, als dort noch kein Parkhaus stand.`,
"b:f":`Flaggen. Streifen, Streifen, Stern.|Flaggen! Drei Streifen, drei Farben, und plötzlich ist man in einem anderen Land.`,
"b:u":`Umrisse. Kartoffel oder Kroatien?|Länderumrisse! Kartoffel oder Staat? Das ist hier die Frage.`,
"m:a":`Wer singt das? Mitsingen kostet extra.|Wer singt das? Mitsingen ist verboten. Aus Rücksicht auf die Nachbarn.`,
"m:t":`Wie heißt der Song? Liegt auf der Zunge.|Wie heißt das Lied? Es liegt euch auf der Zunge. Da kann es auch bleiben.`,
"m:j":`Welches Jahr? Damals passte die Hose noch.|Aus welchem Jahr stammt das? Kleiner Hinweis: Damals passte euch die Hose noch.`,
"p:w":`Wer von euch? Bitte nicht zeigen.|Wer von euch? Ganz anonym. Also bis gleich alle eure Gesichter sehen.`,
"p:e":`Entweder oder. Grundsatzdebatte!|Entweder oder! An solchen Fragen sind schon Ehen zerbrochen.`,
"p:m":`Meme-Schmiede. Hammer raus.|Meme-Schmiede! Das Internet ist voll davon. Eins mehr macht den Kohl auch nicht fett.`,
"p:l":`Böser Lückentext. Anwalt bereithalten.|Böser Lückentext! Alles, was ihr schreibt, kann später gegen euch verwendet werden.`,
"p:s":`Wer von euch? Mit Sargnagel.|Wer von euch? Die Ausgabe, nach der ihr eure Testamente ändert.`,
"g:s":`Stoppuhr im Kopf. Kuckuck.|Stoppuhr im Kopf! Wer sonst immer zu spät kommt, hat jetzt ein Problem.`,
"g:z":`Zahlenjagd. Eins, zwei, viele.|Zahlenjagd! Für alle, die beim Einschlafen Schafe zählen und dabei durcheinanderkommen.`,
"g:f":`Farbenfalle. Euer Gehirn gegen euch.|Farbenfalle! Jetzt kämpft euer Gehirn gegen sich selbst. Ich tippe auf Unentschieden.`,
"g:w":`Wahr oder Quatsch? Wie die Nachrichten.|Wahr oder Quatsch! Also genau wie jeden Morgen auf dem Handy.`,
"g:b":`Augenmaß. Pi mal Pupille.|Augenmaß! Alle Heimwerker, die alles ohne Wasserwaage können: Jetzt gilt es.`,
"g:a":`Buchstabensalat. Mahlzeit!|Buchstabensalat! Es war mal ein Wort. Dann kam der Praktikant.`,
"g:k":`Kopfrechnen. Der Taschenrechner lacht.|Kopfrechnen! Eure Lehrer sagten: Ihr habt nicht immer einen Taschenrechner dabei. Heute ist der Tag.`,
"g:m":`Merk dir was. Wo ist der Schlüssel?|Merk dir was! Für Leute, die ins Zimmer gehen und nicht mehr wissen, warum.`,
"g:p":`Paare finden. Swipen hilft nicht.|Paare finden! Oma gewinnt das übrigens immer. Mit links.`,
"g:l":`Ballon-Zocker. Nerven aus Gummi.|Ballon-Zocker! Noch ein bisschen. Noch ein bisschen. <short pause> Peng. So wird das bei euch laufen.`,
"warte#":`Kommt noch wer? Der Sarg ist geräumig.|Kommt noch jemand dazu? Der Sarg hat noch Platz für zwei bis drei.
Ich habe Zeit. Ihr nicht.|Lasst euch Zeit. Ich habe Ewigkeiten. Bei euch wäre ich mir da nicht so sicher.
Der Sensenmann steht im Halteverbot.|Beeilt euch bitte. Der Sensenmann parkt im Halteverbot.`,
"du:warte#":`{n}, lebst du noch?|Lebst du noch? Einmal drücken für ja. Nicht drücken für: Ich rufe den Bestatter.
{n}: letztes Lebenszeichen vor Minuten.|Dein letztes Lebenszeichen ist schon eine Weile her. Der Pfarrer schaut auf die Uhr.`,
"zeit#":`Zehn Sekunden bis zum Jenseits!|Noch zehn Sekunden! Dann läutet das Glöckchen. Das vom Friedhof.
Die Sanduhr läuft. Eure auch.|Der Sand rieselt. Im Spiel übrigens auch.`,
"weiter#":`Totenstille. Wie passend.|Totenstille im Saal. Wie passend. Kann bitte trotzdem jemand drücken?
Trauerzeit vorbei. Weiter!|So, die Trauerzeit ist vorbei. Schaufel weglegen, Knopf drücken.`,
"halb#":`Halbzeit. Auch im Leben, bei manchen.|Halbzeit! Beim Spiel. Bei manchen hier vermutlich auch sonst.`,
"du:vorn#":`{n} führt. Fallhöhe: tödlich.|Du führst. Hübsch hoch da oben. Die Fallhöhe wäre jetzt tödlich.
Kopf der Tabelle: {n}. Beil liegt bereit.|Du bist der Kopf der Tabelle. Das ist praktisch, das Beil liegt nämlich schon bereit.`,
"du:hinten#":`{n}: Platz mit Blick auf die Wurzeln.|Schöner Platz da unten. Man sieht die Radieschen schon von unten.
{n} gräbt weiter.|Du bist ganz unten und gräbst trotzdem weiter. Das nenne ich Einsatz.`,
"du:selfie#":`{n}: Gutes Bild für die Traueranzeige.|Schönes Foto! Das nehmen wir dann auch für die Traueranzeige.
{n}: So sahen Moorleichen früher aus.|Ich habe schon Moorleichen mit mehr Farbe im Gesicht gesehen.`,
"du:ruf#":`{n}: letzte Worte notiert.|Sind das deine letzten Worte? Ich meißele sie gern gleich ein.`,
"du:unten#":`{n}: Ruhe sanft auf dem letzten Platz.|Ruhe sanft auf dem letzten Platz. Kränze bitte nur mit Schleife.
{n}: Wir werden dich kaum vermissen.|Wir verabschieden uns nun vom letzten Platz. In aller Stille. Und mit großer Erleichterung.`,
"wahl#":`Sucht euch eine Todesart aus.|Drei Themen, drei Todesarten. Der Bestatter nimmt auch Kartenzahlung.
Eine Karte bringt Unglück. Alle eigentlich.|Eine dieser Karten bringt Unglück. Die anderen beiden auch, aber langsamer.
Letzter Wunsch?|Was ist euer letzter Wunsch? Bitte nur aus diesen drei.`,
"null#":`Obduktion ergab: kein Gehirn gefunden.|Die Obduktion ist abgeschlossen. Todesursache unklar, Gehirn nicht auffindbar.
Reanimation abgebrochen.|Wir haben alles versucht. Wir brechen die Wiederbelebung eurer Bildung hiermit ab.`,
"du:falsch#":`{n}: Todesstoß für die Allgemeinbildung.|Das war der Todesstoß für die Allgemeinbildung. Sie hatte noch so viel vor.
{n} würde auch im Moor abkürzen.|Du bist jemand, der im Moor eine Abkürzung nimmt.
{n}: Warnhinweise sind für dich gemacht.|Wegen Leuten wie dir steht auf dem Bügeleisen: nicht am Körper bügeln.
{n}, der Pfarrer kürzt schon die Rede.|Der Pfarrer hat gerade deine Grabrede gekürzt. Um den Teil mit der Klugheit.
{n}: Natürliche Auslese, vertagt.|Die natürliche Auslese hat dich nicht vergessen. Sie ist nur sehr beschäftigt.
„{a}“. Berühmte letzte Worte, {n}.|Berühmte letzte Worte. Gleich nach: Das Eis hält.`,
"du:lahm#":`{n}: Uhrzeit des Todes?|Bitte notieren: Zeitpunkt des Todes, eben gerade.
{n} hat sich ausgeklinkt. Für immer?|Keine Antwort. Entweder tot oder Netflix. Das Ergebnis ist dasselbe.`,
"alle#":`Alle richtig. Der Friedhof bleibt leer.|Alle richtig. Der Totengräber hat jetzt frei und ist beleidigt.`,
"paar#":`Überlebende: {n}. Der Rest bitte hinlegen.|Einige leben noch. Die anderen bitte flach hinlegen und die Hände falten.`,
"ende#":`Krone für {n}. Kränze für den Rest.|Die Krone geht nach vorn, die Kränze nach hinten. Die Trauerfeier ist hiermit eröffnet, Kuchen gibt es am Ausgang.`
};
Object.keys(R).forEach(function(k){SPRUECHE[k]=(SPRUECHE[k]||[]).concat(R[k].split("\n").map(function(z){var i=z.indexOf("|");return i<0?{b:z,s:z}:{b:z.slice(0,i),s:z.slice(i+1)}}))});
})();
// Weitere Namen, die er aufrufen kann. Gleich klingende Schreibweisen findet moderator.js selbst
NAMEN=NAMEN.concat("Louisa Amelie Ida Charlotte Lotte Mathilda Pauline Antje Carmen Christin Christine Cornelia Ilona Inga Isabelle Jessi Juliane Kira Lucy Luise Manu Marina Merle Michelle Moni Natalie Ramona Rike Romy Sanne Stella Susanne Susi Theresa Vicky Zoe Fatima Aylin Leyla Ayse Aisha Olga Oxana Natascha Ivana Milena Adam Amir Anton Arne Ahmet Benedikt Bernhard Bruno Detlef Dominik Emre Eric Erwin Fabi Franz Frederik Gregor Harald Hasan Hendrik Henrik Horst Jochen Justin Lars Lasse Lennart Levi Liam Luis Lutz Malte Marc Marius Matze Michi Mirko Mustafa Nick Olli Otto Rene Rudi Sam Sören Steffen Torben Tommy Ulrich Valentin Viktor Vincent Wolfi Yusuf Mutti Vati Tante Onkel Gast Chef Chefin Boss König Königin Hase Mausi Bärchen Kalle Hansi Siggi Jupp Ötzi Pumuckl Bubi Spatz Digga Captain Doktor Professor Bruder Schwester".split(" "));
