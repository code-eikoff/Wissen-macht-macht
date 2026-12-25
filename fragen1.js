// Wissensfragen: Thema+Schwierigkeit|Frage|richtig|falsch|falsch|falsch|Zusatzwissen (kann fehlen)
// Themen: n Natur & Tiere, g Geschichte, e Erdkunde, f Film & Serie, k Essen & Trinken, s Sport, w Wissenschaft & Technik,
// l Sprache & Bücher, m Musik, b Körper & Medizin, u Unnützes Wissen, p Games & Internet, z Bar & Genuss, o Politik & Geld, t Kunst & Kultur, r Redensarten. Schwierigkeit 1 leicht bis 3 schwer.
// Neue Fragen einfach als Zeile ergänzen. Geht in fragen2.js und fragen3.js weiter. Alle Fragen sind für dieses Spiel selbst geschrieben.
var FRAGEN=[];
function fragen(t){t.split("\n").forEach(function(l){var p=l.split("|");if(p.length>5)FRAGEN.push({c:p[0].charAt(0),d:Number(p[0].charAt(1)),q:p[1],a:p.slice(2,6),i:p[6]||""})})}
fragen(`n1|Wie viele Beine hat eine Spinne?|8|6|10|12
n1|Welches Tier ist das größte der Welt?|Blauwal|Afrikanischer Elefant|Walhai|Riesenkalmar
n1|Wie heißt ein männliches Schwein?|Eber|Hengst|Bock|Rüde
n1|Welches Landtier läuft am schnellsten?|Gepard|Löwe|Strauß|Antilope
n1|Wovon ernährt sich ein Koala fast ausschließlich?|Eukalyptusblättern|Bambus|Termiten|Früchten
n1|Welcher Vogel kann nicht fliegen?|Pinguin|Albatros|Schwan|Pelikan
n1|Wie nennt man das Junge eines Rehs?|Kitz|Welpe|Fohlen|Frischling
n1|Welches Tier baut Dämme?|Biber|Otter|Dachs|Bisamratte
n1|Was frisst der Große Panda am liebsten?|Bambus|Fisch|Eukalyptus|Nüsse
n1|Welcher Baum trägt Eicheln?|Eiche|Buche|Kastanie|Ahorn
n1|Wie viele Höcker hat ein Dromedar?|Einen|Zwei|Drei|Keinen
n1|Was wird aus einer Kaulquappe?|Ein Frosch|Ein Fisch|Eine Eidechse|Ein Blutegel
n2|Welches Säugetier kann aktiv fliegen?|Fledermaus|Gleithörnchen|Koboldmaki|Flugfrosch
n2|Wie viele Herzen hat ein Oktopus?|3|1|2|8|Zwei Herzen versorgen die Kiemen, eines den Rest des Körpers.
n2|Welche Farbe hat die Haut eines Eisbären unter dem Fell?|Schwarz|Weiß|Rosa|Grau|Die Haare selbst sind durchsichtig und hohl.
n2|Bei welchem Tier trägt das Männchen die Jungen aus?|Seepferdchen|Pinguin|Känguru|Nilpferd
n2|Wie nennt man eine Gruppe Wölfe?|Rudel|Schwarm|Rotte|Herde
n2|Welches Tier schläft im Stehen und im Liegen?|Pferd|Igel|Katze|Kaninchen
n2|Welches Säugetier legt Eier?|Schnabeltier|Gürteltier|Faultier|Wombat
n2|Was sammeln Bienen neben Nektar?|Pollen|Blätter|Harz und Holz|Samen
n2|Welcher Nadelbaum wirft im Herbst seine Nadeln ab?|Lärche|Fichte|Tanne|Kiefer
n2|Wie heißt die Winterstarre von Tieren wie Fröschen?|Kältestarre|Winterruhe|Winterschlaf|Winterpause
n2|Wie groß wird ein neugeborenes Känguru ungefähr?|Wie eine Bohne|Wie eine Maus|Wie ein Kaninchen|Wie eine Katze
n1|Welches Tier hat den längsten Hals?|Giraffe|Strauß|Kamel|Schwan
n2|Was sind Korallen?|Tiere|Pflanzen|Steine|Algen
n2|Welche Schlange ist in Deutschland giftig?|Kreuzotter|Ringelnatter|Blindschleiche|Schlingnatter
n2|Wie viele Arme hat ein Kalmar, Fangarme mitgezählt?|10|6|8|12
n2|Womit riecht eine Schlange?|Mit der Zunge|Mit den Schuppen|Mit dem Schwanz|Mit den Augen|Die Zunge bringt Duftstoffe zu einem Organ im Gaumen.
n2|Welche Tiere gehören zu den Beuteltieren?|Wombats|Waschbären|Murmeltiere|Erdmännchen
n2|Welche Pflanze fängt Insekten?|Venusfliegenfalle|Efeu|Brennnessel|Distel
n3|Welche Form hat der Kot eines Wombats?|Würfel|Kugel|Spirale|Ring|So rollt er nicht weg und markiert das Revier.
n3|Was fressen Walhaie vor allem?|Plankton|Robben|Thunfische|Schildkröten
n3|Welches Tier hat blaues Blut?|Pfeilschwanzkrebs|Regenwurm|Blauwal|Blaumeise|Kupfer statt Eisen färbt das Blut blau.
n3|Wie viele Mägen hat eine Kuh streng genommen?|Einen mit vier Kammern|Vier getrennte|Zwei|Drei getrennte
n3|Was ist ein Axolotl?|Ein Schwanzlurch|Ein Fisch|Eine Echse|Ein Krebs
n3|Welcher Vogel legt im Verhältnis zum Körper das größte Ei?|Kiwi|Strauß|Kolibri|Pinguin
n3|Wie heißt das Männchen der Gans?|Ganter|Erpel|Gockel|Täuber
n3|Welches Tier kann den eigenen Magen ausstülpen, um zu fressen?|Seestern|Krokodil|Chamäleon|Maulwurf
n3|Wie nennt man die Lehre von den Vögeln?|Ornithologie|Entomologie|Herpetologie|Ichthyologie
n3|Welcher Greifvogel gilt als schnellstes Tier im Sturzflug?|Wanderfalke|Steinadler|Mäusebussard|Rotmilan
n3|Welches Säugetier hat Schuppen?|Pangolin|Ameisenbär|Stachelschwein|Tapir
n3|Wie viele Augen haben die meisten Spinnen?|8|2|4|6
n3|Welche Baumart ist die höchste der Welt?|Küstenmammutbaum|Douglasie|Riesen-Eukalyptus|Libanonzeder
n3|Wie heißt ein weiblicher Fuchs?|Fähe|Bache|Ricke|Zibbe
g1|In welchem Jahr fiel die Berliner Mauer?|1989|1987|1990|1991
g1|Wer war der erste Mensch auf dem Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|John Glenn
g1|Wo landete Christoph Kolumbus 1492?|In der Karibik|In Florida|In Brasilien|In Mexiko
g1|Welches Schiff sank 1912 nach einem Eisberg?|Titanic|Lusitania|Bismarck|Gustloff
g1|Wer erfand den Buchdruck mit beweglichen Lettern in Europa?|Johannes Gutenberg|Martin Luther|Albrecht Dürer|Otto Lilienthal
g1|Wie nannten sich die Herrscher im alten Ägypten?|Pharaonen|Zaren|Kalifen|Konsuln
g1|Wann begann der Zweite Weltkrieg?|1939|1933|1941|1945
g1|Wer nagelte der Überlieferung nach 95 Thesen an eine Kirchentür?|Martin Luther|Johannes Calvin|Thomas Müntzer|Jan Hus
g1|Welcher Vulkan verschüttete Pompeji?|Vesuv|Ätna|Stromboli|Krakatau
g1|Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Ludwig Erhard|Willy Brandt|Theodor Heuss
g2|Wer war der erste Mensch im Weltall?|Juri Gagarin|Alan Shepard|Neil Armstrong|Sigmund Jähn
g2|In welchem Jahr begann die Französische Revolution?|1789|1689|1815|1848
g2|Welcher Kaiser wurde nach Elba verbannt?|Napoleon|Karl V.|Nero|Wilhelm II.
g2|Wie hieß die letzte Pharaonin Ägyptens?|Kleopatra|Nofretete|Hatschepsut|Isis
g2|Wer war der erste Präsident der USA?|George Washington|Thomas Jefferson|Abraham Lincoln|Benjamin Franklin
g2|Wer entdeckte 1922 das Grab des Tutanchamun?|Howard Carter|Heinrich Schliemann|Alfred Wegener|James Cook
g2|Welche Stadt suchte und fand Heinrich Schliemann?|Troja|Atlantis|Babylon|Karthago
g2|Wie lange dauerte der Dreißigjährige Krieg?|30 Jahre|28 Jahre|33 Jahre|100 Jahre|Von 1618 bis 1648. Manchmal ist die einfache Antwort richtig.
g2|Welches Bauwerk entstand zur Weltausstellung 1889?|Eiffelturm|Big Ben|Freiheitsstatue|Atomium
g2|Wer war der erste Bundespräsident?|Theodor Heuss|Heinrich Lübke|Konrad Adenauer|Gustav Heinemann
g2|Mit welchen Tieren zog Hannibal über die Alpen?|Elefanten|Kamelen|Löwen|Ochsen
g2|Wie hieß die Währung vor dem Euro in Italien?|Lira|Peseta|Drachme|Escudo
g2|Wann wurde Deutschland wiedervereinigt?|1990|1989|1991|1992
g2|Welches Land schickte zuerst Menschen in eine Umlaufbahn um den Mond?|USA|Sowjetunion|China|Frankreich
g2|Welches Volk baute Machu Picchu?|Inka|Maya|Azteken|Olmeken
g2|Welche Mauer ließ ein römischer Kaiser in Nordengland bauen?|Hadrianswall|Limes|Trajanswall|Offas Dyke
g2|In welcher Stadt wurde John F. Kennedy ermordet?|Dallas|Washington|Chicago|Houston
g2|Wer rief 1963 „Ich bin ein Berliner“?|John F. Kennedy|Ronald Reagan|Willy Brandt|Charles de Gaulle
g3|In welchem Jahr wurde Karl der Große zum Kaiser gekrönt?|800|476|962|1066
g3|Welche Schlacht verlor Napoleon 1815 endgültig?|Waterloo|Austerlitz|Leipzig|Jena
g3|Wie hieß der Hund, den die Sowjetunion 1957 ins All schickte?|Laika|Belka|Strelka|Balto
g3|Wer war die erste Frau im Weltall?|Walentina Tereschkowa|Sally Ride|Swetlana Sawizkaja|Judith Resnik
g3|Wie viele Frauen hatte Heinrich VIII. von England?|6|3|4|8
g3|In welcher Stadt fiel 1914 der Thronfolger Franz Ferdinand einem Attentat zum Opfer?|Sarajevo|Wien|Belgrad|Budapest
g3|Welche Stadt war Hauptstadt der Bundesrepublik vor Berlin?|Bonn|Frankfurt|Köln|Hannover
g3|Womit wurde in der Antike in Rom Kleidung gewaschen?|Mit Urin|Mit Wein|Mit Milch|Mit Olivenöl|Ammoniak löst Fett. Kaiser Vespasian besteuerte den Urin sogar.
g3|In welchem Land brach im 17. Jahrhundert ein Spekulationsfieber um Tulpen aus?|Niederlande|England|Frankreich|Dänemark
g3|Wer umsegelte als Kapitän zuerst Australiens Ostküste und kartierte sie?|James Cook|Francis Drake|Vasco da Gama|Henry Hudson
g3|Welcher Vertrag beendete den Ersten Weltkrieg mit Deutschland?|Versailles|Trianon|Rapallo|Locarno
g3|Wie hieß die Frau, die 1955 in Montgomery ihren Busplatz nicht hergab?|Rosa Parks|Harriet Tubman|Coretta King|Ella Baker
g3|Seit wann dürfen Frauen in Deutschland bundesweit wählen?|1918|1900|1933|1949|Zum ersten Mal wählen konnten sie im Januar 1919.
e1|Welcher ist der höchste Berg der Welt?|Mount Everest|K2|Mont Blanc|Kilimandscharo
e1|Welcher Fluss fließt durch Köln?|Rhein|Main|Mosel|Elbe
e1|Welcher ist der höchste Berg Deutschlands?|Zugspitze|Watzmann|Feldberg|Brocken
e1|Wie viele Bundesländer hat Deutschland?|16|14|15|18
e1|Auf welchem Kontinent liegt die Sahara?|Afrika|Asien|Südamerika|Australien
e1|Welches Meer liegt zwischen Europa und Afrika?|Mittelmeer|Schwarzes Meer|Rotes Meer|Ostsee
e1|Welche Stadt heißt „Stadt der Liebe“?|Paris|Rom|Venedig|Wien
e1|In welchem Bundesland liegt der Schwarzwald?|Baden-Württemberg|Bayern|Hessen|Thüringen
e1|Welcher Ozean ist der größte?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean
e1|Durch welche Stadt fließt die Themse?|London|Dublin|Edinburgh|Liverpool
e2|Welches ist das flächenmäßig größte Bundesland?|Bayern|Niedersachsen|Nordrhein-Westfalen|Brandenburg
e2|Welche ist die größte Insel der Welt?|Grönland|Madagaskar|Borneo|Island
e2|Wie heißt die Hauptstadt von Hessen?|Wiesbaden|Frankfurt|Kassel|Darmstadt
e2|Welcher Fluss fließt durch Paris?|Seine|Loire|Rhône|Garonne
e2|Zu welchem Land gehört Mallorca?|Spanien|Italien|Portugal|Griechenland
e2|Welches ist die kleinste Landeshauptstadt der Flächenländer nach Einwohnern?|Schwerin|Mainz|Potsdam|Erfurt
e2|In welchem Land steht die Chinesische Mauer?|China|Mongolei|Japan|Nordkorea
e2|Welche Stadt liegt auf zwei Kontinenten?|Istanbul|Kairo|Moskau|Athen
e2|An welchem Fluss liegt Dresden?|Elbe|Oder|Saale|Spree
e2|Wie heißt die größte Insel Deutschlands?|Rügen|Usedom|Sylt|Fehmarn
e2|Welcher Staat liegt komplett innerhalb von Rom?|Vatikanstadt|San Marino|Monaco|Andorra
e2|Welche Wüste liegt in der Mongolei und China?|Gobi|Atacama|Kalahari|Namib
e2|Welche Bundesländer sind Stadtstaaten?|Berlin, Hamburg, Bremen|Berlin, München, Köln|Hamburg, Bremen, Kiel|Berlin, Hamburg, Bonn
e2|Wie heißt die Meerenge zwischen England und Frankreich?|Ärmelkanal|Skagerrak|Bosporus|Öresund
e2|In welchem Land liegt der Kilimandscharo?|Tansania|Kenia|Äthiopien|Uganda
e2|Welche Stadt nennt man „Big Apple“?|New York|Los Angeles|Chicago|Boston
e2|Welche Sprache spricht man in Brasilien?|Portugiesisch|Spanisch|Brasilianisch|Französisch
e3|Welcher ist der tiefste See der Welt?|Baikalsee|Kaspisches Meer|Victoriasee|Bodensee
e3|Wie heißt die tiefste Stelle der Ozeane?|Challengertief|Romanchetief|Bermudadreieck|Vityaz-Loch|Sie liegt im Marianengraben, rund 11 Kilometer unter Wasser.
e3|Welcher Wasserfall ist der höchste der Welt?|Salto Ángel|Niagarafälle|Victoriafälle|Iguazú|Er stürzt in Venezuela fast einen Kilometer in die Tiefe.
e3|Welches Land hat die meisten Zeitzonen, Überseegebiete mitgezählt?|Frankreich|Russland|USA|China
e3|Welcher Staat hat mehr Pyramiden als Ägypten?|Sudan|Mexiko|Peru|Irak
e3|Wie heißt die nördlichste Hauptstadt eines unabhängigen Staates?|Reykjavík|Oslo|Helsinki|Stockholm
e3|Zu welchem Land gehören die Färöer?|Dänemark|Norwegen|Island|Großbritannien
e3|Welche Stadt war früher Konstantinopel?|Istanbul|Athen|Alexandria|Ankara
e3|Welcher Fluss mündet ins Schwarze Meer?|Donau|Rhein|Wolga|Rhône
e3|Welche Stadt liegt am Zuckerhut?|Rio de Janeiro|São Paulo|Buenos Aires|Montevideo
e3|Welche Wüste gilt als trockenste der Erde außerhalb der Pole?|Atacama|Sahara|Gobi|Mojave
e3|Wie heißt die Hauptinsel Japans?|Honshu|Hokkaido|Kyushu|Okinawa
e3|Welches Land besitzt die längste Küstenlinie?|Kanada|Australien|Indonesien|Russland
f1|Wie heißt der Zauberer mit der Blitznarbe?|Harry Potter|Gandalf|Merlin|Catweazle
f1|Welcher Clownfisch wird von seinem Vater gesucht?|Nemo|Dorie|Flipper|Arielle
f1|Wer sagt „Ich bin dein Vater“?|Darth Vader|Yoda|Obi-Wan Kenobi|Han Solo
f1|Welche Farbe haben die Simpsons?|Gelb|Orange|Rosa|Grün
f1|Wie heißt die Eiskönigin mit den magischen Kräften?|Elsa|Anna|Merida|Vaiana
f1|Auf welchem Schiff verlieben sich Jack und Rose?|Titanic|Black Pearl|Traumschiff|Bounty
f1|Wie heißt der Drogenkoch in „Breaking Bad“?|Walter White|Tony Soprano|Dexter Morgan|Don Draper
f1|Was ist Shrek?|Ein Oger|Ein Troll|Ein Riese|Ein Drache
f1|Was ist SpongeBob?|Ein Schwamm|Ein Käse|Ein Keks|Ein Seestern
f1|Wer jagt in den Filmen gern verlorene Schätze mit Peitsche und Hut?|Indiana Jones|James Bond|Jack Sparrow|Lara Croft
f2|Wer führte bei „Titanic“ und „Avatar“ Regie?|James Cameron|Steven Spielberg|Ridley Scott|Christopher Nolan
f2|Wie heißt das Kaffeehaus in „Friends“?|Central Perk|MacLaren's|Monk's Café|Luke's Diner
f2|Welche Nummer hat James Bond?|007|001|008|009
f2|Aus welchem Film stammt der Fluxkompensator?|Zurück in die Zukunft|Star Trek|Ghostbusters|Matrix
f2|Welche Pille nimmt Neo in „Matrix“?|Die rote|Die blaue|Die grüne|Die weiße
f2|Wie heißt der Barkeeper bei den „Simpsons“?|Moe|Barney|Lenny|Carl
f2|Aus welchem Land kommt die Serie „Squid Game“?|Südkorea|Japan|China|Thailand
f2|Wie heißt der Ort, in dem „Stranger Things“ spielt?|Hawkins|Riverdale|Springfield|Sunnydale
f2|Welches Tier spielt in Spielbergs Klassiker von 1975 die Hauptrolle?|Weißer Hai|Riesenkrake|Orca|Piranha
f2|Wer spielt in „Fluch der Karibik“ Jack Sparrow?|Johnny Depp|Orlando Bloom|Brad Pitt|Javier Bardem
f2|Wie heißt der Kontinent, auf dem die meisten Schauplätze von „Game of Thrones“ liegen?|Westeros|Mittelerde|Narnia|Tamriel
f2|Wie heißt der Löwenkönig im gleichnamigen Film am Ende?|Simba|Mufasa|Scar|Nala
f2|Welcher Film gewann als erster nicht englischsprachiger den Oscar als bester Film?|Parasite|Roma|Das Leben ist schön|Amour
f2|In welcher Stadt ermitteln Thiel und Boerne im „Tatort“?|Münster|Köln|Dortmund|Kiel
f2|Wie heißt das Schiff von Captain Kirk?|Enterprise|Voyager|Millennium Falke|Nostromo
f2|Was sucht Frodo loszuwerden?|Einen Ring|Ein Schwert|Eine Krone|Ein Amulett
f2|Welche Serie spielt in einer Papierfirma?|The Office|Suits|Mad Men|Severance
f3|Welcher Film gewann 2004 elf Oscars?|Die Rückkehr des Königs|Gladiator|Titanic|Chicago
f3|Wer komponierte die Musik zu „Star Wars“?|John Williams|Hans Zimmer|Ennio Morricone|Danny Elfman
f3|Wie heißt das Hotel in „Shining“?|Overlook Hotel|Bates Motel|Grand Budapest Hotel|Hotel Cortez
f3|Welcher deutsche Film gewann 2007 den Oscar als bester fremdsprachiger Film?|Das Leben der Anderen|Good Bye, Lenin!|Der Untergang|Das Boot
f3|Wie heißt der Computer in „2001: Odyssee im Weltraum“?|HAL 9000|Skynet|Mother|Deep Thought
f3|Wer sprach im englischen Original den Dschinni in Disneys „Aladdin“ von 1992?|Robin Williams|Eddie Murphy|Jim Carrey|Tom Hanks
f3|Womit wurde das Blut in der Duschszene von „Psycho“ gedreht?|Schokosirup|Ketchup|Rote Farbe|Rotwein|Im Schwarz-Weiß-Film sah Schokosirup am echtesten aus.
f3|Wie heißt die Regisseurin von „Barbie“ aus dem Jahr 2023?|Greta Gerwig|Sofia Coppola|Kathryn Bigelow|Chloé Zhao
f3|Wie viele Oscars gewann „Titanic“?|11|7|9|14
f3|Welches Lied lief beim ersten Musikvideo auf MTV?|Video Killed the Radio Star|Thriller|Take On Me|Money for Nothing
f3|In welcher Serie gibt es das Raumschiff „Serenity“?|Firefly|Farscape|Babylon 5|Battlestar Galactica
k1|Was ist die Hauptzutat von Guacamole?|Avocado|Gurke|Erbsen|Limette
k1|Aus welchem Land stammt Sushi?|Japan|China|Thailand|Vietnam
k1|Woraus wird Wein gemacht?|Trauben|Äpfeln|Gerste|Kirschen
k1|Welches Gewürz macht Curry gelb?|Kurkuma|Zimt|Paprika|Senfkörner
k1|Aus welchem Getreide besteht Popcorn?|Mais|Weizen|Reis|Hafer
k1|Woraus macht man Pommes frites?|Kartoffeln|Mais|Kürbis|Rüben
k1|Was steckt in Marzipan?|Mandeln|Haselnüsse|Walnüsse|Erdnüsse
k1|Was ist in einem klassischen Tiramisu?|Mascarpone|Quark|Sahnejoghurt|Schmand
k1|Welcher Käse gehört auf eine klassische Pizza Margherita?|Mozzarella|Gouda|Feta|Emmentaler
k1|Wie nennt man Kaffee mit aufgeschäumter Milch und wenig Espresso im Glas?|Latte macchiato|Espresso|Americano|Ristretto
k2|Was gehört nicht in eine echte Carbonara?|Sahne|Eigelb|Pecorino|Guanciale
k2|Aus welcher Pflanze gewinnt man Tequila?|Agave|Zuckerrohr|Kaktusfeige|Mais
k2|Welche Frucht steckt in Cidre?|Apfel|Birne|Quitte|Pfirsich
k2|Aus welchem Land stammt Gouda?|Niederlande|Schweiz|Dänemark|Belgien
k2|Was ist Tofu?|Geronnener Sojadrink|Gepresster Reis|Fermentierter Weizen|Pilzeiweiß
k2|Welche Zutat lässt Hefeteig aufgehen?|Hefepilze|Backpulver|Natron|Eischnee
k2|Welches ist das teuerste Gewürz der Welt nach Gewicht?|Safran|Vanille|Kardamom|Trüffelsalz
k2|Was bedeutet „al dente“?|Bissfest|Sehr weich|Gut gewürzt|Mit Zähnen
k2|Woraus wird Hummus gemacht?|Kichererbsen|Linsen|Bohnen|Sesamblättern
k2|Aus welcher Stadt kommt die Sachertorte?|Wien|Salzburg|Zürich|München
k2|Welche Farbe haben ungeröstete Kaffeebohnen?|Grün|Braun|Schwarz|Weiß
k2|Was ist Sauerkraut?|Vergorener Weißkohl|Eingelegter Rotkohl|Gekochter Wirsing|Gesäuerter Spinat
k2|Welche Pasta sieht aus wie Schmetterlinge?|Farfalle|Penne|Fusilli|Orecchiette
k2|Was braucht man für echte Mayonnaise?|Eigelb und Öl|Sahne und Senf|Joghurt und Essig|Butter und Mehl
k2|Woher kommt der Döner Kebab als Gericht ursprünglich?|Türkei|Griechenland|Libanon|Marokko
k2|Welche Frucht nennt man auch Paradiesapfel oder Paradeiser?|Tomate|Granatapfel|Quitte|Mango
k3|Was ist Haggis?|Gefüllter Schafsmagen|Haferkeks|Räucherfisch|Lammeintopf mit Bier
k3|Welche Beere ist botanisch wirklich eine Beere?|Banane|Erdbeere|Himbeere|Brombeere
k3|Aus welchem Fisch stammt echter Beluga-Kaviar?|Stör|Lachs|Forelle|Thunfisch
k3|Was ist Umami?|Eine Geschmacksrichtung|Eine Alge|Ein Reiswein|Eine Messerart|Das japanische Wort steht für herzhaft und würzig.
k3|Welches Lebensmittel verdirbt praktisch nie?|Honig|Reisbrei|Butter|Brot|In ägyptischen Gräbern fand man Honig, der Jahrtausende alt ist.
k3|Wie heißt die Schärfe-Skala für Chili?|Scoville|Richter|Beaufort|Mohs
k3|Womit wird Gin typischerweise aromatisiert?|Wacholder|Anis|Kümmel|Hopfen
k3|Was ist Seitan?|Weizeneiweiß|Sojakäse|Algenpaste|Pilzgeflecht
k3|Woraus besteht Marshmallow heute vor allem?|Zucker und Gelatine|Eischnee und Mehl|Sahne und Stärke|Kokos und Honig
k3|Welches Brot backen die Finnen traditionell mit Loch in der Mitte?|Roggenbrot|Maisbrot|Reisbrot|Kartoffelbrot`);
