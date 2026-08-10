(function () {
  'use strict';

  /* ============================================================
     DATA
     ============================================================ */

  const CATEGORIES = [
    {
      id: 'zvirata', name: 'Zvířata', icon: '🦁',
      words: ['Slon', 'Žirafa', 'Tučňák', 'Klokan', 'Panda', 'Lev', 'Tygr', 'Medvěd', 'Velbloud', 'Delfín', 'Želva', 'Papoušek', 'Sova', 'Ježek', 'Mýval', 'Surikata', 'Plameňák', 'Nosorožec', 'Hroch', 'Chobotnice', 'Koala', 'Krokodýl', 'Rys', 'Mrož', 'Vydra', 'Sob', 'Lemur', 'Tapír', 'Kůň', 'Žížala', 'Kráva', 'Prase', 'Ovce', 'Koza', 'Slepice', 'Kachna', 'Husa', 'Králík', 'Pes', 'Kočka', 'Myš', 'Potkan', 'Veverka', 'Liška', 'Vlk', 'Zajíc', 'Jelen', 'Srna', 'Daněk', 'Los', 'Bizon', 'Zebra', 'Antilopa', 'Gazela', 'Gepard', 'Leopard', 'Jaguár', 'Puma', 'Hyena', 'Jezevec', 'Kuna', 'Skunk', 'Vačice', 'Vombat', 'Emu', 'Pštros', 'Orel', 'Jestřáb', 'Sokol', 'Poštolka', 'Vrána', 'Havran', 'Sojka', 'Straka', 'Sýkora', 'Vrabec', 'Hrdlička', 'Holub', 'Labuť', 'Čáp', 'Volavka', 'Racek', 'Albatros', 'Pelikán', 'Tuleň', 'Lachtán', 'Velryba', 'Kosatka', 'Vorvaň', 'Žralok', 'Rejnok', 'Piraňa', 'Štika', 'Sumec', 'Kapr', 'Pstruh', 'Losos', 'Úhoř', 'Hvězdice', 'Medúza', 'Krab', 'Humr', 'Kreveta', 'Sépie', 'Oliheň', 'Šnek', 'Škeble', 'Mlok', 'Čolek', 'Skokan', 'Ropucha', 'Ještěrka', 'Leguán', 'Chameleon', 'Gekon', 'Hroznýš', 'Krajta', 'Kobra', 'Zmije', 'Užovka', 'Anakonda', 'Aligátor', 'Kajman', 'Moucha', 'Včela', 'Čmelák', 'Sršeň', 'Vosa', 'Mravenec', 'Komár', 'Kudlanka', 'Cvrček', 'Kobylka', 'Saranče', 'Můra', 'Babočka', 'Pavouk', 'Štír', 'Hlemýžď', 'Slimák', 'Stonožka', 'Mnohonožka', 'Sasanka', 'Ježovka', 'Činčila', 'Fretka', 'Plch', 'Křeček', 'Morče', 'Pískomil'],
      hard: ['Dikobraz', 'Okapi', 'Varan', 'Zubr', 'Ptakopysk', 'Krakatice', 'Axolotl', 'Pásovec', 'Mamba', 'Ledňáček', 'Šakal', 'Mangusta', 'Nosál', 'Kaloň', 'Netopýr', 'Vrápenec', 'Kakadu', 'Nandu', 'Ara', 'Tukan', 'Zoborožec', 'Kolibřík', 'Rajka', 'Mamut', 'Tyranosaurus', 'Triceratops', 'Velociraptor', 'Stegosaurus', 'Diplodokus', 'Pterodaktyl', 'Zlatohlávek', 'Roháč', 'Vážka', 'Tarantule', 'Skolopendra', 'Pijavice', 'Manta', 'Narval', 'Kapustňák', 'Dugong', 'Rypouš', 'Křepelka', 'Bažant', 'Perlička', 'Krůta', 'Jeřáb', 'Drozd', 'Kos', 'Rehek', 'Červenka', 'Slavík', 'Konipas', 'Brhlík', 'Zedníček', 'Hýl', 'Dlask', 'Zvonek', 'Čížek', 'Stehlík', 'Mucholapka', 'Pěnice', 'Budníček', 'Střízlík', 'Skřivan', 'Výr', 'Sýček', 'Puštík', 'Kulišek', 'Kalous', 'Kormorán', 'Kvakoš', 'Ibis', 'Lory', 'Kuskus', 'Dingo', 'Fenek', 'Karakal', 'Serval', 'Ocelot', 'Ženetka', 'Cibetka', 'Kojot', 'Psík mývalovitý', 'Medojed', 'Vydra mořská', 'Lachtan', 'Tulení', 'Sviňucha', 'Delfínovec', 'Běluga', 'Keporkak', 'Plejtvák', 'Kladivoun', 'Žralok bílý', 'Žralok tygří', 'Mečoun', 'Marlin', 'Tuňák', 'Sardinka', 'Sleď', 'Treska', 'Makrela', 'Šprot', 'Okoun', 'Cejn', 'Plotice', 'Perlín', 'Bolen', 'Tloušť', 'Jelec', 'Hrouzek', 'Mřenka', 'Karas', 'Lín', 'Amur', 'Síh', 'Lipan', 'Parma', 'Mník', 'Vranka', 'Hlaváč', 'Koljuška', 'Sekavec', 'Lampicha', 'Halibut', 'Platýs', 'Mořan', 'Pražma', 'Kanic', 'Grouper', 'Skalára', 'Neonka', 'Tetra', 'Mečovka', 'Gupka', 'Bojovnice', 'Čichavec', 'Krunýřovec', 'Pancéřník', 'Rázbora', 'Danio', 'Kardinálka', 'Tlamovec', 'Paví očko'],
    },
    {
      id: 'filmy', name: 'Filmy', icon: '🎬',
      words: ['Titanic', 'Avatar', 'Harry Potter', 'Hvězdné války', 'Pán prstenů', 'Terminátor', 'Forrest Gump', 'Matrix', 'Jurský park', 'Indiana Jones', 'Gladiátor', 'E.T.', 'Pulp Fiction', 'Léon', 'Rychle a zběsile', 'Šestý smysl', 'Casino Royale', 'Kmotr', 'Batman', 'Vetřelec', 'Shrek', 'Frozen', 'Lví král', 'Toy Story', 'Moana', 'Kráska a zvíře', 'Popelka', 'Sněhurka', 'Aladin', 'Kuzma', 'Jumanji', 'Godzilla', 'King Kong', 'Superman', 'Spiderman', 'Iron Man', 'Thor', 'Avengers', 'Deadpool', 'Joker', 'Bourne', 'Mission Impossible', 'James Bond', 'Kill Bill', 'Reservoir Dogs', 'Sedm', 'Kluci v akci', 'Pelíšky', 'Samotáři', 'Tmavomodrý svět', 'Kolja', 'Obsluhoval jsem anglického krále', 'Postřižiny', 'Vesničko má středisková', 'Marečku, podejte mi pero!', 'Slunce, seno, jahody', 'Básníci', 'Návštěvníci', 'Arabela', 'Tři oříšky pro Popelku', 'S tebou mě baví svět', 'Discopříběh', 'Vratné lahve', 'Vyšehrad', 'Policajt ze školky', 'Návrat do budoucnosti', 'Vetřelec 2', 'Predátor', 'Vlastní zbraně', 'Smrtonosná zbraň', 'Policajt v Beverly Hills', 'Rambo', 'Rocky', 'Skála', 'Šílený Max', 'Duna', 'Blade Runner', 'V jako Vendeta', 'Inception', 'Tenet', 'Oppenheimer', 'Barbie', 'Greta Gerwig', 'Duna 2', 'Top Gun', 'Armageddon', 'Den nezávislosti', 'Kong', 'Jurassic World', 'Pacific Rim', 'Transformers', 'Můj soused Totoro', 'Cesta do fantazie', 'Spirited Away', 'Totoro', 'Princezna Mononoke', 'Chihiro', 'Your Name', 'Já, legenda', 'I Am Legend', 'Deník', 'Notebook', 'Psí srdce', 'Amélie', 'Vita', 'Život je krásný', 'Hledá se Nemo', 'Ratatouille', 'Vzhůru do oblak', 'Inside Out', 'Coco', 'Vykoupení z věznice Shawshank', 'Zelená míle', 'Klub rváčů', 'Sedm statečných', 'Tenkrát na Západě', 'Dobrý, zlý a ošklivý', 'Gran Torino', 'Miláček', 'Užvaněná', 'Zvířata', 'Šmoulové', 'Garfield', 'Scooby-Doo', 'Noc v muzeu', 'Mumie', 'Piráti z Karibiku', 'Pán času', 'Ztraceni', 'Troja', '300', 'Gladiátor II', 'Kmotr II', 'Kmotr III', 'Pán prstenů: Společenstvo', 'Hobit', 'Narnie', 'Zlatý kompas', 'Most do země Terabithia', 'Percy Jackson', 'Stařec a moře'],
      hard: ['Nebezpečná rychlost', 'Útěk z Alcatrazu', 'Přelet nad kukaččím hnízdem', 'Černý jestřáb sestřelen', 'Apollo 13', 'První muž', 'Mars', 'Marťan', 'Mezihvězdná', 'Gravitace', 'Nebeské příběhy', 'Ztracený svět', 'Kong: Ostrov lebek', 'Divočina', '127 hodin', 'Sociální síť', 'Zakladatelé', 'Steve Jobs', 'Imitation Game', 'Kód Enigmy', 'Teorie všeho', 'Bohemian Rhapsody', 'Rocketman', 'Walk the Line', 'Ray', 'Amadeus', 'Frida', 'Milk', 'Dallas Buyers Club', 'Manchester u moře', 'Moonlight', 'Černá labuť', 'Králova řeč', 'Občan Kane', 'Casablanca', 'Zmizelá', 'Dívka ve vlaku', 'Gone Girl', 'Dívka s tetováním', 'Drak přichází', 'Enter the Dragon', 'Kleopatra', 'Ben Hur', 'Spartakus', 'Quo Vadis', 'Šílenství krále Jiřího', 'Alžběta', 'Koruna', 'Královna', 'Železná lady', 'Lincoln', 'Boj o Hlohoves', 'Patton', 'Nejdelší den', 'Tora! Tora! Tora!', 'Most přes řeku Kwai', 'Díra v hlavě', 'Miláček', 'Taxikář', 'Raging Bull', 'Zuřící býk', 'Mafiáni', 'Goodfellas', 'Casino', 'Irčan', 'Někdo to rád horké', 'Slavní muži', 'Sedm let v Tibetu', 'Poslední císař', 'Gándhí', 'Modrý pták', 'La La Land', 'Whiplash', 'Birdman', 'Šílený Max: Zběsilá cesta', 'Duna', 'Kmotr', 'Apokalypsa', 'Pláž', 'Místo u moře', 'S láskou Vincent', 'Kubo', 'Kubo a kouzelný meč', 'Vaiana', 'Moana', 'Coco', 'Život brouka', 'Doba ledová', 'Madagaskar', 'Kung Fu Panda', 'Jak vycvičit draka', 'Mrtvá nevěsta', 'Ukradené Vánoce', 'Noční můra před Vánoci', 'Coraline', 'Paranorman', 'Legenda o sovích strážcích', 'Hledá se Dory', 'WALL-E', 'Ratatouille', 'Luca', 'Encanto', 'Raya', 'Zpívající', 'Sing', 'Kočky', 'Cats', 'Džungle', 'Kniha džunglí', 'Tarzan', 'Pocahontas', 'Mulan', 'Herkules', 'Malá mořská víla', 'Ariel', 'Rapunzel', 'Ledové království', 'Frozen 2', 'Vyškrtnutí', 'Duše', 'Soul', 'Vzhůru do oblak', 'Brave', 'Statečné srdce', 'Odvážná', 'Rebelka', 'Většinou klidný život', 'Až na dno', 'Don Jon', 'Králíček', 'John Wick', 'Equalizer', 'Neskutečná dobrodružství', 'Divoký holky', 'Hluboké hrdlo', 'Šéf', 'Boss', 'The Departed', 'Skrytá identita', 'Hra', 'The Game', 'Dokonalý trik', 'Prestige', 'Iluzionista', 'Vejdi', 'Do temnoty', 'Mrtvá zóna', 'Cujo', 'To', 'Carrie'],
    },
    {
      id: 'serialy', name: 'Seriály', icon: '📺',
      words: ['Přátelé', 'Simpsonovi', 'Hra o trůny', 'Stranger Things', 'Kancelář', 'Jak jsem poznal vaši matku', 'Teorie velkého třesku', 'Dr. House', 'Squid Game', 'Bridgertonovi', 'Dva a půl chlapa', 'Comeback', 'Ulice', 'Ordinace v růžové zahradě', 'Četnické humoresky', 'Kriminálka Anděl', 'Policie Modrava', 'Specialisté', 'StarDance', 'MasterChef', 'Peče celá země', 'Inkognito', 'Česko Slovensko má talent', 'Kobra 11', 'MASH', 'Huntíkovi', 'Chalupáři', 'Doktoři', 'Sestra', 'Kuchaři', 'Terapie', 'Pustina', 'Kauzy', 'Labyrint', 'Kukačky', 'Einstein', 'Vodník', 'Ochránce', 'Cesty domů', 'Hvězdná brána', 'Vikingové', 'Ztraceni', 'Domek z karet', 'Breaking Bad', 'Narcos', 'Mindhunter', 'Sherlock', 'Cizinka', 'The Crown', 'Black Mirror', 'Strážci', 'Lucifer', 'The Mandalorian', 'WandaVision', 'Loki', 'Wednesday', 'Yellowstone', 'Emily in Paris', 'Modern Family', 'Monk', 'Psych', 'Castle', 'Zákon a pořádek', 'Námořní vyšetřovací služba', '24 hodin', 'The Witcher', 'Doctor Who', 'Akta X', 'Bates Motel', 'Hannibal', 'Americká horrorová show', 'Služka', 'SpongeBob', 'Máša a medvěd', 'Peppa Pig', 'Tom a Jerry', 'Pat a Mat', 'Mach a Šebestová', 'Křemílek a Vochomůrka', 'Pan Tau', 'Arabela', 'Návštěvníci', 'Lucie, postrach ulice', 'Futurama', 'Rick and Morty', 'BoJack Horseman', 'Seinfeld', 'The Good Place', 'Fleabag', 'Killing Eve', 'Succession', 'Better Call Saul', 'Ozark', 'Mad Men', 'Six Feet Under', 'The Sopranos', 'Mentalista', 'Columbo', 'Midsomerské vraždy', 'Smysl pro tumor', 'Chirurgové', 'Pohotovost', 'Dobrý doktor', 'Anatomie lži', 'Perry Mason', 'Bojovnice', 'Sabrina', 'Riverdale', 'Flash', 'Arrow', 'Supergirl', 'Stargirl', 'The Sandman', 'Good Omens', 'Preacher', 'Buffy', 'Angel', 'Kouzelníci', 'Bojovník', 'The Walking Dead', 'Fear the Walking Dead', 'Sex Education', 'Misfits', 'Skins', 'The IT Crowd', 'Black Books', 'Monty Python', 'Veep', 'Parks and Recreation', '30 Rock', 'Brooklyn Nine-Nine', 'New Girl', 'Community', 'The Big Bang Theory', 'Malcolm in the Middle', 'Kim Possible', 'Phineas and Ferb', 'Avatar: Legenda o Aangovi', 'Korova', 'Transformers', 'DuckTales', 'Kačeří příběhy', 'Gummi medvídci', 'Šmoulové', 'Scooby-Doo', 'Rychlá rota', 'Čarodějky', 'Hrdinové', 'Boj o život', 'Lost'],
      hard: ['The Wire', 'Připojte se', 'Six Feet Under', 'Deadwood', 'Boardwalk Empire', 'True Detective', 'Fargo', 'The Leftovers', 'Chernobyl', 'Band of Brothers', 'The Knick', 'Dark', '12 opic', 'Person of Interest', 'Fringe', 'Twin Peaks', 'Mr. Robot', 'Westworld', 'Severance', 'Devs', 'Raised by Wolves', 'Foundation', 'Kroniky', 'Expanze', 'The Expanse', 'Firefly', 'Babylon 5', 'Stargate Universe', 'Knight Rider', 'MacGyver', 'A-Team', 'Autíčko', 'Walker, Texas Ranger', 'Renegade', 'Baywatch', 'Pobřežní hlídka', 'Melrose Place', 'Beverly Hills 90210', 'Dawsonův svět', 'Gilmore Girls', 'One Tree Hill', 'O.C.', 'Gossip Girl', 'Vampire Diaries', 'Upíří deníky', 'True Blood', 'Hemlock Grove', 'Teen Wolf', 'The Originals', 'Legacies', 'Shadowhunters', 'Lucifer', 'Supernatural', 'Lovci duchů', 'Charmed', 'Buffy', 'Bojovnice', 'Wynonna Earp', 'Outlander', 'Polda', 'Bodyguard', 'Line of Duty', 'Happy Valley', 'Broadchurch', 'Shetland', 'Vraždy v Midsomeru', 'Endeavour', 'Foyleova válka', 'Poirot', 'Miss Marple', 'Father Brown', 'Grantchester', 'Sanditon', 'Bridgerton', 'Persuasion', 'Sever a Jih', 'Pýcha a předsudek', 'Anna Karenina', 'Válka a mír', 'Královna Alžběta', 'Viktorie', 'Pevnost Boyard', 'Riskuj', 'Chcete být milionářem', 'Hláška týdne', 'Show Jana Krause', 'Na plovárně', 'Všechnopárty', 'Uvolněte se, prosím', 'Inkognito', 'Nikdo není dokonalý', 'Studio Kamarád', 'Kouzelná školka', 'Čtení do ouška', 'Pojďte pane, budeme si hrát', 'Večerníček', 'Studio Dva', 'Reportéři ČT', '168 hodin', 'Černé ovce', 'Milionáři', 'Prostřeno', 'Výměna manželek', 'Jste to, co jíte', 'Moje recepty', 'Na nože', 'MasterChef Česko', 'Peče celá země', 'Bake Off', 'StarDance', 'Tvoje tvář má známý hlas', 'Zázraky přírody', 'Planeta Země', 'Modrá planeta', 'Naše klasika', 'Četníci z Luhačovic', 'Doktor Martin', 'Léto s Holdenem', 'Život a doba soudce A.K.', 'Bazén', 'Ordinační hodiny', 'Za oponou', 'Pětičlenná parta', 'Škola v přírodě', 'Ošklivka Katka', 'Zkoušky z dospělosti'],
    },
    {
      id: 'celebrity', name: 'Celebrity', icon: '⭐',
      words: ['Tom Hanks', 'Beyoncé', 'Leonardo DiCaprio', 'Michael Jackson', 'Madonna', 'Will Smith', 'Adele', 'Chuck Norris', 'Arnold Schwarzenegger', 'Lady Gaga', 'Elon Musk', 'Zdeněk Svěrák', 'Jaromír Jágr', 'Lucie Bílá', 'Karel Gott', 'Brad Pitt', 'Cristiano Ronaldo', 'Dwayne Johnson', 'Angelina Jolie', 'Mickey Mouse', 'Donald Trump', 'Barack Obama', 'Messi', 'Neymar', 'Usain Bolt', 'Michael Phelps', 'Roger Federer', 'Rafael Nadal', 'Serena Williams', 'Tiger Woods', 'Michael Jordan', 'LeBron James', 'Kobe Bryant', 'Mike Tyson', 'Tom Cruise', 'Jack Nicholson', 'Robert De Niro', 'Al Pacino', 'Johnny Depp', 'Keanu Reeves', 'Morgan Freeman', 'Denzel Washington', 'Anthony Hopkins', 'Harrison Ford', 'Meryl Streep', 'Nicole Kidman', 'Julia Roberts', 'Sandra Bullock', 'Jennifer Aniston', 'Scarlett Johansson', 'Emma Watson', 'Emma Stone', 'Margot Robbie', 'Helen Mirren', 'Colin Firth', 'Hugh Grant', 'Liam Neeson', 'Pierce Brosnan', 'Daniel Craig', 'Sean Connery', 'George Clooney', 'Matt Damon', 'Ben Affleck', 'Jim Carrey', 'Adam Sandler', 'Eddie Murphy', 'Robin Williams', 'Samuel L. Jackson', 'Bruce Willis', 'Sylvester Stallone', 'Jason Statham', 'Vin Diesel', 'Tom Hardy', 'Christian Bale', 'Heath Ledger', 'Joaquin Phoenix', 'Ryan Reynolds', 'Ryan Gosling', 'Chris Pratt', 'Chris Evans', 'Chris Hemsworth', 'Robert Downey Jr.', 'Mark Ruffalo', 'Benedict Cumberbatch', 'Tom Holland', 'Zendaya', 'Timothée Chalamet', 'Natalie Portman', 'Charlize Theron', 'Jennifer Lawrence', 'Kate Winslet', 'Halle Berry', 'Oprah Winfrey', 'Jimmy Fallon', 'Simon Cowell', 'Gordon Ramsay', 'Jamie Oliver', 'David Attenborough', 'Steve Irwin', 'Bear Grylls', 'Petra Vlhová', 'Ester Ledecká', 'Martina Sáblíková', 'Věra Čáslavská', 'Emil Zátopek', 'Petr Čech', 'Pavel Nedvěd', 'Zdeno Chára', 'Dominik Hašek', 'Karolína Plíšková', 'Petra Kvitová', 'Miloš Zeman', 'Václav Klaus', 'Tomáš Garrigue Masaryk', 'Václav Havel', 'Franz Kafka', 'Milan Kundera', 'Karel Čapek', 'Božena Němcová', 'Jaroslav Hašek', 'Jiří Menzel', 'Jan Svěrák', 'Oldřich Kaiser', 'Jiří Lábus', 'Vladimír Menšík', 'Vlasta Burian', 'Jan Werich', 'Jiří Voskovec', 'Jiří Suchý', 'Karel Kryl', 'Jaromír Nohavica', 'Pavel Bobek', 'Václav Neckář', 'Michal David', 'Helena Vondráčková', 'Marta Kubišová', 'Hana Zagorová', 'Eva Pilarová', 'Miloš Forman', 'Ivan Trojan', 'Jiří Macháček', 'Jana Plodková', 'Anna Geislerová', 'Tatiana Vilhelmová', 'Bolek Polívka', 'Marek Eben', 'Leoš Mareš', 'Halina Pawlowská', 'Michal Horáček', 'Karel Šíp'],
      hard: ['Karel Svoboda', 'Winston Churchill', 'Marie Curie', 'Napoleon Bonaparte', 'Albert Einstein', 'Neil Armstrong', 'Stephen Hawking', 'Nikola Tesla', 'Thomas Edison', 'Bill Gates', 'Steve Jobs', 'Mark Zuckerberg', 'Jeff Bezos', 'Walt Disney', 'Henry Ford', 'John F. Kennedy', 'Ronald Reagan', 'Abraham Lincoln', 'Benjamin Franklin', 'Martin Luther King', 'Nelson Mandela', 'Mahátma Gándhí', 'Kryštof Kolumbus', 'Ferdinand Magellan', 'James Cook', 'Jane Austen', 'William Shakespeare', 'Charles Dickens', 'Oscar Wilde', 'Victor Hugo', 'Jules Verne', 'Leo Tolstoj', 'Fjodor Dostojevskij', 'Ernest Hemingway', 'Mark Twain', 'Edgar Allan Poe', 'George Orwell', 'Aldous Huxley', 'James Joyce', 'Julius Caesar', 'Marcus Aurelius', 'Alexander Veliký', 'Jan Hus', 'Jiří z Poděbrad', 'Albrecht z Valdštejna', 'Marie Terezie', 'František Josef I.', 'Karel IV.', 'Přemysl Otakar II.', 'svatý Václav', 'Cyril a Metoděj', 'Salvador Dalí', 'Pablo Picasso', 'Claude Monet', 'Vincent van Gogh', 'Leonardo da Vinci', 'Michelangelo', 'Andy Warhol', 'Gustav Klimt', 'Egon Schiele', 'Alfons Mucha', 'Josef Lada', 'Josef Čapek', 'František Kupka', 'Zdeněk Miler', 'Jiří Trnka', 'Antonín Dvořák', 'Bedřich Smetana', 'Leoš Janáček', 'Bohuslav Martinů', 'Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Johann Sebastian Bach', 'Antonio Vivaldi', 'Frédéric Chopin', 'Franz Liszt', 'Petr Iljič Čajkovskij', 'Frank Sinatra', 'Elvis Presley', 'John Lennon', 'Paul McCartney', 'Bob Dylan', 'Bruce Springsteen', 'Prince', 'David Bowie', 'Freddie Mercury', 'Jimi Hendrix', 'Janis Joplin', 'Mick Jagger', 'Eric Clapton', 'Jimmy Page', 'Robert Plant', 'Ozzy Osbourne', 'Elton John', 'Billy Joel', 'Bob Marley', 'Johnny Cash', 'Dolly Parton', 'Taylor Swift', 'Billie Eilish', 'Ariana Grande', 'Selena Gomez', 'Justin Bieber', 'Ed Sheeran', 'Dua Lipa', 'Rihanna', 'Katy Perry', 'Bruno Mars', 'The Weeknd', 'Drake', 'Eminem', 'Jay-Z', 'Kanye West', 'Snoop Dogg', 'Tupac', '50 Cent', 'Nicki Minaj', 'Post Malone', 'Travis Scott', 'Calvin Harris', 'David Guetta', 'Avicii', 'Martin Garrix', 'Skrillex', 'Alan Walker', 'Aretha Franklin', 'Whitney Houston', 'Mariah Carey', 'Celine Dion', 'Shakira', 'Gloria Estefan', 'Madonna', 'Tina Turner', 'Cher', 'Bette Midler', 'Liza Minnelli', 'Barbra Streisand', 'Diana Ross', 'Grace Jones', 'Annie Lennox', 'Sinéad O\'Connor', 'Nina Simone', 'Ella Fitzgerald', 'Billie Holiday', 'Ray Charles', 'Stevie Wonder', 'James Brown', 'Little Richard', 'Chuck Berry', 'Fats Domino'],
    },
    {
      id: 'hity90', name: 'Hity 90. let', icon: '📼',
      words: ['Macarena', 'Barbie Girl', 'Gangsta\'s Paradise', 'Smells Like Teen Spirit', 'Wannabe', 'Cotton Eye Joe', 'Ice Ice Baby', 'Everybody', 'Rhythm Is a Dancer', 'Zombie', 'Mmmbop', 'It\'s My Life', 'No Diggity', 'Viva Forever', 'Waterfalls', 'Narcotic', 'Blue', 'Believe', 'Baby One More Time', 'Oops!... I Did It Again', 'Livin\' la Vida Loca', 'Genie in a Bottle', 'Who Let the Dogs Out', 'Vogue', 'Like a Prayer', 'Losing My Religion', 'Everybody Hurts', 'Creep', 'Under the Bridge', 'Californication', 'Black Hole Sun', 'Wonderwall', 'Don\'t Look Back in Anger', 'Champagne Supernova', 'Enter Sandman', 'Nothing Else Matters', 'One', 'November Rain', 'Knockin\' on Heaven\'s Door', 'Sweet Child O\' Mine', 'Black or White', 'Earth Song', 'Scream', 'Unchained Melody', 'I Will Always Love You', 'Nothing Compares 2 U', 'Killing Me Softly', 'I Believe I Can Fly', 'I\'ll Be Missing You', 'Hooked on a Feeling', 'U Can\'t Touch This', 'Jump Around', 'Tubthumping', 'Smooth Criminal', 'Bad', 'Billie Jean', 'Thriller', 'Beat It', 'Man in the Mirror', 'The Power of Love', 'The Show Must Go On', 'Bohemian Rhapsody', 'We Are the Champions', 'I Want It That Way', 'Bye Bye Bye', 'It\'s Gonna Be Me', 'All Star', 'What Is Love', 'Be My Lover', 'Saturday Night', 'Insomnia', 'Sandstorm', 'Blue (Da Ba Dee)', 'La Copa de la Vida', 'Waka Waka', 'Wavin\' Flag', 'Hips Don\'t Lie', 'Whenever, Wherever', 'A Dios le Pido', 'Mambo No. 5', 'Aserejé', 'Bailando', 'Gasolina', 'Danza Kuduro', 'Alé', 'No Woman, No Cry', 'Redemption Song', 'Buffalo Soldier', 'My Lovin\'', 'Return of the Mack', 'Freak Me', 'Sweat', 'Another Night', 'Scatman', 'Scatman John', 'The Sign', 'All That She Wants', 'Mr. Vain', 'What\'s Up', 'All Together Now', 'Carnaval de Paris', 'Boom, Boom, Boom', 'Shalala Lala', 'Doo-Be-Doo-Be', 'Lovefool', 'The Boy Is Mine', 'No Scrubs', 'Say My Name', 'Survivor', 'Bootylicious', 'Independent Women', 'Genie', 'Lucky', 'Oops', 'I\'m a Slave 4 U', 'Cry Me a River', 'Toxic', 'Dirrty', 'Beautiful', 'Fighter', 'Stole', 'Complex', 'Complicated', 'Sk8er Boi', 'I\'m with You', 'Losing Grip', 'My Happy Ending', 'Nobody\'s Home', 'Girlfriend', 'When You\'re Gone', 'Keep Holding On', 'Innocence', 'Hot', 'Gimme More', 'Piece of Me', 'Womanizer', 'Circus', 'If U Seek Amy', 'S&M', 'Till the World Ends', 'We Found Love', 'Only Girl', 'Umbrella', 'Disturbia', 'Don\'t Stop the Music', 'Rude Boy', 'Work', 'Kiss', 'Purple Rain', 'When Doves Cry'],
      hard: ['Mamma Mia', 'Take On Me', 'The Final Countdown', 'Total Eclipse of the Heart', 'Sweet Dreams', 'Personal Jesus', 'Enjoy the Silence', 'Blue Monday', 'Tainted Love', 'You Spin Me Round', 'Don\'t You Want Me', 'Hungry Like the Wolf', 'Rio', 'Save a Prayer', 'Girls on Film', 'The Reflex', 'Ordinary World', 'Come Undone', 'A View to a Kill', 'A Kind of Magic', 'Who Wants to Live Forever', 'I Want to Break Free', 'Another One Bites the Dust', 'Radio Ga Ga', 'Somebody to Love', 'Killer Queen', 'Don\'t Stop Me Now', 'Crazy Little Thing Called Love', 'Under Pressure', 'We Will Rock You', 'The Show Must Go On', 'Innuendo', 'Headlong', 'Hammer to Fall', 'Friends Will Be Friends', 'Spread Your Wings', 'You\'re My Best Friend', '\'39', 'Lazing on a Sunday Afternoon', 'Seven Seas of Rhye', 'White Queen', 'The March of the Black Queen', 'Jealousy', 'The Miracle', 'Breakthru', 'Rain Must Fall', 'Scandal', 'I Want It All', 'The Invisible Man', 'One Vision', 'Princes of the Universe', 'Gimme the Prize', 'Fight from the Inside', 'Teo Torriatte', 'Good Company', 'Lily of the Valley', 'The Prophet\'s Song', 'Love of My Life', 'Bohemian Rhapsody', 'Don\'t Try Suicide', 'Living on My Own', 'The Great Pretender', 'Barcelona', 'La Japonaise', 'Winter', 'Ensueño', 'Ensueno', 'Suite', 'Time', 'Money', 'Comfortably Numb', 'Wish You Were Here', 'Shine On You Crazy Diamond', 'Another Brick in the Wall', 'Mother', 'The Thin Ice', 'Young Lust', 'Run Like Hell', 'Hey You', 'Nobody Home', 'Vera', 'In the Flesh', 'Waiting for the Worms', 'The Trial', 'Goodbye Blue Sky', 'Empty Spaces', 'One of My Turns', 'Don\'t Leave Me Now', 'Is There Anybody Out There?', 'Breathe', 'On the Run', 'The Great Gig in the Sky', 'Us and Them', 'Any Colour You Like', 'Brain Damage', 'Eclipse', 'Speak to Me', 'Pigs', 'Dogs', 'Sheep', 'Animals', 'In the Flesh?', 'Sorrow', 'Dogs of War', 'Learning to Fly', 'Terminal Frost', 'A Momentary Lapse of Reason', 'One Slip', 'Yet Another Movie', 'Round and Around', 'A New Machine', 'The Fletcher Memorial Home', 'Paranoid Eyes', 'Southampton Dock', 'Not Now John', 'The Gunner\'s Dream', 'The Post War Dream', 'Your Possible Pasts', 'Get Your Filthy Hands Off My Desert', 'The Hero\'s Return', 'Two Suns in the Sunset', 'The Final Cut', 'When the Tigers Broke Free', 'It\'s a Miracle', 'Have a Cigar', 'Welcome to the Machine', 'Pigs on the Wing', 'Several Species', 'Grantchester Meadows', 'Cymbaline', 'Green Is the Colour', 'Careful with That Axe, Eugene', 'Point Me at the Sky', 'Arnold Layne', 'See Emily Play', 'Astronomy Domine', 'Interstellar Overdrive', 'Lucifer Sam', 'Matilda Mother', 'Flaming', 'Pow R. Toc H.', 'Take Up Thy Stethoscope', 'The Nile Song', 'Cirrus Minor', 'The Crying Song', 'The Narrow Way', 'Alan\'s Psychedelic Breakfast', 'Sum', 'Fat Old Sun', 'San Tropez'],
    },
    {
      id: 'jidlo', name: 'Jídlo a pití', icon: '🍕',
      words: ['Pizza', 'Svíčková', 'Sushi', 'Tacos', 'Palačinky', 'Špagety', 'Hamburger', 'Knedlíky', 'Guacamole', 'Čokoláda', 'Kebab', 'Boršč', 'Tiramisu', 'Ramen', 'Pivo', 'Espresso', 'Guláš', 'Bramborák', 'Chlebíčky', 'Štrúdl', 'Polévka', 'Salát', 'Sendvič', 'Bageta', 'Croissant', 'Míchaná vajíčka', 'Omeleta', 'Utopenec', 'Tlačenka', 'Kysané zelí', 'Brambory', 'Hranolky', 'Kaše', 'Rýže', 'Těstoviny', 'Lasagne', 'Rizoto', 'Paella', 'Kari', 'Gyros', 'Falafel', 'Hummus', 'Pita', 'Tortilla', 'Burrito', 'Quesadilla', 'Nachos', 'Krevety', 'Sádlo', 'Langoš', 'Brambůrky', 'Popcorn', 'Karamel', 'Marshmallow', 'Lízátko', 'Vafle', 'Trdlo', 'Dort', 'Muffin', 'Cupcake', 'Cheesecake', 'Zmrzlina', 'Sorbet', 'Nanuk', 'Smoothie', 'Džus', 'Limonáda', 'Cola', 'Ledový čaj', 'Kakao', 'Latte', 'Cappuccino', 'Víno', 'Šampaňské', 'Prosecco', 'Cider', 'Rum', 'Whisky', 'Vodka', 'Gin', 'Tequila', 'Koktejl', 'Mojito', 'Pina colada', 'Daiquiri', 'Margarita', 'Aperol Spritz', 'Minerálka', 'Sirup', 'Mléko', 'Jogurt', 'Smetana', 'Máslo', 'Sýr', 'Hermelín', 'Niva', 'Eidam', 'Gouda', 'Camembert', 'Parmazán', 'Mozzarella', 'Feta', 'Čedar', 'Tvaroh', 'Kefír', 'Šunka', 'Slanina', 'Klobása', 'Jitrnice', 'Párky', 'Steak', 'Biftek', 'Roštěná', 'Kuřecí', 'Kachna', 'Husa', 'Krůta', 'Zvěřina', 'Kapr', 'Losos', 'Pstruh', 'Tuňák', 'Sardinky', 'Sleď', 'Kaviár', 'Smažák', 'Smažený sýr', 'Cordon bleu', 'Čevabčiči', 'Kotleta', 'Žebírka', 'Grilovaná kuřata', 'Kuřecí křidélka', 'Doner', 'Šašlik', 'Plzeň', 'Kofola', 'Mattoni', 'Radegast', 'Budvar', 'Staropramen', 'Gambrinus', 'Kozel', 'Heineken', 'Corona', 'Guinness', 'Stella Artois', 'Oplatky', 'Rohlík', 'Houska'],
      hard: ['Chilli con carne', 'Fondue', 'Caesar salát', 'Kimchi', 'Foie gras', 'Knedlo vepřo zelo', 'Caprese', 'Řopský salát', 'Waldorf', 'Niçoise', 'Coleslaw', 'Croque monsieur', 'Panini', 'Focaccia', 'Ciabatta', 'Špecle', 'Rösti', 'Gnocchi', 'Ravioli', 'Tortellini', 'Fettuccine alfredo', 'Carbonara', 'Bolognese', 'Pesto', 'Arrabbiata', 'Penne', 'Fusilli', 'Rigatoni', 'Ziti', 'Bucatini', 'Calzone', 'Panna cotta', 'Semifreddo', 'Affogato', 'Granita', 'Cannoli', 'Arancini', 'Polenta', 'Ribollita', 'Bruschetta', 'Crostini', 'Antipasto', 'Caponata', 'Ratatouille', 'Bouillabaisse', 'Quiche', 'Soufflé', 'Crème brûlée', 'Mille-feuille', 'Éclair', 'Tarte Tatin', 'Macaron', 'Pain au chocolat', 'Nigiri', 'Sashimi', 'Temaki', 'Uramaki', 'California roll', 'Tempura', 'Teriyaki', 'Yakitori', 'Karaage', 'Takoyaki', 'Okonomiyaki', 'Udon', 'Soba', 'Pho', 'Pad thai', 'Green curry', 'Red curry', 'Massaman curry', 'Tom yum', 'Tom kha', 'Satay', 'Nasi goreng', 'Mee goreng', 'Laksa', 'Dim sum', 'Char siu', 'Peking duck', 'Kung pao', 'Mapo tofu', 'Dan dan noodles', 'Spring rolls', 'Hot pot', 'Shabu-shabu', 'Sukiyaki', 'Yakiniku', 'Char kway teow', 'Roti canai', 'Nasi lemak', 'Rendang', 'Sambal', 'Gado-gado', 'Soto ayam', 'Pelmeni', 'Vareniki', 'Bliny', 'Kasha', 'Shchi', 'Borscht', 'Solyanka', 'Okroshka', 'Golubtsi', 'Pirozhki', 'Kulebyaka', 'Stroganoff', 'Olivier', 'Vinegret', 'Medovik', 'Kissel', 'Kvass', 'Špíz', 'Ragú', 'Boloňská omáčka', 'Kari omáčka', 'Teriyaki omáčka', 'Sweet and sour', 'Hořčice', 'Kečup', 'Majonéza', 'Tatarka', 'Česneková omáčka', 'Sójová omáčka', 'Chilli omáčka', 'BBQ omáčka', 'Ranch', 'Dresink', 'Vinaigrette', 'Balzamiko', 'Ocet', 'Olivový olej', 'Slunečnicový olej', 'Sezamový olej', 'Coconut oil', 'Ghí', 'Sádlo', 'Škvarky', 'Smažené', 'Pečené', 'Grilované', 'Vařené', 'Dušené', 'Uzené', 'Sušené', 'Marinované', 'Nakládané', 'Fermentované', 'Kvašené', 'Uzený losos'],
    },
    {
      id: 'sport', name: 'Sport', icon: '⚽',
      words: ['Fotbal', 'Hokej', 'Tenis', 'Basketbal', 'Golf', 'Šerm', 'Plavání', 'Atletika', 'Box', 'Cyklistika', 'Lyžování', 'Snowboarding', 'Karate', 'Šachy', 'Badminton', 'Curling', 'Kanoistika', 'Volejbal', 'Rodeo', 'Šipky', 'Fitness', 'Běh', 'Maraton', 'Skoky do vody', 'Gymnastika', 'Judo', 'Taekwondo', 'Sumo', 'Wrestling', 'Zápas', 'Kriket', 'Baseball', 'Softball', 'Americký fotbal', 'Ragby', 'Florbal', 'Házená', 'Vodní pólo', 'Plážový volejbal', 'Futsal', 'Ping-pong', 'Squash', 'Racketlon', 'Trampolína', 'Parkour', 'Free running', 'Skateboarding', 'Inline bruslení', 'Krasobruslení', 'Rychlobruslení', 'Short track', 'Biatlon', 'Skoky na lyžích', 'Severská kombinace', 'Běh na lyžích', 'Sjezd', 'Slalom', 'Super-G', 'Horská kola', 'Downhill', 'Cross-country', 'Mountain biking', 'Dráhová cyklistika', 'BMX', 'Motokros', 'Supercross', 'Enduro', 'Silniční závod', 'Triatlon', 'Duatlon', 'Aquatlon', 'Ironman', 'Plachtění', 'Jachting', 'Veslování', 'Pádlování', 'Rafting', 'Kajak', 'Kanoe', 'Slalom na divoké vodě', 'Sjezd na divoké vodě', 'Potápění', 'Šnorchlování', 'Surfing', 'Kitesurfing', 'Windsurfing', 'Wakeboarding', 'Skiboarding', 'Monoskateboarding', 'Longboard', 'Bouldering', 'Lezení', 'Horolezectví', 'Via ferrata', 'Lanové centrum', 'Turistika', 'Orientační běh', 'Geocaching', 'Bowling', 'Kuželky', 'Biliár', 'Pool', 'Snooker', 'Kulečník', 'Mini golf', 'Discgolf', 'Kroketa', 'Horseshoe', 'Lakros', 'Hurling', 'Camogie', 'Korfbal', 'Netball', 'Rounders', 'Sepak takraw', 'Buzkaši', 'Kabaddi', 'Dáma', 'Go', 'Backgammon', 'Poker', 'Bridge', 'Žolík', 'Prší', 'Mariáš', 'Vrhcáby', 'Bowls', 'Petangue', 'Boules', 'Polo', 'Soutěžní tanec', 'Sportovní tanec', 'Breakdance', 'Klimbing', 'Street workout', 'CrossFit', 'Kettlebell', 'Jóga', 'Pilates', 'Kalistenika', 'Aerobik', 'Zumba', 'Spinning', 'Kickbox', 'Muay Thai', 'MMA', 'Brazilské jiu-jitsu', 'Capoeira', 'Aikido', 'Kendo'],
      hard: ['Biatlon', 'Curling', 'Kombinovaný lyžař', 'Skikros', 'Ski-flying', 'Jízda na saních', 'Kostky', 'Boby', 'Skeleton', 'Luge', 'Sáňkování', 'Krasojízda', 'Volná jízda', 'Big air', 'Slopestyle', 'Halfpipe', 'Superpipe', 'Boardercross', 'Snowcross', 'Skatecross', 'Aggressive inline', 'Vert', 'Street skate', 'Park skate', 'Bowls', 'Downhill inline', 'Inline hockey', 'Hokejbal', 'Ringette', 'Kolová', 'Jízda na velocipedu', 'Dráhová cyklistika', 'Keirin', 'Madison', 'Omnium', 'Scratch', 'Points race', 'Elimination race', 'Chase', 'Tandem', 'Cyklokros', 'Gravel', 'Fatbike', 'E-bike', 'Speedway', 'Long track', 'Ice racing', 'Autocross', 'Rallycross', 'Drag racing', 'Monster truck', 'Drift', 'Motokáry', 'Karting', 'Formule 1', 'Formule 2', 'Formule 3', 'IndyCar', 'NASCAR', 'Turbo', 'GT racing', 'Endurance', '24h Le Mans', 'Rally', 'WRC', 'Stage rally', 'Hill climb', 'MotoGP', 'Moto2', 'Moto3', 'Superbike', 'Supersport', 'Endurance racing', 'Sidecar', 'Quad', 'Snocross', 'Iceracing', 'Bobsled', 'Toboggan', 'Summer biathlon', 'Duathlon', 'Winter triathlon', 'Aquathlon', 'Swimrun', 'Skialp', 'Telemark', 'Backcountry', 'Freeride', 'Touring', 'Randonnée', 'Mountaineering', 'Alpinismus', 'Expediční lezení', 'Big wall', 'Free solo', 'Deep water solo', 'Bouldering', 'Sportovní lezení', 'Lezení na rychlost', 'Umiruk', 'Mlinar', 'Parkour', 'Free running', 'Tricking', 'Breakdance', 'Capoeira', 'Parkour freerun', 'Wushu', 'Kata', 'Kumite', 'Sparring', 'Kickboxing', 'Muay boran', 'Krav maga', 'Systema', 'Bojové umění', 'Martial arts', 'MMA', 'UFC', 'One Championship', 'Grappling', 'Submission wrestling', 'Luta livre', 'Catch wrestling', 'Shoot wrestling', 'Pro wrestling', 'Lucho libre', 'Sumo', 'Yokozuna', 'Rikishi', 'Ozeki', 'Aikido', 'Judo', 'Seoi nage', 'Ippon', 'Waza ari', 'Yuko', 'Koka', 'Kansetsu waza', 'Osae komi', 'Juji gatame', 'Shime waza', 'Hadaka jime', 'Okuri eri jime', 'Namijime', 'Kata gatame', 'Kuzure', 'Ude garami', 'Ude hishigi', 'Juji'],
    },
    {
      id: 'povolani', name: 'Povolání', icon: '👷',
      words: ['Lékař', 'Hasič', 'Popelář', 'Astronaut', 'Švadlena', 'Kadeřník', 'Záchranář', 'Učitel', 'Zahradník', 'Kuchař', 'Truhlář', 'Pilot', 'Včelař', 'Iluzionista', 'Detektiv', 'Policista', 'Malíř', 'Zubař', 'Kovboj', 'Knihovník', 'Zedník', 'Instalatér', 'Elektrikář', 'Stavební dělník', 'Jeřábník', 'Výškový pracovník', 'Pokrývač', 'Sklenář', 'Zámečník', 'Automechanik', 'Opravář', 'Klempíř', 'Sklář', 'Hodinář', 'Rytec', 'Čalouník', 'Kominík', 'Puškař', 'Švec', 'Kožešník', 'Hrnčíř', 'Kovář', 'Slévač', 'Lazebník', 'Holíč', 'Fotograf', 'Kameraman', 'Filmař', 'Režisér', 'Herec', 'Scénárista', 'Střihač', 'Zvukař', 'Osvětlovač', 'Hudebník', 'Zpěvák', 'Tanečník', 'Dirigent', 'Skladatel', 'Učitel hudby', 'Právník', 'Soudce', 'Notář', 'Advokát', 'Prokurátor', 'Státní zástupce', 'Účetní', 'Auditor', 'Bankéř', 'Finanční poradce', 'Pojišťovák', 'Makléř', 'Obchodník', 'Květinářka', 'Pekař', 'Cukrář', 'Řezník', 'Uzenář', 'Mlékař', 'Rybičkář', 'Rybář', 'Farmář', 'Sedlák', 'Traktorista', 'Lesník', 'Hajný', 'Myslivec', 'Rybníkář', 'Vinař', 'Pivovarník', 'Sladovník', 'Destilatér', 'Sommelier', 'Barman', 'Číšník', 'Kuchařka', 'Šéfkuchař', 'Vedoucí restaurace', 'Manažer', 'Ředitel', 'Podnikatel', 'Investor', 'Programátor', 'Vývojář', 'Tester', 'Administrátor', 'Databázový specialista', 'Grafik', 'Designer', 'Webdesigner', 'UX designér', 'Motion grafik', 'Animátor', 'Ilustrátor', 'Karikatury', 'Kreslíř', 'Sochař', 'Architekt', 'Projektant', 'Stavební inženýr', 'Dopravní inženýr', 'Kartograf', 'Geodet', 'Topograf', 'Průzkumník', 'Geolog', 'Geofyzik', 'Chemik', 'Fyzik', 'Matematik', 'Biolog', 'Genetik', 'Ekolog', 'Zoolog', 'Botanik', 'Mikrobiolog', 'Veterinář', 'Zvěrolékař', 'Zubní technik', 'Optik', 'Oční optik', 'Fyzioterapeut', 'Masseur', 'Masér', 'Chirurg', 'Neurochirurg', 'Kardiolog', 'Onkolog', 'Pediatr', 'Gynekolog'],
      hard: ['Neurochirurg', 'Protetik', 'Meteorolog', 'Kryptoanalytik', 'Podvodní archeolog', 'Gravér mincí', 'Ondatrák', 'Vinařský konzultant', 'Enolog', 'Agronom', 'Hidrolog', 'Seismolog', 'Vulkanolog', 'Astrofyzik', 'Kvantový fyzik', 'Jaderný fyzik', 'Particle fyzik', 'Nanotechnolog', 'Robotik', 'Umělá inteligence', 'Data scientist', 'Machine learning', 'Blockchain vývojář', 'Kryptograf', 'Kryptolog', 'Morseova abeceda', 'Rádiotelegrafista', 'Námořník', 'Kapitán', 'Lodník', 'Strojník', 'Topič', 'Palubní technik', 'Letecký mechanik', 'Dispečer', 'Řídící letového provozu', 'Navigátor', 'Radarový operátor', 'Sonarový operátor', 'Ponorkář', 'Torpédista', 'Dělostřelec', 'Výsadkář', 'Komando', 'Sniper', 'Průzkumník', 'Tankista', 'Mech', 'Mechanik obrněných vozidel', 'Zbrojíř', 'Pyrotechnik', 'Bombový expert', 'Minové pole', 'Odminovač', 'Potápěč', 'Hlubinný potápěč', 'Saturátor', 'Kompresor', 'Potápěčský instruktor', 'Podvodní kameraman', 'Fotograf pod vodou', 'Ichtyolog', 'Mořský biolog', 'Oceánograf', 'Glaciolog', 'Paleontolog', 'Archeolog', 'Egyptolog', 'Numismatik', 'Filatelista', 'Genealog', 'Heraldik', 'Paleograf', 'Kodex', 'Rukopisný badatel', 'Historik umění', 'Kurátor', 'Restaurátor', 'Konzervátor', 'Muzeolog', 'Archivář', 'Knihovník', 'Antikvář', 'Bibliofil', 'Vzácné tisky', 'Typograf', 'Knihtisk', 'Sazeč', 'Písmolijec', 'Rukodělný výrobce papíru', 'Papírník', 'Vazba knih', 'Knihař', 'Zlatník', 'Stříbrník', 'Klenotník', 'Brusič drahokamů', 'Fasetování', 'Gemolog', 'Hodinář', 'Mechanik hodinek', 'Mikromechanik', 'Optický mechanik', 'Brýlový optik', 'Kontaktní čočky', 'Akustik', 'Zvukař filmový', 'Mixážní pult', 'Mastering', 'Mastering engineer', 'Producent nahrávek', 'Hudební producent', 'Aranžér', 'Orchestrátor', 'Hudební teoretik', 'Hudební kritik', 'Recenzent', 'Literární kritik', 'Filmový kritik', 'Kurátor filmů', 'Archivář filmů', 'Digitální archivace', 'Digitalizace', 'Scanner', 'Fotograf historických procesů', 'Mokrý kolodium', 'Cyanotypie', 'Platina', 'Ferrotypie', 'Daguerrotypie', 'Polaroid', 'Instantní fotografie', 'Fotomontáž', 'Retušér', 'Kolorista', 'Animátor stop motion', 'Loutkář', 'Loutkoherec', 'Kaskadér', 'Dabér', 'Hlasový herec', 'Zvukové efekty', 'Foley', 'Střihač zvuku', 'Skladatel filmové hudby', 'Dirigent orchestru', 'Koncertní mistr', 'Houslista', 'Violoncellista', 'Kontrabasista'],
    },
    {
      id: 'mesta', name: 'Země a města', icon: '🌍',
      words: ['Praha', 'Paříž', 'New York', 'Tokio', 'Londýn', 'Sydney', 'Řím', 'Rio de Janeiro', 'Benátky', 'Moskva', 'Berlín', 'Káhira', 'Istanbul', 'Barcelona', 'Dubaj', 'Peking', 'Mexiko', 'Vídeň', 'Krakov', 'Toronto', 'Vancouver', 'Los Angeles', 'Las Vegas', 'Miami', 'Chicago', 'San Francisco', 'Washington', 'Boston', 'Seattle', 'Havana', 'Lima', 'Buenos Aires', 'Santiago', 'Bogota', 'Caracas', 'Quito', 'Brasilia', 'São Paulo', 'La Paz', 'Montevideo', 'Asunción', 'Lagos', 'Nairobi', 'Kapské Město', 'Johannesburg', 'Marrakech', 'Tunis', 'Alžír', 'Tripolis', 'Accra', 'Abidžan', 'Dakar', 'Bamako', 'Addis Abeba', 'Kampala', 'Dar es Salaam', 'Maputo', 'Harare', 'Lusaka', 'Windhoek', 'Gaborone', 'Manila', 'Bangkok', 'Ho Či Minovo Město', 'Hanoj', 'Phnom Penh', 'Vientiane', 'Rangún', 'Jakarta', 'Kuala Lumpur', 'Singapur', 'Hongkong', 'Šanghaj', 'Kanton', 'Tchaj-pej', 'Soul', 'Pchjongjang', 'Ósaka', 'Kjóto', 'Hirošima', 'Nagoja', 'Fukuoka', 'Sapporo', 'Bombaj', 'Dillí', 'Kalkata', 'Čennaí', 'Bengalúru', 'Hajdarábád', 'Ágra', 'Jaipur', 'Varanasi', 'Káthmándú', 'Thimphu', 'Kábul', 'Teherán', 'Bagdád', 'Rijád', 'Džidda', 'Mekka', 'Medína', 'Dauhá', 'Abú Dhabí', 'Maskat', 'Kuvajt', 'Amman', 'Bejrút', 'Damašek', 'Tel Aviv', 'Jeruzalém', 'Ankara', 'Izmir', 'Antalya', 'Kodaň', 'Stockholm', 'Oslo', 'Helsinki', 'Reykjavík', 'Dublin', 'Amsterdam', 'Brusel', 'Lucemburk', 'Bern', 'Ženeva', 'Curych', 'Mnichov', 'Frankfurt', 'Hamburk', 'Kolín nad Rýnem', 'Düsseldorf', 'Stuttgart', 'Dresden', 'Lipsko', 'Brémy', 'Hannover', 'Norimberk', 'Milán', 'Turín', 'Neapol', 'Florencie', 'Verona', 'Bologna', 'Janov', 'Palermo', 'Katánie', 'Valencie', 'Sevilla', 'Granada', 'Málaga', 'Bilbao'],
      hard: ['Káthmándú', 'Addis Abeba', 'Ulaanbaatar', 'Antananarivo', 'Port Moresby', 'Nuuk', 'Tórshavn', 'Longyearbyen', 'Stanley', 'Wellington', 'Auckland', 'Christchurch', 'Perth', 'Adelaide', 'Brisbane', 'Melbourne', 'Canberra', 'Darwin', 'Hobart', 'Kuala Lumpur', 'Bandar Seri Begawan', 'Dili', 'Port Vila', 'Suva', 'Nuku\'alofa', 'Apia', 'Honiara', 'Tarawa', 'Majuro', 'Palikir', 'Yaren', 'Ngerulmud', 'Fakaofo', 'Atafu', 'Alofi', 'Rarotonga', 'Papeete', 'Nouméa', 'Jayapura', 'Manokwari', 'Biak', 'Ternate', 'Ambon', 'Kupang', 'Mataram', 'Denpasar', 'Banjarmasin', 'Palembang', 'Medan', 'Banda Aceh', 'Padang', 'Pekanbaru', 'Pontianak', 'Samarinda', 'Balikpapan', 'Makassar', 'Manado', 'Palu', 'Kendari', 'Gorontalo', 'Tidore', 'Sorong', 'Merauke', 'Timika', 'Wamena', 'Nabire', 'Fakfak', 'Kaimana', 'Sekutu', 'Kuching', 'Sibu', 'Miri', 'Bintulu', 'Kota Kinabalu', 'Sandakan', 'Tawau', 'George Town', 'Ipoh', 'Johor Bahru', 'Melaka', 'Seremban', 'Kuantan', 'Kuala Terengganu', 'Kota Bharu', 'Alor Setar', 'Kangar', 'Putrajaya', 'Langkawi', 'Penang', 'Malé', 'Colombo', 'Kandy', 'Galle', 'Jaffna', 'Trincomalee', 'Thimpu', 'Paro', 'Punakha', 'Phuntsholing', 'Gelephu', 'Gangtok', 'Shillong', 'Imphal', 'Agartala', 'Aizawl', 'Kohima', 'Itanagar', 'Dispur', 'Guwahati', 'Dibrugarh', 'Jorhat', 'Silchar', 'Tezpur', 'Goalpara', 'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Péšávar', 'Kvéta', 'Multán', 'Fajsalábád', 'Hajdarábád', 'Kandahár', 'Herát', 'Mazár-e Šaríf', 'Džalalábád', 'Kundúz', 'Fajzabád', 'Šeberghan', 'Ghazní', 'Bámián', 'Bádgís', 'Nimruz', 'Uruzgán', 'Dajkundí', 'Panjšír', 'Kapisa', 'Lagar', 'Chóst', 'Paktia', 'Paktika', 'Zabul', 'Ghor', 'Hilmand', 'Farah', 'Sarab', 'Bádachšán', 'Tachár', 'Kunduz'],
    },
    {
      id: 'superhrdine', name: 'Superhrdinové', icon: '🦸',
      words: ['Batman', 'Superman', 'Spiderman', 'Wonder Woman', 'Hulk', 'Iron Man', 'Thor', 'Captain America', 'Flash', 'Wolverine', 'Deadpool', 'Aquaman', 'Black Panther', 'Ant-Man', 'Doctor Strange', 'Catwoman', 'Joker', 'Thanos', 'Green Lantern', 'Harley Quinn', 'Shazam', 'Cyborg', 'Vision', 'Scarlet Witch', 'Loki', 'Venom', 'Rocket', 'Groot', 'Star-Lord', 'Hawkeye', 'Black Widow', 'Gamora', 'Drax', 'Nebula', 'Yondu', 'Gambit', 'Rogue', 'Storm', 'Beast', 'Professor X', 'Magneto', 'Mystique', 'Iceman', 'Nightcrawler', 'Jean Grey', 'Cyclops', 'Colossus', 'Juggernaut', 'Silver Surfer', 'Galactus', 'Doctor Doom', 'Green Goblin', 'Sandman', 'Lizard', 'Mysterio', 'Vulture', 'Kraven', 'Rhino', 'Doctor Octopus', 'Electro', 'Carnage', 'Kingpin', 'Punisher', 'Daredevil', 'Elektra', 'Blade', 'Ghost Rider', 'Moon Knight', 'Wasp', 'Hank Pym', 'Black Cat', 'Miles Morales', 'Gwen Stacy', 'Silk', 'Supergirl', 'Batgirl', 'Robin', 'Nightwing', 'Red Hood', 'Batwoman', 'Alfred', 'Commissioner Gordon', 'Two-Face', 'Penguin', 'Riddler', 'Scarecrow', 'Bane', 'Ra\'s al Ghul', 'Clayface', 'Killer Croc', 'Poison Ivy', 'Mr. Freeze', 'Deathstroke', 'Deadshot', 'Black Canary', 'Green Arrow', 'Arsenal', 'Red Arrow', 'Kid Flash', 'Reverse Flash', 'Zoom', 'Vibe', 'Killer Frost', 'Firestorm', 'Atom', 'Hawkman', 'Hawkgirl', 'Zatanna', 'Constantine', 'Swamp Thing', 'Animal Man', 'Booster Gold', 'Blue Beetle', 'Beast Boy', 'Raven', 'Starfire', 'Titans', 'Mera', 'Aqualad', 'Ocean Master', 'Black Manta', 'Namor', 'Attuma', 'King Shark', 'Sif', 'Valkyrie', 'Heimdall', 'Odin', 'Frigga', 'Hela', 'Surtur', 'Malekith', 'Fenris', 'Ego', 'Kang', 'Ultron', 'Red Skull', 'Laufey', 'Ymir', 'Baldr', 'Hod', 'Fandral', 'Hogun', 'Volstagg', 'Howard the Duck', 'Cosmo', 'Kraglin', 'Mantis', 'Adam Warlock', 'Quasar'],
      hard: ['Doctor Manhattan', 'John Constantine', 'Moon Knight', 'Adam Warlock', 'Adam Strange', 'Star-Lord', 'Rocket Raccoon', 'Groot', 'Gamora', 'Drax', 'Mantis', 'Nebula', 'Yondu', 'Ego', 'Kraglin', 'Howard the Duck', 'Cosmo', 'Thanos', 'Red Skull', 'Ultron', 'Kang the Conqueror', 'Galactus', 'Eternity', 'Infinity', 'Living Tribunal', 'One-Above-All', 'Celestial', 'Collector', 'Grandmaster', 'Hela', 'Surtur', 'Fenris', 'Malekith', 'Laufey', 'Ymir', 'Baldr', 'Odin', 'Frigga', 'Heimdall', 'Valkyrie', 'Sif', 'Warriors Three', 'Fandral', 'Hogun', 'Volstagg', 'Vili', 'Ve', 'Buri', 'Bor', 'Asgard', 'Midgard', 'Jotunheim', 'Vanaheim', 'Nidavellir', 'Svartalfheim', 'Muspelheim', 'Helheim', 'Alfheim', 'Niflheim', 'Bifrost', 'Yggdrasil', 'Ragnarök', 'Norns', 'Fates', 'Wyrd', 'Urd', 'Verdandi', 'Skuld', 'Valhalla', 'Einherjar', 'Viking', 'Saga', 'Edda', 'Skald', 'Seer', 'Völva', 'Runic', 'Runestone', 'Aesir', 'Vanir', 'Freyja', 'Freyr', 'Njord', 'Tyr', 'Loki', 'Thor', 'Balder', 'Hod', 'Bragi', 'Ullr', 'Forseti', 'Skadi', 'Idun', 'Sigyn', 'Angrboða', 'Fenrir', 'Jormungandr', 'Hel', 'Garm', 'Ratatoskr', 'Nidhogg', 'Vedrfölnir', 'Huginn', 'Muninn', 'Falcon', 'Winter Soldier', 'Bucky', 'Sam Wilson', 'Steve Rogers', 'Bucky Barnes', 'War Machine', 'Rhodey', 'Iron Patriot', 'Pepper Potts', 'Rescue', 'Happy Hogan', 'Tony Stark', 'Howard Stark', 'Maria Stark', 'J.A.R.V.I.S.', 'F.R.I.D.A.Y.', 'Peggy Carter', 'Agent Carter', 'Sharon Carter', 'Nick Fury', 'Maria Hill', 'Phil Coulson', 'Daisy Johnson', 'Quake', 'Yo-Yo', 'Mac', 'Fitz', 'Simmons', 'Jemma Simmons', 'Leo Fitz', 'Deke', 'Kasius', 'Sinara', 'Qovas', 'Vijay', 'May', 'Melinda May', 'Cavalry', 'Mack', 'Alphonso Mackenzie', 'Bobbi', 'Hunter', 'Lance Hunter', 'Tripp', 'Mike Peterson'],
    },
    {
      id: 'pohadky', name: 'Pohádky', icon: '🧚',
      words: ['Popelka', 'Sněhurka', 'Červená Karkulka', 'Šípková Růženka', 'Jeníček a Mařenka', 'Otesánek', 'Budulínek', 'Krteček', 'Mach a Šebestová', 'Pat a Mat', 'Křemílek a Vochomůrka', 'O veliké řepě', 'Zlatovláska', 'Kocour v botách', 'Pyšná princezna', 'Rákosníček', 'Princezna se zlatou hvězdou', 'Brouk Pytlík', 'Dlouhý, Široký a Bystrozraký', 'Princezna ze mlejna', 'O Smolíčkovi', 'Chytrolín a Chytromil', 'Tři zlaté vlasy děda Vševěda', 'Čert a Káča', 'Jak se budí princezny', 'O vodníkovi', 'Sůl nad zlato', 'O perníkové chaloupce', 'Švec a Skřítci', 'Pták Ohnivák', 'O zlaté rybce', 'Tři přadleny', 'Zlatý kolovrat', 'Sedmero krkavců', 'O hloupém Honzovi', 'Honza málem král', 'Tři bratři', 'Z pekla štěstí', 'Anděl Páně', 'Čert ví proč', 'Princezna Fantagiro', 'O princezně Jasněnce', 'Arabela', 'Pan Tau', 'Lucie, postrach ulice', 'Návštěvníci', 'Vesmírná odysea', 'Můj přítel Fabián', 'Fabulo', 'Růženka', 'Karkulka', 'Vlk a kůzlátka', 'O kůzlátkách', 'Kůzlátka', 'Vlk', 'Sedm kůzlátek', 'O vlku a kůzlátkách', 'Vlk a sedm kůzlátek', 'Pohádka o vlku', 'Mlsný medvěd', 'Bílá paní', 'Blaničtí rytíři', 'Loktibrada', 'O zlatém pokladu', 'Rumcajs', 'Cipísek', 'Manka', 'Hobit', 'Fimfárum', 'Cesta do fantazie', 'Totoro', 'Kubo', 'Princezna z mlejna', 'S čerty nejsou žerty', 'Pohádka o Koblížkovi', 'Koblížek', 'O Kutilovi', 'Kutil', 'O Ptáku Ohnivákovi', 'O Princezně Zlatovlásce', 'Vodník', 'Rusalka', 'Divá Bára', 'Babička', 'Karlík a továrna na čokoládu', 'Matylda', 'O zlatém klíči', 'Buratino', 'Pinocchio', 'O robotu Emiliánovi', 'Bylo nás pět', 'Malý princ', 'Alenka v říši divů', 'Čaroděj ze země Oz', 'Kouzelník Oz', 'Bratři Grimmové', 'Andersen', 'O třech prasátkách', 'Tři prasátka', 'O neposlušných kůzlátkách', 'O dvanácti měsíčkách', 'Dvanáct měsíčků', 'O chytré horákyni', 'O moudré princezně', 'Broučci', 'Ferda mravenec', 'Punťa', 'Puf', 'Cibulka', 'O Křemílkovi', 'Včelí medvídci', 'Maxipes Fík', 'Káťa a Škubánek', 'Bob a Bobek', 'Králíci z klobouku', 'Medvědí kamarádi', 'Žofka ředitelkou zoo', 'O Červené karkulce', 'O vlkovi', 'O Popelce', 'O Sněhurce', 'O Šípkové Růžence', 'O Zlatovlásce', 'O Jeníčkovi a Mařence', 'O kohoutkovi a slepičce', 'O Budulínkovi', 'O Otesánkovi', 'O Koblížkovi', 'O vlkovi a kůzlátkách', 'O rybáři a zlaté rybce', 'O Zlatém ptákovi', 'O vodníkovi a duši', 'O Rákosníčkovi', 'O blaničských rytířích', 'O Loktibradovi', 'O princi Bajajovi', 'Bajaja', 'O princi s rytíři', 'O princezně z třešňové zahrádky', 'O princezně na hrášku', 'Princezna na hrášku', 'O Malence', 'Malá mořská víla', 'Ošklivé káčátko', 'Statečný cínový vojáček', 'O císařových nových šatech', 'Císařovy nové šaty', 'Slavík', 'Křesadlo', 'Sněhová královna'],
      hard: ['Sedmero krkavců', 'Zlatý kolovrat', 'Tři přadleny', 'O princezně, která ráčkovala', 'O chytré princezně', 'O zlatovlásce a třech zlatých vlaších', 'O hloupém Honzovi a jeho bratrech', 'O dvou sestrách', 'O líné princezně', 'O vodníkovi z Nezbedné', 'O čertu a Káče', 'O čertově mlýně', 'O sedlákovi a čertovi', 'O princezně Jasněnce a létajícím ševci', 'O hodném ševci', 'O zlatém srdci', 'O dřevěném srdci', 'O kamenném srdci', 'O sedmi havranech', 'O labutím princi', 'O ptáku Fénixovi', 'O ptáčku', 'O skřivánkovi', 'O slavíkovi', 'O kukačce', 'O havranovi', 'O čápovi', 'O labuti', 'O bažantovi', 'O perličce', 'O orlu', 'O sokolu', 'O poštolce', 'O výrovi', 'O sýčkovi', 'O puštíkovi', 'O datlovi', 'O strakapoudovi', 'O lejskovi', 'O mucholapce', 'O pěnici', 'O střízlíkovi', 'O skřivanovi', 'O konipasovi', 'O brhlíkovi', 'O hýlovi', 'O dlaskovi', 'O čížkovi', 'O stehlíkovi', 'O babočce', 'O motýlu', 'O pavoukovi', 'O štíru', 'O cvrčkovi', 'O saranči', 'O kudlance', 'O včele', 'O čmelákovi', 'O sršni', 'O mravenci', 'O komárovi', 'O broukovi', 'O brouku Pytlíkovi', 'O Ferdu Mravencovi', 'O cvrčkovi a mravenci', 'O včelí medvídci', 'Medvídek Pú', 'Pú a Tygr', 'Ijáček', 'Prasečík', 'Klokanec', 'Sova', 'Kristofer Robin', 'O Králíčkovi', 'O zajíci', 'O ježkovi', 'O krtkovi', 'O myšce', 'O potkanovi', 'O křečkovi', 'O morčeti', 'O veverce', 'O svišti', 'O bobrovi', 'O vydře', 'O kuně', 'O lasičce', 'O skunkovi', 'O jezevci', 'O lišce', 'O vlkovi', 'O kocourovi', 'O kočce', 'O tygrovi', 'O lvovi', 'O medvědovi', 'O ledním medvědovi', 'O pandě', 'O koale', 'O klokanovi', 'O vombatovi', 'O ptakopyskovi', 'O dikobrazovi', 'O syslovi', 'O hrabošovi', 'O hlemýžďovi', 'O šnekovi', 'O žížale', 'O žábě', 'O ropuše', 'O čolkovi', 'O mlokovi', 'O skokanovi', 'O ještěrce', 'O leguánovi', 'O chameleonovi', 'O gekonovi', 'O hadovi', 'O zmiji', 'O užovce', 'O hroznýšovi', 'O krajtě', 'O kobře', 'O anakondě', 'O varanovi', 'O krokodýlovi', 'O aligátorovi', 'O kajmanovi', 'O želvě', 'O rybičce', 'O zlaté rybce', 'O kaprovi', 'O lososovi', 'O pstruhovi', 'O štice', 'O sumci', 'O úhoři', 'O žralokovi', 'O delfínovi', 'O velrybě', 'O kosatce', 'O chobotnici', 'O medúze', 'O hvězdici', 'O krabovi', 'O humrovi', 'O krevetě', 'O mušli', 'O perle', 'O korálu'],
    },
    {
      id: 'nastroje', name: 'Hudební nástroje', icon: '🎸',
      words: ['Kytara', 'Klavír', 'Housle', 'Bicí', 'Flétna', 'Trubka', 'Saxofon', 'Harmonika', 'Harfa', 'Akordeon', 'Ukulele', 'Basa', 'Pozoun', 'Cembalo', 'Violoncello', 'Kontrabas', 'Dudy', 'Maracas', 'Xylofon', 'Tuba', 'Bubínek', 'Tamburína', 'Činely', 'Kastaněty', 'Rumba koule', 'Triangl', 'Zvonkohra', 'Zvonky', 'Glockenspiel', 'Celesta', 'Vibrafon', 'Marimba', 'Kalimba', 'Panova flétna', 'Zobcová flétna', 'Příčná flétna', 'Pikola', 'Fagot', 'Hoboj', 'Klarinet', 'Basklarinet', 'Lesní roh', 'Eufonium', 'Baryton', 'Heligonka', 'Bandoneon', 'Mouth organ', 'Mundharp', 'Žesťový nástroj', 'Smyčcový nástroj', 'Drnkací nástroj', 'Bicí nástroj', 'Dechový nástroj', 'Klávesový nástroj', 'Syntezátor', 'Elektronické piano', 'Digitální piano', 'Klávesy', 'Orgán', 'Varhany', 'Křídlovka', 'Kornet', 'Flugelhorn', 'Wagnerova tuba', 'Concertina', 'Melodika', 'Harmonium', 'Regál', 'Portativ', 'Pozitiv', 'Klavichord', 'Spinet', 'Virginal', 'Citera', 'Kobza', 'Loutna', 'Mandolína', 'Mandola', 'Banjo', 'Cavaquinho', 'Čarango', 'Kytara akustická', 'Kytara elektrická', 'Baskytara', 'Dvanáctistrunná kytara', 'Sitár', 'Oud', 'Saz', 'Dutar', 'Setar', 'Tambura', 'Veena', 'Sarangi', 'Viola', 'Violone', 'Viola da gamba', 'Fidula', 'Gusle', 'Erhu', 'Koto', 'Shamisen', 'Pipa', 'Guzheng', 'Gayageum', 'Torban', 'Lir', 'Lyra', 'Kithara', 'Forminx', 'Vihuela', 'Chitarrone', 'Theorbo', 'Archlute', 'Bandora', 'Orpharion', 'Cittern', 'Gittern', 'Vielle', 'Rebab', 'Kemenche', 'Gadulka', 'Tamburica', 'Cimbalom', 'Cimbál', 'Santur', 'Dulcimer', 'Hammered dulcimer', 'Zither', 'Autoharp', 'Psaltéria', 'Kantele', 'Kannel', 'Gusli', 'Harfový cimbál', 'Harfový klavír', 'Klaviharfy', 'Harfovy', 'Harfista', 'Harfy', 'Gajdy', 'Gaida', 'Tsampouna', 'Bagpipe', 'Uilleann pipes', 'Great Highland', 'Northumbrian', 'Border pipes', 'Muse', 'Zampoña', 'Ocarina'],
      hard: ['Theremin', 'Ondes Martenot', 'Didgeridoo', 'Erhu', 'Sitar', 'Balalajka', 'Kazoo', 'Pikola', 'Viola da gamba', 'Kraví zvonek', 'Alphorn', 'Kora', 'Mbira', 'Kalimba', 'Marimba', 'Balafon', 'Djembe', 'Conga', 'Bongo', 'Cajón', 'Udu', 'Agogô', 'Gamelan', 'Suling', 'Rebab', 'Kendang', 'Bedug', 'Angklung', 'Kacapi', 'Sasando', 'Kulintang', 'Agung', 'Gong', 'Cink', 'Tam-tam', 'Crotales', 'Chimes', 'Rakeb', 'Whistle', 'Píšťalka', 'Siréna', 'Klapačka', 'Řehtačka', 'Krbice', 'Tácek', 'Hůlka', 'Třásně', 'Chrastidlo', 'Rattle', 'Maracas', 'Shaker', 'Güiro', 'Cabasa', 'Africá', 'Talking drum', 'Dunun', 'Bata', 'Timbales', 'Congas', 'Bongos', 'Cowbell', 'Kravský zvonek', 'Woodblock', 'Blok', 'Kladívka', 'Palice', 'Tympany', 'Tympán', 'Litały', 'Kotlíkové bubny', 'Velký buben', 'Malý buben', 'Basový buben', 'Vírivý buben', 'Snare drum', 'Tom-tom', 'Floor tom', 'Hi-hat', 'Kybalt', 'Ride', 'Crash', 'Splash', 'China', 'Bell', 'Pedál', 'Pedálový buben', 'Kartáček', 'Štětka', 'Hůl', 'Paličky', 'Stojan', 'Hardware', 'Hi-hat stand', 'Rack', 'Cymbal stand', 'Basový pedál', 'Drum kit', 'Souprava', 'Ride cymbal', 'Crash cymbal', 'China cymbal', 'Splash cymbal', 'Bell cymbal', 'Bowl', 'Crotale', 'Chime', 'Mark tree', 'Hang', 'Steel drum', 'Steelpan', 'Handpan', 'Singing bowl', 'Zvon', 'Zvonek', 'Zvonkohra', 'Karión', 'Carillon', 'Zvonice', 'Žaltář', 'Psalterium', 'Kantele', 'Kannel', 'Gusli', 'Zither', 'Autoharp', 'Dulcimer', 'Cimbalom', 'Cimbál', 'Santur', 'Hammered dulcimer', 'Kobza', 'Loutna', 'Mandolína', 'Mandola', 'Banjo', 'Cavaquinho', 'Čarango', 'Oud', 'Saz', 'Dutar', 'Setar', 'Tambura', 'Veena', 'Sarangi', 'Guitarra', 'Ukulele', 'Baritón', 'Tenor', 'Soprán', 'Koncertní'],
    },
    {
      id: 'konicky', name: 'Koníčky a zábava', icon: '🎮',
      words: ['Rybaření', 'Houbaření', 'Malování', 'Šití', 'Kutilství', 'Zahrádkaření', 'Čtení', 'Tanec', 'Zpěv', 'Fotografování', 'Modelaření', 'Včelaření', 'Akvaristika', 'Puzzle', 'Posilování', 'Běhání', 'Kempování', 'Geocaching', 'Bowling', 'Karaoke', 'Poker', 'Šachy', 'Člověče nezlob se', 'Monopoly', 'Riskuj', 'Piškvorky', 'Sudoku', 'Křížovky', 'Scrabble', 'Aktivky', 'Pexeso', 'Dáma', 'Prší', 'Mariáš', 'Žolík', 'Vrhcáby', 'Go', 'Backgammon', 'Biliár', 'Šipky', 'Kuželky', 'Minigolf', 'Fotbal', 'Hokej', 'Basketbal', 'Volejbal', 'Tenis', 'Ping-pong', 'Badminton', 'Squash', 'Cyklistika', 'Inline', 'Bruslení', 'Lyžování', 'Snowboard', 'Skateboard', 'Kolo', 'Plavání', 'Potápění', 'Šnorchlování', 'Surfing', 'Kitesurfing', 'Windsurfing', 'Veslování', 'Kajak', 'Kanoe', 'Rafting', 'Turistika', 'Horolezectví', 'Bouldering', 'Skalní lezení', 'Lanové parky', 'Jízda na koni', 'Jezdectví', 'Parkour', 'Acro', 'Jóga', 'Pilates', 'Aerobik', 'Zumba', 'Spinning', 'Crossfit', 'Kettlebell', 'Meditace', 'Maluji', 'Kreslení', 'Skicování', 'Grafika', 'Digitální malba', 'Animace', 'Modelování z hlíny', 'Keramika', 'Hrnčířství', 'Drátkování', 'Šperkařství', 'Sklo', 'Výroba svíček', 'Výroba mýdla', 'Origami', 'Papírové modely', 'Puzzlíkování', 'Lego', 'Stavebnice', 'Mechanické stavebnice', 'RC modely', 'Drony', 'Modelářství', 'Plastikové modely', 'Železnice', 'Vlaky', 'Vláčky', 'Tramvaje', 'Historická vozidla', 'Veteráni', 'Sběratelství', 'Známky', 'Mince', 'Bankovky', 'Pohlednice', 'Plakáty', 'Autogramy', 'Figurky', 'Akční figurky', 'Komiksy', 'Manga', 'Knihy', 'Audioknihy', 'Podcasty', 'Filmy', 'Seriály', 'Dokumenty', 'Divadlo', 'Hudba', 'Koncerty', 'Festivaly', 'Gramofon', 'Vinyl', 'CD', 'Kazety', 'Mixování', 'DJ', 'Beatbox', 'Hra na kytaru', 'Hra na klavír', 'Hra na housle', 'Hra na bicí', 'Hra na flétnu', 'Hra na saxofon', 'Ukulele', 'Sbor'],
      hard: ['Cosplay', 'LARP', 'Escape room', 'Lockpicking', 'Origami', 'Robotika', 'Drone racing', 'Kroužkování ptáků', 'Historický šerm', 'Parkour', 'Speedrunning', 'Aquascaping', 'Paludarium', 'Terrarium', 'Vivarium', 'Hydroponie', 'Aeroponie', 'Permakultura', 'Kompostování', 'Vermikompostování', 'Kroužkování', 'Pozorování ptáků', 'Fotografování divoké zvěře', 'Mikrofotografie', 'Astrofotografie', 'Makrofotografie', 'Dlouhá expozice', 'Fotografie s dlouhým ostřením', 'Analogová fotografie', 'Filmová fotografie', 'Cyanotypie', 'Daguerrotypie', 'Mokrý kolodiový proces', 'Kamera obscura', 'Holografie', 'Stereo fotografie', 'Panoramatická fotografie', 'Drone fotografie', 'Underwater fotografie', 'Noční fotografie', 'Světelná malba', 'Light painting', 'Zrcadlovka', 'Bezzrcadlovka', 'Objektiv', 'Tilt-shift', 'Fisheye', 'Teleobjektiv', 'Makroobjektiv', 'Prime', 'Zoom', 'Stabilizátor', 'Gimbal', 'Statív', 'Monopod', 'Uhlíková vlákna', 'Vyjímací filtr', 'ND filtr', 'Polarizační filtr', 'Graduální filtr', 'Sluneční clona', 'Závěrka', 'Clona', 'ISO', 'Manuální režim', 'Raw', 'Lightroom', 'Photoshop', 'HDR', 'Focus stacking', 'High-speed', 'Slow-motion', 'Timelapse', 'Hyperlapse', 'Videografie', 'Střih videa', 'Kolorizace', 'VFX', 'Compositing', 'Rotoscoping', 'Green screen', 'Chroma key', 'Motion capture', '3D modelování', 'Sculpting', 'UV mapping', 'Texturing', 'Rigging', 'Animace', 'Keyframe', 'Procedurální', 'Simulace', 'Particles', 'Fluid', 'Cloth', 'Hair', 'Fur', 'Render', 'Ray tracing', 'Path tracing', 'Global illumination', 'Ambient occlusion', 'Denoise', 'Blender', 'Maya', 'ZBrush', 'Substance', 'Unreal', 'Unity', 'Godot', 'Game design', 'Level design', 'Balancing', 'Prototyping', 'Playtesting', 'Modování her', 'Fan art', 'Concept art', 'Storyboard', 'Kresba', 'Skicování', 'Ink art', 'Kresba tužkou', 'Pastely', 'Olejomalba', 'Akvarel', 'Tempera', 'Kvaš', 'Akryl', 'Koláž', 'Decoupage', 'Asambláž', 'Mozaika', 'Freska', 'Sgrafito', 'Vitráž', 'Tiffany', 'Fusing', 'Lampwork', 'Foukané sklo', 'Katedrála', 'Stained glass', 'Keramika', 'Hrnčířství', 'Tockování', 'Točení', 'Glazura', 'Poleva', 'Firering', 'Raku'],
    },
    {
      id: 'znacky', name: 'Značky', icon: '🏷️',
      words: ['Coca-Cola', 'McDonald\'s', 'Apple', 'Nike', 'Adidas', 'Samsung', 'Toyota', 'Ferrari', 'Mercedes', 'BMW', 'Lego', 'Barbie', 'Disney', 'Google', 'Sony', 'Pepsi', 'H&M', 'Zara', 'Škoda', 'Baťa', 'Volkswagen', 'Audi', 'Porsche', 'Lamborghini', 'McLaren', 'Kia', 'Hyundai', 'Ford', 'Chevrolet', 'Dodge', 'Jeep', 'Tesla', 'Renault', 'Peugeot', 'Citroën', 'Opel', 'Fiat', 'Alfa Romeo', 'Volvo', 'Mazda', 'Nissan', 'Honda', 'Suzuki', 'Subaru', 'Lexus', 'Mini', 'Land Rover', 'Jaguar', 'Bentley', 'Rolls-Royce', 'Aston Martin', 'Bugatti', 'Harley-Davidson', 'Yamaha', 'Kawasaki', 'Ducati', 'Nivea', 'Colgate', 'Oral-B', 'Sensodyne', 'Pantene', 'Gillette', 'Dove', 'Palmolive', 'L\'Oréal', 'Maybelline', 'Avon', 'Oriflame', 'Nestlé', 'Milka', 'Lindt', 'Ferrero', 'Nutella', 'Kinder', 'M&M\'s', 'Snickers', 'Mars', 'Twix', 'KitKat', 'Oreo', 'Lay\'s', 'Pringles', 'Kellogg\'s', 'Nesquik', 'Jacobs', 'Illy', 'Lavazza', 'Tchibo', 'Nescafé', 'Starbucks', 'Red Bull', 'Monster', 'Fanta', 'Sprite', 'Dr Pepper', 'Kofola', 'Vinea', 'Mattoni', 'Evian', 'Danone', 'Activia', 'Yoplait', 'Madeta', 'Olma', 'Penam', 'Emco', 'Radegast', 'Pilsner Urquell', 'Gambrinus', 'Staropramen', 'Kozel', 'Bernard', 'Krušovice', 'Heineken', 'Guinness', 'Corona', 'Stella Artois', 'Budvar', 'Opavia', 'Orion', 'Zora', 'Fidorka', 'Margot', 'Banán v čokoládě', 'Studentská pečeť', 'Horalky', 'Tatranky', 'Kolonáda', 'Mila', 'Bebe', 'Ferrero Rocher', 'Raffaello', 'Mon Cheri', 'Merci', 'Toffifee', 'After Eight', 'Quality Street', 'Lion', 'Bounty', 'Maltesers', 'Mentos', 'Skittles', 'Starburst', 'Haribo', 'Chupa Chups', 'Orbit', 'Trident', 'Wrigley', 'Halls', 'Fisherman\'s Friend'],
      hard: ['Rolex', 'Hermès', 'Rolls-Royce', 'Dyson', 'Chanel', 'Louis Vuitton', 'Patek Philippe', 'Audemars Piguet', 'Jaeger-LeCoultre', 'Vacheron Constantin', 'Breguet', 'Tag Heuer', 'Omega', 'Longines', 'Tissot', 'Seiko', 'Citizen', 'Garmin', 'Fitbit', 'Xiaomi', 'Huawei', 'Motorola', 'Nokia', 'BlackBerry', 'Palm', 'Ericsson', 'Siemens', 'Philips', 'Panasonic', 'Sharp', 'Toshiba', 'Hitachi', 'Mitsubishi', 'Canon', 'Nikon', 'Pentax', 'Leica', 'Olympus', 'Fujifilm', 'Kodak', 'Polaroid', 'GoPro', 'DJI', 'Adobe', 'Microsoft', 'Oracle', 'SAP', 'Salesforce', 'VMware', 'IBM', 'Dell', 'HP', 'Lenovo', 'Acer', 'Asus', 'MSI', 'Razer', 'Corsair', 'Logitech', 'Kingston', 'Sandisk', 'Western Digital', 'Seagate', 'Intel', 'AMD', 'NVIDIA', 'Qualcomm', 'Broadcom', 'MediaTek', 'Texas Instruments', 'TSMC', 'LG', 'TCL', 'Vizio', 'Hisense', 'OnePlus', 'Oppo', 'Vivo', 'Realme', 'Honor', 'Pixel', 'Nexus', 'Xperia', 'Alcatel', 'ZTE', 'BenQ', 'AOC', 'Grundig', 'Miele', 'Bosch', 'Electrolux', 'AEG', 'Zanussi', 'Whirlpool', 'Maytag', 'Frigidaire', 'Gorenje', 'Beko', 'Arçelik', 'Vestel', 'Liebherr', 'Haier', 'Gree', 'Midea', 'Hotpoint', 'Candy', 'Indesit', 'Ariston', 'Smeg', 'DeLonghi', 'Bialetti', 'Moccamaster', 'Jura', 'Nespresso', 'Krups', 'Braun', 'Remington', 'Wahl', 'Babyliss', 'Rowenta', 'Tefal', 'Moulinex', 'Kenwood', 'KitchenAid', 'WMF', 'Fissler', 'Zwilling', 'Silit', 'Le Creuset', 'Staub', 'Lodge', 'Villeroy & Boch', 'Rosenthal', 'Thun', 'Swarovski', 'Preciosa', 'Wedgwood', 'Royal Doulton', 'Portmeirion', 'Riedel', 'Zalto', 'Spiegelau', 'Bormioli', 'Iittala', 'Arabia', 'Marimekko', 'Artek', 'Alza', 'Mall', 'Datart'],
    },
    {
      id: 'slang', name: 'Internet a slang', icon: '💬',
      words: ['Kámoš', 'Kámo', 'Borec', 'Chlápek', 'Frajer', 'Šíbr', 'Vole', 'Prachy', 'Keš', 'Love', 'Fofr', 'Kecy', 'Sranda', 'Pohoda', 'Párty', 'Mazec', 'Bomba', 'Průser', 'Bordel', 'Kšeft', 'Chlast', 'Žrádlo', 'Bašta', 'Buchta', 'Kráska', 'Vopruz', 'Pruda', 'Hustý', 'Klika', 'Smůla', 'Sakra', 'Hergot', 'Kruci', 'Safra', 'Ty jo', 'Klidík', 'Pohodička', 'Jakbysmet', 'Bezva', 'Fakt', 'Voloviny', 'Kraviny', 'Nesmysl', 'Budiž', 'Nazdar', 'Čus', 'Servus', 'Jasně', 'Zdar', 'Čauky', 'Nazdárek', 'Ahojky', 'Zdráva', 'Kořalka', 'Grog', 'Šunt', 'Šmejd', 'Zmetek', 'Krámy', 'Bejvalka', 'Ex', 'Fůra', 'Kupa', 'Spousta', 'Špás', 'Švanda', 'Šmíra', 'Špeh', 'Šmírák', 'Pako', 'Trdlo', 'Ťulpas', 'Křupan', 'Kašpar', 'Šašek', 'Švihák', 'Snob', 'Štramák', 'Štístko', 'Depeše', 'Gramofon', 'Šuškanda', 'Klepy', 'Drby', 'Šílenost', 'Šílenec', 'Blázen', 'Cukrblik', 'Podivín', 'Exot', 'Frflal', 'Bručoun', 'Mračoun', 'Držgrešle', 'Lakomec', 'Skrblík', 'Mazlíček', 'Miláček', 'Beruška', 'Pusa', 'Hubička', 'Tajtrlík', 'Komediant', 'Šaškář', 'Vtipálek', 'Rozumbrada', 'Chytrák', 'Vychytralec', 'Lišák', 'Mazanec', 'Čmuchal', 'Všetečka', 'Drbna', 'Klevetnice', 'Ujetý', 'Posunutý', 'Divný', 'Zvláštní', 'Šeredný', 'Ošklivý', 'Škaredý', 'Fešný', 'Fešák', 'Hezounek', 'Bohém', 'Elegán', 'Vystajlovaný', 'Nagelovaný', 'Nastrojený', 'Vypulírovaný', 'Vyžehlený', 'Uhlazený', 'Povaleč', 'Flákač', 'Lenoch', 'Dříč', 'Pracant', 'Šikula', 'Machr', 'Profík', 'Místr', 'Šprýmař', 'Nemotora', 'Hromotluk', 'Svalovec', 'Statný', 'Břicháč', 'Tlusťoch', 'Baculatý', 'Hubeňour'],
      hard: ['Fuška', 'Melouch', 'Kšeftař', 'Lajdačit', 'Šumařit', 'Pajdat', 'Škobrtnout', 'Hochštapler', 'Podfukář', 'Cajky', 'Pajzl', 'Kneipka', 'Šenk', 'Putyka', 'Bordelárna', 'Kumbal', 'Kutloch', 'Šlofík', 'Chrnět', 'Chrápat', 'Čučet', 'Zírat', 'Okounět', 'Žvanit', 'Breptat', 'Škemrat', 'Fňukat', 'Remcat', 'Prásknout', 'Špiclovat', 'Práskač', 'Vybafnout', 'Ksindl', 'Parchant', 'Darebák', 'Loupežník', 'Lump', 'Mizera', 'Sukničkář', 'Čumil', 'Šlohnout', 'Pucovat', 'Ládovat', 'Štosovat', 'Žvatlat', 'Blebetat', 'Blábolit', 'Koktat', 'Šprtat', 'Biflovat', 'Dřít', 'Makat', 'Kumpán', 'Parťák', 'Padák', 'Ulejvák', 'Fígl', 'Chlácholit', 'Ušmudlaný', 'Frmol', 'Drbárna', 'Prkotina', 'Pitomost', 'Zmatený', 'Zblbnutý', 'Frajerka', 'Bába', 'Kočka', 'Kočička', 'Puberťák', 'Chytráček', 'Fikaný', 'Vychytralý', 'Kejkle', 'Machinace', 'Utrousit', 'Naštvat se', 'Špička', 'Nadupaný', 'Vymazlený', 'Špičkový', 'Excelentní', 'Bezkonkurenční', 'Perfektní', 'Skvostný', 'Fantastický', 'Úžasný', 'Báječný', 'Nádherný', 'Kouzelný', 'Kapitální', 'Špásovat', 'Kravál', 'Šramot', 'Lomoz', 'Čurbes', 'Mišmaš', 'Kumšt', 'Rejža', 'Fajnový', 'Luxusní', 'Bublina', 'Prkno', 'Železo', 'Fofrovat', 'Rychlit', 'Drbanec', 'Škaredý', 'Fešanda', 'Kašulka', 'Hubatý', 'Výřečný', 'Tlachapoud', 'Ztrouchnivět', 'Zkrachovat', 'Ztratit nervy', 'Přepracovaný', 'Nafoukanec', 'Povýšenec', 'Ješita', 'Kaskadér', 'Akrobat', 'Kejklíř', 'Cirkusák', 'Komediantka', 'Bacha', 'Štelovat', 'Křupík', 'Skopičiny', 'Hlouposti', 'Šarapatka', 'Klídek', 'Štramák', 'Protivný', 'Zákeřný', 'Vychytralá', 'Rozpustilý', 'Šibal', 'Zalíbení', 'Všímat si', 'Ošidit', 'Podvést', 'Šidit', 'Vyfouknout', 'Přechytračit', 'Napálit', 'Okrást', 'Vydřiduch', 'Lichvář', 'Hamižný'],
    },
    {
      id: 'vesmir', name: 'Vesmír', icon: '🚀',
      words: ['Slunce', 'Měsíc', 'Hvězda', 'Planeta', 'Země', 'Mars', 'Venuše', 'Merkur', 'Jupiter', 'Saturn', 'Uran', 'Neptun', 'Pluto', 'Kometa', 'Asteroid', 'Meteor', 'Meteorit', 'Galaxie', 'Mléčná dráha', 'Černá díra', 'Mlhovina', 'Souhvězdí', 'Raketa', 'Raketoplán', 'Kosmická loď', 'Družice', 'Satelit', 'Kosmonaut', 'Astronaut', 'Skafandr', 'Přilba', 'Beztíže', 'Gravitace', 'Vesmír', 'Kosmos', 'Obloha', 'Hvězdárna', 'Dalekohled', 'Teleskop', 'Vesmírná stanice', 'Start', 'Přistání', 'Oběžná dráha', 'Orbita', 'Rychlost', 'Modul', 'Posádka', 'Řídicí středisko', 'Výstup do vesmíru', 'Světlo', 'Teplota', 'Vakuum', 'Plyn', 'Prach', 'Voda', 'Led', 'Skála', 'Kráter', 'Sopka', 'Mimozemšťan', 'Marťan', 'Úplněk', 'Zatmění Slunce', 'Zatmění Měsíce', 'Polární záře', 'Sluneční vítr', 'Sluneční erupce', 'Sluneční skvrna', 'Světelný rok', 'Sluneční soustava', 'Asteroidní pás', 'Kuiperův pás', 'Oortův oblak', 'Velký třesk', 'Supernova', 'Neutronová hvězda', 'Bílý trpaslík', 'Červený obr', 'Exoplaneta', 'Mimozemský život', 'Zvěrokruh', 'Beran', 'Býk', 'Blíženci', 'Rak', 'Lev', 'Panna', 'Váhy', 'Štír', 'Střelec', 'Kozoroh', 'Vodnář', 'Ryby', 'Velká medvědice', 'Malý medvěd', 'Orion', 'Kasiopeja', 'Andromeda', 'Vega', 'Polárka', 'Sirius', 'Sonda', 'Měsíční fáze', 'Meziplanetární', 'Kosmická rychlost', 'Odstředivá síla', 'Přitažlivost', 'Zemská atmosféra', 'Magnetické pole', 'Planetka', 'Meteorický roj', 'Padající hvězda', 'Kosmický prach', 'Vesmírná turistika', 'Let do vesmíru', 'Nosná raketa', 'Palivo', 'Raketový motor', 'Sestup', 'Přistávací modul', 'Vozítko', 'Mars rover', 'Sonda Voyager', 'Družice GPS', 'Telekomunikační družice', 'Meteorologická družice', 'Astronomická jednotka', 'Obíhání', 'Rotace', 'Osa', 'Rovnodennost', 'Slunovrat', 'Hvězdný den', 'Sluneční den', 'Přestupný rok', 'Příliv', 'Odliv', 'Přílivová vlna', 'Mezinárodní vesmírná stanice', 'Hubbleův dalekohled', 'Startovací rampa', 'Kosmodrom', 'Odpočítávání', 'Zážeh motorů', 'Vynášení nákladu', 'Dokování', 'Spojení s lodí', 'Odpoutání', 'Sestupový modul', 'Přistávací plocha'],
      hard: ['Titan', 'Europa', 'Io', 'Ganymed', 'Callisto', 'Phobos', 'Deimos', 'Enceladus', 'Triton', 'Charon', 'Rhea', 'Titania', 'Oberon', 'Mimas', 'Tethys', 'Dione', 'Iapetus', 'Hyperion', 'Miranda', 'Ariel', 'Umbriel', 'Nereid', 'Proteus', 'Amalthea', 'Thebe', 'Phoebe', 'Janus', 'Epimetheus', 'Atlas', 'Prometheus', 'Pandora', 'Calypso', 'Telesto', 'Helene', 'Makemake', 'Haumea', 'Eris', 'Sedna', 'Orcus', 'Quaoar', 'Gonggong', 'Varda', 'Salacia', 'Ceres', 'Vesta', 'Pallas', 'Hygiea', 'Eros', 'Gaspra', 'Ida', 'Betelgeuse', 'Rigel', 'Aldebaran', 'Antares', 'Deneb', 'Altair', 'Procyon', 'Capella', 'Arcturus', 'Castor', 'Pollux', 'Regulus', 'Spica', 'Fomalhaut', 'Dubhe', 'Merak', 'Algol', 'Mizar', 'Alkaid', 'Perseus', 'Pegasus', 'Draco', 'Ophiuchus', 'Aquila', 'Cygnus', 'Lyra', 'Hercules', 'Boötes', 'Corona Borealis', 'Triangulum', 'Phoenix', 'Tucana', 'Pavo', 'Grus', 'Hydra', 'Centaurus', 'Scorpius', 'Canis Major', 'Canis Minor', 'Pulsar', 'Kvasar', 'Nova', 'Hnědý trpaslík', 'Dvojhvězda', 'Proměnná hvězda', 'Cefeida', 'Hvězdokupa', 'Planetární mlhovina', 'Kosmické záření', 'Sluneční koróna', 'Chromosféra', 'Fotosféra', 'Planetární prstenec', 'Měsíční moře', 'Zodiakální světlo', 'Rocheova mez', 'Lagrangeův bod', 'Červený posun', 'Dopplerův jev', 'Spektrální třída', 'Hlavní posloupnost', 'Bílá díra', 'Červí díra', 'Sputnik', 'Vostok', 'Sojuz', 'Gemini', 'Apollo', 'Atlantis', 'Endeavour', 'Discovery', 'Columbia', 'Challenger', 'Voyager 1', 'Voyager 2', 'Pioneer', 'Mariner', 'Viking', 'Cassini', 'Huygens', 'Galileo', 'Juno', 'New Horizons', 'Dawn', 'Rosetta', 'Philae', 'Messenger', 'Curiosity', 'Perseverance', 'Ingenuity', 'Hubble', 'James Webb', 'Kepler', 'Chandra', 'Spitzer', 'TESS', 'Gaia', 'Parker Solar Probe', 'Saturn V', 'Energia'],
    },
    {
      id: 'priroda', name: 'Příroda', icon: '🌿',
      words: ['Les', 'Louka', 'Pole', 'Hora', 'Údolí', 'Řeka', 'Potok', 'Rybník', 'Jezero', 'Moře', 'Oceán', 'Pobřeží', 'Pláž', 'Útes', 'Skála', 'Jeskyně', 'Kaňon', 'Poušť', 'Džungle', 'Prales', 'Bažina', 'Mokřina', 'Tundra', 'Tajga', 'Step', 'Ledovec', 'Duna', 'Vodopád', 'Gejzír', 'Sopka', 'Pramen', 'Jaro', 'Léto', 'Podzim', 'Zima', 'Déšť', 'Sníh', 'Kroupy', 'Mlha', 'Vítr', 'Bouřka', 'Blesk', 'Hrom', 'Duha', 'Mráz', 'Jinovatka', 'Rosa', 'Oblak', 'Mrholení', 'Přeháňka', 'Vánice', 'Uragán', 'Tajfun', 'Tornádo', 'Vichřice', 'Svítání', 'Soumrak', 'Západ slunce', 'Východ slunce', 'Strom', 'Dub', 'Buk', 'Smrk', 'Borovice', 'Jedle', 'Modřín', 'Bříza', 'Lípa', 'Javor', 'Jasan', 'Olše', 'Topol', 'Vrba', 'Kaštan', 'Květ', 'Květina', 'Růže', 'Tulipán', 'Sedmikráska', 'Pampeliška', 'Kopretina', 'Slunečnice', 'Chrpa', 'Vlčí mák', 'Heřmánek', 'Levandule', 'Máta', 'Rozmarýn', 'Tymián', 'Kopřiva', 'Bodlák', 'Ostružina', 'Maliník', 'Borůvčí', 'Brusinka', 'Houba', 'Hřib', 'Muchomůrka', 'Liška', 'Kozák', 'Křemenáč', 'Bedla', 'Tráva', 'Mech', 'Kapradí', 'Rákos', 'Orobinec', 'Šťovík', 'Jetel', 'Žito', 'Pšenice', 'Ječmen', 'Oves', 'Kukuřice', 'Řepka', 'Motýl', 'Včela', 'Mravenec', 'Beruška', 'Žížala', 'Šnek', 'Slimák', 'Žába', 'Ještěrka', 'Užovka', 'Bobr', 'Hnízdo', 'Peří', 'Vejce', 'Pěšina', 'Stezka', 'Rozcestí', 'Mýtina', 'Paseka', 'Houština', 'Křoví', 'Mez', 'Stráň', 'Rokle', 'Žleb', 'Pastvina', 'Vinice', 'Sad'],
      hard: ['Ekosystém', 'Biotop', 'Biodiverzita', 'Potravní řetězec', 'Fotosyntéza', 'Rozklad', 'Humus', 'Kompost', 'Půda', 'Hornina', 'Nerost', 'Minerál', 'Křemen', 'Žula', 'Vápenec', 'Břidlice', 'Pískovec', 'Čedič', 'Rula', 'Mramor', 'Granit', 'Bazalt', 'Obsidián', 'Jaspis', 'Achát', 'Tyrkys', 'Opál', 'Sůl kamenná', 'Uhlí', 'Ropa', 'Zemní plyn', 'Rašelina', 'Povodí', 'Soutok', 'Prameniště', 'Ústí', 'Delta', 'Meandr', 'Peřej', 'Tůň', 'Vodní nádrž', 'Přehrada', 'Podnebí', 'Monzun', 'Pasát', 'Inverze', 'Fronta', 'Tlaková výše', 'Tlaková níže', 'Vlhkost', 'Rosný bod', 'Srážky', 'Permafrost', 'Zvětrávání', 'Eroze', 'Sedimentace', 'Tektonika', 'Zlom', 'Vrása', 'Pohoří', 'Náhorní plošina', 'Podhůří', 'Lavina', 'Sesuv', 'Moréna', 'Foehn', 'Úpal', 'Úžeh', 'Sasanka', 'Sněženka', 'Krokus', 'Narcis', 'Hyacint', 'Lilie', 'Mečík', 'Jiřina', 'Chryzantéma', 'Pivoňka', 'Měsíček', 'Hledík', 'Petúnie', 'Muškáty', 'Fuchsie', 'Begonie', 'Habr', 'Jilm', 'Jírovec', 'Platan', 'Akácie', 'Eukalyptus', 'Baobab', 'Sekvoje', 'Ginkgo', 'Tis', 'Cypřiš', 'Jalovec', 'Šeřík', 'Krystal', 'Karbonát', 'Zvrstvení', 'Ruly', 'Kotel', 'Kar', 'Meandrování', 'Stěna', 'Srázy', 'Žlab', 'Násep', 'Násyp', 'Kamenolom', 'Lom', 'Písek', 'Štěrk', 'Hlína', 'Jíl', 'Sprej', 'Suť', 'Balvan', 'Obal', 'Koruna stromu', 'Kmen', 'Kořen', 'Větve', 'Listí', 'Jehličí', 'Šišky', 'Žaludy', 'Bukvice', 'Kaštany', 'Bobule', 'Plody', 'Semena', 'Pyl', 'Med', 'Voskovka', 'Pírko', 'Obilí', 'Zelí', 'Řepa', 'Brambory', 'Mrkev', 'Cibule', 'Česnek', 'Petržel', 'Celer', 'Pór', 'Hrách', 'Fazole', 'Čočka', 'Hřib smrkový'],
    },
    {
      id: 'te', name: 'Tělo a zdraví', icon: '🩺',
      words: ['Hlava', 'Obličej', 'Čelo', 'Brada', 'Tvář', 'Čelist', 'Lícní kost', 'Nos', 'Ucho', 'Oko', 'Obočí', 'Řasy', 'Víčko', 'Zornice', 'Ústa', 'Rty', 'Jazyk', 'Zub', 'Dáseň', 'Patro', 'Mandle', 'Hlas', 'Krk', 'Hrdlo', 'Hrtan', 'Průdušky', 'Plíce', 'Srdce', 'Mozek', 'Žaludek', 'Játra', 'Ledviny', 'Slinivka', 'Slezina', 'Žlučník', 'Střeva', 'Jícen', 'Kost', 'Sval', 'Kůže', 'Nehet', 'Vlasy', 'Ruka', 'Prst', 'Palec', 'Ukazováček', 'Malíček', 'Dlaň', 'Zápěstí', 'Loket', 'Ramenní kloub', 'Paže', 'Předloktí', 'Hrudník', 'Břicho', 'Pupík', 'Záda', 'Páteř', 'Bedra', 'Sedadlo', 'Koleno', 'Stehno', 'Lýtko', 'Kotník', 'Noha', 'Chodidlo', 'Pata', 'Špička', 'Žíla', 'Tepna', 'Krev', 'Kostní dřeň', 'Lymfatické uzliny', 'Bránice', 'Pohyb', 'Dýchání', 'Kašel', 'Kýchání', 'Škytání', 'Zívání', 'Únava', 'Spánek', 'Snít', 'Snění', 'Chuť', 'Vůně', 'Pocit', 'Bolest', 'Horečka', 'Zánět', 'Lékař', 'Zdravotní sestra', 'Zubní lékař', 'Oční lékař', 'Dětský lékař', 'Praktický lékař', 'Nemocnice', 'Poliklinika', 'Ambulance', 'Ordinace', 'Pohotovost', 'Záchranka', 'Sanitka', 'Léky', 'Tableta', 'Sirup', 'Kapky', 'Injekce', 'Impulz', 'Obvaz', 'Náplast', 'Teploměr', 'Tlakoměr', 'Tlak', 'Puls', 'Váha', 'Výška', 'Rehabilitace', 'Cvičení', 'Rozcvička', 'Vitamín', 'Voda', 'Zdraví', 'Kvalita života', 'Kontrola u lékaře', 'Prevence', 'Očkování', 'Imunita', 'Odpočinek', 'Relaxace', 'Stres', 'Nálada', 'Pohoda', 'Vyvážená strava', 'Chůze', 'Běh', 'Plavání', 'Posilování', 'Protahování', 'Hydratace', 'Zdravý životní styl', 'Denní režim', 'Biosignály', 'Hormony', 'Mozková činnost', 'Reflexy', 'Smysly', 'Zrak', 'Sluch', 'Čich'],
      hard: ['Kostrč', 'Lopatka', 'Klíční kost', 'Žebra', 'Obratel', 'Krční páteř', 'Hrudní páteř', 'Bederní páteř', 'Křížová kost', 'Mícha', 'Chrupavka', 'Vazy', 'Šlachy', 'Meniskus', 'Lýtková kost', 'Holenní kost', 'Stehenní kost', 'Pánev', 'Kyslík', 'Oxid uhličitý', 'Kyslík v krvi', 'Červené krvinky', 'Bílé krvinky', 'Krevní destičky', 'Plazma', 'Krevní skupina', 'Krevní oběh', 'Malý oběh', 'Velký oběh', 'Systola', 'Diastola', 'Komora', 'Síň', 'Chlopeň', 'Předsíň', 'Aorta', 'Dutá žíla', 'Karotida', 'Tepenný oblouk', 'Alveoly', 'Průdušnice', 'Hlasivky', 'Hrtanová příklopka', 'Polykání', 'Trávení', 'Sliny', 'Žluč', 'Inzulin', 'Hormon', 'Adrenalin', 'Přenašeč', 'Imunita', 'Protilátka', 'Antigen', 'Vakcína', 'Očkování', 'Imunizace', 'Alergie', 'Astma', 'Cukrovka', 'Vysoký krevní tlak', 'Cholesterol', 'Migréna', 'Epilepsie', 'Revma', 'Artritida', 'Osteoporóza', 'Deprese', 'Úzkost', 'Nespavost', 'Spánková apnoe', 'Rýma', 'Angína', 'Chřipka', 'Nachlazení', 'Zánět průdušek', 'Zánět plic', 'Zánět močových cest', 'Apendicitida', 'Žlučníkové kameny', 'Ledvinové kameny', 'Ateroskleróza', 'Infarkt', 'Mrtvice', 'Cévní mozková příhoda', 'Diabetická koma', 'Seleninová krize', 'Vyšetření', 'Prohlídka', 'Krevní test', 'Močový test', 'RTG', 'Ultrazvuk', 'Magnetická rezonance', 'Počítačová tomografie', 'EKG', 'EEG', 'Endoskopie', 'Koloskopie', 'Mamografie', 'Biopsie', 'Anamnéza', 'Diagnóza', 'Prognóza', 'Léčba', 'Terapie', 'Antibiotika', 'Protizánětlivé léky', 'Bolestivé léky', 'Anestézie', 'Celková anestezie', 'Místní anestezie', 'Chirurgie', 'Operace', 'Stehy', 'Sádra', 'Dlaha', 'Berle', 'Invalidní vozík', 'Proteza', 'Transplantace', 'Dárcovství krve', 'První pomoc', 'Umělé dýchání', 'Nepřímá masáž srdce', 'Defibrilátor', 'Kyslíková maska', 'Oxygenoterapie', 'Dialýza', 'Inkubátor', 'Monitor', 'Kapačka', 'Infuze', 'Nutriční podpora', 'Dieta', 'Stravování', 'Výživa', 'Zdravý životní styl', 'Prevence', 'Skríning', 'Rekonvalescence', 'Karanténa', 'Izolace', 'Klinika', 'Sanitka', 'Záchranný systém', 'Lékárna', 'Recept', 'Předpis', 'Generikum'],
    },
    {
      id: 'domacnost', name: 'Domácnost', icon: '🏠',
      words: ['Lednice', 'Mrazák', 'Sporák', 'Trouba', 'Mikrovlnka', 'Myčka nádobí', 'Pračka', 'Sušička', 'Vysavač', 'Nůž', 'Vidlička', 'Lžíce', 'Talíř', 'Hrnek', 'Sklenice', 'Šálek', 'Mísa', 'Pánev', 'Hrnec', 'Kastrol', 'Poklička', 'Vařečka', 'Naběračka', 'Síto', 'Cedník', 'Struhadlo', 'Škrabka', 'Prkénko', 'Váleček', 'Metla', 'Mixér', 'Mlýnek', 'Toustovač', 'Rychlovarná konvice', 'Kávovar', 'Tlakový hrnec', 'Pekáč', 'Plech', 'Koště', 'Smeták', 'Lopatka', 'Mop', 'Kyblík', 'Hadr', 'Houba', 'Utěrka', 'Žínka', 'Kartáč', 'Štětec', 'Žehlička', 'Žehlící prkno', 'Stůl', 'Židle', 'Skříň', 'Komoda', 'Polička', 'Regál', 'Postel', 'Matrace', 'Peřina', 'Polštář', 'Deka', 'Přikrývka', 'Povlak', 'Prostěradlo', 'Závěs', 'Rolety', 'Žaluzie', 'Koberec', 'Předložka', 'Zrcadlo', 'Lustr', 'Stolní lampa', 'Věšák', 'Ramínko', 'Umyvadlo', 'Vana', 'Sprcha', 'Záchod', 'Toaletní papír', 'Kartáček na zuby', 'Zubní pasta', 'Mýdlo', 'Šampon', 'Sprchový gel', 'Ručník', 'Osuška', 'Župan', 'Kolíček na prádlo', 'Koš na prádlo', 'Odpadkový koš', 'Popelnice', 'Dveře', 'Okno', 'Zámek', 'Klíč', 'Zvonek', 'Vypínač', 'Zásuvka', 'Žárovka', 'Zapalovač', 'Svíčka', 'Petrolejka', 'Baterka', 'Lékárnička', 'Nůžky', 'Lepidlo', 'Izolepa', 'Provázek', 'Šicí potřeby', 'Jehla', 'Nit', 'Knoflík', 'Zip', 'Kapsa', 'Věšák na kabáty', 'Háček', 'Hřebík', 'Šroub', 'Matice', 'Podložka', 'Vrták', 'Vrut', 'Hmoždinka', 'Kladivo', 'Kleště', 'Šroubovák', 'Izolační páska', 'Klíče', 'Řetěz', 'Řetízek', 'Kšandy', 'Šňůra', 'Provaz', 'Motouz', 'Pytel', 'Taška', 'Batoh', 'Kufr', 'Kabelka', 'Peněženka', 'Deštník', 'Rukavice', 'Šála', 'Čepice', 'Klobouk', 'Boty', 'Bačkory', 'Sandály', 'Přezůvky'],
      hard: ['Chladnička', 'Mraznička', 'Automatická pračka', 'Parní generátor', 'Robotský vysavač', 'Extrakční digestoř', 'Varná deska', 'Indukční deska', 'Keramická deska', 'Horkovzdušná trouba', 'Konvekční trouba', 'Parní trouba', 'Zavařovací hrnec', 'Papiňák', 'Fritovací hrnec', 'Remoska', 'Smažič', 'Toustovač sendvičový', 'Vaflovač', 'Gril', 'Grillovací pánev', 'Wok pánev', 'Kastrol na těstoviny', 'Rýžovar', 'Zeleninový steamer', 'Zavařovač', 'Konzervárna', 'Mlékárenský přístroj', 'Odstředivka na med', 'Mlýnek na kávu', 'Mlýnek na maso', 'Struhadlo na zeleninu', 'Krouhač', 'Kráječ na chleba', 'Elektrický nůž', 'Elektrický šlehač', 'Ruční mixér', 'Stolní mixér', 'Robot s nádobou', 'Kuchyňský robot', 'Hoblovací kráječ', 'Vykrajovačka', 'Formičky', 'Rádlo', 'Váleček na nudle', 'Stroj na nudle', 'Kolovrátek', 'Sekáček na maso', 'Palice na maso', 'Mačkadlo na brambory', 'Šťouchadlo', 'Vývrtka', 'Otvírák', 'Kleště na led', 'Ledovač', 'Formička na led', 'Bublifuk', 'Větrník', 'Hula hop', 'Skládačka', 'Kartičky', 'Gumičky', 'Prstýnky', 'Náušnice', 'Náramek', 'Řetízek na krk', 'Přívěsek', 'Spona', 'Sponečka', 'Vlásnička', 'Kravata na šaty', 'Náhrdelník', 'Broskev', 'Prsten', 'Zásnubní prsten', 'Snubní prsten', 'Hodinky', 'Náramkové hodinky', 'Kapesní hodinky', 'Budík', 'Kyvadlové hodiny', 'Sluneční hodiny', 'Přesýpací hodiny', 'Stopky', 'Kuchyňská minutka', 'Teploměr', 'Tlakoměr', 'Měrka na krevní tlak', 'Hmotnostní váha', 'Kuchyňská váha', 'Osobní váha', 'Metr', 'Měřicí páska', 'Olovnice', 'Vodováha', 'Úhelník', 'Pravítko', 'Kružítko', 'Sklonoměr', 'Úhloměr', 'Posuvné měřítko', 'Mikrometr', 'Digitální měřidlo', 'Laserový dálkoměr', 'Detektor napětí', 'Zkoušečka', 'Fázovka', 'Multimetr', 'Ampérmetr', 'Voltmetr', 'Ohmmetr', 'Testovací kabel', 'Pájka', 'Páječka', 'Cín', 'Kalafuna', 'Tavná pistole', 'Silikonová pistole', 'Izolační páska', 'Těsnicí páska', 'PTFE páska', 'Silikon', 'Montážní pěna', 'Tmel', 'Epoxid', 'Lepidlo v tyčince', 'Dvoukomponentní lepidlo', 'Superglue', 'Kleště štípací', 'Kombinované kleště', 'Štípací kleště', 'Kleště na očka', 'Kleště na prsteny', 'Vodní kleště', 'Klíč na trubky', 'Hasební klíč', 'Imbusový klíč', 'Torx klíč', 'Nástavec na šroubovák', 'Bity', 'Vrták do kovu', 'Vrták do dřeva', 'Korunka', 'Hmoždinka', 'Vrut do dřeva', 'Vrut do sádrokartonu', 'Šroub do kovu', 'Matka', 'Podložka podložka', 'Pojistná matice'],
    },
    {
      id: 'skola', name: 'Škola', icon: '🎓',
      words: ['Učitel', 'Učitelka', 'Žák', 'Žákyně', 'Student', 'Studentka', 'Třída', 'Učebna', 'Lavice', 'Tabule', 'Křída', 'Fix na tabuli', 'Houba', 'Židle', 'Učitelský stůl', 'Ředitel', 'Ředitelna', 'Zástupce ředitele', 'Třídní učitel', 'Výchovný poradce', 'Školník', 'Jídelna', 'Družina', 'Šatna', 'Chodba', 'Schody', 'Tělocvična', 'Hřiště', 'Školní dvůr', 'Knihovna', 'Sborovna', 'Kabinet', 'Zvonek', 'Rozvrh hodin', 'Přestávka', 'Hodina', 'Suplování', 'Doučování', 'Kroužek', 'Exkurze', 'Výlet', 'Škola v přírodě', 'Lyžařský kurz', 'Maturita', 'Zkouška', 'Písemka', 'Test', 'Diktát', 'Sloh', 'Referát', 'Prezentace', 'Projekt', 'Domácí úkol', 'Žákovská knížka', 'Vysvědčení', 'Známka', 'Jednička', 'Dvojka', 'Trojka', 'Čtyřka', 'Pětka', 'Pochvala', 'Poznámka', 'Důtka', 'Matematika', 'Čeština', 'Angličtina', 'Dějepis', 'Zeměpis', 'Přírodopis', 'Fyzika', 'Chemie', 'Hudební výchova', 'Výtvarná výchova', 'Tělesná výchova', 'Informatika', 'Občanská výchova', 'Cizí jazyk', 'Němčina', 'Francouzština', 'Ruština', 'Latina', 'Filosofie', 'Psychologie', 'Ekonomie', 'Biologie', 'Genetika', 'Astronomie', 'Pero', 'Tužka', 'Propiska', 'Guma', 'Pravítko', 'Úhloměr', 'Kružítko', 'Nůžky', 'Lepidlo', 'Fixy', 'Pastelky', 'Voskovky', 'Vodovky', 'Tempery', 'Štětec', 'Sešit', 'Blok', 'Zápisník', 'Diář', 'Obal na sešit', 'Desky', 'Složka', 'Aktovka', 'Batoh', 'Brašna', 'Penál', 'Pouzdro', 'Svačinový box', 'Mateřská škola', 'Základní škola', 'Střední škola', 'Gymnázium', 'Učiliště', 'Vysoká škola', 'Univerzita', 'Fakulta', 'Kolej', 'Menza', 'Zkouškové', 'Promoce', 'Bakalář', 'Magistr', 'Doktor', 'Profesor', 'Docenta', 'Asistent', 'Cvičící', 'Přednášející', 'Rektor', 'Děkan', 'Kvestor', 'Stipendium', 'Kredit', 'Přednáška', 'Cvičení', 'Seminář', 'Seminárka', 'Vedoucí práce', 'Oponent'],
      hard: ['Přijímací zkoušky', 'Didaktický test', 'Písemná zkouška', 'Ústní zkouška', 'Státní maturita', 'Zápočet', 'Státnice', 'Dizertační práce', 'Habilitační práce', 'Rigorózní řízení', 'Imatrikulace', 'Inaugurace', 'Katedra', 'Ústav', 'Rektorát', 'Děkanát', 'Studijní oddělení', 'Tutoring', 'Mentoring', 'Prospol', 'Adaptační kurz', 'Exkurze školní', 'Praktikum', 'Laboratorní cvičení', 'Výukový software', 'Elektronická žákovská', 'Školní řád', 'Klasifikační řád', 'Výchovná opatření', 'Pochvala třídního', 'Napomenutí třídního', 'Důtka ředitele', 'Podmíněné vyloučení', 'Vyloučení ze studia', 'Přestup', 'Přijetí', 'Odvolání', 'Hlasování komise', 'Protokol o zkoušce', 'Zkušební komise', 'Předseda komise', 'Tajemník komise', 'Člen komise', 'Oponentní posudek', 'Posudek vedoucího', 'Hodnocení práce', 'Obhajoba', 'Prezentace výsledků', 'Plagát', 'Výzkum', 'Vědecká práce', 'Publikace', 'Článek', 'Konference', 'Přednáškový sál', 'Auditorium', 'Amfiteátr', 'Laboratoř', 'Specializovaná učebna', 'Počítačová učebna', 'Jazyková učebna', 'Učebna pro dílny', 'Truhlárna', 'Kovárna', 'Učebna chemie', 'Učebna fyziky', 'Učebna biologie', 'Přírodovědný kabinet', 'Hudební kabinet', 'Výtvarný ateliér', 'Keramická dílna', 'Školní pozemek', 'Školní zahrada', 'Školní hřiště', 'Sportovní hala', 'Plavecký bazén', 'Kluziště', 'Školní dvůr', 'Atletická dráha', 'Doskočiště', 'Pískoviště', 'Švédská bedna', 'Kůň na gymnastiku', 'Hrazda', 'Kladina', 'Žíněnka', 'Štafle', 'Žebřiny', 'Kroužky', 'Medicinbal', 'Švihadlo', 'Míč', 'Basketbalový koš', 'Síť', 'Branka', 'Píšťalka', 'Stopky', 'Chronometr', 'Tabulový fix', 'Laserové ukazovátko', 'Dataprojektor', 'Interaktivní tabule', 'Zpětný projektor', 'Promítací plátno', 'Audiokazeta', 'Učebnice', 'Pracovní sešit', 'Čítanka', 'Slabikář', 'Atlas', 'Slovník', 'Český slovník', 'Anglicko-český slovník', 'Gramatika', 'Cvičebnice', 'Přehledová tabulka', 'Mapa', 'Glóbus', 'Zeměpisná mapa', 'Historická mapa', 'Nástěnná mapa', 'Výukový plakát', 'Pexeso', 'Kartičky', 'Didaktická hra', 'Křížovka', 'Osmisměrka', 'Kvíz', 'Testovací sešit', 'Záznamový arch', 'Zápisový lístek', 'Tiskopis', 'Formulář', 'Přihláška', 'Potvrzení', 'Razítko', 'Kontrolní otázky', 'Zkušební otázky', 'Osnova', 'Sylabus', 'Plán výuky', 'Rozvrh zkoušek', 'Zkušební termín', 'Zápis', 'Index', 'Výkaz', 'Protokol', 'Doklad o studiu', 'Diplom', 'Vysokoškolský diplom'],
    },
    {
      id: 'zahraj', name: 'Zahraj to!', icon: '🎭', pantomime: true,
      words: ['Karty', 'Kostky', 'Šachy', 'Dáma', 'Člověče, nezlob se', 'Puzzle', 'Lego', 'Stavebnice', 'Panenka', 'Medvídek', 'Autíčko', 'Vláček', 'Loutka', 'Maňásek', 'Hračka', 'Hřiště', 'Houpačka', 'Klouzačka', 'Prolézačka', 'Pískoviště', 'Kolotoč', 'Trampolína', 'Švihadlo', 'Gumička', 'Kuličky', 'Na honěnou', 'Na schovávanou', 'Na babu', 'Na slepou bábu', 'Na sochy', 'Na obchod', 'Na rodinu', 'Na školu', 'Na doktora', 'Na hasiče', 'Na vojáky', 'Na indiány', 'Na piráty', 'Na princezny', 'Na rytíře', 'Na auta', 'Monopoly', 'Risk', 'Osadníci z Katanu', 'Scrabble', 'Pexeso', 'Černý Petr', 'Prší', 'Kvarteto', 'Aktivity', 'Tabu', 'Česko', 'Lodě', 'Mlýn', 'Domino', 'Žolíky', 'Kanasta', 'Poker', 'Ruleta', 'Šarády', 'Pantomima', 'Kufr', 'Město, jméno, zvíře, věc', 'Tichá pošta', 'Bingo', 'Hádej, kdo jsem', 'Mafie', 'Vybíjená', 'Kopaná', 'Přehazovaná', 'Badminton', 'Ping-pong', 'Tenis', 'Volejbal', 'Házená', 'Florbal', 'Nohejbal', 'Minigolf', 'Bowling', 'Kuželky', 'Kulečník', 'Šipky', 'Frisbee', 'Petanque', 'Kolo', 'Koloběžka', 'Brusle', 'Skateboard', 'Sáňky', 'Boby', 'Lyže', 'Snowboard', 'Kluziště', 'Koulovačka', 'Sněhulák', 'Pouštění draka', 'Dračí kámen', 'Míč', 'Balon', 'Nafukovací balón', 'Vodní pistole', 'Mýdlové bubliny', 'Bublifuk', 'Modelína', 'Plastelína', 'Rubikova kostka', 'Hlavolam', 'Sudoku', 'Křížovka', 'Osmisměrka', 'Hádanka', 'Rébus', 'Létající talíř', 'Švédská bedna', 'Lano', 'Běh', 'Skákání', 'Poskok', 'Tanec', 'Zpěv', 'Převlek', 'Maskování', 'Představení', 'Divadlo', 'Pohádka', 'Bajka', 'Zvířátka', 'Rytíři', 'Princezny', 'Draci', 'Čarodějnice', 'Roboti', 'Mimozemšťani', 'Superhrdinové', 'Policisté', 'Hasiči', 'Lékaři', 'Kuchaři', 'Zedníci', 'Fotograf', 'Modelka', 'Hvězda', 'Sportovec', 'Soudce', 'Advokát', 'Šašek', 'Klaun', 'Žonglér', 'Akrobat', 'Kouzelník'],
      hard: ['Člověče, nezlob se', 'Mlýnek', 'Kanasta', 'Rámíčková hra', 'Vrhcáby', 'Backgammon', 'Mahjong', 'Go', 'Mancala', 'Kalaha', 'Tangram', 'Pentomino', 'Soma kostka', 'Abalone', 'Quoridor', 'Carcassonne', 'Dixit', 'Karkasón', 'Brettspiel', 'Wargame', 'Miniatury', 'Figurky', 'Žetony', 'Kostičky', 'Herní deska', 'Herní pole', 'Start', 'Cíl', 'Bank', 'Dobírací hromádka', 'Odkládací hromádka', 'Eskamotáž', 'Iluzionista', 'Bravura', 'Extempore', 'Improvizace', 'Improvizovaná scénka', 'Mimika', 'Gesta', 'Pohybová hra', 'Rytmická hra', 'Zpěvná hra', 'Prstová hra', 'Recepční hra', 'Turnaj', 'Soutěž', 'Vyřazovací', 'Kolo', 'Rozlosování', 'Pavouk', 'Zápas', 'Set', 'Geme', 'Smíšená čtyřhra', 'Dvojhra', 'Čtyřhra', 'Přihrávka', 'Střela', 'Gól', 'Branka', 'Rozhodčí', 'Hlavní rozhodčí', 'Čárový rozhodčí', 'Delegát', 'Trenér', 'Kapitán', 'Náhradník', 'Střídání', 'Poločas', 'Prodloužení', 'Penalta', 'Pokutový kop', 'Roh', 'Aut', 'Ofsajd', 'Faul', 'Žlutá karta', 'Červená karta', 'Míčové území', 'Brankoviště', 'Pokutové území', 'Středový kruh', 'Centrální bod', 'Výkop', 'Rozskok', 'Smeč', 'Blok', 'Útok', 'Obrana', 'Protiútok', 'Driblink', 'Klička', 'Finta', 'Nůžky', 'Střela po zemi', 'Střela nad hlavou', 'Sledovací', 'Koučink', 'Taktika', 'Strategie', 'Herní plán', 'Rozestavení', 'Formace', 'Sestava', 'Změna tempa', 'Rychlost', 'Vytrvalost', 'Síla', 'Obratnost', 'Koordinace', 'Reflex', 'Balanc', 'Rovnováha', 'Rotace', 'Skok', 'Roztah', 'Rytmus', 'Kroky', 'Obraty', 'Kruhy', 'Hrazda', 'Kladina', 'Bradle', 'Žíněnka', 'Trampolína', 'Molitan', 'Aerobic', 'Jóga', 'Pilates', 'Posilování', 'Kruhový trénink', 'Rozcvička', 'Protahování', 'Strečink', 'Uvolnění', 'Zklidnění', 'Soustředění', 'Vizualizace', 'Fantazie', 'Kreativita', 'Nápad', 'Inspirace', 'Motivace', 'Spolupráce', 'Týmový duch', 'Fair play', 'Sportovní chování', 'Gratulace', 'Potlesk', 'Oslava'],
    },
  ];

  const DIFF = {
    easy: { id: 'easy', name: 'Snadná', icon: '🐣', mult: 1, color: 'green', desc: '×1 body' },
    normal: { id: 'normal', name: 'Normální', icon: '😎', mult: 1.5, color: 'cyan', desc: '×1,5 body' },
    hard: { id: 'hard', name: 'Těžká', icon: '🔥', mult: 2, color: 'red', desc: '×2 body' },
  };

  const TIME_OPTIONS = [30, 60, 90, 120];

  const CONTROLS = [
    { id: 'gyro', name: 'Gyroskop', icon: '📱', desc: 'náklon telefonu (mobil)' },
    { id: 'keys', name: 'Šipky (PC)', icon: '⌨️', desc: '↓ správně · ↑ přeskočit' },
    { id: 'buttons', name: 'Tlačítka', icon: '🖱️', desc: 'klikací tlačítka na obrazovce' },
  ];

  const SHOP = [
    { id: 'f-gold', name: 'Zlatý rámeček', icon: '🖼️', type: 'frame', cost: 600, desc: 'Zlatý lesklý rámeček okolo slova' },
    { id: 'f-cyan', name: 'Neonový cyan rámeček', icon: '🖼️', type: 'frame', cost: 250, desc: 'Cyanová záře okolo slova' },
    { id: 'f-magenta', name: 'Neonová magenta', icon: '🖼️', type: 'frame', cost: 250, desc: 'Magenta rámeček' },
    { id: 'f-rainbow', name: 'Duhový rámeček', icon: '🌈', type: 'frame', cost: 800, desc: 'Animovaný duhový rámeček' },
    { id: 'f-diamond', name: 'Diamantový rámeček', icon: '💎', type: 'frame', cost: 1200, desc: 'Extrémně vzácný bílý rám' },

    { id: 'w-cyan', name: 'Cyanová písmena', icon: '🔤', type: 'word', cost: 150, desc: 'Slovo v cyanové barvě' },
    { id: 'w-magenta', name: 'Magenta písmena', icon: '🔤', type: 'word', cost: 150, desc: 'Slovo v magentě' },
    { id: 'w-green', name: 'Zelená písmena', icon: '🔤', type: 'word', cost: 150, desc: 'Slovo v zelené' },
    { id: 'w-gold', name: 'Zlatá písmena', icon: '✨', type: 'word', cost: 400, desc: 'Zlatý text s leskem' },
    { id: 'w-rainbow', name: 'Duhová písmena', icon: '🌈', type: 'word', cost: 600, desc: 'Animovaný duhový text' },
    { id: 'w-fire', name: 'Ohnivá písmena', icon: '🔥', type: 'word', cost: 500, desc: 'Hořící text' },

    { id: 'bg-disco', name: 'Diskotéka', icon: '🪩', type: 'bg', cost: 700, desc: 'Rotující neonové barvy' },
    { id: 'bg-space', name: 'Vesmír', icon: '🌌', type: 'bg', cost: 700, desc: 'Hvězdná obloha' },
    { id: 'bg-aurora', name: 'Polární záře', icon: '🌠', type: 'bg', cost: 700, desc: 'Plynoucí aurora' },
    { id: 'bg-cyber', name: 'Cyber mrakodrapy', icon: '🏙️', type: 'bg', cost: 900, desc: 'Neonová mřížka' },
    { id: 'bg-sunset', name: 'Západ slunce', icon: '🌇', type: 'bg', cost: 500, desc: 'Teplé barvy' },

    { id: 'fx-trail', name: 'Duhová stopa', icon: '🎆', type: 'effect', cost: 400, desc: 'Jiskry při správné odpovědi' },
    { id: 'fx-stars', name: 'Hvězdný prach', icon: '🌟', type: 'effect', cost: 400, desc: 'Hvězdičky při správné odpovědi' },
    { id: 'fx-neon', name: 'Neonové částice', icon: '✨', type: 'effect', cost: 350, desc: 'Více částic v pozadí' },

    { id: 'b-x2', name: '2× body', icon: '🔥', type: 'booster', cost: 400, desc: 'Celkové body na další hru ×2', booster: 'x2' },
    { id: 'b-time', name: '+10 sekund', icon: '⏱️', type: 'booster', cost: 200, desc: 'Čas navíc 10 s', booster: 'time' },
    { id: 'b-insta', name: '3× body na 1. slova', icon: '⚡', type: 'booster', cost: 300, desc: 'První 3 slova za trojnásobek', booster: 'insta' },
    { id: 'b-free', name: '3 volné přeskoče', icon: '🛡️', type: 'booster', cost: 150, desc: 'Přeskočená slova se nepočítají', booster: 'free' },
  ];

  /* ============================================================
     ÚČTY (localStorage)
     ============================================================ */

  const LS_USERS = 'hb_users_v1';
  const LS_SESSION = 'hb_session_v1';

  let session = null;

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(LS_USERS)) || {}; } catch (e) { return {}; }
  }
  function saveUsers(u) { localStorage.setItem(LS_USERS, JSON.stringify(u)); }

  function sha256(str) {
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(str))
        .then(buf => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join(''));
    }
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    return Promise.resolve('f' + h.toString(16));
  }

  function defaultProfile() {
    return {
      coins: 0,
      totalCoinsEarned: 0,
      games: 0,
      wins: 0,
      totalScore: 0,
      bestScore: 0,
      totalGood: 0,
      totalSkip: 0,
      inventory: [],            // vlastněné kosmetické věci
      boosters: {},             // id boostru -> počet
      equipped: { frame: null, word: null, bg: null, effect: null },
    };
  }

  async function register(name, pass) {
    name = name.trim();
    const users = loadUsers();
    if (name.length < 3) return 'Jméno musí mít aspoň 3 znaky.';
    if (pass.length < 8) return 'Heslo musí mít aspoň 8 znaků.';
    if (!/[A-Z]/.test(pass)) return 'Heslo musí obsahovat aspoň 1 velké písmeno.';
    if (!/[0-9]/.test(pass)) return 'Heslo musí obsahovat aspoň 1 číslo.';
    if (users[name]) return 'Účet s tímto jménem už existuje.';
    const salt = Math.random().toString(36).slice(2) + Date.now();
    const hash = await sha256(salt + '::' + pass);
    users[name] = { salt: salt, hash: hash, profile: defaultProfile() };
    saveUsers(users);
    session = { name: name, data: users[name].profile };
    localStorage.setItem(LS_SESSION, name);
    return null;
  }

  async function login(name, pass) {
    name = name.trim();
    const users = loadUsers();
    const u = users[name];
    if (!u) return 'Účet s tímto jménem neexistuje.';
    const hash = await sha256(u.salt + '::' + pass);
    if (hash !== u.hash) return 'Špatné heslo.';
    session = { name: name, data: u.profile };
    localStorage.setItem(LS_SESSION, name);
    return null;
  }

  function logout() {
    localStorage.removeItem(LS_SESSION);
    session = null;
    show('login');
  }

  function saveSession() {
    if (!session || session.guest) return;
    const users = loadUsers();
    if (users[session.name]) users[session.name].profile = session.data;
    else users[session.name] = { salt: 'x', hash: 'x', profile: session.data };
    saveUsers(users);
  }

  /* ============================================================
     POMOCNÉ
     ============================================================ */

  const $ = id => document.getElementById(id);
  const $$ = sel => Array.prototype.slice.call(document.querySelectorAll(sel));

  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function fmt(n) { return Number(n).toLocaleString('cs-CZ'); }

  function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  function show(id) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.dataset.screen === id));
    document.body.classList.toggle('hide-rules', id === 'countdown' || id === 'game');
    document.body.classList.toggle('playing', id === 'countdown' || id === 'game');
  }

  function detectMobile() {
    document.body.classList.toggle('mobile', INPUT.isMobile());
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ============================================================
     ZVUK
     ============================================================ */
  const Audio = (function () {
    let ctx = null;
    function ensure() {
      try {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
        }
        if (ctx.state === 'suspended') ctx.resume();
      } catch (e) { return null; }
      return ctx;
    }
    function tone(freq, dur, type, vol, when, slideTo) {
      const c = ensure(); if (!c) return;
      const t0 = c.currentTime + (when || 0);
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    }
    return {
      unlock() { ensure(); },
      select() { tone(980, 0.08, 'square', 0.08); vibrate(20); },
      count() { tone(520, 0.12, 'sine', 0.14); },
      go() { tone(880, 0.14, 'square', 0.16); tone(1320, 0.3, 'square', 0.16, 0.13); vibrate(60); },
      correct() { tone(660, 0.12, 'sine', 0.18); tone(990, 0.18, 'sine', 0.18, 0.1); vibrate(45); },
      skip() { tone(220, 0.22, 'sawtooth', 0.14); tone(160, 0.28, 'sawtooth', 0.14, 0.05); vibrate([90, 50, 90]); },
      over() { tone(440, 0.2, 'triangle', 0.16); tone(330, 0.2, 'triangle', 0.16, 0.18); tone(220, 0.55, 'triangle', 0.18, 0.38); vibrate([120, 60, 120, 60, 200]); },
      buy() { tone(880, 0.1, 'square', 0.1); tone(1175, 0.15, 'square', 0.1, 0.08); tone(1568, 0.2, 'square', 0.1, 0.18); },
      error() { tone(200, 0.2, 'sawtooth', 0.12); },
    };
  })();

  /* ============================================================
     SENZORY + VSTUP
     ============================================================ */

  const INPUT = (function () {
    /* Detekce kývnutí hlavou z RYCHLOSTI změny náklonu (ne absolutního
       úhlu). Absolutní beta/gamma mají limit ±90° (gimbal lock) – jeden
       směr hlavy se tam "zasekne" a nepřekročí práh. Rychlost (derivace
       vyhlazeného náklonu) takový limit nemá. rotationRate se NEPOUŽÍVÁ –
       jeho souřadná soustava se liší zařízení od zařízení (device frame
       vs. screen frame), takže na hřišti fungoval špatný směr (naklonění
       do strany místo kývnutí). deviceorientation + screen-frame úhel je
       ověřený funkční přístup. Vzor "catch": po odpálení čekáme, až se
       hlava vrátí do klidu A poblíž výchozí polohy, než povolíme další. */
    const UP_SPEED = 20;               /* °/s – kývnutí nahoru */
    const DOWN_SPEED = 20;             /* °/s – kývnutí dolů */
    const DEV_MIN = 8;                 /* ° výchylky od baseline nutné */
    const REST_SPEED = 8;              /* °/s – hlava je zase v klidu */
    const REARM_DEADZONE = 12;         /* ° od baseline pro přezbrojení */
    const BASE_ADAPT = 20;             /* ° okno, kde se baseline adaptuje */
    const GYRO_COOLDOWN = 400, KEY_COOLDOWN = 120;
    const SUSTAIN = 2;                 /* vzorků stejného směru za sebou */
    const POS_ALPHA = 0.5, VEL_ALPHA = 0.3; /* EMA vyhlazení */
    const BASE_ALPHA = 0.03;           /* adaptace baseline v klidu */
    let handler = null;
    let active = false;
    let armed = true;                  /* můžeme odpálit další gesto */
    let lastFire = 0;
    let base = null;                   /* baseline: klidový náklon */
    let posSmooth = null;              /* vyhlazený náklon */
    let vel = 0;                       /* vyhlazená rychlost (°/s) */
    let lastT = 0, lastPos = 0;
    let sustain = 0;                   /* po sobě jdoucí vzorky směru */
    let debug = null;

    function screenRad() {
      let deg = 0;
      if (screen.orientation && typeof screen.orientation.angle === 'number') deg = screen.orientation.angle;
      else if (typeof window.orientation === 'number') deg = window.orientation;
      if (deg < 0) deg += 360;
      return deg * Math.PI / 180;
    }

    /* Náklon v rovině obrazovky: převede device beta/gamma na úhel
       nezávislý na tom, jestli držíte telefon na výšku nebo na šířku.
       V landscape se kývnutí projeví v gamma, v portrait v beta –
       transformace to sjednotí. Kývnutí dolů = v klesá, nahoru = roste. */
    function toScreen(b, g) {
      const rad = screenRad();
      return b * Math.cos(rad) + g * Math.sin(rad);
    }

    /* Náklon obrazovky od vodorovné roviny (nezávislý na otáčce telefonu):
       asin(cos(beta)*cos(gamma)). Jen diagnostika v debug overlay. */
    function pitchOf(b, g) {
      const br = b * Math.PI / 180, gr = g * Math.PI / 180;
      const z = Math.cos(br) * Math.cos(gr);
      return Math.asin(Math.max(-1, Math.min(1, z))) * 180 / Math.PI;
    }

    function fire(dir, fromKey) {
      const now = performance.now();
      const cd = fromKey ? KEY_COOLDOWN : GYRO_COOLDOWN;
      if (lastFire && now - lastFire < cd) return;
      lastFire = now;
      if (!fromKey) armed = false;
      if (handler) handler(dir);
    }

    function stream(v, b, g) {
      const now = performance.now();
      if (debug) { debug.beta = b; debug.gamma = g; debug.angle = screenRad() * 180 / Math.PI; debug.v = v; debug.pitch = pitchOf(b, g); debug.armed = armed; }

      if (posSmooth === null) { posSmooth = v; lastT = now; return; }
      posSmooth += POS_ALPHA * (v - posSmooth);
      if (lastT > 0) {
        const dt = (now - lastT) / 1000;
        if (dt > 0) vel += VEL_ALPHA * ((posSmooth - lastPos) / dt - vel);
      }
      lastT = now; lastPos = posSmooth;

      /* Baseline se plynule přizpůsobuje, jen když je hlava v klidu –
         při gestu (vzdálené poloze) zamrzne, takže výchylka zůstává. */
      if (base === null) base = posSmooth;
      else if (Math.abs(posSmooth - base) < BASE_ADAPT) base += BASE_ALPHA * (posSmooth - base);
      const dev = posSmooth - base;
      if (debug) { debug.pos = posSmooth; debug.vel = vel; debug.base = base; debug.dev = dev; }

      if (now - lastFire < GYRO_COOLDOWN) return;
      if (!armed) {
        if (Math.abs(vel) < REST_SPEED && Math.abs(dev) < REARM_DEADZONE) armed = true;
        return;
      }

      /* Odpálí se jen, když je SOUČASNĚ rychlost i výchylka (šum ani
         pomalý drift nestačí) a směr drží víc vzorků za sebou. */
      if (vel < -DOWN_SPEED && dev < -DEV_MIN) {
        sustain = Math.max(1, sustain + 1);
        if (sustain >= SUSTAIN) { sustain = 0; fire('down', false); }
      } else if (vel > UP_SPEED && dev > DEV_MIN) {
        sustain = Math.max(1, sustain + 1);
        if (sustain >= SUSTAIN) { sustain = 0; fire('up', false); }
      } else {
        sustain = 0;
      }
    }

    function onOri(e) {
      if (!active) return;
      let b = e.beta, g = e.gamma;
      if (b == null && g != null) { stream(-g, b, g); return; }
      if (b == null) return;
      stream(toScreen(b, g), b, g);
    }

    function onKey(e) {
      if (!active) return;
      let dir = null;
      if (['ArrowDown', 'KeyS', 'ArrowRight'].indexOf(e.code) > -1) dir = 'down';
      else if (['ArrowUp', 'KeyW', 'ArrowLeft'].indexOf(e.code) > -1) dir = 'up';
      if (!dir) return;
      e.preventDefault();
      fire(dir, true);
    }

    return {
      start(handlerFn) {
        this.stop();
        handler = handlerFn;
        active = true;
        armed = true; lastFire = 0;
        base = null; posSmooth = null; vel = 0; lastT = 0; lastPos = 0; sustain = 0;
        if (window.DeviceOrientationEvent) window.addEventListener('deviceorientation', onOri, true);
        window.addEventListener('keydown', onKey, true);
      },
      stop() {
        active = false; handler = null;
        if (window.DeviceOrientationEvent) window.removeEventListener('deviceorientation', onOri, true);
        window.removeEventListener('keydown', onKey, true);
      },
      resetCal() { armed = true; lastFire = 0; base = null; posSmooth = null; vel = 0; lastT = 0; lastPos = 0; sustain = 0; },
      setDebug(d) { debug = d; },
      /* Pro debug overlay: poslouchá senzory i mimo hru a plní surová data. */
      startProbe(d) {
        if (!window.DeviceOrientationEvent) return;
        const fn = (e) => {
          d.alpha = e.alpha; d.beta = e.beta; d.gamma = e.gamma;
          d.angle = screenRad() * 180 / Math.PI;
          const b = e.beta == null ? 0 : e.beta;
          const g = e.gamma == null ? 0 : e.gamma;
          d.v = (e.beta == null) ? -g : toScreen(b, g);
          d.pitch = (e.beta == null) ? null : pitchOf(b, g);
        };
        window.addEventListener('deviceorientation', fn, true);
      },
      canRequestPermission() {
        return !!(window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function');
      },
      requestPermission() {
        if (!window.DeviceOrientationEvent || typeof DeviceOrientationEvent.requestPermission !== 'function') return Promise.resolve(true);
        return DeviceOrientationEvent.requestPermission().then(r => r === 'granted').catch(() => false);
      },
      hasGyro() { return !!window.DeviceOrientationEvent; },
      isMobile() { return window.matchMedia('(pointer: coarse)').matches; },
    };
  })();

  /* ============================================================
     ČÁSTICE + KONFETI
     ============================================================ */

  const PARTICLES_COLORS = ['#00f0ff', '#ff2bd6', '#00ff9d', '#ffe600', '#8a2bff'];

  function spawnBgParticles() {
    const wrap = $('particles');
    const n = 26;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      const size = 2 + Math.random() * 4;
      s.style.left = Math.random() * 100 + '%';
      s.style.width = s.style.height = size + 'px';
      s.style.background = PARTICLES_COLORS[i % PARTICLES_COLORS.length];
      s.style.boxShadow = '0 0 8px ' + s.style.background;
      s.style.animationDuration = (6 + Math.random() * 8) + 's';
      s.style.animationDelay = (-Math.random() * 12) + 's';
      s.style.opacity = '0.7';
      wrap.appendChild(s);
    }
  }

  function spawnBurst(colors, count) {
    const c = $('confetti');
    c.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.style.left = Math.random() * 100 + 'vw';
      s.style.background = colors[i % colors.length];
      s.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      s.style.animationDelay = (Math.random() * 0.4) + 's';
      s.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      c.appendChild(s);
    }
    setTimeout(() => { c.innerHTML = ''; }, 3800);
  }

  function burstOnCorrect() {
    const fx = session.data.equipped.effect;
    if (!fx) return;
    if (fx === 'fx-trail') spawnBurst(['#00f0ff', '#ff2bd6', '#00ff9d', '#ffe600'], 18);
    else if (fx === 'fx-stars') spawnBurst(['#fff', '#ffe600', '#00f0ff'], 16);
    else spawnBurst(['#00f0ff', '#ff2bd6'], 12);
  }

  /* ============================================================
     NASTAVENÍ A STAV HRY
     ============================================================ */

  let settings = { diff: 'normal', time: 60, control: 'keys', boosters: [] };
  let currentCategory = null;
  let deck = [], index = 0, history = [], timeLeft = 0, endAt = 0, timerId = null;
  let answersCount = 0, freeSkipsLeft = 0, usedSkips = 0, boosterX2 = false, boosterInsta = false;

  function buildDeck(cat) {
    const out = [];
    cat.words.forEach(w => out.push({ w: w, base: 1 }));
    (cat.hard || []).forEach(w => out.push({ w: w, base: 2 }));
    return shuffle(out);
  }

  function goodCount() { return history.filter(h => h.result === 'good').length; }
  function skipCount() { return history.filter(h => h.result === 'bad').length; }

  /* ============================================================
     RENDER: MENU / KATEGORIE / NASTAVENÍ
     ============================================================ */

  function renderMenu() {
    $('playerName').textContent = session.name;
    $('playerAvatar').textContent = session.name.charAt(0);
    $('menuCoins').textContent = fmt(session.data.coins) + ' 🪙';
    $('guestTag').classList.toggle('hidden', !session.guest);
    document.body.className = session.data.equipped.bg ? 'theme-' + session.data.equipped.bg.replace('bg-', '') : '';
    document.body.classList.add('menu-mode');
  }

  function renderCategories() {
    const grid = $('categoryGrid');
    grid.innerHTML = '';
    CATEGORIES.forEach((cat, i) => {
      const btn = document.createElement('button');
      btn.className = 'category-card';
      btn.style.setProperty('--i', i);
      btn.innerHTML =
        '<span class="cat-icon">' + cat.icon + '</span>' +
        '<span class="cat-name">' + esc(cat.name) + '</span>';
      btn.addEventListener('click', () => openSettings(cat));
      grid.appendChild(btn);
    });
  }

  function openSettings(cat) {
    Audio.unlock();
    Audio.select();
    currentCategory = cat;
    settings = {
      diff: 'normal',
      time: 60,
      control: INPUT.isMobile() ? 'gyro' : 'keys',
      boosters: [],
    };
    $('settingsCatName').textContent = cat.name;
    renderSettings();
    show('settings');
  }

  function optCard(content, i, accentClass) {
    const el = document.createElement('button');
    el.className = 'opt-card' + (accentClass ? ' ' + accentClass : '');
    el.style.setProperty('--i', i);
    el.innerHTML = content;
    return el;
  }

  function renderSettings() {
    // Obtížnost
    const dc = $('diffCards');
    dc.innerHTML = '';
    Object.keys(DIFF).forEach((key, i) => {
      const d = DIFF[key];
      const card = optCard(
        '<span class="opt-name">' + d.icon + ' ' + d.name + '</span>' +
        '<span class="opt-sub">' + d.desc + '</span>', i, d.color);
      card.classList.toggle('on', settings.diff === key);
      card.addEventListener('click', () => {
        settings.diff = key;
        renderSettings();
      });
      dc.appendChild(card);
    });
    const mult = DIFF[settings.diff].mult;
    $('diffHint').textContent =
      'Slovo za 1 bod → ' + (mult === 1 ? '1' : mult === 1.5 ? '1,5' : '2') +
      ' bodu · ×2 slova → ' + (mult * 2) + ' bodů · ×3 → ' + (mult * 3) + ' bodů';

    // Čas
    const tc = $('timeChips');
    tc.innerHTML = '';
    TIME_OPTIONS.forEach((t, i) => {
      const card = optCard('<span class="opt-name">' + t + ' s</span>', i);
      card.classList.toggle('on', settings.time === t);
      card.addEventListener('click', () => {
        settings.time = t;
        renderSettings();
      });
      tc.appendChild(card);
    });

    // Ovládání
    const cc = $('controlCards');
    cc.innerHTML = '';
    CONTROLS.forEach((c, i) => {
      const card = optCard(
        '<span class="opt-name">' + c.icon + ' ' + c.name + '</span>' +
        '<span class="opt-sub">' + c.desc + '</span>', i, c.id === 'gyro' ? 'cyan' : c.id === 'keys' ? 'purple' : 'gold');
      card.classList.toggle('on', settings.control === c.id);
      card.addEventListener('click', () => {
        settings.control = c.id;
        renderSettings();
      });
      cc.appendChild(card);
    });

    // Boostery
    const block = $('boosterBlock');
    const owned = Object.keys(session.data.boosters).filter(id => session.data.boosters[id] > 0);
    const bc = $('boosterChips');
    bc.innerHTML = '';
    if (owned.length === 0) {
      block.classList.add('hidden');
    } else {
      block.classList.remove('hidden');
      owned.forEach((bid, i) => {
        const item = SHOP.find(x => x.id === bid);
        if (!item) return;
        const on = settings.boosters.indexOf(bid) > -1;
        const card = optCard(
          '<span class="opt-name">' + item.icon + ' ' + item.name + '</span>' +
          '<span class="opt-count">🪙×' + session.data.boosters[bid] + ' kusů</span>', i, 'gold');
        card.classList.toggle('on', on);
        card.addEventListener('click', () => {
          const idx = settings.boosters.indexOf(bid);
          if (idx > -1) settings.boosters.splice(idx, 1);
          else if (settings.boosters.length < 2) settings.boosters.push(bid);
          renderSettings();
        });
        bc.appendChild(card);
      });
    }
  }

  /* ============================================================
     HRA
     ============================================================ */

  function requestLandscape() {
    if (!INPUT.isMobile()) return;
    const el = document.documentElement;
    const fsReq = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    const doLock = () => {
      try {
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('landscape').catch(() => {});
        }
      } catch (e) {}
    };
    if (fsReq) {
      try {
        const p = fsReq.call(el);
        if (p && p.then) p.then(doLock).catch(doLock);
        else doLock();
      } catch (e) { doLock(); }
    } else {
      doLock();
    }
  }

  function releaseLandscape() {
    try {
      if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
    } catch (e) {}
    const ex = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (ex) { try { ex.call(document); } catch (e) {} }
  }

  async function startGame() {
    if (!currentCategory) { alert('Nejdřív vyber kategorii.'); return; }
    try {
      Audio.unlock();
      requestLandscape();
      if (settings.control === 'gyro' && INPUT.canRequestPermission()) {
        const ok = await INPUT.requestPermission();
        if (!ok) {
          alert('Bez povolení gyroskopu náklon nefunguje. Použij tlačítka.');
          settings.control = 'buttons';
        }
      }
      unlockAnswers();
      deck = buildDeck(currentCategory);
      index = 0;
      history = [];
      answersCount = 0;
      usedSkips = 0;

      boosterX2 = settings.boosters.indexOf('b-x2') > -1;
      boosterInsta = settings.boosters.indexOf('b-insta') > -1;
      freeSkipsLeft = settings.boosters.indexOf('b-free') > -1 ? 3 : 0;
      const extraTime = settings.boosters.indexOf('b-time') > -1 ? 10 : 0;

      if (settings.boosters.length) {
        settings.boosters.forEach(bid => { if (session.data.boosters[bid] > 0) session.data.boosters[bid]--; });
        saveSession();
      }

      timeLeft = settings.time + extraTime;

      $('countdownCat').textContent = currentCategory.name;
      $('countdownTip').textContent = INPUT.isMobile() && settings.control === 'gyro'
        ? 'Přilož telefon na čelo – obrazovku k týmu!'
        : '↓ správně · ↑ přeskočit';

      show('countdown');
      INPUT.start(handleTilt);
      countdownLoop(3);
    } catch (e) {
      console.error(e);
      alert('Nastala chyba při spouštění hry: ' + e.message);
    }
  }

  function countdownLoop(n) {
    $('countdownNum').textContent = n === 0 ? 'TEĎ!' : n;
    const el = $('countdownNum');
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
    if (n > 0) Audio.count(); else Audio.go();
    if (n > 0) setTimeout(() => countdownLoop(n - 1), 800);
    else setTimeout(beginPlaying, 600);
  }

  function beginPlaying() {
    show('game');
    $('goodCount').textContent = '0';
    $('skipCount').textContent = '0';
    $('gameCat').textContent = currentCategory.name;
    $('timeChip').classList.remove('low');

    const showButtons = settings.control === 'buttons';
    $('gameControls').classList.toggle('show', showButtons);
    $('gameHint').textContent = settings.control === 'gyro' && INPUT.hasGyro()
      ? 'Nakloň dolů = správně · nahoru = přeskočit'
      : '↓ = správně · ↑ = přeskočit';

    applyCosmetics();
    INPUT.resetCal();
    wakeLock();

    endAt = Date.now() + timeLeft * 1000;
    timerId = setInterval(tick, 250);
    showWord();
  }

  let wl = null;
  function wakeLock() {
    if (!('wakeLock' in navigator)) return;
    navigator.wakeLock.request('screen').then(l => { wl = l; }).catch(() => {});
  }
  function releaseWakeLock() { if (wl) { wl.release().catch(() => {}); wl = null; } }

  function tick() {
    const left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
    $('timeText').textContent = left;
    $('timeChip').classList.toggle('low', left <= 10);
    if (left <= 0) endGame();
  }

  let showWordTimer = null;
  let answerLocked = false;
  let answerLockTimer = null;
  function lockAnswers() {
    answerLocked = true;
    clearTimeout(answerLockTimer);
    answerLockTimer = setTimeout(() => { answerLocked = false; }, 1000);
  }
  function unlockAnswers() {
    answerLocked = false;
    clearTimeout(answerLockTimer);
    clearTimeout(showWordTimer);
    showWordTimer = null;
  }
  function scheduleShowWord() {
    clearTimeout(showWordTimer);
    showWordTimer = setTimeout(() => {
      if ($('game').classList.contains('active')) showWord();
    }, 1000);
  }

  function handleTilt(dir) {
    if (!$('game').classList.contains('active')) return;
    if (dir === 'down') record('good');
    else record('bad');
  }

  function record(result) {
    if (answerLocked) return; // 1s zámek – nezávisle na zdroji (klávesy/klik/gyro)
    lockAnswers();
    if (result === 'bad' && freeSkipsLeft > 0 && usedSkips < freeSkipsLeft) {
      usedSkips++;
      index++;
      if (index >= deck.length) { deck = shuffle(deck); index = 0; }
      scheduleShowWord();
      return; // volný přeskoč – nezapočítává se
    }
    const entry = deck[index];
    let pts = entry.base;
    if (boosterInsta && answersCount < 3) pts = entry.base * 3;
    pts = Math.round(pts * DIFF[settings.diff].mult);
    answersCount++;
    history.push({ word: entry.w, result: result, base: entry.base, pts: pts });

    index++;
    if (index >= deck.length) { deck = shuffle(deck); index = 0; }

    if (result === 'good') Audio.correct(); else Audio.skip();
    flashResult(result);
    $('goodCount').textContent = goodCount();
    $('skipCount').textContent = skipCount();
    scheduleShowWord();
  }

  function fitWord() {
    const card = $('wordCard');
    const word = $('word');
    word.style.fontSize = '';
    let size = parseFloat(window.getComputedStyle(word).fontSize) || 60;
    while ((card.scrollHeight > card.clientHeight || word.scrollWidth > card.clientWidth) && size > 14) {
      size -= 2;
      word.style.fontSize = size + 'px';
    }
  }

  function showWord() {
    const entry = deck[index];
    $('word').textContent = entry.w;
    const badge = $('wordBadge');
    badge.textContent = '×' + entry.base;
    badge.className = 'word-badge' + (entry.base === 2 ? ' mid' : entry.base === 3 ? ' top' : '');
    fitWord();
  }

  function flashResult(result) {
    const f = $('flash');
    const b = $('flashBadge');
    b.textContent = result === 'good' ? '✓ SPRÁVNĚ!' : '✗ PŘESKOČENO';
    f.classList.remove('good', 'bad', 'show');
    void f.offsetWidth;
    f.classList.add(result, 'show');
    clearTimeout(f._t);
    f._t = setTimeout(() => f.classList.remove('show'), 1000);

    const card = $('wordCard');
    card.classList.remove('good-flash', 'bad-flash');
    void card.offsetWidth;
    card.classList.add(result === 'good' ? 'good-flash' : 'bad-flash');

    if (result === 'good') burstOnCorrect();
  }

  function endGame() {
    clearInterval(timerId);
    timerId = null;
    INPUT.stop();
    unlockAnswers();
    releaseLandscape();
    releaseWakeLock();
    Audio.over();

    let score = history.reduce((s, h) => s + (h.result === 'good' ? h.pts : 0), 0);
    if (boosterX2) score *= 2;
    score = Math.round(score);

    const win = goodCount() >= 5;
    let coins = Math.max(3, Math.round(score / 2) + (win ? 5 : 0));

    // uložení statistik
    const p = session.data;
    p.games++;
    if (win) p.wins++;
    p.totalScore += score;
    if (score > p.bestScore) p.bestScore = score;
    p.totalGood += goodCount();
    p.totalSkip += skipCount();
    p.coins += coins;
    p.totalCoinsEarned += coins;
    saveSession();

    // render výsledků
    $('finalScore').textContent = '0';
    $('coinsGain').textContent = '+' + fmt(coins) + ' 🪙';
    $('winBadge').classList.toggle('hidden', !win);
    $('statGood').textContent = goodCount();
    $('statBad').textContent = skipCount();
    const dName = DIFF[settings.diff].name;
    $('statInfo').textContent = dName.toLowerCase() + ' · ' + timeLeft + ' s' + (boosterX2 ? ' · ×2' : '');

    const list = $('resultsList');
    list.innerHTML = '';
    if (!history.length) {
      list.innerHTML = '<p class="results-empty">Žádná slova – zkus to znovu!</p>';
    } else {
      history.forEach((h, i) => {
        const li = document.createElement('li');
        li.className = 'li ' + h.result;
        li.style.setProperty('--i', i);
        const mark = document.createElement('span');
        mark.className = 'mark';
        mark.textContent = h.result === 'good' ? '✓' : '✗';
        const w = document.createElement('span');
        w.className = 'r-word';
        w.textContent = h.word;
        const pts = document.createElement('span');
        pts.className = 'r-pts';
        pts.textContent = (h.result === 'good' ? '+' : '−') + h.pts + ' b';
        li.appendChild(mark); li.appendChild(w); li.appendChild(pts);
        list.appendChild(li);
      });
    }

    show('results');
    animateScore(score);
    if (win) {
      spawnBurst(['#ffd700', '#00f0ff', '#ff2bd6', '#00ff9d', '#ffe600'], 80);
    }
  }

  function animateScore(target) {
    const el = $('finalScore');
    const dur = 900, t0 = performance.now();
    el.classList.add('counting');
    function frame(t) {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(frame);
      else {
        el.textContent = target;
        el.classList.remove('counting');
        el.classList.add('bump');
        setTimeout(() => el.classList.remove('bump'), 500);
      }
    }
    requestAnimationFrame(frame);
  }

  function applyCosmetics() {
    const card = $('wordCard');
    card.className = 'word-card';
    const fr = session.data.equipped.frame;
    if (fr) card.classList.add('frame-' + fr.replace('f-', ''));

    const word = $('word');
    word.className = 'word';
    const ws = session.data.equipped.word;
    if (ws) word.classList.add('wstyle-' + ws.replace('w-', ''));
  }

  /* ============================================================
     OBCHOD
     ============================================================ */

  let shopFilter = 'all';

  function renderShop() {
    $('shopCoins').textContent = fmt(session.data.coins) + ' 🪙';
    const filterEl = $('shopFilter');
    filterEl.innerHTML = '';
    ['all', 'frame', 'word', 'bg', 'booster'].forEach((f, i) => {
      const labels = { all: 'Vše', frame: 'Rámečky', word: 'Písmena', bg: 'Pozadí', booster: 'Boostery' };
      const chip = document.createElement('button');
      chip.className = 'filter-chip' + (shopFilter === f ? ' on' : '');
      chip.textContent = labels[f];
      chip.addEventListener('click', () => { shopFilter = f; renderShop(); });
      filterEl.appendChild(chip);
    });

    const grid = $('shopGrid');
    grid.innerHTML = '';
    SHOP.forEach((item, i) => {
      if (shopFilter !== 'all' && item.type !== shopFilter) return;
      const card = document.createElement('div');
      card.className = 'shop-item' + (session.data.equipped[item.type] === item.id ? ' equipped' : '');
      card.style.setProperty('--i', i);

      const isBooster = item.type === 'booster';
      const ownedCount = isBooster ? (session.data.boosters[item.id] || 0) : (session.data.inventory.indexOf(item.id) > -1 ? 1 : 0);
      const isEquipped = session.data.equipped[item.type] === item.id;

      let btnHtml;
      let action = () => {};
      if (isBooster) {
        btnHtml = '<button class="si-btn buy">Koupit · ' + item.cost + ' 🪙</button>';
        action = () => buyItem(item);
      } else if (ownedCount) {
        btnHtml = isEquipped
          ? '<button class="si-btn owned">Vybaveno ✓</button>'
          : '<button class="si-btn equip">Vybavit</button>';
        action = () => {
          if (isEquipped) return;
          session.data.equipped[item.type] = item.id;
          saveSession(); renderShop();
          Audio.select();
        };
      } else {
        btnHtml = '<button class="si-btn buy">Koupit · ' + item.cost + ' 🪙</button>';
        action = () => buyItem(item);
      }

      card.innerHTML =
        (ownedCount ? '<span class="si-owned-tag">✓</span>' : '') +
        '<span class="si-icon">' + item.icon + '</span>' +
        '<span class="si-name">' + esc(item.name) + '</span>' +
        '<span class="si-desc">' + esc(item.desc) + '</span>' +
        (isBooster && ownedCount ? '<span class="si-cost">vlastníš: ' + ownedCount + '</span>' : '') +
        btnHtml;

      const btn = card.querySelector('.si-btn');
      btn.addEventListener('click', action);
      grid.appendChild(card);
    });
  }

  function buyItem(item) {
    if (session.data.coins < item.cost) {
      Audio.error();
      $('shopCoins').textContent = 'Málo coinů! 🪙';
      setTimeout(() => renderShop(), 900);
      return;
    }
    session.data.coins -= item.cost;
    if (item.type === 'booster') session.data.boosters[item.id] = (session.data.boosters[item.id] || 0) + 1;
    else if (session.data.inventory.indexOf(item.id) === -1) session.data.inventory.push(item.id);
    saveSession();
    Audio.buy();
    renderShop();
  }

  /* ============================================================
     STATISTIKY
     ============================================================ */

  function renderStats() {
    const p = session.data;
    const winRate = p.games ? Math.round(p.wins / p.games * 100) : 0;
    const cards = [
      { icon: '🎮', v: p.games, label: 'Hry' },
      { icon: '🏆', v: p.wins, label: 'Výhry' },
      { icon: '⭐', v: p.bestScore, label: 'Nejlepší skóre' },
      { icon: '💯', v: p.totalScore, label: 'Body celkem' },
      { icon: '🪙', v: p.totalCoinsEarned, label: 'Získané coiny' },
      { icon: '✅', v: p.totalGood, label: 'Uhodnuto slov' },
      { icon: '⏭️', v: p.totalSkip, label: 'Přeskočeno' },
      { icon: '📈', v: winRate + ' %', label: 'Úspěšnost výher' },
    ];
    const grid = $('statsGrid');
    grid.innerHTML = '';
    cards.forEach((c, i) => {
      const d = document.createElement('div');
      d.className = 'stat-card';
      d.style.setProperty('--i', i);
      d.innerHTML =
        '<span class="sc-icon">' + c.icon + '</span>' +
        '<span class="sc-value">' + fmt(c.v) + '</span>' +
        '<span class="sc-label">' + c.label + '</span>';
      grid.appendChild(d);
    });
  }

  /* ============================================================
     ZÁLOHA ÚČTU
     ============================================================ */

  function exportCode() {
    const p = session.data || {};
    const q = { n: session.name, v: 1 };
    if (p.coins) q.c = p.coins;
    if (p.totalCoinsEarned) q.t = p.totalCoinsEarned;
    if (p.games) q.g = p.games;
    if (p.wins) q.w = p.wins;
    if (p.totalScore) q.s = p.totalScore;
    if (p.bestScore) q.b = p.bestScore;
    if (p.totalGood) q.h = p.totalGood;
    if (p.totalSkip) q.k = p.totalSkip;
    if (p.inventory && p.inventory.length) q.i = p.inventory;
    if (p.boosters && Object.keys(p.boosters).length) q.o = p.boosters;
    const e = p.equipped || {};
    if (e.frame) q.F = e.frame;
    if (e.word) q.W = e.word;
    if (e.bg) q.B = e.bg;
    if (e.effect) q.E = e.effect;
    const json = JSON.stringify(q);
    try {
      return btoa(unescape(encodeURIComponent(json)))
        .replace(/=+$/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
    } catch (e) {
      return json;
    }
  }

  function importCode(code) {
    try {
      const clean = String(code).trim().replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(escape(atob(clean)));
      const data = JSON.parse(json);
      if (data.v === 1) {
        if (!data.n) throw new Error('bad');
        const d = defaultProfile();
        d.coins = data.c || 0;
        d.totalCoinsEarned = data.t || 0;
        d.games = data.g || 0;
        d.wins = data.w || 0;
        d.totalScore = data.s || 0;
        d.bestScore = data.b || 0;
        d.totalGood = data.h || 0;
        d.totalSkip = data.k || 0;
        d.inventory = data.i || [];
        d.boosters = data.o || {};
        d.equipped.frame = data.F || null;
        d.equipped.word = data.W || null;
        d.equipped.bg = data.B || null;
        d.equipped.effect = data.E || null;
        data.profile = d;
        data.name = data.n;
      } else if (!data.name || !data.profile) {
        throw new Error('bad');
      }
      const users = loadUsers();
      users[data.name] = users[data.name] || { salt: 'x', hash: 'x', profile: defaultProfile() };
      users[data.name].profile = data.profile;
      saveUsers(users);
      session = { name: data.name, data: users[data.name].profile };
      localStorage.setItem(LS_SESSION, data.name);
      return null;
    } catch (e) {
      return 'Neplatný kód.';
    }
  }

  /* ============================================================
     PRAVIDLA
     ============================================================ */

  function openRules() { $('rulesModal').classList.add('show'); }
  function closeRules() { $('rulesModal').classList.remove('show'); }

  /* ============================================================
     START
     ============================================================ */

  function enterMenu() {
    renderMenu();
    show('menu');
  }

  function init() {
    spawnBgParticles();

    // Autentizace
    $('tabLogin').addEventListener('click', () => {
      $('tabLogin').classList.add('active');
      $('tabRegister').classList.remove('active');
      $('authPass2').classList.add('hidden');
      $('passHint').classList.add('hidden');
      $('authSubmit').textContent = 'Přihlásit se';
    });
    $('tabRegister').addEventListener('click', () => {
      $('tabRegister').classList.add('active');
      $('tabLogin').classList.remove('active');
      $('authPass2').classList.remove('hidden');
      $('passHint').classList.remove('hidden');
      $('authSubmit').textContent = 'Vytvořit účet';
    });

    $('guestBtn').addEventListener('click', () => {
      Audio.unlock();
      Audio.select();
      session = { name: 'Host', guest: true, data: defaultProfile() };
      enterMenu();
    });

    $('authSubmit').addEventListener('click', async () => {
      const name = $('authName').value;
      const pass = $('authPass').value;
      const pass2 = $('authPass2').value;
      const msg = $('authMsg');
      msg.classList.remove('err');
      const registerMode = $('tabRegister').classList.contains('active');

      if (!name || !pass) { msg.textContent = 'Vyplň jméno a heslo.'; msg.classList.add('err'); return; }
      if (registerMode && pass !== pass2) { msg.textContent = 'Hesla se neshodují.'; msg.classList.add('err'); return; }

      Audio.unlock();
      let err;
      if (registerMode) err = await register(name, pass);
      else err = await login(name, pass);

      if (err) {
        msg.textContent = err;
        msg.classList.add('err');
        Audio.error();
        return;
      }
      Audio.buy();
      enterMenu();
    });

    $('authName').addEventListener('keydown', e => { if (e.key === 'Enter') $('authSubmit').click(); });
    $('authPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('authSubmit').click(); });
    $('authPass2').addEventListener('keydown', e => { if (e.key === 'Enter') $('authSubmit').click(); });

    // Pravidla
    $('rulesBtn').addEventListener('click', openRules);
    $('rulesClose').addEventListener('click', closeRules);
    $('rulesModal').addEventListener('click', e => { if (e.target === $('rulesModal')) closeRules(); });

    // Menu
    $('logoutBtn').addEventListener('click', () => { INPUT.stop(); logout(); });
    $('playBtn').addEventListener('click', () => { Audio.select(); renderCategories(); show('cats'); });
    $('shopBtn').addEventListener('click', () => { Audio.select(); renderShop(); show('shop'); });
    $('statsBtn').addEventListener('click', () => { Audio.select(); renderStats(); show('stats'); });

    // Kategorie / nastavení
    $('backFromCats').addEventListener('click', enterMenu);
    $('backFromSettings').addEventListener('click', enterMenu);
    $('startGameBtn').addEventListener('click', startGame);

    // Odpočet
    $('cancelBtn').addEventListener('click', () => {
      INPUT.stop();
      releaseLandscape();
      renderCategories();
      show('cats');
    });

    // Hra – tlačítka
    $('btnCorrect').addEventListener('click', () => handleTilt('down'));
    $('btnSkip').addEventListener('click', () => handleTilt('up'));

    // Výsledky
    $('replayBtn').addEventListener('click', () => {
      settings.boosters = [];
      startGame();
    });
    $('moreCatsBtn').addEventListener('click', () => { renderCategories(); show('cats'); });
    $('menuBtn').addEventListener('click', enterMenu);

    // Obchod
    $('shopBack').addEventListener('click', enterMenu);

    // Statistiky
    $('statsBack').addEventListener('click', enterMenu);
    $('exportBtn').addEventListener('click', async () => {
      const code = exportCode();
      try {
        await navigator.clipboard.writeText(code);
        $('exportBtn').textContent = '✓ Zkopírováno';
      } catch (e) {
        prompt('Zkopíruj tento kód:', code);
      }
      setTimeout(() => { $('exportBtn').textContent = '💾 Zkopírovat kód'; }, 1600);
    });
    $('importBtn').addEventListener('click', () => {
      const code = $('importInput').value;
      if (!code) return;
      const err = importCode(code);
      if (err) { alert(err); return; }
      $('importInput').value = '';
      enterMenu();
    });

    // Přepočítání velikosti slova při změně velikosti okna
    window.addEventListener('resize', () => {
      if ($('game').classList.contains('active')) fitWord();
    });

    // Detekce mobilu pro overlay "otoč telefon"
    detectMobile();
    window.addEventListener('resize', detectMobile);

    // Přihlášený uživatel?
    const saved = localStorage.getItem(LS_SESSION);
    if (saved && loadUsers()[saved]) {
      session = { name: saved, data: loadUsers()[saved].profile };
      enterMenu();
    } else {
      show('login');
    }

    // Debug overlay pro gyroskop (zapni pomocí index.html?gyrodebug)
    // Senzory se poslouchají i mimo hru (probe), takže hodnoty jdou vidět hned.
    if (typeof location !== 'undefined' && location.search && location.search.indexOf('gyrodebug') > -1) {
      const el = document.createElement('div');
      el.id = 'gyroDebug';
      el.style.cssText = 'position:fixed;top:4px;left:4px;z-index:99999;background:rgba(0,0,0,.75);color:#0f0;font:11px/1.4 monospace;padding:6px 8px;border-radius:6px;pointer-events:none;white-space:pre;';
      document.body.appendChild(el);
      const dbg = { alpha: null, beta: null, gamma: null, angle: 0, v: null, pos: null, vel: 0, base: null, dev: null, pitch: null, armed: true };
      const fmt = (x) => (typeof x === 'number' && isFinite(x)) ? x.toFixed(1) : '–';
      const render = () => {
        el.textContent =
          'beta   = ' + fmt(dbg.beta) + '\n' +
          'gamma  = ' + fmt(dbg.gamma) + '\n' +
          'angle  = ' + fmt(dbg.angle) + '\n' +
          'v      = ' + fmt(dbg.v) + '\n' +
          'pitch  = ' + fmt(dbg.pitch) + '\n' +
          'dev    = ' + fmt(dbg.dev) + '\n' +
          'vel    = ' + fmt(dbg.vel) + '   (°/s)\n' +
          'base   = ' + fmt(dbg.base) + '\n' +
          'armed  = ' + (dbg.armed ? 'Y' : 'n') + '   (v hře)';
      };
      INPUT.setDebug(dbg);
      INPUT.startProbe(dbg);
      setInterval(render, 120);
      // iOS: bez uživatelského gesta se senzory nepovolí – stačí ťuknout.
      const enable = () => {
        if (INPUT.canRequestPermission()) INPUT.requestPermission();
        document.removeEventListener('click', enable);
      };
      document.addEventListener('click', enable);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
