// Bilderrätsel: Thema|Bildkennung|Antwort|falsch;falsch;falsch|Art|Titel, Künstler, Jahr
// Alle Bilder: National Gallery of Art, Washington, Open Access (CC0, gemeinfrei). Sie werden von api.nga.gov geladen.
// Themen: k1 Kunst um 1900, k2 Alte Meister, k3 Moderne & Romantik (falsche Antworten kommen aus demselben Thema),
// o Orte, t Tiere (v Vogel, s Säugetier), d Dinge vom Dachboden, g Geschichten & Szenen
var BILDER=`k1|b9b6782a-cbf0-4e36-84da-98af87891775|Claude Monet|||Rouen Cathedral, West Façade, Sunlight, Claude Monet, 1894
k1|9eae6258-ec1c-442f-b353-a89cff510113|Claude Monet|||The Houses of Parliament, Sunset, Claude Monet, 1903
k1|99758d9d-c10b-4d02-a198-7e49afb1f3a6|Claude Monet|||Woman with a Parasol - Madame Monet and Her Son, Claude Monet, 1875
k1|0b9cefb5-1ee4-401a-8154-8d4039191a28|Claude Monet|||The Japanese Footbridge, Claude Monet, 1899
k1|9fc88734-2f9a-4da8-8d46-2b570b201223|Claude Monet|||The Artist's Garden at Vétheuil, Claude Monet, 1881
k1|413faf9b-5d86-468a-8363-eea43c7fe9ba|Claude Monet|||Rouen Cathedral, West Façade, Claude Monet, 1894
k1|54ee6643-e0f9-4b92-a1d2-441e5108724d|Vincent van Gogh|||Self-Portrait, Vincent van Gogh, 1889
k1|f07617e8-43ad-4954-8223-4b40dce37061|Vincent van Gogh|||The Olive Orchard, Vincent van Gogh, 1889
k1|b479275a-4f8a-4702-83c2-9dcc4cbe60ce|Vincent van Gogh|||Green Wheat Fields, Auvers, Vincent van Gogh, 1890
k1|bef8c58d-15ae-4649-b2ff-ae0ead24714e|Vincent van Gogh|||Roses, Vincent van Gogh, 1890
k1|de9ed4a3-3aed-4e56-b4c0-8c64a6ca4cc5|Vincent van Gogh|||Flower Beds in Holland, Vincent van Gogh, c. 1883
k1|a2e6da57-3cd1-4235-b20e-95dcaefed6c8|Vincent van Gogh|||La Mousmé, Vincent van Gogh, 1888
k1|a0d45209-46bf-49c4-a6ba-8c0a1e1ea482|Auguste Renoir|||The Dancer, Auguste Renoir, 1874
k1|bcc517e0-84c3-4e21-8c08-c9a0181ced29|Auguste Renoir|||A Girl with a Watering Can, Auguste Renoir, 1876
k1|2c537630-f523-480f-9c1f-b89f1bac59a8|Auguste Renoir|||Bather Arranging Her Hair, Auguste Renoir, 1893
k1|1153f2b7-bfe6-4159-8ca4-211ce86564b1|Auguste Renoir|||Oarsmen at Chatou, Auguste Renoir, 1879
k1|bb8d8019-7d4b-4b27-8098-436ff7b1d3f6|Auguste Renoir|||Regatta at Argenteuil, Auguste Renoir, 1874
k1|5c394976-ec50-4c25-9c36-a39365a5fffe|Paul Cézanne|||Still Life with Apples and Peaches, Paul Cezanne, c. 1905
k1|957d7147-9e54-473f-bd03-79b84d327c59|Paul Cézanne|||Château Noir, Paul Cezanne, 1900/1904
k1|23a49029-bfee-49bf-8f6c-07394b98965c|Paul Cézanne|||Boy in a Red Waistcoat, Paul Cezanne, 1888-1890
k1|2142234c-6ff3-43c7-a026-91c90a0bb86c|Paul Cézanne|||Still Life with Milk Jug and Fruit, Paul Cezanne, c. 1900
k1|8677586b-668f-42c9-b76c-f4ab7bdac80d|Edgar Degas|||Four Dancers, Edgar Degas, c. 1899
k1|45f18edb-fa34-4907-8d14-3e14098d304c|Edgar Degas|||Before the Ballet, Edgar Degas, 1890/1892
k1|b9fdc3a3-67a5-4003-9850-8b8f9bde244c|Edgar Degas|||Dancers Backstage, Edgar Degas, 1876/1883
k1|05a612fd-23ad-4862-8ba2-84811c563c5a|Edgar Degas|||Woman Ironing, Edgar Degas, begun c. 1876, completed c. 1887
k1|365b5dfe-d315-4c52-9fed-e68b307f9ac0|Edgar Degas|||The Races, Edgar Degas, 1871-1872
k1|57b84473-f6f3-4bab-ad88-344bb4d56fb7|Édouard Manet|||The Railway, Edouard Manet, 1873
k1|5136b9e2-a5e9-406f-9c89-0a36c12a7f19|Édouard Manet|||The Dead Toreador, Edouard Manet, probably 1864
k1|8d7eff38-fff0-4f9b-9e36-9088b412864e|Édouard Manet|||The Old Musician, Edouard Manet, 1862
k1|4f9268d4-c250-4dd8-9bee-d08d8942b8d1|Paul Gauguin|||Fatata te Miti (By the Sea), Paul Gauguin, 1892
k1|944afd93-9c4a-47e4-be24-c0d2890f3ae6|Paul Gauguin|||Parau na te Varua ino (Words of the Devil), Paul Gauguin, 1892
k1|732faae9-f8fe-459b-b86e-1c6039024179|Paul Gauguin|||Breton Girls Dancing, Pont-Aven, Paul Gauguin, 1888
k1|1e92536c-e274-4c31-bbe9-cdb6aba6c162|Paul Gauguin|||Self-Portrait, Paul Gauguin, 1889
k1|a338667a-aa34-478d-9108-d44e88acd718|Henri de Toulouse-Lautrec|||Quadrille at the Moulin Rouge, Henri de Toulouse-Lautrec, 1892
k1|559cc50c-6e1b-47e3-82b0-547b14e2160a|Henri de Toulouse-Lautrec|||Marcelle Lender Dancing the Bolero in "Chilpéric", Henri de Toulouse-Lautrec, 1895-1896
k1|5f555497-c954-433e-b2b4-dd26a412c9ed|Henri de Toulouse-Lautrec|||A Corner of the Moulin de la Galette, Henri de Toulouse-Lautrec, 1892
k1|c6518c61-98bb-4759-9042-b4bc2ec343ef|Henri Rousseau|||The Equatorial Jungle, Henri Rousseau, 1909
k1|95f1ff73-c4e9-45d4-ae3a-79837c4926d8|Henri Rousseau|||Tropical Forest with Monkeys, Henri Rousseau, 1910
k1|79264fe4-9f16-4e2a-9b93-b6d021eedc8e|Henri Rousseau|||Rendezvous in the Forest, Henri Rousseau, 1889
k1|68979753-2414-4f87-9111-8f7566d54077|Georges Seurat|||The Lighthouse at Honfleur, Georges Seurat, 1886
k1|f395c5e5-6711-487e-8c1b-747c698d1ef9|Georges Seurat|||Seascape at Port-en-Bessin, Normandy, Georges Seurat, 1888
k1|0c7e6380-3074-4a4f-aab0-570a6f00ca2b|Amedeo Modigliani|||Madame Kisling, Amedeo Modigliani, c. 1917
k1|d32bd15e-3b9d-47d1-87d9-b2c509ae7e57|Amedeo Modigliani|||Roma Woman with Baby, Amedeo Modigliani, 1919
k1|ad117357-25b4-4058-b01a-7ea0db281ea0|Amedeo Modigliani|||Café Singer, Amedeo Modigliani, 1917
k1|dafde496-964f-4fa4-b50e-2efa9abd24a0|Amedeo Modigliani|||Chaim Soutine, Amedeo Modigliani, 1918
k2|5dc133fb-5304-4ccb-b715-9361f638f281|Rembrandt|||Self-Portrait, Rembrandt van Rijn, 1659
k2|b9d543b3-e55a-490c-b72e-5b038071bc9c|Rembrandt|||The Mill, Rembrandt van Rijn, 1645/1648
k2|b29d07fb-c785-41af-8c3f-a48045e4013c|Rembrandt|||A Polish Nobleman, Rembrandt van Rijn, 1637
k2|b705a403-3496-42e8-abf5-a37e34c32198|Jan Vermeer|||Girl with the Red Hat, Johannes Vermeer, c. 1669
k2|c948cf32-e6c7-41a0-a053-0ad0562960c4|Jan Vermeer|||Woman Holding a Balance, Johannes Vermeer, c. 1664
k2|ea55879e-57f1-494d-9043-6dedb384bdc8|Jan Vermeer|||A Lady Writing, Johannes Vermeer, c. 1665
k2|8f29e3c9-a289-4d53-abf0-31a66e9e98fa|Leonardo da Vinci|||Ginevra de' Benci [obverse], Leonardo da Vinci, c. 1474/1478
k2|f033a552-2901-4c21-95ed-93d13e598632|Raffael|||The Alba Madonna, Raphael, c. 1510
k2|a6a8ceef-d4ab-4318-a6d1-9d369737156e|Raffael|||Saint George and the Dragon, Raphael, c. 1506
k2|0fd27212-b70a-4a0b-9e7c-ed0d8bbe7ebf|Sandro Botticelli|||The Adoration of the Magi, Sandro Botticelli, c. 1478/1482
k2|6ef2731f-05c7-422c-be03-c49b37112e66|Sandro Botticelli|||Giuliano de' Medici, Sandro Botticelli, c. 1478/1480
k2|5174ca9a-42e7-4420-b5e5-ad063a9092f6|Tizian|||Venus with a Mirror, Titian, c. 1555
k2|acf2ae83-872b-4aee-b927-22913c5d06c1|Tizian|||Ranuccio Farnese, Titian, 1541-1542
k2|b9047a35-7e24-45bc-bd99-ea19137bc724|El Greco|||Laocoön, El Greco, c. 1610/1614
k2|db862e1d-b007-4411-98bc-7460e9ea8dee|El Greco|||Saint Martin and the Beggar, El Greco, 1597/1599
k2|299ddaef-0a69-4a23-96dc-71d7f1ee6112|Francisco de Goya|||The Marquesa de Pontejos, Francisco Goya, c. 1786
k2|f3ce4ceb-a752-4880-8615-0e6a87f34679|Francisco de Goya|||Señora Sabasa Garcia, Francisco Goya, c. 1806/1811
k2|3612e738-ac27-4600-804c-db9cbbf16c30|Peter Paul Rubens|||Daniel in the Lions' Den, Sir Peter Paul Rubens, c. 1614/1616
k2|14bd56b4-0967-4c9c-9869-4c7e0fe4d823|Peter Paul Rubens|||The Fall of Phaeton, Sir Peter Paul Rubens, c. 1604/1605, probably reworked c. 1606/1608
k2|e074060a-4e8e-4787-b20c-0e1e06b50c6e|Lucas Cranach der Ältere|||A Princess of Saxony, Lucas Cranach the Elder, c. 1517
k2|b4b7c986-2d6a-42f3-8616-a686302e00f8|Lucas Cranach der Ältere|||The Nymph of the Spring, Lucas Cranach the Elder, after 1537
k2|1dc17d78-131c-4356-a589-bf467189f568|Hans Holbein der Jüngere|||Edward VI as a Child, Hans Holbein the Younger, probably 1538
k2|46633bd6-4834-40fb-8ce0-fb975c731dc1|Jan van Eyck|||The Annunciation, Jan van Eyck, c. 1434/1436
k2|03ee67ee-dd0e-443f-84ef-ede5f62ce0cd|Hieronymus Bosch|||Death and the Miser, Hieronymus Bosch, c. 1485/1490
k2|bbb48182-d0e5-4a88-8759-6dda58d05d90|Giuseppe Arcimboldo|||Four Seasons in One Head, Giuseppe Arcimboldo, c. 1590
k2|c25be5bf-4592-4102-a908-17082b19542d|Canaletto|||The Square of Saint Mark's, Venice, Canaletto, 1742/1744
k2|e8308d3b-8495-4792-87c3-60276ef7f77e|Albrecht Dürer|||Knight, Death and Devil, Albrecht Dürer, 1513
k3|12136933-74d8-483d-bd10-8f1c24adc87e|Edvard Munch|||Geschrei (The Scream), Edvard Munch, 1895
k3|bc95069a-43c7-4dc5-bbe4-8b34041203ed|Franz Marc|||Siberian Dogs in the Snow, Franz Marc, 1909/1910
k3|1a39eb6e-e548-4456-b2a1-c64beec5af03|Egon Schiele|||Dancer (Die Tänzerin), Egon Schiele, 1913
k3|b52760ee-3f2a-4519-be6f-4bb83f89b4e2|Ernst Ludwig Kirchner|||Two Girls under an Umbrella, Ernst Ludwig Kirchner, 1910
k3|634157b6-d0fd-4a63-b93b-0dc1eb6c03d3|Ernst Ludwig Kirchner|||Dance Hall Bellevue [obverse], Ernst Ludwig Kirchner, 1909/1910
k3|b33b9094-9633-418b-9214-6f4db6538a2e|Käthe Kollwitz|||Bread (Brot), Käthe Kollwitz, 1924
k3|25378dc6-d789-4af1-ba58-480bc250f43e|Alexej von Jawlensky|||Murnau, Alexej von Jawlensky, 1910
k3|c1e33e8d-ffe4-4d20-a267-87ffcf94f7ce|William Turner|||Keelmen Heaving in Coals by Moonlight, Joseph Mallord William Turner, 1835
k3|e69c25bb-f772-4ac2-966f-2954eb420a84|William Turner|||Venice: The Dogana and San Giorgio Maggiore, Joseph Mallord William Turner, 1834
k3|40bb6453-0326-4377-8ffd-872226a0e5d8|Caspar David Friedrich|||Northern Landscape, Spring, Caspar David Friedrich, c. 1825
o|0584680b-b08b-4186-ab2f-56bd80e4524d|Rom, Pantheon|Rom, Kolosseum;Athen, Parthenon;Istanbul, Hagia Sophia||Interior of the Pantheon, Rome, Giovanni Paolo Panini, c. 1734
o|f71f90d6-c2ce-49d8-b95a-153d3ce250cc|Petersdom in Rom|Kölner Dom;Notre-Dame in Paris;Mailänder Dom||Interior of Saint Peter's, Rome, Giovanni Paolo Pannini, c. 1754
o|c25be5bf-4592-4102-a908-17082b19542d|Venedig|Florenz;Verona;Neapel||The Square of Saint Mark's, Venice, Canaletto, 1742/1744
o|d9e7fbf2-accf-4fcd-9996-ffc204a8875b|Rialtobrücke in Venedig|Ponte Vecchio in Florenz;Karlsbrücke in Prag;Engelsbrücke in Rom||Grand Canal with the Rialto Bridge, Venice, Francesco Guardi, probably c. 1780
o|d4b24ae6-4e75-411c-8acf-f60165e5dc92|Taj Mahal|Hagia Sophia;Alhambra;Angkor Wat||The Taj Mahal, Erastus Salisbury Field, c. 1860/1880
o|2841a535-cef8-4261-99f4-8a93878a54fd|München|Dresden;Wien;Prag||View of Munich, Bernardo Bellotto and Workshop, c. 1761
o|8b3b5c3e-0b36-4229-bbcf-645cd16126f9|Festung Königstein|Burg Hohenzollern;Wartburg;Schloss Neuschwanstein||The Fortress of Königstein, Bernardo Bellotto, 1756-1758
o|9eae6258-ec1c-442f-b353-a89cff510113|London|Paris;Budapest;Venedig||The Houses of Parliament, Sunset, Claude Monet, 1903
o|1921981a-82c4-46ee-8cec-185aa18e2538|Paris|Wien;Brüssel;Berlin||Boulevard des Italiens, Morning, Sunlight, Camille Pissarro, 1897
o|4d6a4fa1-db74-4586-a753-9951bc5945a3|Niagarafälle|Victoriafälle;Iguazú-Wasserfälle;Rheinfall||Niagara, Frederic Edwin Church, 1857
o|7d7f9c73-d306-4db8-beb0-b7b67cd94d71|Pyramiden von Gizeh|Pyramiden von Teotihuacán;Zikkurat von Ur;Pyramiden von Meroe||The Pyramids of El-Geezeh, from the South-West, Francis Frith, 1858
o|619bfd45-dc05-4b69-9a19-d3230bae07e3|Stonehenge|Osterinsel;Machu Picchu;Carnac||Stonehenge, Fisher, 1860s
o|3ad3ebd5-a283-4f0e-952d-a291d8924e98|Hagia Sophia in Istanbul|Felsendom in Jerusalem;Taj Mahal in Agra;Blaue Moschee in Istanbul||Hagia Sophia from Place l'Hippodrome, James Robertson, 1857
o|5318297e-a025-4e39-be17-4deb0a91fedb|Akropolis in Athen|Forum Romanum in Rom;Tempel von Karnak;Pompeji||The Acropolis of Athens, plate 21, William James Stillman, 1869/1870
o|75ef436f-8217-404e-aca9-ad05b4a7ca1c|Kolosseum in Rom|Arena von Verona;Porta Nigra in Trier;Amphitheater von Nîmes||Colosseum, Italian 16th Century
o|b29825b5-2d90-43b0-bdb9-f1dc2774f9dc|Flatiron Building in New York|Empire State Building in New York;Chilehaus in Hamburg;Big Ben in London||Flatiron Building, Joseph Pennell, 1904
o|677e8adf-9124-4f64-8f5f-dbd4cd16a6ce|Brooklyn Bridge|Golden Gate Bridge;Tower Bridge;Kapellbrücke||Brooklyn Bridge, Earl Horter, 1930
o|7d4a9091-bc42-4318-ae22-88573bf9c27c|Tower Bridge|Brooklyn Bridge;Golden Gate Bridge;Karlsbrücke||Tower Bridge, Evening, Joseph Pennell, 1905
o|5f1692b3-d8ed-4a65-a4f5-281387550c8d|Vierwaldstättersee|Bodensee;Gardasee;Chiemsee||Lake Lucerne, Albert Bierstadt, 1858
o|b152afd9-7ebf-4d9a-b020-ade9f7ca8dbc|Zwinger in Dresden|Schloss Sanssouci in Potsdam;Schloss Schönbrunn in Wien;Residenz in Würzburg||Zwinger Palace, Dresden, Samuel Prout
o|b99c3bb8-4094-4a8b-974a-2cdbf4fe9718|Schloss Versailles|Schloss Sanssouci;Schloss Schönbrunn;Buckingham Palace||Vue du Chateau et d'une Partie de la Ville deVersailles, Jean-Baptiste Rigaud
o|48c23d8e-5d0c-4df0-9693-d2dde4a75fa5|Notre-Dame in Paris|Kölner Dom;Stephansdom in Wien;Ulmer Münster||Notre-Dame de Paris, Célestin Nanteuil, 1832
o|67a40105-e674-472c-999b-06fed2986008|Pompeji|Troja;Karthago;Ephesos||The Forum at Pompeii, Achille-Etna Michallon, 1819
o|6bea4e79-1320-4c0a-96b1-d5aa2f149dfe|New York|Chicago;London;Berlin||New York, George Bellows, 1911
o|fb84b2b2-a66f-42dd-826f-e64c648a616a|Heidelberger Schloss|Wartburg;Burg Eltz;Schloss Neuschwanstein||The Exploded Tower, Heidelberg Castle, Adolphe Braun, c. 1865
o|87b960fb-4699-4e53-9964-f5ce5808f936|Capri|Mallorca;Helgoland;Santorin||Natural Arch at Capri, William Stanley Haseltine, 1871
o|3424542f-104e-4536-86db-3643b462dd76|Yosemite-Tal|Grand Canyon;Monument Valley;Zugspitze||The Yosemite Valley, Joseph Pennell, 1912
o|174d294f-d2bd-4319-aada-9f217f2541ed|Kairo|Marrakesch;Istanbul;Jerusalem||Pavement, Cairo, John Singer Sargent, 1891
t|ef603e4d-70d9-4f1f-b21b-aeb10b36a3ff|Weißkopfseeadler|Steinadler;Gänsegeier;Fischadler|v|White-headed Eagle, Robert Havell after John James Audubon, 1828
t|df128500-ab80-45e5-afb1-c71dbd4425bb|Virginia-Uhu|Schleiereule;Waldkauz;Steinkauz|v|Great Horned Owl, Robert Havell after John James Audubon, 1829
t|e4948642-4f30-4061-b650-2920b4a9f56a|Schneeeule|Schleiereule;Waldohreule;Gerfalke|v|Snowy Owl, Robert Havell after John James Audubon, 1831
t|648365d6-4ced-4fd6-9329-cad68e35d1e6|Schleiereule|Schneeeule;Steinkauz;Uhu|v|Barn Owl, Robert Havell after John James Audubon, 1833
t|bd772828-3571-450c-a79e-bb547c8ec9c1|Flamingo|Rosalöffler;Scharlachsichler;Kranich|v|American Flamingo, Robert Havell after John James Audubon, 1838
t|04e3391e-4391-4a3d-983c-26ca9151825f|Rosalöffler|Flamingo;Pelikan;Schuhschnabel|v|Roseate Spoonbill, Robert Havell after John James Audubon, 1836
t|acc12be1-140b-401a-80fa-6984c2b8c9ca|Scharlachsichler|Flamingo;Rosalöffler;Waldrapp|v|Scarlet Ibis, Robert Havell after John James Audubon, 1837
t|155d5806-5419-46b2-9d1e-b40972fc5b6f|Pelikan|Storch;Marabu;Kormoran|v|Brown Pelican, Robert Havell after John James Audubon, 1835
t|42259651-8f6e-4372-a6f4-b11b21f0522f|Papageitaucher|Tordalk;Pinguin;Eisvogel|v|Puffin, Robert Havell after John James Audubon, 1834
t|fec1527c-696f-4471-9dab-a2974b3cd533|Riesenalk|Königspinguin;Kaiserpinguin;Kormoran|v|Great Auk, Robert Havell after John James Audubon, 1836
t|89ce139a-b1de-4a7a-b5b3-78c5a752d869|Rabe|Dohle;Amsel;Star|v|Raven, Robert Havell after John James Audubon, 1831
t|e63dd5c0-3753-443e-9350-ef1a17e6c732|Elfenbeinspecht|Buntspecht;Wiedehopf;Tukan|v|Ivory-billed Woodpecker, Robert Havell after John James Audubon, 1829
t|66002070-22f1-40be-8d56-62bf4b859782|Kolibri|Zaunkönig;Nektarvogel;Eisvogel|v|Ruby-throated Humming Bird, Robert Havell after John James Audubon, 1828
t|3241b2db-e3a1-4945-8998-5bc17a1a1ee3|Rauchschwalbe|Mauersegler;Bachstelze;Mehlschwalbe|v|Barn Swallow, Robert Havell after John James Audubon, 1833
t|94903aad-bbae-48f8-aecc-b4be3e6dd085|Karolinasittich|Wellensittich;Nymphensittich;Halsbandsittich|v|Carolina Parrot, Robert Havell after John James Audubon, 1827
t|4a9d63b8-dc15-4a58-8d3f-e083000f5673|Wandertaube|Ringeltaube;Turteltaube;Türkentaube|v|Passenger Pigeon, Robert Havell after John James Audubon, 1829
t|e2fc41e1-f1ec-43ff-9226-f469b14b69b6|Truthahn|Auerhahn;Pfau;Fasan|v|Great American Cock, William Home Lizars after John James Audubon, 1827
t|7147358e-0cd0-456c-a293-4dc057c2eaa8|Blauhäher|Eichelhäher;Blaumeise;Eisvogel|v|Blue Jay, Robert Havell after John James Audubon, 1831
t|7c96011c-ed23-419c-a1ac-ba6308b6db0f|Stockente|Reiherente;Graugans;Haubentaucher|v|Mallard Duck, Robert Havell after John James Audubon, 1834
t|08d3137a-66a0-4be5-8d90-0b958366a291|Fischadler|Seeadler;Mäusebussard;Rotmilan|v|Fish Hawk, Robert Havell after John James Audubon, 1830
t|e65add32-5f2e-4401-b319-671b2fe6a0ad|Trompeterschwan|Schneegans;Silberreiher;Pelikan|v|Trumpeter Swan, Robert Havell after John James Audubon, 1837
t|4f8e6411-abf1-45e9-b032-d4fd425177ae|Kanadagans|Graugans;Nilgans;Weißwangengans|v|Canada Goose, Robert Havell after John James Audubon, 1834
t|c5343f99-dfae-4c04-a28a-547707d65541|Kanadareiher|Kranich;Weißstorch;Kormoran|v|Great blue Heron, Robert Havell after John James Audubon, 1834
t|72f50287-f75f-48a8-95c7-811e3840373a|Schmuckreiher|Weißstorch;Löffler;Schwan|v|Snowy Heron, or White Egret, Robert Havell after John James Audubon, 1835
t|4a6f868a-5023-40ce-b3c8-3edb6c5176f5|Elster|Dohle;Eichelhäher;Saatkrähe|v|American Magpie, Robert Havell after John James Audubon, 1837
t|c5e2838f-8274-4225-9f55-a6d338c38bcc|Gänsesäger|Haubentaucher;Stockente;Eiderente|v|Goosander, Robert Havell after John James Audubon, 1836
t|3f9072e2-ec8a-47ef-a961-98fccb2f5251|Eiderente|Stockente;Brandgans;Reiherente|v|Eider Duck, Robert Havell after John James Audubon, 1835
t|9093b15b-21cc-417e-a231-20f0a2b94ccf|Säbelschnäbler|Austernfischer;Kiebitz;Flussuferläufer|v|American Avocet, Robert Havell after John James Audubon, 1836
t|a67b2787-6340-4c0d-aaf7-1164ce61bd51|Brachvogel|Waldschnepfe;Kiebitz;Uferschnepfe|v|Long-billed Curlew, Robert Havell after John James Audubon, 1834
t|85fb5a0c-7bf5-4940-9809-47f2ddb981cb|Eistaucher|Haubentaucher;Kormoran;Blässhuhn|v|Great Northern Diver or Loon, Robert Havell after John James Audubon, 1836
t|a6eff729-08bf-4ed5-b0a4-cb004c8fef06|Seidenschwanz|Kernbeißer;Gimpel;Haubenmeise|v|Cedar Bird, Robert Havell after John James Audubon, 1828
t|67ddd52c-3eee-4d90-9479-e3747b726040|Eisvogel|Specht;Wiedehopf;Blauhäher|v|Belted Kingsfisher, Robert Havell after John James Audubon, 1830
t|67987be4-8942-45a1-b0ce-c379054a3b0e|Kondor|Steinadler;Bartgeier;Marabu|v|Californian Vulture, Robert Havell after John James Audubon, 1838
t|dc3a4a6f-bae1-40a4-8661-fa04068d485e|Fregattvogel|Albatros;Kormoran;Basstölpel|v|Frigate Pelican, Robert Havell after John James Audubon, 1835
t|c19ae301-cc72-41bb-8b51-3e99ed55617d|Basstölpel|Silbermöwe;Albatros;Seeschwalbe|v|Gannet, Robert Havell after John James Audubon, 1836
t|cf64b458-babe-4d0f-896c-9f6b6e9e36dc|Kreuzschnabel|Gimpel;Kernbeißer;Buchfink|v|American Crossbill, Robert Havell after John James Audubon, 1834
t|11bd3db2-9c23-414f-9b28-9e715cf624c3|Zaunkönig|Rotkehlchen;Haussperling;Kleiber|v|House Wren, Robert Havell after John James Audubon, 1830
t|738e63ea-d7b2-4286-8a21-7ce46bc36dc0|Schwarzfußiltis|Waschbär;Erdmännchen;Fischotter|s|Black-Footed Ferret, John Woodhouse Audubon, 1840/1846
t|25bc9965-9bb0-496f-a4e6-b89160382df3|Wiesel|Marder;Eichhörnchen;Hamster|s|Long-Tailed Weasel, Studio of John James Audubon, c. 1845
t|13371c7c-eec7-4f29-be22-c0e0f63b5ffa|Rotfuchs|Kojote;Wolf;Schakal|s|Long-Tailed Red Fox, John Woodhouse Audubon, 1848/1854
t|0c391ab1-550c-45e0-a9fd-00fe0cbc5eb5|Polarhase|Hermelin;Kaninchen;Chinchilla|s|Arctic Hare, John James Audubon, c. 1841
t|ee36e1f3-50ef-4428-9334-1d0a34f37dc8|Nerz|Biber;Bisamratte;Maulwurf|s|Mink, John T. Bowen, after John James Audubon, 1844
t|17b428ed-3cef-4eb5-b85a-2f65d92b0c0f|Hirsch|Elch;Gämse;Antilope|s|Black-Tailed Deer, John T. Bowen, after John James Audubon, 1845
d|f893cbba-69f7-4559-9314-a02b08a1494e|Bettwärmer (Wärmepfanne)|Pfanne für Pfannkuchen;Banjo;Handspiegel||Warming Pan, Gordon Sanborn, 1935/1942
d|cae7d73e-7d87-41c5-aec5-b9e46a758002|Nähvogel (Stoffklemme zum Nähen)|Flaschenöffner;Türklopfer;Nussknacker||Sewing Bird, Archie Thompson, c. 1937
d|10061a88-a8cd-4ff3-990a-ef9c8af31fd0|Apfelschäler|Garnwickler;Bleistiftspitzer;Mausefalle||Apple Parer, Regina Henderer, c. 1939
d|ab6222c6-0fd5-4282-86ef-56c51a7cf0bd|Kerzengießform|Orgelpfeifen;Weinregal;Besteckhalter||Candle Mold, William Schmidt, 1935/1942
d|2ee11b43-256e-4915-9902-2fd88d0a3e59|Fleischwolf für Wurst|Spieluhr;Kaffeemühle;Rechenmaschine||Sausage Grinder, J. Howard Iams, 1936
d|06f8b0c5-33ad-4163-9569-8d2a0c011f27|Schlittschuhe|Käsehobel;Schuhspanner;Brieföffner||Ice Skates, Harley Kempter, c. 1940
d|8097414e-8516-4e4c-85ab-178742180327|Zahnschlüssel zum Zähneziehen|Korkenzieher;Uhrenschlüssel;Haustürschlüssel||Tooth Key (or Tooth Extractor), Adele Brooks, 1935/1942
d|a8477654-ceda-40c3-9a78-80988316272f|Blasebalg|Banjo;Teppichklopfer;Tischtennisschläger||Bellows, Benjamin Resnick, 1935/1942
d|1e634ccd-b84e-4c21-b995-06f7aa6b6ba9|Butterfass|Bierkrug;Urne;Regentonne||Butter Churn, Giacinto Capelli, c. 1940
d|ab60349e-a41d-470e-8c5a-694e0746ff68|Windspiel mit Paddeln|Kegel;Wegweiser;Ruderpokal||Whirligig, Mina Lowry, c. 1941
d|a475f423-f41f-4c7b-8632-733ff39f8a29|Karussellpferd|Denkmal;Schaukelpferd;Schachfigur||Carousel Horse, Mina Lowry, 1935/1942
d|f0f1f913-e9bb-4d91-8c41-d156eab067f4|Fahrrad|Spinnrad;Einrad;Nähmaschine||Bicycle, Alfred Koehn, c. 1938
d|839e385b-2232-4708-a6e5-1df451bc24b3|Wetterfahne|Spielzeug;Hochzeitstorte;Ladenschild||Weather Vane: Model Fire Engine, Beverly Chichester, c. 1937
d|9a640bfd-e8dc-4acb-8aa0-8c0cc1b0425e|Spinnrad|Webstuhl;Fahrrad;Schleifstein||Spinning Wheel, George V. Vezolles, c. 1941
d|5ea57a2d-2310-4577-81e1-3b05d2a9e8d7|Fußwärmer für glühende Kohlen|Vogelkäfig;Laterne;Käsereibe||Foot Warmer, Carl Buergerniss, 1939
d|1afa3c02-3fd4-4a6d-b6aa-84d7b989a1c1|Stiefelknecht|Schlitten;Türklopfer;Angelhaken||Brass Bootjack, Henry Rasmusen, c. 1938
d|e99be7f5-d856-44dd-b73c-10f03c8033e0|Nussknacker|Türklinke;Zuckerzange;Wetterfahne||Nutcracker, Frank McEntee, c. 1937
d|80193cb8-f907-450e-b67c-6d43650ec9ba|Waffeleisen|Brandeisen;Siegel;Fliesenform||Waffle Iron, Therkel Anderson, c. 1938
d|b75b4b9d-1ff8-4d88-b5c5-851c52a84c28|Kuhglocke|Bügeleisen;Gießkanne;Hufeisen||Cow Bell, Georgina King, c. 1940
d|31a97411-d919-4baa-8405-26fc6b9e3cda|Spielzeuglokomotive|Dampfkochtopf;Kaffeemaschine;Spardose||Toy Locomotive, Charles Henning, c. 1940
d|07264a89-b4c1-401b-887b-de34373c924a|Spardose|Türstopper;Pokal;Schachfigur||Toy Bank: Tabby Cat, George File, c. 1937
d|4069e339-e6a4-47f4-b4d3-bae42d1c87e8|Ladenzeichen eines Friseurs|Schachfigur;Kerze;Grenzpfahl||Barber Pole, Vera Van Voris, c. 1939
d|dbb7be8a-bafc-4d55-aa1e-f640958418f8|Ladenschild eines Optikers|Faschingsmaske;Fahrrad;Opernglas||Shop Sign Spectacles, John H. Tercuzzi, 1935/1942
d|8f91a5b8-3060-4556-8629-68bc929f8010|Krauthobel|Paddel;Waschbrett;Brotzeitbrett||Pa. German Cabbage Cutter, Nicholas Amantea, c. 1941
d|cdd1c36d-ce48-4b88-a3bc-b839b768b412|Toaströster fürs offene Feuer|Harke;Brandeisen;Teppichklopfer||Toast Rack, Francis Law Durand, c. 1939
d|3fa05da8-4088-4015-8084-492bd8dd5727|Nudelholz|Baseballschläger;Kerzenständer;Hantel||Rolling Pin, Amelia Tuccio, c. 1941
d|24ec56a7-d608-463f-baa0-6eee3192a3df|Arche Noah als Spielzeug|Puppenhaus;Vogelhaus;Weihnachtskrippe||Noah's Ark with Animals, Mina Lowry, c. 1936
d|54868c8f-f201-48dc-834f-65e8f72fa595|Marionette|Vogelscheuche;Schaufensterpuppe;Nussknacker||Puppet, George File, 1935/1942
d|eb0c075a-8c2e-4ca1-a80e-ba78463d91e9|Waage|Kronleuchter;Mobile;Kerzenständer||Scales, Peter Connin, 1935/1942
d|7da9b3d3-1a1a-4860-8f7e-0fd74c129460|Zuckerzange|Schere;Pinzette;Nussknacker||Silver Sugar Tongs, Grace Halpin, c. 1937
d|2fee430e-2afd-4c39-b71b-4894ccf302a0|Kerzenlöscher (Dochtschere)|Nagelschere;Zirkel;Zahnarztzange||Silver Candle Snuffer, Michael Fenga, c. 1936
d|08a03b95-a977-45a3-83ad-0c38f05754fb|Mörser und Stößel|Eierbecher;Blumentopf;Glocke||Mortar and Pestle Sign, Sydney Roberts, c. 1939
d|cf2fd2a5-864e-4280-9e01-c9b580c52060|Galionsfigur eines Schiffs|Gartenzwerg;Schachfigur;Kirchenstatue||Figurehead: Hercules, Mina Lowry, c. 1940
d|e32884f1-afed-4d9d-9e77-8ab6978afaf0|Fischspeer|Heugabel;Fahnenspitze;Kompassnadel||Fish Spear, George B. Wally, 1935/1942
g|3612e738-ac27-4600-804c-db9cbbf16c30|Daniel in der Löwengrube|Samson und der Löwe;Androklus und der Löwe;Noah auf der Arche||Daniel in the Lions' Den, Sir Peter Paul Rubens, c. 1614/1616
g|b9047a35-7e24-45bc-bd99-ea19137bc724|Laokoon und seine Söhne|Adam und Eva;Herkules und die Hydra;Medusa und Perseus||Laocoön, El Greco, c. 1610/1614
g|f6dc7861-6bc3-4712-a814-43804f3ecca0|David besiegt Goliath|Kain und Abel;Romulus und Remus;Wilhelm Tell||David with the Head of Goliath, Andrea del Castagno, c. 1450/1455
g|a6a8ceef-d4ab-4318-a6d1-9d369737156e|Der heilige Georg tötet den Drachen|Siegfried und Fafnir;Der heilige Martin teilt den Mantel;Don Quijote und die Windmühle||Saint George and the Dragon, Raphael, c. 1506
g|db862e1d-b007-4411-98bc-7460e9ea8dee|Der heilige Martin teilt den Mantel|Der heilige Georg und der Drache;Der barmherzige Samariter;Der verlorene Sohn||Saint Martin and the Beggar, El Greco, 1597/1599
g|19fdd027-46d8-46d2-8806-d8de9ea9d557|Vertreibung aus dem Paradies|Turmbau zu Babel;Sintflut;Auszug aus Ägypten||The Expulsion of Adam and Eve from Paradise, Benjamin West, 1791
g|14bd56b4-0967-4c9c-9869-4c7e0fe4d823|Sturz des Phaeton mit dem Sonnenwagen|Sturz des Ikarus;Raub der Europa;Untergang Trojas||The Fall of Phaeton, Sir Peter Paul Rubens, c. 1604/1605, probably reworked c. 1606/1608
g|018328c5-9864-47a7-9a06-0b73542d9fdc|Das letzte Abendmahl|Die Hochzeit zu Kana;Die Tafelrunde von König Artus;Die Bergpredigt||The Last Supper, William Blake, 1799
g|b38ce693-ba56-4953-9c2c-d8139fe4b059|Ein Haiangriff|Jona und der Wal;Untergang der Titanic;Moby Dick||Watson and the Shark, John Singleton Copley, 1778
g|f6e10702-e32f-4517-9147-ee0df032d0f0|Ein Kartenhaus bauen|Wahrsagen;Pokern;Falschspielen||The House of Cards, Jean Siméon Chardin, probably 1737
g|4e9f8ae3-d333-487c-8120-adeb9d4c84e9|Seifenblasen machen|Glas blasen;Medizin nehmen;Pfeife rauchen||Soap Bubbles, Jean Siméon Chardin, probably 1733/1734
g|3cc32a62-fdac-43f2-a33b-f26ea78093b6|Schlittschuhlaufen|Jahrmarkt;Wallfahrt;Heuernte||Winter in Holland: Skating Scene, Aert van der Neer, 1645`.split("\n").map(function(l){var p=l.split("|");return{c:p[0],u:p[1],a:p[2],w:p[3]?p[3].split(";"):[],k:p[4],i:p[5]}});
