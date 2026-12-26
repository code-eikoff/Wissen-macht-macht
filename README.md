# Wissen macht Macht

Partyspiel für den Fernseher und bis zu 10 Handys: https://code-eikoff.github.io/Wissen-macht-macht/

24 selbst ernannte Majestäten kämpfen um einen Thron. Das Spiel verbindet Klickschätzer, Ohrwurm und Wortschwindel mit Wissensfragen und Bilderrätseln.

## Ablauf

1. **Thema wählen:** Vier Karten liegen aus, alle stimmen am Handy ab.
2. **Antworten:** Die Antworten stehen nur auf den Handys.
3. **Finale:** Die Punkte geben den Vorsprung auf dem Weg zum Thron. Jede richtige Antwort bringt eine Stufe, die schnellste zwei. Wer zuerst oben ist, gewinnt.

Ohne Fernseher geht es auch: „Ohne Fernseher spielen“ macht das erste Handy zur Spielleitung.

## 3D am Fernseher

Der Fernseher zeigt einen Thronsaal in 3D. Kann ein Gerät kein 3D oder ist es zu langsam, schaltet das Spiel von selbst auf das einfache Bild um. Von Hand geht das unter Einstellungen, „Bild am Fernseher“.

## Bilderrätsel

- **Emoji-Rätsel:** von Haus aus aus, einschalten unter Einstellungen, „Bilder“
- **Feinauswahl:** Einstellungen, „Bilder“. Oben die Rätselarten, darunter je Art die Themen, etwa Impressionismus, Bibel, Vögel oder Afrika
- **Zuschnitt:** `schnitt.js` legt fest, welche Ränder während der Frage wegfallen, damit Titel, Bildunterschrift oder Signatur nichts verraten. Grundlage sind die Beschriftungen aus den offenen Daten der National Gallery of Art und eine Texterkennung über alle Bilder (`stimme/bilder.py`, Ergebnis im Branch `bilderpruefung`). Zur Auflösung erscheint das ganze Bild

## Keine Wiederholungen

`gedaechtnis.js` merkt sich über alle Abende, welche Fragen, Bilder, Songs und Videos schon dran waren. Neues kommt zuerst, danach das, was am längsten her ist. Auch das Motiv zählt: sechs Gemälde mit Drachentöter gelten als eines, bei Songs der Interpret, bei Videos Kanal und Stichworte. Der Fernseher schickt die Liste verschlüsselt an die Handys und bekommt sie beim nächsten Mal zurück, falls sein Browser sie gelöscht hat.

## Siege des Abends

Wer eine Partie gewinnt, trägt den Rest des Abends eine kleine Krone neben dem Namen. Nach zwölf Stunden Pause beginnt ein neuer Abend. Löschen geht in den Einstellungen.

## Memes und Reaktionen

Nach der Auflösung kommt, wenn es etwas zu lästern gibt, ein großer Spruch. Die schnellste richtige Antwort bekommt eine Sonnenbrille, wer leer ausgeht einen Sticker. Am Handy gibt es sechs Reaktionsknöpfe, die ihren Ruf auf den Fernseher werfen. Zur Halbzeit und am Ende fasst das Spiel den Abend zusammen. Alles lässt sich unter Einstellungen, „Memes und Sticker“, abschalten.

## Minispiele, Partyrunden und Rabenschwarz

- **Elf Minispiele** (`spiele.js`): laufen auf allen Handys gleichzeitig, der Fernseher zeigt Regeln und Ergebnis
- **Partyrunden** (`party.js`, ab drei Personen): Wer von euch?, Entweder oder, Meme-Schmiede
- **Rabenschwarz** (`schwarz.js`): Schalter in der Lobby und unter Einstellungen, Humor. Bringt Morbides Wissen, Böser Lückentext, eine dunkle Ausgabe von Wer von euch? und eigene Sprüche des Herolds

## Selfies

Jeder kann in der Lobby oder im Menü ein Selfie machen, es sitzt dann als Gesicht auf der Figur (`selfie.js`). Das Bild wird nur auf dem eigenen Handy gespeichert und geht Ende-zu-Ende verschlüsselt an die Geräte der laufenden Runde. Unter Einstellungen lässt es sich für alle ausschalten.

## Spielleiter

Herold Trarabert begrüßt, liest Fragen vor und kommentiert. Seine Sätze sind vorab mit einer Gemini-Stimme („Sadachbia“) aufgenommen und liegen in `stimme/ton`. Rund 400 Vornamen und alle Figurennamen sind einzeln aufgenommen, damit er Leute direkt ansprechen kann. Fehlt ein Name, nimmt er den Namen der Figur. Kurze Bausteine („Och nö.“, „Ich notiere das.“) hängt er zufällig vor oder hinter einen Spruch.

**Timing:** Erst der Klang, dann der Herold (`vorlauf` in `app.js`). Ansagen dauern so lange, wie er wirklich spricht. Sind alle bereit, beendet er den letzten Satz, wenn der nur noch gut drei Sekunden dauert, sonst wird er ausgeblendet.

**Wiederholungen:** Zwischen zwei gleichen Sprüchen liegen mindestens 130 andere (`FRISCH` in `moderator.js`). Gibt es gerade keinen frischen Spruch mit Aufnahme, steht ein neuer nur in der Sprechblase. Nachschub steht in `sprueche5.js`.

Wenn sich länger nichts tut, ruft er dazwischen: in der Lobby, bei der Themenwahl, kurz vor Ablauf der Zeit und wenn alle auf eine Person warten. Das lässt sich unter Einstellungen, „Zwischenrufe des Spielleiters“, abschalten.

 Was noch nicht aufgenommen ist, steht nur als Text da. Unter Einstellungen, „Spielleiter“, geht auch nur Text oder ganz aus.

## KI-Hinweis und Datenschutz

- **KI-Hinweis:** steht auf der Startseite, in der Lobby, beim Beitreten und als kleines Schild „KI-Stimme“ während des Spiels. Daneben wechselt ein Spruch (`hinweis.js`, Liste `WITZE`). Der sachliche Satz bleibt immer gleich
- **YouTube:** wird erst nach Erlaubnis geladen. Ohne Erlaubnis entfällt nur der Klickschätzer
- **`hinweise.html`:** alle Angaben zu KI, gespeicherten Daten und angesprochenen Diensten, dazu Schalter für YouTube und zum Löschen. Kommt ein neuer Dienst dazu, dort eintragen

## Aussehen

Grün ist der Raum, Elfenbein der Inhalt, Messing alles, was man bedient oder was gewinnt. Rot gehört allein dem Thron. Die Farben stehen als Rollen ganz oben in `stil.css`, für den Thronsaal am Anfang von `welt.js`. Abstände folgen festen Stufen: .25, .5, .75, 1, 1.5, 2 und 3 rem.

## Punkte

Solange noch nicht aufgelöst ist, lässt sich ein Tipp ändern (Einstellungen, „Tipp noch ändern“). Fürs Tempo zählt dann die letzte Fassung. Haben alle getippt, wartet das Spiel noch gut zwei Sekunden.

| Spielart | Punkte |
| --- | --- |
| Wissen, Bilder, Musik (vier Antworten) | 500 für richtig, dazu bis zu 500 fürs Tempo |
| Schätzen, Klickschätzer, Jahr eines Songs | bis zu 800 je nach Nähe, dazu 200 für den nächsten Tipp |
| Reihenfolge | 200 je richtigem Platz, 1.000 für alle vier |
| Wortschwindel | 800 fürs Erkennen der echten Erklärung, 400 für jeden, der auf deine hereinfällt |

## Dateien

- `fragen1.js`, `fragen2.js`, `fragen3.js`: Wissensfragen, eine Zeile je Frage. Neue Fragen einfach ergänzen, die Schreibweise steht oben in `fragen1.js`
- `zahlen.js`: Schätzfragen und Reihenfolgen
- `bilder.js`: Bilderrätsel (Gemälde von über 80 Malerinnen und Malern aus vier Epochen, Orte, Tiere, Dinge), `laender.js`: Flaggen, Hauptstädte, Umrisse
- `songs.js`, `songs2.js`: Songliste aus Ohrwurm, `woerter.js`, `woerter2.js`: Fremdwörter aus Wortschwindel
- `figuren.js`: die 24 Figuren, `modelle.js`: ihre 3D-Modelle
- `sprueche2.js`: persönliche Sprüche in der Du-Form, je nachdem, was schiefging, und die Liste der Namen, die er aussprechen kann
- `bilder2.js` bis `bilder5.js`: gut 2.000 weitere Bilder der National Gallery of Art (CC0), nach Lösung gruppiert
- `emoji.js`: Emoji-Rätsel, gezeichnet mit Twemoji (CC BY 4.0)
- `sprueche.js`: alles, was Herold Trarabert sagt, mit Regieanweisungen für die Aufnahme
- `moderator.js`: wann er was sagt, und das Abspielen der Aufnahmen
- `toene.js`: Verzeichnis der vorhandenen Aufnahmen, wird automatisch geschrieben
- `stimme/`: nimmt fehlende Sätze auf (GitHub Actions, „Stimme“, braucht das Geheimnis `GEMINI_API_KEY`). Neue Sprüche und Fragen werden beim nächsten Lauf ergänzt, gratis gehen je Modell 10 Anfragen am Tag
- `welt.js`: der Thronsaal in 3D auf dem Fernseher
- `meme.js`: die Meme-Sprüche, Sticker und Reaktionen. Neue Sprüche einfach in die Listen schreiben
- `quellen.js`: baut aus den Daten fertige Fragen
- `spiel.js`: Regeln, Punkte und Einstellungen, `netz.js`: verschlüsselte Verbindung
- `app.js`: Fernseher, `handy.js`: Handys, `stil.css`: Aussehen

Nach jeder Änderung in `index.html` die Zahl hinter `?v=` erhöhen, damit Fernseher und Handys die neue Fassung laden.

## Woher die Inhalte kommen

- **Fragen, Texte, Figuren:** für dieses Spiel selbst gemacht
- **Gemälde, Tierbilder, alte Gegenstände:** National Gallery of Art, Washington, Open Access (CC0, gemeinfrei), geladen von `api.nga.gov`
- **Länderumrisse:** Natural Earth, gemeinfrei, aus dem Paket [world-atlas](https://github.com/topojson/world-atlas) über jsDelivr
- **Länderdaten:** [world-countries](https://github.com/mledoze/countries), Open Database License (ODbL)
- **Flaggen:** [flag-icons](https://github.com/lipis/flag-icons), MIT-Lizenz, über jsDelivr
- **Hörproben:** iTunes Search API von Apple
- **Videos und Aufrufe:** YouTube, die Liste kommt aus dem Repo `klicksch-tzen`
- **3D-Technik:** [three.js](https://github.com/mrdoob/three.js) r128, MIT-Lizenz, über jsDelivr. Alle Figuren und der Saal sind für dieses Spiel selbst gemacht
- **Schriften:** Brygada 1918, Commissioner und Anton, SIL Open Font License 1.1, über jsDelivr

Spielstand und Einstellungen liegen nur im Browser. Die Verbindung zwischen Fernseher und Handys läuft Ende-zu-Ende verschlüsselt über öffentliche MQTT-Vermittler. Es gibt keinen Schlüssel und kein Passwort in diesem Repo.
