// Stoff für die Minispiele und die Partyrunden. Selbst geschrieben.
// Wahr oder Quatsch: + stimmt, - stimmt nicht
var AUSSAGEN=`+Honig wird bei guter Lagerung praktisch nie schlecht.
+Bananen sind botanisch gesehen Beeren.
-Erdbeeren sind botanisch gesehen Beeren.
+Ein Oktopus hat drei Herzen.
-Goldfische haben ein Gedächtnis von drei Sekunden.
+Wombats machen würfelförmigen Kot.
-Die Chinesische Mauer sieht man vom Mond aus mit bloßem Auge.
+Schottlands Nationaltier ist das Einhorn.
-Strauße stecken bei Gefahr den Kopf in den Sand.
+Auf der Venus dauert ein Tag länger als ein Jahr.
-Menschen nutzen nur zehn Prozent ihres Gehirns.
+Haie gab es schon vor den Bäumen.
-Stiere werden von der Farbe Rot wütend.
+Das Herz eines Blauwals wiegt mehr als ein Mensch.
-Blitze schlagen nie zweimal an derselben Stelle ein.
+Kühe haben beste Freundinnen und sind ohne sie gestresster.
-Fledermäuse sind blind.
+Der Eiffelturm wird im Sommer ein paar Zentimeter höher.
-Napoleon war für seine Zeit auffallend klein.
+Flamingos sind rosa, weil sie es essen.
-Einstein ist in der Schule in Mathe durchgefallen.
+Ein Teelöffel Neutronenstern würde Milliarden Tonnen wiegen.
-Tomaten wachsen unter der Erde.
+Karotten waren früher oft lila oder weiß.
-Der Mount Everest ist der höchste Berg Afrikas.
+In der Schweiz darf man Meerschweinchen nicht allein halten.
-Kamele speichern Wasser in ihren Höckern.
+Eine Schnecke kann mehrere Monate am Stück schlafen.
-Wikinger trugen im Kampf Helme mit Hörnern.
+Ketchup wurde im 19. Jahrhundert als Medizin verkauft.
-Spinat enthält mehr Eisen als alle anderen Lebensmittel.
+Seeotter halten beim Schlafen manchmal Pfötchen.
-Lemminge begehen absichtlich Massenselbstmord.
+Es gibt mehr mögliche Schachpartien als Atome im sichtbaren Universum.
-Ein Hai muss niemals schlafen, weil er kein Gehirn hat.
+Wasser kann gleichzeitig kochen und gefrieren.
-Pinguine leben am Nordpol.
+Der kürzeste Krieg der Geschichte dauerte weniger als eine Stunde.
-Zucker macht Kinder nachweislich hyperaktiv.
+Kolumbus hat Nordamerika auf dem Festland nie betreten.
-Chamäleons wechseln die Farbe nur zur Tarnung.
+Lakritz kann in großen Mengen den Blutdruck erhöhen.
-Haare wachsen dicker nach, wenn man sie rasiert.
+Schmetterlinge schmecken mit den Füßen.
-Die Sahara ist die größte Wüste der Erde, auch wenn man Eiswüsten mitzählt.
+Der Buckingham-Palast hat mehr als 700 Zimmer.
-Glas ist bei Raumtemperatur eine sehr zähe Flüssigkeit.
+Erdnüsse sind keine Nüsse, sondern Hülsenfrüchte.
-Die Farbe Orange hat ihren Namen vor der Frucht bekommen.
+Kaugummi war in Singapur lange fast ganz verboten.
-Der Kaiser von Japan wird vom Volk gewählt.
+Pistazien können sich in großen Mengen von selbst entzünden.
-Kaffee wird aus Nüssen gemacht.
+Faultiere können länger die Luft anhalten als viele Delfine.
-Der Mond leuchtet von selbst.
+Die Unterhose von Queen Victoria wurde für Tausende Pfund versteigert.
-In Australien drehen sich die Zeiger der Uhren andersherum.
+Koalas haben Fingerabdrücke, die menschlichen sehr ähneln.
-Marie Antoinette hat nachweislich „Sollen sie doch Kuchen essen“ gesagt.
+Ein Mensch besteht aus mehr als der Hälfte aus Wasser.
-Elefanten sind die einzigen Tiere mit Ohren.
+Finnland hat mehr Saunen als Autos pro Haushalt üblich sind.
-Mozart hat „Freude, schöner Götterfunken“ komponiert.
+Die Erde ist im Januar der Sonne am nächsten.
-Vollmilchschokolade enthält keinen Kakao.
+Das Känguru kann kaum rückwärts hüpfen.
-Rosinen sind getrocknete Pflaumen.
+Island hat keine Mücken gehabt, bis 2025 die ersten gefunden wurden.
-Der Äquator läuft durch Spanien.
+Der Erfinder der Pringles-Dose ließ sich zum Teil in einer beerdigen.
-Adler sind Säugetiere.
+Beim Niesen kann man die Augen kaum offen halten.
-Der Kölner Dom ist das höchste Gebäude Europas.
+Lachs wird vor allem durch sein Futter rosa.
-Bienen sterben nach jedem Flug.
+Die Niederlande liegen zu einem großen Teil unter dem Meeresspiegel.
-Tischtennis ist keine olympische Sportart.
+Auf dem Mars gibt es blaue Sonnenuntergänge.
-Gold ist leichter als Wasser.
+Zebras haben unter dem Fell schwarze Haut.
-Shakespeare hat „Faust“ geschrieben.
+Ein Vollbad braucht meist mehr Wasser als eine kurze Dusche.`.split("\n").filter(function(z){return!/Finnland hat mehr|Island hat keine|einzigen Tiere mit Ohren|besteht aus mehr als/.test(z)}).map(function(z){return{w:z.charAt(0)==="+"?1:0,s:z.slice(1)}});
// Wer von euch …?
var WERVON=`würde im Horrorfilm als Erstes sterben
hat schon mal heimlich den letzten Keks gegessen
würde auf einer einsamen Insel am längsten überleben
kommt garantiert zu spät zur eigenen Hochzeit
schaut am häufigsten aufs Handy
würde sich in der eigenen Stadt verlaufen
wäre im Mittelalter Hofnarr geworden
hat die peinlichste Playlist
würde für Geld einen Regenwurm essen
kann am schlechtesten verlieren
redet am meisten mit sich selbst
würde als Erstes berühmt werden
schläft beim Filmabend zuerst ein
hat die meisten ungelesenen Nachrichten
würde einen Lottogewinn in einer Woche ausgeben
googelt jede Kleinigkeit
würde beim Einbruch dem Dieb noch einen Kaffee anbieten
isst Pizza am liebsten kalt
hat das größte Chaos im Auto
würde eine Sekte gründen
bricht im Museum aus Versehen etwas ab
singt unter der Dusche am lautesten
würde bei „Wer wird Millionär?“ an der ersten Frage scheitern
hat schon mal eine Ausrede benutzt, um heute nicht zu kommen
würde mit einem Tattoo aus dem Urlaub zurückkommen
wird mal ein richtig grantiger Rentner
schreibt Nachrichten und schickt sie dann nicht ab
hätte im Zeugnis „schwätzt zu viel“ stehen
würde sich zum Marathon anmelden und nicht hingehen
kann am besten lügen
würde den Kellner mit „Danke, gleichfalls“ verabschieden, wenn er guten Appetit wünscht
hat die meisten angefangenen Hobbys
wird beim Kochen zur Gefahr für die Nachbarn
würde im Zoo vom Tier adoptiert werden
führt heimlich eine Liste über alle anderen
verliert im Urlaub als Erstes den Pass
tanzt am peinlichsten
würde ein Haustier „Dieter“ nennen
hat die höchste Rechnung beim Lieferdienst
würde beim Geiselnehmer nach dem WLAN fragen
glaubt noch an die Fünf-Sekunden-Regel
weint bei Werbespots
wäre der schlechteste Geheimagent
würde das Navi anschreien
stellt zehn Wecker und verschläft trotzdem
hat das beste Pokerface
würde aus Trotz recht behalten wollen, auch wenn es falsch ist
kauft im Baumarkt Dinge ohne jeden Plan
würde einen Bären streicheln wollen
hat am meisten Tupperdosen ohne Deckel
würde in der Sauna ein Gespräch anfangen
könnte ohne Kaffee jemanden verletzen
hat die besten Ausreden
würde eine Rede halten, ohne gefragt zu werden
liest die Bedienungsanleitung als Allerletztes
hätte als König am schnellsten einen Aufstand am Hals`.split("\n");
// Entweder oder: Was nimmt die Mehrheit?
var LIEBER=`Hund|Katze
Kaffee|Tee
Berge|Meer
Süß|Salzig
Früh aufstehen|Lange wach bleiben
Pizza|Döner
Kino|Sofa
Sommer|Winter
Pommes mit Ketchup|Pommes mit Mayo
Fliegen können|Unsichtbar sein
Nie wieder Käse|Nie wieder Schokolade
Anrufen|Schreiben
Bier|Wein
Zelten|Hotel
In die Vergangenheit reisen|In die Zukunft reisen
Zu laut reden|Zu leise reden
Buch|Serie
Spülen|Abtrocknen
Nie wieder Musik|Nie wieder Filme
Gurke|Tomate
Dusche|Badewanne
Fünf Minuten zu früh|Fünf Minuten zu spät
Zehn Brüder|Zehn Schwestern
Immer niesen|Immer Schluckauf
Achterbahn|Riesenrad
Stadt|Land
Rührei|Spiegelei
Gedanken lesen|Zukunft sehen
Ohne Handy|Ohne Kaffee
Karaoke singen|Eine Rede halten
Nutella mit Butter|Nutella ohne Butter
Weihnachten|Geburtstag
Ein Jahr ohne Zucker|Ein Jahr ohne Internet
Mit Socken schlafen|Ohne Socken schlafen
Rechte Bettseite|Linke Bettseite
Mehr Geld|Mehr Zeit
Ananas auf Pizza|Niemals Ananas auf Pizza
Vampir|Werwolf
Fenster|Gang
Klopapier nach vorn|Klopapier nach hinten
Star Wars|Herr der Ringe
Ewig zwanzig|Ewig fünfzig
Rosenkohl|Brokkoli
Selbst fahren|Beifahrer sein
Bügeln|Staubsaugen`.split("\n").map(function(z){return z.split("|")});
var MEMEAUF=["Was denkt sich hier gerade jemand?","Der beste Spruch zu diesem Bild gewinnt.","Welcher Titel gehört über dieses Bild?","Was steht hier in der Gruppenchat-Nachricht dazu?","Was wäre hier die Schlagzeile?"];
// Buchstabensalat: eindeutige Wörter mit sieben bis neun Buchstaben
var SALAT="KAMINHOLZ GITARRE PINGUIN VULKAN KROKODIL MATRATZE LAKRITZE SCHNECKE HANDTUCH BRATWURST KAKTUS SANDALE TROMPETE LUFTPUMPE SCHUBLADE KNOBLAUCH FAHRSTUHL KASTANIE BLITZER MIKROFON POSTBOTE SCHAUKEL TASTATUR WACKELPUDDING GARDEROBE SPARGEL HORNISSE BUTTERKEKS PAPAGEI MELONE KALENDER FEUERWERK WOLKENBRUCH BADEHOSE STAUBSAUGER GIRAFFE MURMELTIER RUCKSACK SONNENBRAND PANTOFFEL ZWIEBEL ASTRONAUT KOMPASS".split(" ").filter(function(w){return w.length>6&&w.length<10});
