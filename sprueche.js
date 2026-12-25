// Alles, was Herold Trarabert sagt. Eine Zeile = ein Spruch: Sprechblase|gesprochener Text. Ohne Strich ist beides gleich.
// {n} in der Sprechblase wird durch Namen ersetzt. Gesprochen wird nie ein Name, denn die Sätze sind vorab aufgenommen.
// <short pause>, <sigh>, <laugh> und GROSSGESCHRIEBENES sind Regieanweisungen für die Aufnahme (stimme/bauen.py), im Spiel sieht man sie nicht.
// Wer hier einen Spruch ändert, muss ihn neu aufnehmen lassen. Bis dahin steht er nur in der Sprechblase.
var SPRUECHE=(function(){
var R={
start:`Willkommen im Thronsaal!|Willkommen im Thronsaal! Ich bin Herold Trarabert, und ich führe euch durch den Abend. <sigh> Irgendjemand muss es ja tun. <short pause> Stimmt am Handy ab: Welches Thema darf es sein?
Ach, ihr seid es.|Ach. <short pause> IHR seid es. Nun gut. Willkommen im Thronsaal! Greift zum Handy und wählt ein Thema. Das schafft ihr. Vermutlich.
Der Hof hatte mehr erwartet.|Willkommen im Thronsaal! Der Hof hatte mit klugen Köpfen gerechnet. <short pause> Aber schön, dass IHR da seid. Stimmt am Handy über das Thema ab.`,
wahl:`Was darf es sein?|Was darf es sein? Etwas Leichtes? <short pause> Dachte ich mir.
Drei Karten. Überfordert euch nicht.|Drei Karten. Eine Wahl. Bitte überfordert euch nicht.
Wählt weise. Oder wie immer.|Wählt weise. <short pause> Oder so wie immer.
Sucht euch aus, woran ihr scheitert.|Sucht euch aus, woran ihr als Nächstes scheitern möchtet.
Der Hof verlangt ein Thema.|Der Hof verlangt ein neues Thema. Und wenn es geht, diesmal eins, das ihr könnt.
Nehmt ruhig das Falsche.|Nehmt ruhig das falsche Thema. Es macht keinen Unterschied, glaubt mir.
Demokratie! Was soll schiefgehen?|Ihr dürft abstimmen. Demokratie! Was soll da schon schiefgehen?
Ich habe Zeit. Leider.|Lasst euch ruhig Zeit. Ich habe ja sonst nichts vor. <sigh> Leider.
Neue Runde, neue Ausreden.|Neue Runde, neue Ausreden. Welches Thema?
Mutig, dass ihr noch da seid.|Ihr seid immer noch da. Mutig. Welches Thema?`,
wahl1:`{n} darf wählen!|Eine einzelne Person darf jetzt entscheiden. Der Rest darf sich beschweren.
{n} wählt. Seid nachsichtig.|Einer wählt, alle anderen leiden. So funktioniert Monarchie.
{n} hat das Wort. Oje.|Die Macht liegt jetzt bei einer einzigen Person. <short pause> Oje.`,
letzte:`Letzte Runde!|Letzte Runde! Wer jetzt noch glänzen will, sollte langsam mal damit anfangen.
Letzte Runde! Endlich.|Letzte Runde! <short pause> Endlich. Habe ich das gerade laut gesagt?
Letzte Runde. Rettet, was geht.|Letzte Runde. Rettet, was noch zu retten ist. Also nicht viel.`,
"w:n":`Natur und Tiere. Raus wart ihr ja lange nicht.|Natur und Tiere! Für alle, die das Draußen nur vom Bildschirmschoner kennen.
Natur und Tiere. Vorsicht, bissig.|Natur und Tiere! Keine Sorge, das Schlauste im Raum bleibt trotzdem die Katze.`,
"w:g":`Geschichte. Einige waren ja dabei.|Geschichte! Einige von euch waren ja noch persönlich dabei.
Geschichte. Damals wusste man noch was.|Geschichte! Aus einer Zeit, in der die Leute noch etwas wussten.`,
"w:e":`Erdkunde. Ohne Navi.|Erdkunde! Heute ausnahmsweise ohne Navi. <short pause> Viel Glück.
Erdkunde. Norden ist oben.|Erdkunde! Kleiner Tipp: Norden ist meistens oben.`,
"w:f":`Film und Serie. Endlich zahlt es sich aus.|Film und Serie! Endlich zahlen sich die ganzen Abende auf dem Sofa aus.
Film und Serie. Euer Lebenswerk.|Film und Serie! Dafür habt ihr jahrelang trainiert. Horizontal.`,
"w:k":`Essen und Trinken. Praxis habt ihr ja.|Essen und Trinken! An praktischer Erfahrung mangelt es hier ja offensichtlich nicht.
Essen und Trinken. Bitte nicht kleckern.|Essen und Trinken! Eine Tiefkühlpizza zählt übrigens nicht als Kochen.`,
"w:s":`Sport. Ja, der mit Bewegung.|Sport! Ihr wisst schon. Das, wofür ihr im Januar immer den Vertrag abschließt.
Sport. Vom Sofa aus, wie immer.|Sport! Heute wieder in eurer Lieblingsdisziplin: Sitzen.`,
"w:w":`Wissenschaft und Technik. Tapfer bleiben.|Wissenschaft und Technik! Nein, aus- und wieder einschalten hilft hier nicht.
Wissenschaft und Technik. Das wird still.|Wissenschaft und Technik! Gleich wird es hier sehr, SEHR still.`,
"w:l":`Sprache und Bücher. Die Dinger mit Seiten.|Sprache und Bücher! Bücher. Das sind diese Dinger unter eurem wackelnden Tisch.
Sprache und Bücher. Ganz ohne Bilder.|Sprache und Bücher! Ganz ohne Bilder. Haltet durch.`,
"w:m":`Musikwissen. Summen gilt nicht.|Musikwissen! Laut mitsingen können ja alle. Leider.
Musikwissen. Bitte nicht singen.|Musikwissen! Und bitte: nicht singen. Das ist keine Bitte.`,
"w:b":`Körper und Medizin. Googeln verboten.|Körper und Medizin! Und nein, ihr habt nicht alle Krankheiten, die ihr googelt.
Körper und Medizin. Ihr wohnt immerhin drin.|Körper und Medizin! Ihr wohnt da seit Jahren drin. Da darf man doch etwas erwarten.`,
"w:u":`Unnützes Wissen. Euer Fachgebiet.|Unnützes Wissen! Endlich. Euer Fachgebiet.
Unnützes Wissen. Fürs Leben gelernt.|Unnützes Wissen! Das Einzige, was aus der Schule hängen geblieben ist.`,
"w:z":`Bar und Genuss. Feldforschung!|Bar und Genuss! Hier zahlt sich jahrelange Feldforschung aus.
Bar und Genuss. Reine Theorie, natürlich.|Bar und Genuss! Wir sprechen selbstverständlich NUR über die Theorie.`,
"w:o":`Politik und Geld. Bleibt höflich.|Politik und Geld! Die zwei Themen, die jede Familienfeier retten. <short pause> Nicht.
Politik und Geld. Beides fehlt.|Politik und Geld! Vom einen versteht ihr nichts, vom anderen habt ihr nichts.`,
"w:t":`Kunst und Kultur. Nickt wissend.|Kunst und Kultur! Einfach wissend nicken. Das machen im Museum auch alle.
Kunst und Kultur. Kinn in die Hand.|Kunst und Kultur! Bitte alle die Hand ans Kinn. So sieht es wenigstens klug aus.`,
"w:r":`Redensarten. Omas Revier.|Redensarten! Eure Oma würde hier gewinnen. Haushoch.
Redensarten. Hopfen und Malz bereit.|Redensarten! Bei manchen hier sind Hopfen und Malz ja schon länger verloren.`,
"w:p":`Games und Internet. Kommt ans Licht.|Games und Internet! Jetzt schlägt die Stunde der blassen Gesichter.
Games und Internet. Eure Heimat.|Games und Internet! Da, wo ihr eigentlich arbeiten solltet.`,
"w:a":`Fremdwörter. Voll eloquent.|Fremdwörter! Für alle, die im Meeting gerne nicken und hinterher googeln.
Fremdwörter. Es wird prätentiös.|Fremdwörter! Klingt klug, versteht keiner. Wie jede Rede zum Firmenjubiläum.`,
"w:h":`Länder und Hauptstädte. Mallorca zählt nicht.|Länder und Hauptstädte! Kleiner Hinweis: Mallorca ist KEIN Land.
Länder und Hauptstädte. Atlas raus.|Länder und Hauptstädte! Eure Erdkundelehrerin schaut übrigens zu.`,
"b:k":`Wer hat's gemalt? Nicht euer Kind.|Wer hat's gemalt? Und nein, das könnte euer Kind NICHT auch.
Wer hat's gemalt? Im Zweifel ein Franzose.|Wer hat's gemalt? Schaut auf die Pinselstriche. Oder ratet, wie sonst auch.`,
"b:o":`Orte auf Bildern. Ganz ohne Selfie.|Orte auf Bildern! Aus einer Zeit, als da noch keiner mit Selfiestange davorstand.
Orte auf Bildern. Urlaub für Sparsame.|Orte auf Bildern! Das ist Urlaub, wie ihr ihn euch leisten könnt.`,
"b:t":`Tiere in alten Zeichnungen. Niedlich war gestern.|Tiere in alten Zeichnungen! Der Zeichner hatte das Tier vermutlich nie gesehen. Ihr seid also quitt.
Alte Tierzeichnungen. Mit Mut zur Lücke.|Tiere in alten Zeichnungen! Genau hinsehen. Es könnte auch der Nachbar sein.`,
"b:d":`Dinge vom Dachboden. Bitte nicht anfassen.|Dinge vom Dachboden! Keiner weiß, was es ist, aber wegwerfen darf man es auch nicht.
Dachbodenfunde. Staub inklusive.|Dinge vom Dachboden! Alt, verstaubt und nutzlos. <short pause> Fühlt euch wie zu Hause.`,
"b:g":`Was passiert hier? Fragen wir uns auch.|Was passiert hier? Das frage ich mich schon den ganzen Abend.
Was passiert hier? Gute Frage.|Was passiert hier? Und damit meine ich ausnahmsweise das BILD.`,
"b:f":`Flaggen. Bunt und gemein.|Flaggen! Drei Streifen, drei Farben, null Ahnung.
Flaggen. Gleich verwechselt ihr zwei.|Flaggen! Gleich verwechselt hier jemand Rumänien mit dem Tschad. Ich freue mich schon.`,
"b:u":`Länderumrisse. Sieht aus wie ein Fleck.|Länderumrisse! Ja, das ist ein Land. Nein, kein Kaffeefleck.
Umrisse. Italien wäre zu einfach.|Länderumrisse! Und nein, es ist nicht immer der Stiefel.`,
"m:a":`Wer singt das? Ihr hoffentlich nicht.|Wer singt das? Hoffentlich niemand von euch.
Wer singt das? Ohren auf.|Wer singt das? Und bitte leise raten. Der Hof hat empfindliche Ohren.`,
"m:t":`Wie heißt der Song? Ihr kennt ihn. Fast.|Wie heißt der Song? Er liegt euch auf der Zunge. Und da bleibt er auch.
Wie heißt der Song? Nananana zählt nicht.|Wie heißt der Song? Na-na-na-na ist KEINE gültige Antwort.`,
"m:j":`Aus welchem Jahr? Das wird bitter.|Aus welchem Jahr? Achtung, gleich fühlt ihr euch alt.
Welches Jahr? Nein, nicht vor zehn Jahren.|Aus welchem Jahr ist der Song? Und nein, die Neunziger sind NICHT zehn Jahre her.`,
k:`Klickschätzer. Das Internet hat entschieden.|Klickschätzer! Das halbe Internet hat das gesehen. Ihr vermutlich dreimal.
Klickschätzer. Glaubt an die Menschheit. Nicht.|Klickschätzer! Schätzt die Aufrufe. Und dann verliert den Glauben an die Menschheit.
Klickschätzer. Katzen gehen immer.|Klickschätzer! Faustregel: je sinnloser, desto mehr Klicks.`,
x:`Wortschwindel. Lügt wie gedruckt.|Wortschwindel! Jetzt wird gelogen, dass sich die Balken biegen. Also alles wie immer.
Wortschwindel. Endlich seid ihr ehrlich unehrlich.|Wortschwindel! Der einzige Teil des Abends, in dem Lügen ERLAUBT ist. Offiziell.
Wortschwindel. Bewerbungsgespräch, nur ehrlicher.|Wortschwindel! Wie ein Bewerbungsgespräch, nur ehrlicher.`,
s:`Schätzfragen. Selbstvertrauen statt Wissen.|Schätzfragen! Hier zählt nicht Wissen, sondern grundloses Selbstvertrauen. Eure Stunde!
Schätzfragen. Pi mal Daumen.|Schätzfragen! Pi mal Daumen, Fensterkreuz und beten.
Schätzfragen. Wie eine Handwerkerrechnung.|Schätzfragen! Wie ein Kostenvoranschlag vom Handwerker. Bloß ungenauer.`,
r:`Reihenfolge. Ordnung muss sein.|Reihenfolge! Ordnung muss sein. Fangt hier an und macht dann zu Hause weiter.
Reihenfolge. Eins, zwei, drei, vier.|Reihenfolge! Vier Dinge sortieren. Das können Dreijährige. <short pause> Schauen wir mal.
Reihenfolge. Nicht drängeln.|Reihenfolge! Erstens, zweitens, drittens, falsch.`,
schreib:`Erfindet etwas Glaubhaftes!|Das Wort kennt niemand. Erfindet eine Erklärung, die alle glauben. Lügen könnt ihr ja.
Lügt. Aber mit Stil.|Denkt euch eine Bedeutung aus. Lügt. <short pause> Aber bitte mit Stil.
Klingt es klug, wird es geglaubt.|Erfindet eine Erklärung. Je langweiliger sie klingt, desto eher fallen alle darauf herein.`,
wort:`Nur eine stimmt!|Was bedeutet das Wort? Nur EINE Erklärung stimmt. Der Rest ist von euren sogenannten Freunden.
Wem traut ihr?|Eine Wahrheit, viele Lügen. Schaut euch um und überlegt, wem ihr noch traut.
Eine ist echt. Leider.|Nur eine Erklärung ist echt. Und meistens ist es die, die am dümmsten klingt.`,
finale:`Auf zum Thron!|Das Finale! Jede richtige Antwort bringt euch eine Stufe höher, die schnellste sogar zwei. Wer zuerst oben ist, gewinnt. <short pause> Und bitte nicht drängeln, das ist eine Treppe.
Das Finale. Haltung, bitte!|Das Finale! Eine Stufe für jede richtige Antwort, zwei für die schnellste. Alles, was bisher war, war peinlich. Jetzt wird es WICHTIG.`,
ende:`{n} besteigt den Thron!|Trara! Wir haben einen Sieg! Verneigt euch. Ja, auch du da hinten. <short pause> Und die anderen räumen bitte die Gläser weg.
Lang lebe {n}!|Es ist vollbracht! Der Thron ist besetzt. Nicht unbedingt mit dem hellsten Kopf im Land, aber mit dem hellsten im RAUM.
{n} gewinnt. Tut überrascht.|Trara! Ein Hoch auf die neue Majestät! Alle anderen: Dabei sein ist alles. <short pause> Sagt man so. Zu Verlierern.
{n} siegt. Der Hof fügt sich.|Und damit steht es fest! Der Hof gratuliert. Der Rest des Saals sucht bereits nach Ausreden.`,
endeviele:`{n} teilen sich den Thron!|Trara! Gleichstand! Ihr teilt euch den Thron. Das wird eng, und das wird Streit geben. Herrlich.`,
null:`Niemand. Beeindruckend.|Niemand. <short pause> Wirklich niemand. Das muss man auch erst mal schaffen.
Kein einziger Treffer. Bravo.|Kein einziger Treffer. <short pause> Bravo. Ganz große Leistung.
Ich habe schon Toastbrot mit mehr Wissen gesehen.|Ich habe schon Toastbrote getroffen, die das gewusst hätten.
Das war wohl nichts.|Das war wohl nichts. Aber ihr habt dabei gut ausgesehen. <short pause> Das war gelogen.
Kollektives Versagen. Teamarbeit!|Alle falsch. Immerhin: ENDLICH mal echte Teamarbeit.
Zufall wäre besser gewesen.|Statistisch hätte blindes Raten mehr gebracht. Nur mal so.
Der Thron weint.|Hört ihr das? <short pause> Das ist der Thron. Er weint.
Ich bin nicht böse. Nur enttäuscht.|<sigh> Ich bin nicht böse. Ich bin nur enttäuscht.
Euer Lehrer hatte recht.|Irgendwo sitzt gerade ein alter Lehrer von euch und nickt.
Darüber reden wir nie wieder.|Darüber sprechen wir nie wieder. Einverstanden? Einverstanden.`,
alle:`Alle richtig? Wer hat gespickt?|Alle richtig? <short pause> Wer hat hier gespickt!
Alle richtig. Verdächtig.|Alle richtig. Verdächtig. SEHR verdächtig.
Alle! War wohl zu leicht.|Alle richtig! Merke: nächstes Mal eine SCHWERE Frage nehmen.
So viel Weisheit. Wer hätte das gedacht?|So viel Weisheit in einem Raum. Wer hätte das gedacht? <short pause> Ich nicht.
Alle richtig. Ich brauche einen Stuhl.|Alle richtig. Moment. <short pause> Ich muss mich kurz setzen.
Alle richtig. Streicht es rot im Kalender an.|Alle richtig! Macht ein Foto. Das passiert heute nicht noch mal.`,
einer:`Nur {n} wusste es. Der Rest war Deko.|Eine einzige Person wusste es. <short pause> Der Rest war Dekoration.
{n} rettet die Ehre des Hofes.|Eine Person rettet die Ehre des ganzen Hofes. Und die anderen? <short pause> Sitzen auch da.
Nur {n}. Bitte nicht einbilden.|Nur eine richtige Antwort! Glückwunsch. Aber bilde dir bloß nichts darauf ein.
{n} allein auf weiter Flur.|Ganz allein auf weiter Flur. So einsam ist es an der Spitze.
{n} hat das Gehirn mitgebracht.|Wie schön! Wenigstens EINER hat heute sein Gehirn mitgebracht.
Nur {n}. Streber.|Nur eine Person lag richtig. <short pause> Streber.`,
paar:`{n} lagen richtig. Immerhin.|Ein paar lagen richtig. Immerhin. Man wird ja bescheiden.
{n} wussten es. Der Rest übt noch.|Manche wussten es. Manche dachten, sie wüssten es. Und manche haben einfach gedrückt.
Punkte für {n}. Trost für den Rest.|Punkte für die einen, Trost für die anderen. Nein, Moment. Trost gibt es hier nicht.
{n} haben aufgepasst.|Da hat tatsächlich jemand aufgepasst. Ich bin fast gerührt. <short pause> Fast.
Richtig: {n}. Geraten zählt auch.|Richtig ist richtig. Dass geraten wurde, bleibt unter uns.
{n}, gut gemacht. Der Rest: na ja.|Gut gemacht! Also, ein Teil von euch. Der andere Teil weiß Bescheid.
{n} glänzen. Der Rest reflektiert.|Einige glänzen heute. Die anderen reflektieren wenigstens ein bisschen.`,
solo:`Richtig! Es geschehen noch Wunder.|Richtig! Es geschehen noch Zeichen und Wunder.
Stimmt. Ich bin so überrascht wie du.|Stimmt. Ich bin mindestens so überrascht wie du.
Richtig. Nicht übermütig werden.|Richtig. Jetzt bloß nicht übermütig werden.`,
eine:`{n} liegt richtig. Kaum zu glauben.|Eine richtige Antwort! Das sind fünfzig Prozent. In der Schule wäre das eine Vier.`,
nah:`Am nächsten dran: {n}!|Das war am nächsten dran! Ob das Können war? <short pause> Natürlich nicht.
{n} hat das beste Bauchgefühl.|Da hat jemand ein gutes Bauchgefühl. Der Kopf war ja auch nicht im Einsatz.
{n} schätzt am wenigsten schlecht.|Von allen schlechten Schätzungen war das die BESTE. Herzlichen Glückwunsch.
Punkt für {n}. Reines Können. Sicher.|Knapp daneben ist auch vorbei. Aber die anderen waren noch viel weiter vorbei.
{n} liegt vorn. Hust, Zufall.|Beeindruckend geschätzt! Und jetzt bitte einmal erklären, wie. <short pause> Dachte ich mir.`,
weit:`Knapp daneben. Also gar nicht knapp.|Knapp daneben. <short pause> Also so ÜBERHAUPT nicht knapp.
Lag jemand in der Nähe? Nein.|Lag da jemand auch nur in der Nähe? <short pause> Nein.
Bitte nie ein Haus bauen.|Mit diesem Augenmaß baut ihr bitte niemals ein Haus.`,
ordfalsch:`Eine Reihenfolge. Nur nicht diese.|Das WAR eine Reihenfolge. Nur leider nicht die richtige.
Kreativ sortiert.|Sehr kreativ sortiert. So sieht bei euch bestimmt auch der Keller aus.`,
lug:`{n} lügt erschreckend gut.|Da sind gleich mehrere auf dieselbe Lüge hereingefallen! Dieser Person leiht ihr bitte nie wieder Geld.
{n}: Karriere in der Politik?|So schamlos gelogen, und alle glauben es. Da wartet eine große Karriere in der Politik.
{n} legt alle rein.|Reingelegt! Und das nicht mal besonders raffiniert. Ihr wolltet es einfach glauben.`,
rein:`Alle reingefallen. Herrlich!|ALLE reingefallen! <laugh> Herrlich. Bitte klickt niemals auf Links in E-Mails.
Alle reingefallen. So vertrauensselig!|Alle reingefallen. Ich hätte da übrigens noch eine Brücke zu verkaufen.`,
keiner:`Niemand fällt hier auf etwas herein.|Niemand ist hereingefallen. Eure Lügen waren also richtig schlecht. Schämt euch.
Schwach geschwindelt.|Kein einziges Opfer. Als Heiratsschwindler würdet ihr verhungern.`,
spitze:`Neue Spitze: {n}!|Und wir haben eine NEUE Spitze! Der Thron wird schon mal angewärmt.
{n} übernimmt die Führung!|Führungswechsel! Da vorn sitzt jetzt jemand Neues. Gewöhnt euch nicht daran.
{n} zieht vorbei!|Da zieht jemand vorbei! Und der bisherige Platz eins tut so, als wäre es ihm egal.`,
gruss:`{n} ist da. Der Abend ist gerettet.|Oh, noch jemand. Wie schön. <short pause> Wirklich.
Macht Platz für {n}!|Macht Platz! Da kommt jemand mit sehr viel Selbstvertrauen.
{n} betritt den Saal.|Trara! Ein neuer Gast betritt den Saal. Die Erwartungen betreten ihn nicht.`,
f0:`{n} als Dosenkönig Dieter. Pfand inklusive.|Dosenkönig Dieter! Außen Blech, innen Kohlensäure. Willkommen.`,
f1:`{n} als Oma Orkan. In Deckung!|Oma Orkan! Mit ihr diskutiert man nicht. Man geht in Deckung.`,
f2:`{n} als Baron Brezel. Salzig.|Baron Brezel! Verdreht, salzig und nach zwei Tagen ungenießbar.`,
f3:`{n} als Käsekaiserin Karla.|Käsekaiserin Karla! Gut gereift. <short pause> Das riecht man.`,
f4:`{n} als Professor Pudding.|Professor Pudding! Der Titel ist gekauft, das Wackeln ist echt.`,
f5:`{n} als Gurkengraf Gernot.|Gurkengraf Gernot! Die sprichwörtliche Gurke. Passt schon.`,
f6:`{n} als Disco-Diva Diana.|Disco-Diva Diana! Glitzert von allen Seiten und hat trotzdem keinen Durchblick.`,
f7:`{n} als Königin Kreisch. Ohren zu.|Königin Kreisch! Laut ist sie. Ob sie auch recht hat, sehen wir gleich.`,
f8:`{n} als Regent R-0-LF. Piep.|Regent Rolf! Künstliche Intelligenz. Betonung auf künstlich.`,
f9:`{n} als Prinz Pommes.|Prinz Pommes! Heiß, fettig und um drei Uhr nachts plötzlich eine gute Idee.`,
f10:`{n} als Kaktus-Zarin Katinka.|Kaktus-Zarin Katinka! Bitte nicht umarmen. Will sie auch gar nicht.`,
f11:`{n} als Schneckenfürst Schorsch.|Schneckenfürst Schorsch! Ist seit gestern unterwegs. Aber jetzt ist er ja da.`,
f12:`{n} als Kartoffelkönig Knut.|Kartoffelkönig Knut! Er kommt vom Sofa und will auch wieder dorthin.`,
f13:`{n} als Lord Ladekreis. Moment …|Lord Ladekreis! Er denkt noch nach. <long pause> Immer noch.`,
f14:`{n} als Captcha-Comtesse Cora.|Captcha-Comtesse Cora! Bitte erst beweisen, dass du ein Mensch bist.`,
f15:`{n} als Pop-up-Prinz Paul.|Pop-up-Prinz Paul! Niemand hat ihn gerufen, und keiner kriegt ihn weg.`,
f16:`{n} als Selfie-Sissi.|Selfie-Sissi! Schön, dass du dich dabeihast.`,
f17:`{n} als Bananenbaronin Berta.|Bananenbaronin Berta! Krumm, aber von Adel. Wie so oft.`,
f18:`{n} als Leberwurst Lore. Beleidigt?|Leberwurst Lore! Jetzt schon beleidigt, und wir haben noch gar nicht angefangen.`,
f19:`{n} als Sir Lachsalot.|Sir Lachsalot! Lacht am liebsten über die eigenen Witze. Einer muss ja.`,
f20:`{n} als Kater Karton.|Kater Karton! Wenn es passt, sitzt er. Und wenn nicht, sitzt er trotzdem.`,
f21:`{n} als Fürst Fehler 404.|Fürst Fehler vier-null-vier! Wissen nicht gefunden. Das kann ja heiter werden.`,
f22:`{n} als Quietsche-Herzogin Enta.|Quietsche-Herzogin Enta! Bisher größter Erfolg: nicht untergegangen.`,
f23:`{n} als Faultier-Fürst Fauli.|Faultier-Fürst Fauli! Antwortet zuverlässig. <short pause> Übermorgen.`
};
var O={};Object.keys(R).forEach(function(k){O[k]=R[k].split("\n").map(function(z){var p=z.split("|");return{b:p[0],s:p[1]||p[0]}})});return O})();
// Regieanweisungen entfernen: übrig bleibt der reine Satz
function satz(s){s=String(s).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return s}
// Dateiname der Aufnahme: kurze Prüfsumme über Buchstaben und Ziffern des Satzes (FNV-1a). stimme/bauen.py übernimmt sie aus dieser Datei
function tonname(s){s=satz(s).toLowerCase().replace(/[^a-z0-9äöüß]/g,"");var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul?Math.imul(h,16777619):(h+((h<<1)+(h<<4)+(h<<7)+(h<<8)+(h<<24)))|0}return("0000000"+(h>>>0).toString(16)).slice(-8)+s.length.toString(36)}
