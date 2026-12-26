// Persönliche Sprüche: Erst fällt der Name (oder der Name der Figur), dann der Spruch. Darum steht hier alles in der Du-Form.
// Zeile: Sprechblase|gesprochener Text. {n} = Name, {a} = die falsche Antwort, {y} = die richtige. Beides steht nur in der Blase.
// du:… = was schiefging oder glückte, d:… = Patzer in einem bestimmten Thema. Gleiche Schlüssel wie in sprueche.js ergänzen die dortige Liste.
(function(){
var R={
"du:falsch":`{n}: „{a}“. Ernsthaft?|Das hast du gerade WIRKLICH angetippt? <short pause> Vor Zeugen?
{n} war sich so sicher.|Du warst dir so sicher. <short pause> Das ist ja das Traurige daran.
{n}, das war nichts.|Das war nichts. Und damit bin ich noch höflich.
{n} rät. Schlecht.|Falsch. Selbst eine Münze hätte dich hier geschlagen.
{n}: Mut zur Lücke.|Mut zur Lücke ist gut. Aber bei dir ist es ja NUR noch Lücke.
„{a}“? Interessant, {n}.|Interessante Antwort. Komplett falsch, aber interessant.
{n}, denk noch mal nach. Oder überhaupt.|Beim nächsten Mal erst denken, dann tippen. Oder überhaupt mal denken.
{n} hat das Handy falsch herum gehalten.|Hast du das Handy falsch herum gehalten? Bitte sag ja. Ich möchte dir helfen.
{n}: Schade um den Akku.|Für DIESE Antwort hat dein Handy Strom verbraucht. Schäm dich.
{n} hat gedrückt. Mehr nicht.|Du hast gedrückt. <short pause> Mehr Positives fällt mir dazu nicht ein.
{n}, wir reden später.|Wir beide unterhalten uns nachher mal. Unter vier Augen.
„{a}“ sagt {n}. Der Hof lacht.|Der ganze Hof lacht. Nicht mit dir. <short pause> Über dich.
{n} bleibt sich treu.|Wieder daneben. Schön, dass man sich auf dich verlassen kann.
{n}: Knapp vorbei an allem.|Knapp daneben. Neben der Antwort, neben der Frage, neben der Spur.
{n}, war das Absicht?|War das Absicht? Bitte sag, dass das Absicht war.
{n} kommt sicher über den Charakter.|Macht nichts. Du kommst bestimmt eher über den Charakter. <short pause> Hoffe ich.
{n}: bemüht.|In deinem Zeugnis stünde jetzt: war stets bemüht. <short pause> Und das wäre gelogen.
{n}, die Antwort tat weh.|Au. <short pause> Deine Antwort hat mir körperlich wehgetan.
{n} hätte schweigen können.|Hättest du geschwiegen, hättest du klug gewirkt. Na ja. Klüger.
{n}: Ich schreibe das auf.|Einen Moment. Das schreibe ich mir auf. Für deine Hochzeitsrede.
{n}: Der Daumen war schneller.|Dein Daumen war schneller als dein Kopf. Das war aber auch kein fairer Wettkampf.
{n}, deine Eltern schauen zu.|Stell dir vor, deine Eltern hätten das gesehen. <short pause> Die haben für deine Schulbücher BEZAHLT.
{n} spielt wohl ein anderes Spiel.|Welches Spiel spielst du eigentlich? Dieses hier jedenfalls nicht.
{n}: „{a}“. Rahmen wir ein.|Diese Antwort rahmen wir ein und hängen sie ins Museum. Abteilung: Irrtümer.
{n}, falscher geht's kaum.|Es gab nur eine richtige Antwort. Und du hast sie elegant umkurvt.
{n} schaut jetzt ganz unschuldig.|Schau nicht so unschuldig. Alle haben gesehen, was du getippt hast.
{n}: Null Punkte, viel Gefühl.|Null Punkte. Aber mit wie viel Gefühl!
{n}, geh kurz an die Luft.|Mach mal kurz das Fenster auf. Vielleicht liegt es am Sauerstoff.
{n} verwirrt sogar das Internet.|Wenn du etwas googelst, fragt die Suchmaschine: Meinten Sie etwas völlig anderes?
{n}: Ein Klassiker.|Ein echter Klassiker von dir. Leider kein guter.
{n}, wer hat dir das erzählt?|Wer hat dir DAS denn erzählt? Und warum hast du es geglaubt?
{n} macht den Weg frei für andere.|Wie großzügig von dir. Du lässt einfach immer die anderen gewinnen.`,
"du:blitz":`{n}: schnell und falsch.|Rekordzeit! Noch NIE war jemand so schnell so falsch.
{n} liest Fragen nicht.|Kleiner Tipp: Da steht vor den Antworten eine Frage. Die darf man lesen.
{n} hat es eilig, falsch zu liegen.|Warum so eilig? Falsch liegen kannst du auch in Ruhe.
{n}: erst schießen, dann fragen.|Erst schießen, dann fragen. So verliert man Kriege. Und Quizabende.
{n} drückt, bevor es peinlich wird. Zu spät.|Du hast gedrückt, bevor es peinlich werden konnte. <short pause> Hat nicht geklappt.
{n}, das war kein Wettrennen.|Das war kein Wettrennen. Und selbst das hättest du verloren.
{n}: Reflexe top, Rest offen.|Deine Reflexe sind hervorragend. Über den Rest müssen wir reden.
{n} im Tiefflug.|In zwei Sekunden zur falschen Antwort. Das ist auch eine Begabung.`,
"du:lahm":`{n}: keine Antwort. Auch eine Antwort.|Gar keine Antwort? Dabei hättest du doch auch FALSCH antworten können. So wie sonst.
{n} ist eingeschlafen.|Psst. Nicht wecken. <short pause> Da schläft jemand.
{n}, bist du noch da?|Hallo? <short pause> Lebst du noch, oder lädst du noch?
{n} denkt bestimmt noch nach.|Lass dir ruhig Zeit. Die Frage ist ja erst seit einer Ewigkeit vorbei.
{n}: vornehme Enthaltung.|Vornehme Zurückhaltung. Man kann es auch Ahnungslosigkeit nennen.
{n} wurde vom Buffet aufgehalten.|Warst du am Buffet? Die Chips sind wichtiger als die Krone, ich verstehe schon.
{n} hat nichts gedrückt. Clever.|Nichts gedrückt, nichts falsch gemacht. Das ist die Logik eines Beamten.
{n}: Sendepause.|Funkstille. Selbst ein Toaster hätte irgendwann reagiert.`,
"du:serie":`{n}: Das wird langsam eine Serie.|Schon wieder daneben! Das ist keine Pechsträhne mehr. Das ist ein Lebensstil.
{n} zieht das konsequent durch.|Eine falsche Antwort nach der anderen. So konsequent wärst du mal im Fitnessstudio.
{n}, soll jemand helfen?|Sollen wir jemanden anrufen? Einen Erwachsenen vielleicht?
{n} arbeitet am Negativrekord.|Noch ein paar davon, und wir benennen einen Pokal nach dir. Einen ganz kleinen.
{n}: verlässlich wie der Regen.|Du bist so verlässlich falsch, die anderen könnten einfach immer das Gegenteil nehmen.
{n} verliert mit System.|Rein statistisch müsstest du längst mal aus Versehen richtig liegen. Wie MACHST du das?
{n}, halte durch!|Halte durch! Irgendwann ist auch dieser Abend vorbei.`,
"du:letzt":`{n}: hinten ist auch ein Platz.|Letzter Platz, und du verteidigst ihn mit aller Kraft. Respekt.
{n} hält das Feld von unten zusammen.|Einer muss ja das Schlusslicht sein. Und du leuchtest wirklich HELL.
{n} hat Platz nach oben.|Sieh es positiv: Von da unten kann es nur noch aufwärts gehen. <short pause> Könnte.
{n} genießt die Ruhe hinten.|Schön ruhig da hinten, oder? Keiner drängelt, keiner überholt. Alle sind schon weg.
{n} sucht noch den Anschluss.|Wenn du ganz genau hinschaust, siehst du am Horizont noch die anderen.
{n}: Dabei sein ist alles.|Dabei sein ist alles. <short pause> Mehr ist für dich ja auch nicht drin.
{n} und der Thron: Fernbeziehung.|Du und der Thron, ihr führt eine Fernbeziehung. Ohne Aussicht.`,
"du:erst":`{n} führt. Noch.|Und SO etwas führt hier die Tabelle an. Das sagt alles über die anderen.
Hochmut, {n}. Fall, {n}.|Hochmut kommt vor dem Fall. Hast du ihn gehört, den Fall? Das warst du.
{n}: Die Krone wackelt.|Oh, die Krone wackelt! Ich habe es genau gesehen.
{n}, die Konkurrenz riecht Blut.|Die anderen wittern Blut. Ich hole schon mal Popcorn.
{n} ist also doch ein Mensch.|Ach. Du kannst also doch verlieren. Wie sympathisch.
{n} macht es spannend.|Wie nett. Du lässt die anderen absichtlich aufholen. <short pause> Das war doch Absicht, oder?`,
"du:nur":`Alle wussten es. Außer {n}.|ALLE wussten es. Wirklich alle. <short pause> Außer dir.
{n} gegen den Rest. Der Rest gewinnt.|Du gegen den Rest der Welt. Und der Rest der Welt hatte recht.
{n} hat eine Einzelmeinung.|Eine Einzelmeinung! Sehr mutig. Sehr einsam. Sehr falsch.
Finde den Fehler: {n}.|Kleines Suchspiel: Finde den Fehler. <short pause> Winke, winke!
{n}: „{a}“. Allein damit.|So schwer war das nicht. Die anderen haben es ja sogar OHNE nachzudenken geschafft.
{n} schwimmt gegen den Strom. Unter.|Nur tote Fische schwimmen mit dem Strom. Du schwimmst dagegen. Und gehst unter.
{n}, nicht umdrehen.|Nicht umdrehen. Sie schauen dich alle an.
Alle außer {n}. Peinlich.|Das war die Gratisfrage. Die, die JEDER kann. <short pause> Na ja. Fast jeder.`,
"du:hoch":`{n} schätzt: {a}. Es waren {y}.|Ein bisschen hoch gegriffen. So wie dein Selbstvertrauen.
{n}: {a}? In welcher Währung?|So viel? In welchem Universum lebst du, und ist da noch ein Zimmer frei?
{n} übertreibt. {a}!|Viel zu viel! Du erzählst bestimmt auch gern vom Angeln.
{n} war großzügig.|Großzügig geschätzt. Bitte bring beim nächsten Mal keinen Zollstock mit.
{n}: {a}. Größenwahn!|Das ist keine Schätzung. Das ist Größenwahn.
{n} rechnet wie ein Flughafenplaner.|Mit solchen Zahlen könntest du in Berlin Flughäfen planen.`,
"du:tief":`{n} schätzt {a}. Richtig: {y}.|Viel zu wenig! Du bist wohl auch derjenige, der drei Cent Trinkgeld gibt.
{n}: {a}. Geizig!|So wenig? Kosten Zahlen bei dir extra?
{n} stapelt tief.|Tiefstapeln ist eine Kunst. Bei dir ist es eher ein Unfall.
{n} hat eine Null vergessen. Oder drei.|Da fehlt eine Null. Obwohl. <short pause> Eine sitzt ja davor.
{n} spart sogar beim Schätzen.|Schön sparsam. Leider auch beim Nachdenken.
{n}: {a}. Süß.|Ach, das ist ja niedlich. So klein ist deine Welt?`,
"du:rein":`{n} glaubt wirklich alles.|Du glaubst aber auch wirklich ALLES, oder? Ich hätte da eine Waschmaschine zu verkaufen.
{n} fällt drauf rein.|Hereingefallen! Bitte öffne niemals eine E-Mail von einem reichen Prinzen.
{n}, das war gelogen.|Das hat sich jemand vor zwei Minuten ausgedacht. Hier. Neben dir. Und du nickst.
{n}: leichte Beute.|Leichte Beute. Fast schon unfair.
{n} vertraut den Falschen.|Du hast deinen Freunden vertraut. <short pause> Großer Fehler.
{n} beißt an.|Haken, Leine, und schon zappelst du. Petri Heil!`,
"du:ord":`{n} sortiert nach Gefühl.|Nach welchem System hast du DAS denn sortiert? Nach Farbe?
{n}: Reihenfolge? Welche Reihenfolge?|So räumst du bestimmt auch die Spülmaschine ein.
{n} sortiert frei.|Eins, vier, zwei, Kartoffel. So ungefähr sah das bei dir aus.
{n}, Ordnung ist das halbe Leben.|Ordnung ist das halbe Leben. Du wohnst in der anderen Hälfte.
{n} mischt noch.|Du solltest sortieren. Nicht mischen.`,
"du:allein":`Nur {n}. Unheimlich.|Nur DU wusstest das. Entweder bist du klug, oder du hast zu viel Freizeit.
{n} blamiert alle anderen.|Danke, dass du die anderen so blamierst. Das spart mir Arbeit.
{n} weiß es. Wer hätte das gedacht?|Richtig! Ausgerechnet DU. <short pause> Entschuldigung. Das war mein Erstaunen.
{n} ist hier unterfordert.|Du bist eindeutig in der falschen Gesellschaft. Such dir klügere Freunde.
{n} allein im Licht.|Ganz allein richtig. Genieß den Moment. Er kommt so schnell nicht wieder.
{n} rettet den Durchschnitt.|Ohne dich wäre dieser Raum gerade offiziell unbewohnt.
{n}, angeben erlaubt. Kurz.|Du darfst jetzt genau drei Sekunden angeben. <long pause> Vorbei.
{n}: gewusst oder gewürfelt?|Gewusst oder gewürfelt? Sag nichts. Ich möchte mir das Schöne bewahren.`,
"du:lauf":`{n} hat einen Lauf.|Schon wieder richtig. Langsam wirst du unsympathisch.
{n}: Dopingkontrolle!|Noch eine richtige Antwort! Bitte einmal zur Dopingkontrolle.
{n} macht mir Angst.|Du machst mir ein bisschen Angst. Hast du die Fragen geschrieben?
{n}, lass was übrig.|Lass den anderen auch etwas übrig. <short pause> Nein, vergiss es. Mach sie fertig.
{n} glüht.|Wenn das so weitergeht, muss ich noch nett zu dir sein. Furchtbarer Gedanke.
{n} zieht einsame Kreise.|Eine Antwort nach der anderen. Die anderen sind nur noch Publikum.`,
"du:glueck":`{n} lebt!|Ein Lebenszeichen vom Tabellenende! Holt die Kinder, das müssen sie sehen!
{n}: richtig. Ich brauche Wasser.|Richtig! <short pause> Moment. Du? <short pause> Ich brauche ein Glas Wasser.
{n}: blindes Huhn, Korn, na ja.|Auch ein blindes Huhn. <short pause> Du kennst den Rest.
{n} überrascht den Hof.|Richtig! Selbst du siehst überrascht aus.
{n} meldet sich zurück.|Du lebst ja doch! Wir hatten schon Blumen bestellt.`,
"du:schnell":`{n} war am schnellsten.|Schnell UND richtig. Das ist mir jetzt fast unangenehm. Ich hatte schon eine Beleidigung vorbereitet.
{n}: flott und richtig.|Am schnellsten richtig! Wo war das denn den ganzen Abend?
{n} hat es drauf. Diesmal.|Blitzschnell richtig. Ich lobe ungern, also: Genug.
{n} war schon fertig.|Du warst schon fertig, da haben die anderen noch ihre Brille gesucht.
{n}: Streberalarm.|Hand hoch, Antwort raus, Punkte weg. In der Schule mochte dich keiner, stimmt's?`,
"d:w:n":`{n} und die Natur: schwierig.|Du hältst einen Pudel vermutlich auch für ein Schaf mit Termin beim Friseur.
{n} kennt Tiere nur paniert.|Du kennst Tiere wohl nur paniert.`,
"d:w:g":`{n}: Geschichte, sechs, setzen.|Geschichte: sechs. Setzen. Wer die Vergangenheit nicht kennt, muss sie nachsitzen.
{n} schreibt Geschichte um.|So schreibt man Geschichte. <short pause> Komplett um.`,
"d:w:e":`{n} hat sich verlaufen.|Du verläufst dich bestimmt auch im Möbelhaus. MIT Pfeilen auf dem Boden.
{n}, bitte wenden.|Bitte wenden. <short pause> Bitte wenden. <short pause> Du hast dein Ziel verfehlt.`,
"d:w:f":`{n} schaut wohl nur den Vorspann.|Schläfst du bei Filmen immer nach dem Vorspann ein? Das würde einiges erklären.
{n}: im falschen Film.|Du bist eindeutig im falschen Film.`,
"d:w:k":`{n} kocht vermutlich Wasser an.|Bei dir brennt vermutlich sogar das Wasser an.
{n}: Lieferdienst, nehme ich an.|Dein Lieblingsrezept ist vermutlich eine Telefonnummer.`,
"d:w:s":`{n}: sportlich bedenklich.|Dein letzter Sport war vermutlich der Weg hierher. Mit dem Aufzug.
{n} im Abseits.|Abseits! Und zwar so was von.`,
"d:w:w":`{n}, bitte nichts anfassen.|Bitte fass niemals etwas an, auf dem Labor steht.
{n} und die Wissenschaft trennen sich.|Die Wissenschaft hat angerufen. Sie möchte nichts mehr mit dir zu tun haben.`,
"d:w:l":`{n} wartet auf die Verfilmung.|Du wartest wohl immer auf die Verfilmung.
{n}: Bücher? Diese Türstopper?|Bücher sind nicht nur zum Unterlegen von Monitoren da.`,
"d:w:m":`{n}: Falsche Tonart.|Selbst mit Noten vor der Nase hättest du danebengelegen.
{n} klatscht auf eins und drei.|Du klatschst bestimmt auch auf der Eins und der Drei.`,
"d:w:b":`{n}, bitte werde nie Chirurg.|Bitte operiere niemals jemanden. Auch nicht als Hobby.
{n} kennt nicht mal sich selbst.|Das ist DEIN Körper. Den hast du sogar täglich dabei!`,
"d:w:u":`{n}: nicht mal Unnützes.|Du weißt nicht mal das UNNÜTZE. Was machst du mit dem ganzen Platz da oben?
{n} hat Speicherplatz frei.|Viel Speicherplatz frei da oben, was?`,
"d:w:z":`{n} trinkt wohl nur Spezi.|Und du nennst dich Genießer? Bei dir kommt der Wein doch aus dem Karton.
{n} zahlt die nächste Runde.|Dafür zahlst du die nächste Runde. Das ist jetzt Gesetz.`,
"d:w:o":`{n}: bereit fürs Ministerium.|Keine Ahnung, aber voller Überzeugung. Du könntest sofort Minister werden.
{n} geht wählen. Hilfe.|Und du darfst wählen gehen. <sigh> Demokratie ist schon tapfer.`,
"d:w:t":`{n}: Kunst kommt von Können.|Kunst kommt von Können. Darum bist du auch nur Besucher.
{n} im Museum: Café gefunden.|Im Museum findest du wahrscheinlich nur das Café.`,
"d:w:r":`{n} fällt mit der Tür ins Wasser.|Bei dir fällt wohl der Apfel mit der Tür ins Haus.
{n}: Sprichwörtlich daneben.|Das ist das Gelbe vom Ei. <short pause> Nein, Moment. Das war Quatsch, genau wie deine Antwort.`,
"d:w:p":`{n}: Game over.|Game over. Bitte neue Münze einwerfen.
{n} hat noch einen Röhrenmonitor.|Du druckst dir bestimmt noch das Internet aus.`,
"d:w:a":`{n}: Fremdwort bleibt fremd.|Das Wort Fremdwort hast du immerhin wörtlich genommen.
{n} nickt, versteht aber nichts.|Und SO hast du bisher in jedem Meeting gesessen.`,
"d:w:h":`{n} bucht falsch.|Bitte buch niemals selbst einen Flug.
{n}: Hauptstadt? Hauptsache Stadt.|Hauptstadt, Hauptsache Stadt, was?`,
"d:b:k":`{n}: Malen nach Zahlen.|Du dachtest wohl, das ist Malen nach Zahlen.
{n} verwechselt Maler.|Der Maler dreht sich gerade im Grab um. Und der andere, den du genannt hast, auch.`,
"d:b:o":`{n} war da bestimmt schon mal. Und?|Da warst du bestimmt schon mal. Und hast nur aufs Handy geschaut.
{n} sucht noch das Hotel.|Dich lassen wir im Urlaub besser nicht vorausgehen.`,
"d:b:t":`{n} braucht eine Brille.|Das ist also das Tier, das du gesehen hast? Wir machen dir einen Termin beim Optiker.
{n}: Hauptsache Federn.|Hat Federn, hat Beine, ist alles dasselbe, nicht wahr?`,
"d:b:d":`{n} würde das falsch benutzen.|Ich will gar nicht wissen, wofür DU das benutzt hättest.
{n} auf dem Flohmarkt: Vorsicht.|Dich lassen wir nie allein auf den Flohmarkt.`,
"d:b:g":`{n} sieht, was nicht da ist.|Was genau hast du auf diesem Bild gesehen? Und siehst du es jetzt gerade auch?
{n}: Bildbeschreibung mangelhaft.|Du guckst Bilder an wie andere Leute Nutzungsbedingungen. Gar nicht.`,
"d:b:p":`{n} erkennt niemanden.|Du grüßt bestimmt auch Fremde und läufst an deiner Familie vorbei.
{n}: Gesichter sind schwer.|Dieses Gesicht ist WELTBERÜHMT. Aber nimm es nicht schwer, es kennt dich ja auch nicht.`,
"d:b:z":`{n}: zu nah dran.|So nah dran, und trotzdem so weit weg.
{n} sieht den Wald nicht.|Du siehst nicht nur den Wald vor lauter Bäumen nicht. Du siehst auch die Bäume nicht.`,
"d:b:e":`{n} schreibt noch SMS.|Kleine gelbe Gesichter. Das ist die einfachste Sprache der Welt. <short pause> Und du brauchst Nachhilfe.
{n}: Emoji nicht verstanden.|So verstehst du also Nachrichten. Jetzt wird mir bei deinem Liebesleben einiges klar.`,
"d:b:f":`{n} hisst die weiße Fahne.|Ich hätte da noch eine Flagge für dich. Eine weiße.
{n}: diplomatischer Zwischenfall.|Glückwunsch. Du hast soeben zwei Länder beleidigt.`,
"d:b:u":`{n}: Das war ein Land, kein Fleck.|Du hast wohl gedacht, das ist ein Tintenklecks.
{n} zeichnet Grenzen neu.|Bitte lass dich niemals in die Nähe einer Grenzverhandlung.`,
"d:m:a":`{n} hört nur mit einem Ohr.|Hast du Bohnen in den Ohren? Oder nur schlechten Geschmack?
{n}: Shazam lacht.|Sogar mein Radiowecker hätte das erkannt.`,
"d:m:t":`{n} singt den Refrain falsch.|Den Refrain kannst du bestimmt mitgrölen. Aber beim Titel ist Schluss.
{n} kennt nur Na-na-na.|Na-na-na-NEIN.`,
wahl:`Und? Womit blamiert ihr euch jetzt?|Und? Womit möchtet ihr euch als Nächstes blamieren?
Die Karten liegen. Ihr auch gleich.|Die Karten liegen auf dem Tisch. Ihr liegt gleich daneben.
Ich hätte die linke genommen.|Ich hätte ja die linke genommen. Aber auf mich hört hier keiner.
Entscheidet euch. Ich werde nicht jünger.|Entscheidet euch. Ich werde nicht jünger. Ihr übrigens auch nicht.
Pizza bestellen dauert auch so lange.|Mit euch möchte ich niemals Pizza bestellen.
Drei Türen ins Verderben.|Drei Wege ins Verderben. Sucht euch den schönsten aus.
Na los, tippt etwas an.|Na los. Tippen könnt ihr doch. Das macht ihr doch sonst auch den ganzen Tag.
Die Spannung ist kaum auszuhalten. Gähn.|Diese Spannung! <short pause> Weckt mich, wenn ihr fertig seid.
Wer jetzt trödelt, putzt den Saal.|Wer jetzt trödelt, putzt nachher den Thronsaal. Mit der Zahnbürste.
Hört auf euer Herz. Der Kopf ist leer.|Hört auf euer Herz. Der Kopf hat ja bisher auch nicht geholfen.`,
wahl1:`{n} sucht das Verhängnis aus.|Eine Person sucht jetzt für alle das Verhängnis aus. Beschwerden bitte direkt dorthin.
{n} entscheidet. Alle seufzen.|Einer entscheidet, alle müssen es ausbaden. Wie bei der Urlaubsplanung.`,
null:`Selbst die Topfpflanze lag näher.|Selbst die Topfpflanze da hinten lag näher dran.
Ich kündige.|Das war's. <short pause> Ich kündige.
War die Frage auf Klingonisch?|War die Frage zu schwer? Oder habt ihr sie auf Klingonisch gehört?
Null Treffer. Rekord.|Null Treffer! Auf der nach unten offenen Skala.
Wissen ist Macht. Ihr seid machtlos.|Wissen macht Macht. Und ihr? <short pause> Ihr seid völlig machtlos.
Gruppenfoto fürs Fahndungsplakat.|Bitte kurz zusammenrücken. Gruppenfoto. Titel: Sie wussten von nichts.
Das Handy ist klüger als ihr.|Eure Telefone sind smart. Immerhin die Telefone.
Schweigeminute.|Wir legen eine Schweigeminute ein. Für euren Schulabschluss.
Die Evolution macht eine Pause.|Die Evolution hat offenbar kurz Pause gemacht.
Alle daneben. Harmonisch.|Alle daneben. So harmonisch wart ihr noch nie.`,
alle:`Alle richtig. Langweilig.|Alle richtig. Wie langweilig. Ich hatte so schöne Beleidigungen vorbereitet.
Alle richtig. Ich nehme alles zurück. Kurz.|Alle richtig! Ich nehme alles zurück. <short pause> Für ungefähr eine Minute.
Wer hat denn hier geübt?|Alle richtig! Habt ihr etwa heimlich geübt? Wie traurig.
Alle richtig. Systemfehler?|Alle richtig? Das muss ein Fehler im System sein.
Ihr könnt ja doch was.|Seht ihr? Es geht doch. Warum nicht gleich so?`,
paar:`Punkte für {n}. Der Rest klatscht.|Einige haben Punkte. Der Rest darf klatschen.
{n} wussten es. Der Rest guckt weg.|Die einen jubeln, die anderen schauen plötzlich ganz interessiert auf den Boden.
{n}: richtig. Spreu, Weizen und so.|Und schon trennt sich die Spreu vom Weizen. Die Spreu weiß, wer gemeint ist.
Richtig: {n}. Der Rest hat Pech beim Denken.|Manche haben Glück im Spiel. Manche haben Pech beim Denken.
{n} retten den Schnitt.|Der Durchschnitt ist gerettet. Der Rest arbeitet weiter dagegen an.
{n}: Applaus. Der Rest: aua.|Applaus für die Schlauen. Pflaster für den Rest.`,
solo:`Richtig. Ganz ohne Publikum.|Richtig. Schade, dass es keiner gesehen hat.
Richtig. Selbstgespräche helfen.|Richtig! Die Selbstgespräche zahlen sich aus.
Stimmt. Weiter, bevor es auffällt.|Stimmt. Schnell weiter, bevor das Glück es merkt.`,
nah:`Zollstock im Kopf: {n}.|Da hat jemand einen Zollstock im Kopf. Sonst vermutlich nicht viel, aber einen Zollstock.
Nächster Treffer: {n}. Unverschämt.|So nah dran, das ist fast schon unverschämt.
{n}: beste Schätzung. Zufall lässt grüßen.|Der Zufall lässt schön grüßen. Er möchte seinen Anteil an den Punkten.
Punkte an {n}. Fürs Raten.|Fürs Raten gibt es hier Punkte. Fürs Raten! In was für einer Welt leben wir?`,
weit:`Alle Zahlen falsch. Alle.|Es gibt unendlich viele Zahlen. Und ihr habt genau die falschen genommen.
Mathelehrer weinen.|Irgendwo weint gerade ein Mathelehrer. Leise. Aber er weint.`,
spitze:`{n} schnappt sich Platz eins.|Platz eins hat einen neuen Besitzer! Bitte nichts anfassen, es ist nur geliehen.
Machtwechsel! {n} liegt vorn.|Machtwechsel! Der alte König darf seine Sachen packen.
{n} vorn. Die Nerven!|Neue Führung! Und jetzt bloß keine Nerven zeigen. <short pause> Zu spät.
{n} führt jetzt. Wie lange?|Ganz oben sitzt jetzt jemand anderes. Wetten auf die Dauer werden angenommen.`,
lug:`{n}: Lügen mit Diplom.|Da haben gleich mehrere angebissen. Diese Person lügt mit Diplom.
{n} hat euch alle in der Hand.|Ihr seid einer eiskalten Lüge aufgesessen. Merkt euch dieses Gesicht.`,
rein:`Alle geglaubt. Alles Quatsch.|Ihr habt alle Quatsch geglaubt. Willkommen im Internet.`,
gruss:`{n} ist da. Oje.|Noch jemand? <sigh> Die Stühle reichen langsam nicht mehr. Der Verstand auch nicht.
Willkommen, {n}. Schuhe abputzen.|Willkommen im Palast. Schuhe abputzen, Haltung annehmen, nichts anfassen.
{n} will also Macht.|Du willst also Macht? Das wollten schon ganz andere. Die waren allerdings vorbereitet.
{n}! Endlich ein Gegner. Fast.|Frisches Blut! Die anderen haben schon gewartet. Sie brauchen jemanden zum Verlieren.
{n} reist an.|Meine Damen und Herren, soeben eingetroffen: noch mehr Halbwissen!`,
letzte:`Letzte Runde! Ausreden sammeln.|Letzte Runde! Sammelt schon mal eure Ausreden. Ihr werdet sie brauchen.
Letzte Runde. Jetzt gilt's.|Letzte Runde! Jetzt zählt es. Alles davor war auch peinlich, aber jetzt zählt es.`,
start:`Seid gegrüßt, Halbwissende!|Seid gegrüßt, ihr Halbwissenden! Willkommen im Thronsaal. Einer von euch wird heute gekrönt. Die anderen werden von mir beleidigt. Wählt ein Thema!
Neuer Abend, altes Unwissen.|Neues Spiel, altes Unwissen! Schön, dass ihr es trotzdem versucht. Greift zum Handy und wählt ein Thema.
Hoch die Handys!|Hoch die Handys, runter die Erwartungen! Willkommen bei Wissen macht Macht. Stimmt ab, welches Thema kommt.`,
finale:`Finale! Treppe frei!|Finale! Vor euch die Treppe zum Thron. Richtig heißt eine Stufe hoch, am schnellsten richtig heißt zwei. Falsch heißt: unten bleiben und dumm gucken.`,
ende:`{n} ist die neue Majestät!|Der Thron ist vergeben! Kniet nieder. <short pause> Ja, auch die Verlierer. GERADE die Verlierer.
{n} gewinnt. Kein Neid!|Und wir haben einen Sieg! Kein Neid, kein Nachtreten, kein: Ich hätte es ja gewusst. Hättet ihr nicht.`,
"b:p":`Wer ist das? Nicht euer Nachbar.|Wer ist das? Kleiner Hinweis: Es ist niemand, den ihr aus dem Supermarkt kennt.
Berühmte Köpfe. Mit Inhalt.|Wer ist das? Berühmte Köpfe! Also Köpfe, in denen etwas DRIN war.
Wer ist das? Kein Filter.|Wer ist das? Porträts ganz ohne Filter. Man sieht es.`,
"b:z":`Ganz nah dran. Zu nah.|Ganz nah dran! So nah, dass es schon unangenehm ist.
Ganz nah dran. Brille auf!|Ganz nah dran! Ihr seht nur einen Ausschnitt. Also genau so viel, wie ihr sonst auch mitbekommt.`,
"b:e":`Emoji-Rätsel. Lesen ohne Buchstaben.|Emoji-Rätsel! Endlich eine Sprache, die ihr alle fließend sprecht.
Emoji-Rätsel. Euer Schriftverkehr.|Emoji-Rätsel! Tausende Jahre Schriftkultur. Und wir sind wieder bei Bildchen.`,
"w:n":`Natur und Tiere. Die beißen nur manchmal.|Natur und Tiere! Das ist alles, was passiert, wenn kein WLAN da ist.`,
"w:g":`Geschichte. Alles schon passiert.|Geschichte! Alles schon passiert, und ihr wisst es trotzdem nicht.`,
"w:e":`Erdkunde. Die Erde ist rund, ein Tipp.|Erdkunde! Ein Tipp vorweg: Sie ist rund.`,
"w:f":`Film und Serie. Popcorn bereit?|Film und Serie! Keine Spoiler. Außer dem hier: Ihr werdet verlieren.`,
"w:k":`Essen und Trinken. Finger weg vom Handy.|Essen und Trinken! Euer Magen weiß die Antwort. Fragt den.`,
"w:w":`Wissenschaft und Technik. Schutzbrille auf.|Wissenschaft und Technik! Schutzbrillen auf, gleich rauchen hier die Köpfe.`,
"w:u":`Unnützes Wissen. Partytauglich.|Unnützes Wissen! Nichts davon braucht ihr je wieder. Wie die Algebra.`,
s:`Schätzfragen. Zahlenlotto.|Schätzfragen! Wer keine Ahnung hat, ist hier genau richtig. Also herzlich willkommen, alle zusammen!`,
k:`Klickschätzer. Verlorene Lebenszeit.|Klickschätzer! Wie viele Menschen haben hierfür Lebenszeit geopfert? Ihr gleich auch.`,
x:`Wortschwindel. Pokerface, bitte.|Wortschwindel! Setzt euer Pokerface auf. Nein, das ANDERE. <short pause> Ach so. Das ist euer Gesicht.`,
r:`Reihenfolge. Sortieren für Fortgeschrittene.|Reihenfolge! Wer schon mal Socken sortiert hat, ist klar im Vorteil.`
};
Object.keys(R).forEach(function(k){SPRUECHE[k]=(SPRUECHE[k]||[]).concat(R[k].split("\n").map(function(z){var i=z.indexOf("|");return i<0?{b:z,s:z}:{b:z.slice(0,i),s:z.slice(i+1)}}))});
})();
// Namen, die der Herold aussprechen kann. Fehlt ein Name, spricht er die Figur an („Oma Orkan!“). Einfach ergänzen, beim nächsten Lauf wird er aufgenommen
var NAMEN=`Achim Alex Alexander Alexandra Ali Alina Andi Andrea Andreas Angelika Anja Anke Anna Anne Annika Antonia Armin Axel Basti Bastian Beate Ben Benni Benjamin Bernd Bettina Birgit Björn Britta Carina Carla Carsten Caro Carolin Celina Chris Christa Christian Christina Christoph Claudia Conny Corinna Daniel Daniela David Dani Dennis Dieter Dirk Doris Eddi Elena Elias Elif Elisabeth Elke Ella Emil Emilia Emily Emma Eva Fabian Fatih Felix Finn Flo Florian Frank Franzi Franziska Frieda Fritz Gabi Georg Gerd Gisela Greta Günter Hanna Hannes Hans Heike Heiko Heinz Helga Helmut Henri Holger Ina Ines Inge Ingo Ingrid Iris Isabel Jakob Jan Jana Janina Jannik Jasmin Jens Jenny Jessica Jo Joachim Johanna Johannes Jonas Jonathan Jörg Josef Judith Jule Julia Julian Jürgen Kai Karin Karl Karsten Katharina Kathrin Kati Katja Kerstin Kevin Kim Klara Klaus Konstantin Lara Laura Lea Lena Leni Leo Leon Leonie Levin Lilli Lina Linus Lisa Louis Luca Lukas Luisa Maja Manfred Manuel Manuela Marcel Marco Maria Marie Mario Markus Marlene Marleen Martin Martina Marvin Mats Matthias Max Maximilian Maxi Mehmet Melanie Melli Mia Micha Michael Michaela Mike Mila Miriam Mona Monika Moritz Murat Nadine Nadja Nele Nicole Niklas Nico Nils Nina Noah Nora Norbert Olaf Ole Oliver Oma Opa Oskar Pascal Patricia Patrick Paul Paula Peter Petra Phil Philipp Pia Rainer Ralf Rebecca Regina Reiner Renate René Robert Robin Roland Rolf Rosi Ruth Sabine Sabrina Samuel Sandra Sara Sascha Sebastian Silke Silvia Simon Simone Sina Sofia Sonja Sophie Stefan Stefanie Steffi Sven Svenja Tanja Thea Theo Thomas Till Tim Timo Tina Tobi Tobias Tom Toni Torsten Udo Ulrike Uli Ursula Uschi Ute Uwe Vanessa Vera Verena Viktoria Volker Walter Werner Wolfgang Yannick Yasmin Yvonne Mama Papa Schatz`.split(" ");
