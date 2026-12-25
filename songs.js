// Jahr|Interpret|Titel|Merkmale. Jahr = erste Veröffentlichung.
// d deutsch, r Rock, m Metal, k Punk, i Indie, h Hip-Hop, e Dance, c Disco & Funk, u Soul & R&B, y Reggae, t Country & Folk,
// p Party & Schlager, g NDW, K K-Pop, s Sommer & Latin, b Boy- und Girlgroups, v Balladen, q Mitsing-Hits, o One-Hit-Wonder,
// a ESC, f Film & Serie, z Kinder & Disney, j Österreich & Schweiz, l lustig,
// w Weihnachten (nur wenn gewählt), x Ü18 (nur wenn gewählt), xn = Ü18, darf aber auch normal vorkommen
// Neue Songs immer ganz unten in songs2.js ergänzen, sonst verrutschen gespeicherte Karten.
function songList(s){return s.split("\n").map(function(l){var p=l.split("|");return{y:Number(p[0]),a:p[1],t:p[2],f:p[3]||""}})}
var SONGS=songList(`1961|Ben E. King|Stand by Me|uq
1961|Elvis Presley|Can't Help Falling in Love|v
1963|The Beatles|I Want to Hold Your Hand|q
1963|Johnny Cash|Ring of Fire|t
1964|The Animals|The House of the Rising Sun|r
1964|Roy Orbison|Oh, Pretty Woman|f
1965|The Beatles|Yesterday
1965|The Rolling Stones|(I Can't Get No) Satisfaction|r
1965|The Mamas & The Papas|California Dreamin'|s
1966|The Rolling Stones|Paint It, Black|r
1966|The Monkees|I'm a Believer
1966|The Beach Boys|Good Vibrations|s
1967|The Doors|Light My Fire|r
1967|Aretha Franklin|Respect|u
1967|Van Morrison|Brown Eyed Girl
1967|Louis Armstrong|What a Wonderful World|u
1967|Procol Harum|A Whiter Shade of Pale|o
1967|Scott McKenzie|San Francisco|o
1968|The Beatles|Hey Jude|q
1968|Steppenwolf|Born to Be Wild|rf
1968|Otis Redding|(Sittin' On) The Dock of the Bay|u
1968|Marvin Gaye|I Heard It Through the Grapevine|u
1969|Creedence Clearwater Revival|Bad Moon Rising|rt
1969|Neil Diamond|Sweet Caroline|pq
1969|Led Zeppelin|Whole Lotta Love|r
1969|David Bowie|Space Oddity
1969|The Jackson 5|I Want You Back|bu
1969|Frank Sinatra|My Way|q
1969|The Beatles|Here Comes the Sun
1970|Simon & Garfunkel|Bridge over Troubled Water|vt
1970|The Beatles|Let It Be
1970|Black Sabbath|Paranoid|rm
1971|John Lennon|Imagine|v
1971|Led Zeppelin|Stairway to Heaven|r
1971|John Denver|Take Me Home, Country Roads|tq
1971|Bill Withers|Ain't No Sunshine|u
1971|Don McLean|American Pie|t
1972|Elton John|Rocket Man
1972|Deep Purple|Smoke on the Water|rm
1972|Stevie Wonder|Superstition|cu
1973|Bob Dylan|Knockin' on Heaven's Door|t
1973|Pink Floyd|Money|r
1973|ZZ Top|La Grange|r
1974|ABBA|Waterloo|a
1974|Lynyrd Skynyrd|Sweet Home Alabama|rt
1974|Carl Douglas|Kung Fu Fighting|loc
1975|Queen|Bohemian Rhapsody|rq
1975|Aerosmith|Walk This Way|rm
1975|ABBA|Mamma Mia|q
1975|Pink Floyd|Wish You Were Here|r
1975|Bruce Springsteen|Born to Run|r
1976|ABBA|Dancing Queen|cq
1976|Boston|More Than a Feeling|r
1976|Eagles|Hotel California|rtq
1976|Boney M.|Daddy Cool|pc
1976|Blue Öyster Cult|(Don't Fear) The Reaper|r
1977|Queen|We Are the Champions|rq
1977|Queen|We Will Rock You|rq
1977|Bee Gees|Stayin' Alive|fc
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1977|Donna Summer|I Feel Love|ec
1977|Ram Jam|Black Betty|ro
1978|Gloria Gaynor|I Will Survive|cq
1978|Village People|Y.M.C.A.|pcq
1978|Toto|Hold the Line|r
1978|Dire Straits|Sultans of Swing|r
1978|Boney M.|Rasputin|pc
1978|The Police|Roxanne
1978|Earth, Wind & Fire|September|c
1979|AC/DC|Highway to Hell|rmq
1979|Pink Floyd|Another Brick in the Wall|r
1979|The Buggles|Video Killed the Radio Star|o
1979|ABBA|Gimme! Gimme! Gimme!|c
1979|Michael Jackson|Don't Stop 'Til You Get Enough|c
1979|Supertramp|The Logical Song
1979|KISS|I Was Made for Lovin' You|rc
1980|AC/DC|Back in Black|r
1980|Blondie|Call Me
1980|Motörhead|Ace of Spades|rm
1980|ABBA|The Winner Takes It All
1980|Queen|Another One Bites the Dust|c
1980|Ozzy Osbourne|Crazy Train|rm
1980|Judas Priest|Breaking the Law|rm
1980|Dolly Parton|9 to 5|t
1981|Soft Cell|Tainted Love|o
1981|Journey|Don't Stop Believin'|rq
1981|Queen & David Bowie|Under Pressure
1981|Phil Collins|In the Air Tonight
1981|Kim Wilde|Kids in America
1981|The Human League|Don't You Want Me
1981|Joan Jett & The Blackhearts|I Love Rock 'n' Roll|r
1982|Survivor|Eye of the Tiger|rfq
1982|Toto|Africa
1982|Michael Jackson|Billie Jean|c
1982|Michael Jackson|Thriller
1982|Dexys Midnight Runners|Come On Eileen|o
1982|Iron Maiden|The Number of the Beast|rm
1982|Iron Maiden|Run to the Hills|rm
1983|Eurythmics|Sweet Dreams (Are Made of This)
1983|Cyndi Lauper|Girls Just Want to Have Fun|q
1983|The Police|Every Breath You Take
1983|Bonnie Tyler|Total Eclipse of the Heart|vq
1983|David Bowie|Let's Dance
1983|Billy Joel|Uptown Girl
1983|Culture Club|Karma Chameleon
1983|U2|Sunday Bloody Sunday|r
1983|Billy Idol|Rebel Yell|r
1983|ZZ Top|Gimme All Your Lovin'|r
1984|Alphaville|Big in Japan
1984|Alphaville|Forever Young
1984|Queen|Radio Ga Ga
1984|Prince|Purple Rain|vu
1984|Wham!|Wake Me Up Before You Go-Go
1984|Wham!|Last Christmas|w
1984|Foreigner|I Want to Know What Love Is|rv
1984|Laura Branigan|Self Control|o
1984|Bryan Adams|Summer of '69|rsq
1984|Bruce Springsteen|Born in the U.S.A.|r
1984|Madonna|Like a Virgin
1984|Scorpions|Rock You Like a Hurricane|r
1984|Stevie Wonder|I Just Called to Say I Love You|vu
1984|Ray Parker Jr.|Ghostbusters|f
1984|Tina Turner|What's Love Got to Do with It|u
1984|Kenny Loggins|Footloose|f
1984|Talk Talk|Such a Shame
1984|Twisted Sister|We're Not Gonna Take It|rm
1985|a-ha|Take On Me|o
1985|Dire Straits|Money for Nothing|r
1985|Modern Talking|Cheri, Cheri Lady
1985|Simple Minds|Don't You (Forget About Me)|f
1985|Tears for Fears|Everybody Wants to Rule the World
1986|Europe|The Final Countdown|r
1986|Bon Jovi|Livin' on a Prayer|rq
1986|The Bangles|Walk Like an Egyptian
1986|Metallica|Master of Puppets|rm
1986|Berlin|Take My Breath Away|fv
1987|Rick Astley|Never Gonna Give You Up|l
1987|Whitney Houston|I Wanna Dance with Somebody|q
1987|Guns N' Roses|Sweet Child o' Mine|r
1987|Guns N' Roses|Paradise City|r
1987|U2|With or Without You|r
1987|Bill Medley & Jennifer Warnes|(I've Had) The Time of My Life|fv
1987|Def Leppard|Pour Some Sugar on Me|r
1987|Michael Jackson|Smooth Criminal
1987|George Michael|Faith
1987|Pet Shop Boys|It's a Sin|e
1988|Tracy Chapman|Fast Car|v
1988|Bobby McFerrin|Don't Worry, Be Happy|o
1988|The Proclaimers|I'm Gonna Be (500 Miles)
1988|Metallica|One|rm
1989|Madonna|Like a Prayer
1989|Alice Cooper|Poison|r
1989|Kaoma|Lambada|pso
1989|Billy Joel|We Didn't Start the Fire
1989|Technotronic|Pump Up the Jam|e
1989|The B-52's|Love Shack
1989|Phil Collins|Another Day in Paradise|v
1989|Tom Petty|Free Fallin'|r
1989|Depeche Mode|Personal Jesus|i
1990|Depeche Mode|Enjoy the Silence|i
1990|MC Hammer|U Can't Touch This|h
1990|Sinéad O'Connor|Nothing Compares 2 U|v
1990|Scorpions|Wind of Change|rv
1990|AC/DC|Thunderstruck|rmq
1990|Snap!|The Power|e
1991|Nirvana|Smells Like Teen Spirit|r
1991|R.E.M.|Losing My Religion|riq
1991|Metallica|Nothing Else Matters|rmv
1991|Metallica|Enter Sandman|rm
1991|Bryan Adams|(Everything I Do) I Do It for You|fv
1991|Michael Jackson|Black or White
1991|Queen|The Show Must Go On|r
1991|Roxette|Joyride
1991|Guns N' Roses|November Rain|r
1991|Red Hot Chili Peppers|Under the Bridge|r
1991|Pearl Jam|Alive|r
1992|Whitney Houston|I Will Always Love You|fvu
1992|Snap!|Rhythm Is a Dancer|e
1992|Dr. Alban|It's My Life
1992|Rage Against the Machine|Killing in the Name|rm
1992|Ace of Base|All That She Wants|e
1992|Radiohead|Creep|ri
1992|Eric Clapton|Tears in Heaven|v
1992|4 Non Blondes|What's Up?|roq
1992|Iron Maiden|Fear of the Dark|rm
1993|Haddaway|What Is Love|eo
1993|Aerosmith|Cryin'|r
1993|Meat Loaf|I'd Do Anything for Love (But I Won't Do That)|r
1993|2 Unlimited|No Limit|e
1993|Ace of Base|The Sign
1993|Culture Beat|Mr. Vain|e
1993|Corona|The Rhythm of the Night|eo
1994|The Cranberries|Zombie|rq
1994|Green Day|Basket Case|rk
1994|Bon Jovi|Always|rv
1994|Mariah Carey|All I Want for Christmas Is You|w
1994|Rednex|Cotton Eye Joe|plot
1994|Scatman John|Scatman|lo
1995|Coolio|Gangsta's Paradise|hf
1995|Oasis|Wonderwall|riq
1995|Take That|Back for Good|b
1995|Shaggy|Boombastic|y
1995|Michael Jackson|Earth Song|v
1995|La Bouche|Be My Lover|e
1995|Alanis Morissette|Ironic|r
1996|Spice Girls|Wannabe|bq
1996|Fugees|Killing Me Softly|hu
1996|The Prodigy|Firestarter|e
1996|Blackstreet|No Diggity|hu
1996|Toni Braxton|Un-Break My Heart|vu
1997|Aqua|Barbie Girl|pl
1997|Hanson|MMMBop|bo
1997|Natalie Imbruglia|Torn|voq
1997|Backstreet Boys|Everybody (Backstreet's Back)|b
1997|The Verve|Bitter Sweet Symphony|rio
1997|Céline Dion|My Heart Will Go On|fv
1997|Chumbawamba|Tubthumping|o
1997|Daft Punk|Around the World|ec
1997|Foo Fighters|Everlong|r
1997|Robbie Williams|Angels|vq
1998|Britney Spears|...Baby One More Time
1998|Cher|Believe|eq
1998|Aerosmith|I Don't Want to Miss a Thing|rfv
1998|Goo Goo Dolls|Iris|rv
1998|The Offspring|Pretty Fly (For a White Guy)|rk
1998|Madonna|Frozen
1998|Stardust|Music Sounds Better with You|eo
1998|Vengaboys|Boom, Boom, Boom, Boom!!|epb
1998|Korn|Freak on a Leash|rm
1999|Backstreet Boys|I Want It That Way|bq
1999|Lou Bega|Mambo No. 5|plso
1999|Red Hot Chili Peppers|Californication|r
1999|Christina Aguilera|Genie in a Bottle
1999|Ricky Martin|Livin' la Vida Loca|s
1999|Santana|Smooth|s
1999|TLC|No Scrubs|bu
1999|Bloodhound Gang|The Bad Touch|lxn
1999|blink-182|All the Small Things|rk
2000|Linkin Park|In the End|rm
2000|Eminem|The Real Slim Shady|h
2000|Britney Spears|Oops!... I Did It Again
2000|*NSYNC|Bye Bye Bye|b
2000|Bon Jovi|It's My Life|r
2000|Coldplay|Yellow|i
2000|Limp Bizkit|Rollin'|rm
2000|Papa Roach|Last Resort|rm
2000|Daft Punk|One More Time|e
2000|Anastacia|I'm Outta Love
2000|Wheatus|Teenage Dirtbag|rko
2000|Modjo|Lady (Hear Me Tonight)|eoc
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Shakira|Whenever, Wherever|s
2001|System of a Down|Chop Suey!|rm
2001|Nickelback|How You Remind Me|r
2001|Gorillaz|Clint Eastwood|hi
2001|P!nk|Get the Party Started
2002|Eminem|Lose Yourself|hf
2002|Avril Lavigne|Complicated
2002|Las Ketchup|The Ketchup Song|plso
2002|t.A.T.u.|All the Things She Said
2002|Coldplay|The Scientist|i
2002|Robbie Williams|Feel|v
2003|Beyoncé|Crazy in Love|u
2003|OutKast|Hey Ya!|h
2003|The White Stripes|Seven Nation Army|riq
2003|Evanescence|Bring Me to Life|rm
2003|50 Cent|In da Club|h
2003|Linkin Park|Numb|rm
2003|Black Eyed Peas|Where Is the Love?
2003|The Killers|Mr. Brightside|riq
2003|O-Zone|Dragostea Din Tei|plso
2003|The Rasmus|In the Shadows|r
2004|Green Day|Boulevard of Broken Dreams|rk
2004|Green Day|American Idiot|rk
2004|Usher|Yeah!|hu
2004|Eric Prydz|Call on Me|e
2004|Franz Ferdinand|Take Me Out|ri
2004|Kelly Clarkson|Since U Been Gone
2004|Nightwish|Nemo|rm
2004|Slipknot|Duality|rm
2005|Gorillaz|Feel Good Inc.|i
2005|The Pussycat Dolls|Don't Cha|b
2005|Madonna|Hung Up|c
2005|Coldplay|Fix You|iv
2005|Daniel Powter|Bad Day|o
2005|Foo Fighters|Best of You|r
2005|Bob Sinclar|Love Generation|es
2006|Gnarls Barkley|Crazy|ou
2006|Shakira|Hips Don't Lie|s
2006|Muse|Supermassive Black Hole|ri
2006|My Chemical Romance|Welcome to the Black Parade|rk
2006|Nelly Furtado|Maneater
2006|Amy Winehouse|Rehab|u
2006|Amy Winehouse|Back to Black|u
2006|Justin Timberlake|SexyBack
2006|Lordi|Hard Rock Hallelujah|rma
2006|Billy Talent|Fallen Leaves|rk
2007|MIKA|Grace Kelly
2007|Rihanna|Umbrella|u
2007|Foo Fighters|The Pretender|r
2007|Avril Lavigne|Girlfriend
2007|Leona Lewis|Bleeding Love|v
2007|Kanye West|Stronger|h
2008|Coldplay|Viva la Vida|iq
2008|Lady Gaga|Poker Face
2008|Katy Perry|I Kissed a Girl
2008|Katy Perry|Hot N Cold
2008|Kings of Leon|Sex on Fire|riq
2008|Beyoncé|Single Ladies (Put a Ring on It)|u
2008|Jason Mraz|I'm Yours
2008|Volbeat|Still Counting|rm
2009|Lady Gaga|Bad Romance
2009|Black Eyed Peas|I Gotta Feeling|p
2009|Owl City|Fireflies|io
2009|Edward Maya|Stereo Love|eso
2009|Kesha|TiK ToK
2009|Stromae|Alors on danse
2010|Adele|Rolling in the Deep|q
2010|Bruno Mars|Just the Way You Are
2010|Shakira|Waka Waka (This Time for Africa)|s
2010|Katy Perry|Firework
2010|Rihanna|Only Girl (In the World)
2010|Taio Cruz|Dynamite
2010|Eminem|Love the Way You Lie|h
2010|Lena|Satellite|a
2011|Adele|Someone Like You|vq
2011|LMFAO|Party Rock Anthem|p
2011|Gotye|Somebody That I Used to Know|io
2011|Maroon 5|Moves Like Jagger
2011|Coldplay|Paradise
2011|Avicii|Levels|e
2011|Lana Del Rey|Video Games|i
2011|David Guetta|Titanium|e
2011|Carly Rae Jepsen|Call Me Maybe
2012|PSY|Gangnam Style|lKo
2012|Macklemore & Ryan Lewis|Thrift Shop|h
2012|Taylor Swift|I Knew You Were Trouble
2012|Rihanna|Diamonds|u
2012|Imagine Dragons|Radioactive|ri
2012|Swedish House Mafia|Don't You Worry Child|e
2012|Passenger|Let Her Go|v
2013|Avicii|Wake Me Up|et
2013|Daft Punk|Get Lucky|c
2013|Miley Cyrus|Wrecking Ball
2013|Pharrell Williams|Happy|fz
2013|Lorde|Royals|i
2013|Robin Thicke|Blurred Lines
2013|John Legend|All of Me|vu
2013|Arctic Monkeys|Do I Wanna Know?|ri
2013|OneRepublic|Counting Stars
2013|Hozier|Take Me to Church|i
2014|Mark Ronson|Uptown Funk|c
2014|Ed Sheeran|Thinking Out Loud|v
2014|Taylor Swift|Shake It Off
2014|Sia|Chandelier
2014|Meghan Trainor|All About That Bass
2014|Sam Smith|Stay with Me|v
2014|WALK THE MOON|Shut Up and Dance|i
2015|Adele|Hello|v
2015|Justin Bieber|Sorry
2015|Major Lazer|Lean On|e
2015|The Weeknd|Can't Feel My Face
2015|Twenty One Pilots|Stressed Out|i
2015|Alan Walker|Faded|e
2015|Disturbed|The Sound of Silence|rm
2015|Drake|Hotline Bling|h
2016|The Weeknd|Starboy
2016|Rag'n'Bone Man|Human
2016|The Chainsmokers|Closer
2016|Justin Timberlake|Can't Stop the Feeling!|cz
2016|Clean Bandit|Rockabye
2016|Volbeat|For Evigt|rm
2017|Ed Sheeran|Shape of You
2017|Ed Sheeran|Perfect|v
2017|Luis Fonsi|Despacito|s
2017|Imagine Dragons|Believer|r
2017|Portugal. The Man|Feel It Still|i
2017|Dua Lipa|New Rules
2017|Camila Cabello|Havana|s
2018|Lady Gaga|Shallow|fvq
2018|Ariana Grande|thank u, next
2018|Calvin Harris|One Kiss
2019|Billie Eilish|bad guy
2019|The Weeknd|Blinding Lights|c
2019|Tones and I|Dance Monkey|o
2019|Harry Styles|Watermelon Sugar|s
2020|Dua Lipa|Levitating|c
2020|BTS|Dynamite|bKc
2020|Glass Animals|Heat Waves|i
2020|AC/DC|Shot in the Dark|r
2021|Olivia Rodrigo|drivers license|v
2021|Olivia Rodrigo|good 4 u
2021|Måneskin|I WANNA BE YOUR SLAVE|r
2021|Ed Sheeran|Bad Habits
2021|Adele|Easy on Me|v
2021|Elton John & Dua Lipa|Cold Heart
2022|Harry Styles|As It Was
2022|Taylor Swift|Anti-Hero
2022|David Guetta & Bebe Rexha|I'm Good (Blue)|e
2023|Miley Cyrus|Flowers
2023|Dua Lipa|Dance the Night|f
2023|The Rolling Stones|Angry|r
2023|Doja Cat|Paint the Town Red
2024|Sabrina Carpenter|Espresso
2024|Billie Eilish|BIRDS OF A FEATHER
2024|Linkin Park|The Emptiness Machine|r
2024|Benson Boone|Beautiful Things|v
2024|ROSÉ & Bruno Mars|APT.|K
2024|Lady Gaga & Bruno Mars|Die With A Smile|v
2025|Alex Warren|Ordinary|v
2025|Lady Gaga|Abracadabra
1974|Udo Jürgens|Griechischer Wein|dpjq
1979|Dschinghis Khan|Dschinghis Khan|dpa
1980|Peter Maffay|Über sieben Brücken musst du gehn|d
1981|Spider Murphy Gang|Skandal im Sperrbezirk|dpxng
1981|Falco|Der Kommissar|dgj
1982|Udo Jürgens|Ich war noch niemals in New York|dpjq
1982|Trio|Da Da Da|dlg
1982|Nicole|Ein bisschen Frieden|da
1982|Hubert Kah|Sternenhimmel|dg
1982|Markus|Ich will Spaß|dpg
1982|Peter Schilling|Major Tom (Völlig losgelöst)|dgq
1983|Nena|99 Luftballons|dgq
1983|Geier Sturzflug|Bruttosozialprodukt|dog
1983|Udo Lindenberg|Sonderzug nach Pankow|dg
1984|Nena|Irgendwie, irgendwo, irgendwann|dg
1984|Herbert Grönemeyer|Männer|d
1984|Herbert Grönemeyer|Flugzeuge im Bauch|dv
1984|Klaus Lage|1000 und 1 Nacht|d
1985|Falco|Rock Me Amadeus|dj
1985|Falco|Jeanny|dj
1985|Münchener Freiheit|Ohne Dich|d
1986|Udo Lindenberg|Horizont|d
1988|Die Toten Hosen|Hier kommt Alex|drk
1988|Die Ärzte|Westerland|drkq
1990|Matthias Reim|Verdammt, ich lieb' dich|dpq
1991|Die Prinzen|Millionär|d
1992|Die Fantastischen Vier|Die da!?!|dho
1993|Die Prinzen|Alles nur geklaut|d
1993|Die Ärzte|Schrei nach Liebe|drk
1994|Lucilectric|Mädchen|do
1995|Fettes Brot|Nordisch by Nature|dh
1996|Fettes Brot|Jein|dh
1996|Blümchen|Boomerang|de
1996|Die Toten Hosen|Zehn kleine Jägermeister|drplk
1997|Tic Tac Toe|Warum?|db
1997|Rammstein|Engel|drm
1997|Rammstein|Du hast|drm
1998|Die Ärzte|Männer sind Schweine|drlk
1998|Guildo Horn|Guildo hat euch lieb|dla
1999|Stefan Raab|Maschen-Draht-Zaun|dl
1999|Echt|Du trägst keine Liebe in dir|db
2001|Rammstein|Sonne|drm
2001|Seeed|Dickes B|dhy
2002|Sportfreunde Stiller|Ein Kompliment|divq
2002|Herbert Grönemeyer|Mensch|dv
2003|Wir sind Helden|Müssen nur wollen|di
2004|Juli|Perfekte Welle|diq
2004|Silbermond|Symphonie|dv
2004|Rammstein|Amerika|drm
2004|Sido|Mein Block|dh
2005|Tokio Hotel|Durch den Monsun|drb
2005|Fettes Brot|Emanuela|dh
2005|Xavier Naidoo|Dieser Weg|d
2006|Silbermond|Das Beste|dv
2006|Deichkind|Remmidemmi|dh
2006|Rosenstolz|Ich bin ich|d
2007|Ich + Ich|Vom selben Stern|dv
2007|Die Ärzte|Junge|drk
2007|Culcha Candela|Hamma!|dhly
2008|Peter Fox|Haus am See|dhq
2008|Peter Fox|Alles neu|dh
2009|Silbermond|Irgendwas bleibt|d
2010|Unheilig|Geboren um zu leben|dv
2011|Tim Bendzko|Nur noch kurz die Welt retten|d
2011|Frida Gold|Wovon sollen wir träumen|d
2011|Andreas Bourani|Nur in meinem Kopf|d
2012|Die Toten Hosen|Tage wie diese|drkq
2012|Deichkind|Leider geil|dhl
2012|Kraftklub|Songs für Liam|dri
2013|Helene Fischer|Atemlos durch die Nacht|dpq
2013|Adel Tawil|Lieder|d
2014|Andreas Bourani|Auf uns|dq
2014|Mark Forster|Au Revoir|d
2014|Cro|Traum|dh
2014|Marteria|Kids (2 Finger an den Kopf)|dh
2014|Wanda|Bologna|dij
2015|Namika|Lieblingsmensch|d
2015|Glasperlenspiel|Geiles Leben|d
2015|Sido|Astronaut|dh
2016|Max Giesinger|80 Millionen|d
2016|Mark Forster|Chöre|d
2016|AnnenMayKantereit|Pocahontas|di
2017|Bausa|Was du Liebe nennst|dh
2018|Namika|Je ne parle pas français|d
2019|Apache 207|Roller|dh
2019|Capital Bra|Cherry Lady|dh
2019|Rammstein|Deutschland|drm
2022|DJ Robin & Schürze|Layla|dp
2022|Nina Chuba|Wildberry Lillet|dh
2022|Peter Fox|Zukunft Pink|d
2023|Apache 207 & Udo Lindenberg|Komet|dh
2023|Ski Aggu|Friesenjung|del
1964|Shirley Bassey|Goldfinger|f
1965|Drafi Deutscher|Marmor, Stein und Eisen bricht|dpq
1968|Simon & Garfunkel|Mrs. Robinson|ft
1969|Michael Holm|Mendocino|dp
1971|Tony Marshall|Schöne Maid|dp
1972|Heino|Blau blüht der Enzian|dp
1972|Rex Gildo|Fiesta Mexicana|dp
1972|Jürgen Marcus|Eine neue Liebe ist wie ein neues Leben|dp
1972|Christian Anders|Es fährt ein Zug nach Nirgendwo|dp
1973|Paul McCartney & Wings|Live and Let Die|f
1974|Kraftwerk|Autobahn|de
1975|Rudi Carrell|Wann wird's mal wieder richtig Sommer|dpl
1975|Mike Krüger|Mein Gott, Walther|dl
1975|Marianne Rosenberg|Er gehört zu mir|dpq
1976|Jürgen Drews|Ein Bett im Kornfeld|dp
1976|Costa Cordalis|Anita|dps
1977|Howard Carpendale|Ti amo|dp
1978|Kraftwerk|Das Model|deg
1978|Gebrüder Blattschuss|Kreuzberger Nächte|dpl
1978|John Travolta & Olivia Newton-John|You're the One That I Want|fp
1978|John Travolta & Olivia Newton-John|Summer Nights|f
1979|Monty Python|Always Look on the Bright Side of Life|flq
1979|The Sugarhill Gang|Rapper's Delight|h
1979|Dschinghis Khan|Moskau|dpc
1980|Mike Krüger|Der Nippel|dl
1980|Roland Kaiser|Santa Maria|dp
1980|Truck Stop|Der wilde, wilde Westen|dpt
1981|Gottlieb Wendehals|Polonäse Blankenese|dpl
1981|Roland Kaiser|Dich zu lieben|dp
1981|Vangelis|Chariots of Fire|f
1982|Grandmaster Flash & The Furious Five|The Message|h
1983|Irene Cara|What a Feeling|fc
1983|Wolfgang Petry|Wahnsinn|dpq
1983|Nino de Angelo|Jenseits von Eden|dp
1983|Die Toten Hosen|Eisgekühlter Bommerlunder|drplk
1984|"Weird Al" Yankovic|Eat It|l
1984|Limahl|The NeverEnding Story|fz
1984|Harold Faltermeyer|Axel F|f
1984|Howard Carpendale|Hello Again|dp
1984|Roland Kaiser|Joana|dp
1985|Huey Lewis & The News|The Power of Love|f
1985|Duran Duran|A View to a Kill|f
1985|Klaus & Klaus|An der Nordseeküste|dpl
1985|Erste Allgemeine Verunsicherung|Ba-Ba-Banküberfall|dlj
1986|Kenny Loggins|Danger Zone|f
1986|Jan Hammer|Crockett's Theme|f
1987|Erste Allgemeine Verunsicherung|Küss die Hand, schöne Frau|dlj
1989|Wildecker Herzbuben|Herzilein|dpl
1989|Frank Zander|Hier kommt Kurt|dplo
1989|Guru Josh|Infinity|eo
1990|Torfrock|Beinhart|drl
1991|DJ Jazzy Jeff & The Fresh Prince|Summertime|hs
1991|Right Said Fred|I'm Too Sexy|lo
1992|House of Pain|Jump Around|ho
1992|Kris Kross|Jump|h
1992|Vangelis|Conquest of Paradise|f
1992|Captain Hollywood Project|More and More|e
1992|Wolfgang Petry|Verlieben, verloren, vergessen, verzeih'n|dp
1993|Helge Schneider|Katzeklo|dl
1993|Cypress Hill|Insane in the Brain|ho
1994|The Notorious B.I.G.|Juicy|h
1994|Elton John|Can You Feel the Love Tonight|fvz
1994|Elton John|Circle of Life|fz
1994|Seal|Kiss from a Rose|fv
1994|Scooter|Hyper Hyper|el
1994|Marusha|Somewhere Over the Rainbow|e
1994|Mark 'Oh|Tears Don't Lie|e
1995|The Rembrandts|I'll Be There for You|f
1995|Tina Turner|GoldenEye|f
1995|2Pac|California Love|h
1995|Robert Miles|Children|e
1995|Faithless|Insomnia|e
1995|Dune|Hardcore Vibes|e
1995|Captain Jack|Captain Jack|el
1995|Blümchen|Herz an Herz|de
1995|Die Doofen|Mief|dl
1995|Die Fantastischen Vier|Sie ist weg|dh
1996|"Weird Al" Yankovic|Amish Paradise|l
1997|The Notorious B.I.G.|Hypnotize|h
1997|Will Smith|Men in Black|hf
1997|Will Smith|Gettin' Jiggy Wit It|h
1997|Sash!|Ecuador|e
1997|Bellini|Samba de Janeiro|eps
1998|2Pac|Changes|h
1998|Loona|Bailando|eps
1998|Scooter|How Much Is the Fish?|elp
1998|ATB|9 PM (Till I Come)|e
1998|Fatboy Slim|Right Here, Right Now|e
1998|Liquido|Narcotic|rio
1998|Eiffel 65|Blue (Da Ba Dee)|el
1999|Darude|Sandstorm|el
1999|Zombie Nation|Kernkraft 400|e
1999|The Chemical Brothers|Hey Boy Hey Girl|e
1999|Dr. Dre|Still D.R.E.|h
1999|Die Fantastischen Vier|MfG|dh
1999|DJ Ötzi|Anton aus Tirol|dplj
1999|Mickie Krause|Zehn nackte Friseusen|dpl
1999|Jürgen Drews|König von Mallorca|dpl
1999|Phil Collins|You'll Be in My Heart|fz
2000|DJ Ötzi|Hey Baby|pj
2000|Stefan Raab|Wadde hadde dudde da?|dla
2000|Baha Men|Who Let the Dogs Out|ploz
2000|Zlatko & Jürgen|Großer Bruder|dl
2000|OutKast|Ms. Jackson|h
2000|ATC|Around the World (La La La La La)|e
2001|Andrea Berg|Du hast mich tausendmal belogen|dp
2001|Brings|Superjeile Zick|dp
2001|Hermes House Band|Country Roads|pt
2001|Samy Deluxe|Weck mich auf|dh
2001|Fettes Brot|Schwule Mädchen|dh
2001|Missy Elliott|Get Ur Freak On|h
2001|Tenacious D|Tribute|rl
2002|Nelly|Dilemma|hu
2002|Sean Paul|Get Busy|hy
2003|JAY-Z|99 Problems|h
2003|Höhner|Viva Colonia|dpq
2004|Snoop Dogg|Drop It Like It's Hot|h
2004|Die Fantastischen Vier|Troy|dh
2004|Schnappi|Schnappi, das kleine Krokodil|dlz
2005|Crazy Frog|Axel F|eloz
2005|Seeed|Ding|dhy
2006|"Weird Al" Yankovic|White & Nerdy|l
2006|Seeed|Aufstehn!|dhy
2006|Bushido|Von der Skyline zum Bordstein zurück|dh
2007|DJ Ötzi & Nik P.|Ein Stern (... der deinen Namen trägt)|dpj
2007|Höhner|Wenn nicht jetzt, wann dann?|dp
2007|Markus Becker|Das rote Pferd|dpl
2007|Gummibär|Ich bin dein Gummibär|dlz
2007|Flo Rida|Low|h
2008|Tim Toupet|Fliegerlied (So ein schöner Tag)|dpl
2008|Alexander Marcus|Papaya|dl
2008|Paul Kalkbrenner|Sky and Sand|e
2009|Frauenarzt & Manny Marc|Das geht ab|dp
2009|JAY-Z|Empire State of Mind|h
2010|Money Boy|Dreh den Swag auf|dhl
2010|Wiz Khalifa|Black and Yellow|h
2010|Fettes Brot|Bettina, zieh dir bitte etwas an|dhl
2011|Skrillex|Bangarang|e
2011|Calvin Harris|Feel So Close|e
2012|Adele|Skyfall|f
2012|Sido|Bilder im Kopf|dh
2013|Ylvis|The Fox (What Does the Fox Say?)|loz
2013|Idina Menzel|Let It Go|fzq
2013|Willemijn Verkaik|Lass jetzt los|dfz
2013|Alligatoah|Willst du|dh
2013|voXXclub|Rock mi|dp
2013|Peter Wackel|Scheiss drauf! (Mallorca ist nur einmal im Jahr)|dpl
2014|Calvin Harris|Summer|es
2014|Lilly Wood & The Prick|Prayer in C|e
2015|Wiz Khalifa|See You Again|hf
2015|Felix Jaehn|Ain't Nobody (Loves Me Better)|e
2015|Robin Schulz|Sugar|e
2015|Andreas Gabalier|Hulapalu|dpj
2015|K.I.Z.|Hurra die Welt geht unter|dh
2016|Beginner|Ahnma|dh
2016|Bonez MC & RAF Camora|Palmen aus Plastik|dhj
2016|Lorenz Büffel|Johnny Däpp|dpl
2016|PIKOTARO|PPAP|lz
2016|Auli'i Cravalho|How Far I'll Go|fz
2017|Kendrick Lamar|HUMBLE.|h
2017|Post Malone|rockstar|h
2018|Bonez MC & RAF Camora|500 PS|dhj
2018|Die Fantastischen Vier|Zusammen|dh
2018|Travis Scott|SICKO MODE|h
2018|Drake|God's Plan|h
2018|Specktakel|Mama Laudaaa|dpl
2019|Juju|Vermissen|dh
2019|Topic|Breaking Me|e
2019|MEDUZA|Piece of Your Heart|e
2020|Billie Eilish|No Time to Die|f
2020|Purple Disco Machine|Hypnotized|ec
2020|Tiësto|The Business|e
2021|Carolina Gaitán|We Don't Talk About Bruno|fz
2022|Julian Sommer|Dicht im Flieger|dpl
2022|Domiziana|Ohne Benzin|deh
2024|Kendrick Lamar|Not Like Us|h
2025|HUNTR/X|Golden|fbKz
1963|Andy Williams|It's the Most Wonderful Time of the Year|w
1963|Darlene Love|Christmas (Baby Please Come Home)|w
1963|The Ronettes|Sleigh Ride|w
1970|José Feliciano|Feliz Navidad|w
1971|John Lennon|Happy Xmas (War Is Over)|w
1973|Slade|Merry Xmas Everybody|w
1973|Wizzard|I Wish It Could Be Christmas Everyday|w
1978|Boney M.|Mary's Boy Child|w
1979|Paul McCartney|Wonderful Christmastime|w
1984|Band Aid|Do They Know It's Christmas?|w
1984|Queen|Thank God It's Christmas|w
1985|Shakin' Stevens|Merry Christmas Everyone|w
1986|Chris Rea|Driving Home for Christmas|w
1987|The Pogues|Fairytale of New York|w
1987|Rolf Zuckowski|In der Weihnachtsbäckerei|dwz
1994|East 17|Stay Another Day|wb
2000|Britney Spears|My Only Wish (This Year)|w
2001|Melanie Thornton|Wonderful Dream (Holidays Are Coming)|w
2010|Coldplay|Christmas Lights|w
2011|Michael Bublé|It's Beginning to Look a Lot Like Christmas|w
2011|Justin Bieber|Mistletoe|w
2013|Kelly Clarkson|Underneath the Tree|w
2013|Leona Lewis|One More Sleep|w
2014|Ariana Grande|Santa Tell Me|w
2017|Sia|Snowman|w
2021|Ed Sheeran & Elton John|Merry Christmas|w
1969|Jane Birkin & Serge Gainsbourg|Je t'aime... moi non plus|xv
1973|Marvin Gaye|Let's Get It On|xnu
1975|Donna Summer|Love to Love You Baby|xec
1977|Eric Clapton|Cocaine|xr
1980|AC/DC|You Shook Me All Night Long|xnr
1982|Marvin Gaye|Sexual Healing|xu
1983|Frankie Goes to Hollywood|Relax|xneo
1987|George Michael|I Want Your Sex|x
1987|Salt-N-Pepa|Push It|xnh
1989|2 Live Crew|Me So Horny|xh
1990|Salt-N-Pepa|Let's Talk About Sex|xnh
1991|Color Me Badd|I Wanna Sex You Up|x
1994|Nine Inch Nails|Closer|xr
1995|Tic Tac Toe|Ich find' dich scheiße|dxnhlb
1996|Tic Tac Toe|Leck mich am A, B, Zeh|dxh
1996|Ginuwine|Pony|xu
1997|The Prodigy|Smack My Bitch Up|xe
1997|Rammstein|Bück dich|dxrm
2000|Afroman|Because I Got High|xhlo
2000|Peaches|Fuck the Pain Away|xe
2000|Bloodhound Gang|The Ballad of Chasey Lain|xrl
2000|Ludacris|What's Your Fantasy|xh
2001|Britney Spears|I'm a Slave 4 U|xn
2002|Khia|My Neck, My Back (Lick It)|xh
2002|Christina Aguilera|Dirrty|xn
2002|Nelly|Hot in Herre|xnhu
2002|Benny Benassi|Satisfaction|xne
2002|Lil Jon & The East Side Boyz|Get Low|xh
2003|Eamon|F**k It (I Don't Want You Back)|x
2004|Rammstein|Mein Teil|dxrm
2005|50 Cent|Candy Shop|xh
2005|Rammstein|Te quiero puta!|xr
2006|Akon|Smack That|xh
2008|The Lonely Island|Jizz in My Pants|xl
2009|Rammstein|Pussy|dxrm
2009|Britney Spears|3|x
2010|Cee Lo Green|F**k You|xl
2010|Rihanna|S&M|x
2010|Enrique Iglesias|Tonight (I'm F**kin' You)|x
2012|Flo Rida|Whistle|xh
2013|Jason Derulo|Talk Dirty|x
2014|Jason Derulo|Wiggle|x
2014|Nicki Minaj|Anaconda|xh
2015|The Weeknd|The Hills|x
2017|SXTN|Von Party zu Party|dxh
2017|SXTN|Ftzn im Club|dxh
2017|Katja Krasavice|Doggy|dx
2020|Cardi B|WAP|xh
2020|Shirin David|Ich darf das|dxh
2021|Lil Nas X|MONTERO (Call Me By Your Name)|xh
2022|Sam Smith & Kim Petras|Unholy|xn
2022|Nicki Minaj|Super Freaky Girl|xh
1970|Black Sabbath|Iron Man|mr
1970|Black Sabbath|War Pigs|mr
1979|Motörhead|Overkill|mr
1983|Dio|Holy Diver|mr
1983|Accept|Balls to the Wall|mr
1983|Iron Maiden|The Trooper|mr
1983|Metallica|Seek & Destroy|mr
1984|Metallica|For Whom the Bell Tolls|mr
1986|Iron Maiden|Wasted Years|mr
1986|Slayer|Raining Blood|mr
1987|Helloween|Future World|mr
1988|Helloween|I Want Out|mr
1990|Judas Priest|Painkiller|mr
1990|Megadeth|Holy Wars... The Punishment Due|mr
1991|Metallica|The Unforgiven|mr
1991|Ozzy Osbourne|No More Tears|mr
1991|Ozzy Osbourne|Mama, I'm Coming Home|mrv
1992|Megadeth|Symphony of Destruction|mr
1992|Pantera|Walk|mr
1996|Sepultura|Roots Bloody Roots|mr
1997|Metallica|Fuel|mr
1998|Korn|Got the Life|mr
1999|Slipknot|Wait and Bleed|mr
1999|Limp Bizkit|Break Stuff|mr
1999|Rage Against the Machine|Guerrilla Radio|mr
1999|HIM|Join Me in Death|mr
1999|In Extremo|Spielmannsfluch|mrd
2000|Disturbed|Down with the Sickness|mr
2001|System of a Down|Toxicity|mr
2001|Nightwish|Over the Hills and Far Away|mr
2001|Rammstein|Links 2-3-4|mrd
2001|Rammstein|Ich will|mrd
2001|Rammstein|Feuer frei!|mrd
2001|Rammstein|Mutter|mrd
2002|Manowar|Warriors of the World United|mr
2002|In Flames|Cloud Connected|mr
2003|Evanescence|My Immortal|mrv
2003|Evanescence|Going Under|mr
2004|Within Temptation|Stand My Ground|mr
2004|Nightwish|Wish I Had an Angel|mr
2004|Rammstein|Keine Lust|mrd
2004|Rammstein|Ohne dich|mrdv
2004|Oomph!|Augen auf!|mrd
2005|System of a Down|B.Y.O.B.|mr
2005|System of a Down|Lonely Day|mr
2005|Disturbed|Stricken|mr
2005|Bullet for My Valentine|Tears Don't Fall|mr
2005|Sabaton|Primo Victoria|mr
2005|Rammstein|Rosenrot|mrd
2005|Rammstein|Benzin|mrd
2008|Slipknot|Psychosocial|mr
2008|Amon Amarth|Twilight of the Thunder God|mr
2010|Avenged Sevenfold|Nightmare|mr
2010|Volbeat|A Warrior's Call|mr
2011|Powerwolf|We Drink Your Blood|mr
2011|Trivium|In Waves|mr
2012|Eisbrecher|Verrückt|mrd
2013|Avenged Sevenfold|Hail to the King|mr
2013|Bring Me the Horizon|Can You Feel My Heart|mr
2013|Volbeat|Lola Montez|mr
2013|Five Finger Death Punch|Wrong Side of Heaven|mr
2014|Sabaton|To Hell and Back|mr
2014|Powerwolf|Amen & Attack|mr
2015|Bring Me the Horizon|Throne|mr
2016|Ghost|Square Hammer|mr
2016|Sabaton|The Last Stand|mr
2019|Ghost|Mary On A Cross|mr
2019|Electric Callboy|Hypa Hypa|mrle
2019|Rammstein|Radio|mrd
2019|Rammstein|Ausländer|mrdl
2021|Electric Callboy|We Got the Moves|mrle
2021|Electric Callboy|Pump It|mrle
2022|Rammstein|Zick Zack|mrdl
1976|Ramones|Blitzkrieg Bop|kr
1976|Sex Pistols|Anarchy in the U.K.|kr
1977|Sex Pistols|God Save the Queen|kr
1978|Buzzcocks|Ever Fallen in Love|kr
1979|The Clash|London Calling|kr
1980|Dead Kennedys|Holiday in Cambodia|kr
1982|The Clash|Should I Stay or Should I Go|kr
1982|The Clash|Rock the Casbah|kr
1984|Die Ärzte|Zu spät|krd
1990|Bad Religion|21st Century (Digital Boy)|kr
1993|Bad Religion|American Jesus|kr
1993|Die Toten Hosen|Alles aus Liebe|krdq
1993|Die Toten Hosen|Wünsch dir was|krd
1994|Green Day|When I Come Around|kr
1994|The Offspring|Self Esteem|kr
1994|The Offspring|Come Out and Play|kr
1994|NOFX|Linoleum|kr
1995|Rancid|Ruby Soho|kr
1996|Bad Religion|Punk Rock Song|kr
1996|Die Toten Hosen|Bonnie & Clyde|krd
1997|Green Day|Good Riddance (Time of Your Life)|krv
1998|The Offspring|Why Don't You Get a Job?|krl
1998|The Offspring|The Kids Aren't Alright|kr
1999|blink-182|What's My Age Again?|kr
1999|Die Toten Hosen|Unsterblich|krd
2000|Green Day|Minority|kr
2000|Die Ärzte|Wie es geht|krd
2000|Die Ärzte|Rock'n'Roll-Übermensch|krd
2001|blink-182|The Rock Show|kr
2001|Sum 41|Fat Lip|kr
2001|Sum 41|In Too Deep|kr
2001|Jimmy Eat World|The Middle|kri
2002|Sum 41|Still Waiting|kr
2002|Good Charlotte|Lifestyles of the Rich & Famous|kr
2002|Good Charlotte|The Anthem|kr
2002|Simple Plan|I'm Just a Kid|kr
2002|Bowling for Soup|Girl All the Bad Guys Want|kr
2002|Flogging Molly|Drunken Lullabies|krt
2002|Die Toten Hosen|Steh auf, wenn du am Boden bist|krd
2002|Avril Lavigne|Sk8er Boi|kr
2003|blink-182|I Miss You|kr
2003|Die Ärzte|Unrockbar|krd
2003|Die Ärzte|Deine Schuld|krd
2004|Green Day|Wake Me Up When September Ends|krv
2004|Green Day|Holiday|kr
2004|Bowling for Soup|1985|krlo
2004|My Chemical Romance|Helena|kr
2004|My Chemical Romance|I'm Not Okay (I Promise)|kr
2005|Dropkick Murphys|I'm Shipping Up to Boston|krtf
2006|My Chemical Romance|Teenagers|kr
2006|Rise Against|Prayer of the Refugee|kr
2007|Paramore|Misery Business|kr
2007|All Time Low|Dear Maria, Count Me In|kr
2008|Rise Against|Savior|kr
2007|Die Ärzte|Lasse redn|krdl
2011|Kraftklub|Ich will nicht nach Berlin|krdi
2012|Die Toten Hosen|Altes Fieber|krd
2014|Kraftklub|Schüsse in die Luft|krdi
2015|Feine Sahne Fischfilet|Komplett im Arsch|krd
1979|The Cure|Boys Don't Cry|ir
1980|Joy Division|Love Will Tear Us Apart|ir
1983|The Smiths|This Charming Man|ir
1983|Violent Femmes|Blister in the Sun|ir
1986|The Smiths|There Is a Light That Never Goes Out|ir
1988|Pixies|Where Is My Mind?|irf
1989|The Cure|Lullaby|ir
1992|The Cure|Friday I'm in Love|ir
1993|Beck|Loser|ir
1994|Blur|Girls & Boys|ir
1994|Weezer|Buddy Holly|ir
1994|Oasis|Live Forever|ir
1995|Pulp|Common People|ir
1995|Oasis|Don't Look Back in Anger|irq
1995|Oasis|Champagne Supernova|ir
1995|The Smashing Pumpkins|1979|ir
1995|The Smashing Pumpkins|Bullet with Butterfly Wings|ir
1997|Blur|Song 2|ir
1997|Radiohead|Karma Police|ir
1997|Radiohead|No Surprises|ir
1998|Placebo|Every You Every Me|ir
1999|Travis|Why Does It Always Rain on Me?|ir
2000|The Hives|Hate to Say I Told You So|ir
2001|The Strokes|Last Nite|ir
2001|Muse|Plug In Baby|ir
2001|Weezer|Island in the Sun|ir
2002|Caesars|Jerk It Out|iro
2002|Coldplay|Clocks|ir
2003|The Strokes|Reptilia|ir
2003|Muse|Time Is Running Out|ir
2003|Placebo|The Bitter End|ir
2004|The Killers|Somebody Told Me|ir
2004|Kaiser Chiefs|I Predict a Riot|ir
2004|Modest Mouse|Float On|ir
2004|Keane|Somewhere Only We Know|irv
2005|Arctic Monkeys|I Bet You Look Good on the Dancefloor|ir
2005|Franz Ferdinand|Do You Want To|ir
2006|The Killers|When You Were Young|ir
2006|The Kooks|Naive|ir
2006|The Kooks|She Moves in Her Own Way|ir
2006|The Fratellis|Chelsea Dagger|ir
2006|Peter Bjorn and John|Young Folks|iro
2006|Snow Patrol|Chasing Cars|irv
2007|Kaiser Chiefs|Ruby|ir
2007|MGMT|Kids|ir
2007|Arctic Monkeys|505|ir
2008|Kings of Leon|Use Somebody|ir
2008|The Killers|Human|ir
2008|The Ting Tings|That's Not My Name|ir
2008|Florence + The Machine|Dog Days Are Over|ir
2009|Phoenix|Lisztomania|ir
2009|Mando Diao|Dance with Somebody|ir
2009|Gossip|Heavy Cross|ir
2009|Muse|Uprising|ir
2009|Mumford & Sons|Little Lion Man|irt
2009|Edward Sharpe & The Magnetic Zeros|Home|irt
2010|Foster the People|Pumped Up Kicks|iro
2010|Two Door Cinema Club|What You Know|ir
2011|Of Monsters and Men|Little Talks|irt
2011|Lykke Li|I Follow Rivers|ire
2012|The Lumineers|Ho Hey|irt
2012|Arctic Monkeys|R U Mine?|ir
2012|Mumford & Sons|I Will Wait|irt
2013|Milky Chance|Stolen Dance|iro
2013|Vance Joy|Riptide|ir
2015|Tame Impala|The Less I Know the Better|ir
2022|Djo|End of Beginning|ir
1999|Tocotronic|Let There Be Rock|dir
2002|Wir sind Helden|Guten Tag|di
2002|Kettcar|Landungsbrücken raus|dir
2003|Wir sind Helden|Denkmal|di
2005|Wir sind Helden|Nur ein Wort|di
2005|Element of Crime|Delmenhorst|di
2006|Madsen|Du schreibst Geschichte|dir
2014|AnnenMayKantereit|Barfuß am Klavier|div
2015|AnnenMayKantereit|Oft gefragt|div
2017|Kraftklub|Dein Lied|dir
2013|Bilderbuch|Maschin|dij
2017|Bilderbuch|Bungalow|dij
2023|Berq|Rote Flaggen|div
1964|The Supremes|Baby Love|bu
1966|The Supremes|You Can't Hurry Love|bu
1983|Bananarama|Cruel Summer|b
1986|Bananarama|Venus|b
1988|New Kids on the Block|You Got It (The Right Stuff)|b
1990|New Kids on the Block|Step by Step|b
1992|East 17|House of Love|b
1992|Boyz II Men|End of the Road|buv
1993|Take That|Relight My Fire|be
1994|Boyz II Men|I'll Make Love to You|buv
1995|Caught in the Act|Love Is Everywhere|b
1996|Backstreet Boys|Quit Playing Games (With My Heart)|bv
1996|Spice Girls|2 Become 1|bv
1996|Spice Girls|Say You'll Be There|b
1996|Boyzone|Words|bv
1996|En Vogue|Don't Let Go (Love)|buf
1997|Backstreet Boys|As Long as You Love Me|b
1997|Spice Girls|Viva Forever|bv
1997|All Saints|Never Ever|b
1997|*NSYNC|Tearin' Up My Heart|b
1998|Boyzone|No Matter What|bv
1998|Five|Everybody Get Up|b
1998|Steps|Tragedy|b
1998|B*Witched|C'est la Vie|bo
1998|Echt|Wir haben's getan|bd
1999|Backstreet Boys|Larger than Life|b
1999|Westlife|Flying Without Wings|bv
1999|Five|Keep On Movin'|b
1999|Destiny's Child|Say My Name|bu
2000|Backstreet Boys|Shape of My Heart|bv
2000|*NSYNC|It's Gonna Be Me|b
2000|All Saints|Pure Shores|bf
2000|S Club 7|Reach|b
2001|Blue|All Rise|b
2001|Destiny's Child|Survivor|bu
2001|Destiny's Child|Bootylicious|bu
2001|No Angels|Daylight in Your Eyes|b
2001|Bro'Sis|I Believe|b
2002|Sugababes|Round Round|b
2002|Atomic Kitten|The Tide Is High|b
2003|Overground|Schick mir'n Engel|bd
2005|Sugababes|Push the Button|b
2005|US5|Maria|b
2005|Tokio Hotel|Schrei|bdr
2006|Take That|Patience|bv
2006|Take That|Shine|b
2006|Monrose|Shame|b
2007|Monrose|Hot Summer|b
2011|One Direction|What Makes You Beautiful|b
2011|The Wanted|Glad You Came|b
2013|One Direction|Story of My Life|b
2013|One Direction|Best Song Ever|b
2014|5 Seconds of Summer|She Looks So Perfect|b
2015|One Direction|Drag Me Down|b
2015|Little Mix|Black Magic|b
2016|Little Mix|Shout Out to My Ex|b
2016|Fifth Harmony|Work from Home|b
2018|5 Seconds of Summer|Youngblood|b
2019|Jonas Brothers|Sucker|b
2012|BIGBANG|FANTASTIC BABY|Kb
2015|BIGBANG|BANG BANG BANG|Kb
2017|BTS|DNA|Kb
2017|BTS|Spring Day|Kbv
2018|BTS|FAKE LOVE|Kb
2018|BLACKPINK|DDU-DU DDU-DU|Kb
2018|TWICE|What Is Love?|Kb
2019|BTS|Boy With Luv|Kb
2019|BLACKPINK|Kill This Love|Kb
2019|TWICE|FANCY|Kb
2019|ITZY|DALLA DALLA|Kb
2019|Red Velvet|Psycho|Kb
2020|BLACKPINK|How You Like That|Kb
2020|Stray Kids|God's Menu|Kb
2021|BTS|Butter|Kb
2021|aespa|Next Level|Kb
2022|BLACKPINK|Pink Venom|Kb
2022|LE SSERAFIM|ANTIFRAGILE|Kb
2022|i-dle|TOMBOY|Kb
2022|NewJeans|Ditto|Kb
2023|NewJeans|Super Shy|Kb
2023|FIFTY FIFTY|Cupid|Kb
2023|i-dle|Queencard|Kb
2024|aespa|Supernova|Kb
2024|ILLIT|Magnetic|Kb
2025|BLACKPINK|JUMP|Kb
2013|PSY|Gentleman|Kl
2021|LISA|MONEY|K
2023|Jung Kook|Seven|K
2024|Jimin|Who|K
2025|JENNIE|like JENNIE|K
2025|Saja Boys|Soda Pop|Kfz
2025|Saja Boys|Your Idol|Kfz
2025|HUNTR/X|How It's Done|Kfz
1966|The Lovin' Spoonful|Summer in the City|s
1968|Adriano Celentano|Azzurro|s
1970|Mungo Jerry|In the Summertime|so
1970|Santana|Oye Como Va|sr
1970|Santana|Black Magic Woman|sr
1977|Umberto Tozzi|Ti amo|sv
1979|Umberto Tozzi|Gloria|s
1981|Ricchi e Poveri|Sarà perché ti amo|s
1982|Al Bano & Romina Power|Felicità|s
1983|Toto Cutugno|L'italiano|s
1984|Don Henley|The Boys of Summer|sr
1986|Gianna Nannini|Bello e impossibile|s
1986|Madonna|La Isla Bonita|s
1987|Gipsy Kings|Bamboléo|s
1987|Los Lobos|La Bamba|sf
1989|Gipsy Kings|Volare|s
1993|Laura Pausini|La solitudine|sv
1993|Los del Río|Macarena|sol
1995|Andrea Bocelli|Con te partirò|sv
1995|Ricky Martin|María|s
1996|Eros Ramazzotti|Più bella cosa|sv
1998|Manu Chao|Bongo Bong|s
1998|Loona|Hijo de la luna|sv
1998|Ricky Martin|La copa de la vida|s
1998|Elvis Crespo|Suavemente|s
1999|Santana|Maria Maria|s
1999|Jennifer Lopez|Let's Get Loud|s
1999|Jennifer Lopez|If You Had My Love|s
1999|Enrique Iglesias|Bailamos|s
2000|Ricky Martin|She Bangs|s
2001|Manu Chao|Me gustas tú|s
2002|Jennifer Lopez|Jenny from the Block|sh
2004|Juanes|La camisa negra|s
2004|Daddy Yankee|Gasolina|sh
2005|Shakira|La Tortura|s
2006|Bob Sinclar|World, Hold On|se
2007|Kid Rock|All Summer Long|sr
2010|Don Omar|Danza Kuduro|s
2010|Shakira|Loca|s
2010|Katy Perry|California Gurls|s
2011|Jennifer Lopez|On the Floor|se
2011|Michel Teló|Ai Se Eu Te Pego|so
2011|Gusttavo Lima|Balada|so
2014|Enrique Iglesias|Bailando|s
2015|Álvaro Soler|El mismo sol|s
2016|Álvaro Soler|Sofia|s
2016|Shakira|Chantaje|s
2017|J Balvin|Mi Gente|s
2017|Luis Fonsi|Échame la culpa|s
2018|George Ezra|Shotgun|s
2018|Álvaro Soler|La cintura|s
2018|Daddy Yankee|Dura|s
2019|Daddy Yankee|Con Calma|s
2021|Rauw Alejandro|Todo de Ti|s
2022|Karol G|Provenza|s
2022|ROSALÍA|DESPECHÁ|s
2022|Bad Bunny|Tití Me Preguntó|s
2023|Karol G|TQG|s
2025|Bad Bunny|DtMF|s
1965|The Righteous Brothers|Unchained Melody|vf
1966|Percy Sledge|When a Man Loves a Woman|vu
1970|Elton John|Your Song|v
1973|Elton John|Candle in the Wind|v
1976|Chicago|If You Leave Me Now|v
1977|Bee Gees|How Deep Is Your Love|vcf
1977|Eric Clapton|Wonderful Tonight|v
1977|Bonnie Tyler|It's a Heartache|v
1977|Commodores|Easy|vu
1980|Air Supply|All Out of Love|v
1980|REO Speedwagon|Keep On Loving You|vr
1982|Joe Cocker|Up Where We Belong|vf
1982|Chicago|Hard to Say I'm Sorry|v
1983|Spandau Ballet|True|v
1983|Lionel Richie|Hello|v
1983|Cyndi Lauper|Time After Time|vq
1984|George Michael|Careless Whisper|vq
1984|Bryan Adams|Heaven|vr
1984|Scorpions|Still Loving You|vr
1984|Phil Collins|Against All Odds|vf
1984|Jennifer Rush|The Power of Love|v
1985|Whitney Houston|Greatest Love of All|v
1985|Lionel Richie|Say You, Say Me|vf
1986|Chris de Burgh|The Lady in Red|v
1987|Roxette|It Must Have Been Love|vf
1988|Roxette|Listen to Your Heart|v
1988|Whitney Houston|One Moment in Time|v`);
