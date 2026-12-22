// The Dutch word list (build 591): English text on the page -> Dutch text, used by app-lang.js when Dutch is picked.
// An entry is the exact English text (as the page shows it) and its Dutch; a {name} hole stands for a changing part and is carried over
// (and translated by itself if it has an entry; a hole named {own} is something the player typed and is never translated). Texts with no entry stay English, so the list can grow a bit at a time.
// Keep the tone like the rest of the app: short, friendly, informal ("je"). The pet's own name and what the player types are never in here.
// Plain data, loaded before app-lang.js.
'use strict';

var Dutch = {
  // ---------- the page: dock, tabs, sheets ----------
  'Shopping': 'Boodschappen', 'To-do': 'Taken', 'shopping list': 'boodschappenlijstje', 'To buy': 'Te kopen', 'Bought': 'Gekocht',
  'Pet': 'Huisdier', 'Room': 'Kamer', 'Shop': 'Winkel', 'Calendar': 'Kalender', 'Profile': 'Profiel',
  'Pet and dress-up': 'Huisdier en verkleden', 'Pet and outfits': 'Huisdier en outfits', 'Hats': 'Hoeden', 'Clothes': 'Kleren', 'Face': 'Gezicht', 'Neck': 'Nek', 'Feet': 'Voeten',
  'Species': 'Soort', 'Skin': 'Uiterlijk', 'Persona': 'Karakter', 'Personality': 'Karakter', 'Name': 'Naam', 'Edit': 'Aanpassen', 'Edit name': 'Naam aanpassen',
  'Fumu, your pet': 'Fumu, jouw huisdier', 'Fumufumu': 'Fumufumu', 'Loading': 'Laden', 'Search': 'Zoeken', 'Search results': 'Zoekresultaten',
  'Closet': 'Kast', 'Saved': 'Opgeslagen', 'Sets': 'Sets', 'Take everything off': 'Alles uittrekken', 'Nothing on already.': 'Hij heeft al niets aan.', 'Everything is off.': 'Alles is uit.', 'Closet: saved outfits': 'Kast: opgeslagen outfits', 'Photo': 'Foto', 'Photoshoot': 'Fotoshoot', 'Close the photoshoot': 'Fotoshoot sluiten',
  'Nothing like that here.': 'Zoiets is er niet.', 'Nothing like that in the wardrobe yet.': 'Zoiets zit nog niet in de garderobe.',
  'Earned by what you feed it. Each one has its own favourite foods and way of talking. Tap one to read about it.': 'Verdiend met wat je hem voert. Elk karakter heeft eigen lievelingseten en praat op zijn eigen manier. Tik er een aan om erover te lezen.',
  'Name this outfit': 'Geef deze outfit een naam', 'Name for the outfit you are wearing': 'Naam voor de outfit die je draagt', 'Save what I\'m wearing': 'Bewaar wat ik draag',
  'Placed things sit behind your pet. Drag them around the room to move them.': 'Spullen staan achter je huisdier. Sleep ze door de kamer om ze te verplaatsen.',
  'Next background': 'Volgende achtergrond', 'Previous background': 'Vorige achtergrond', 'Pose': 'Pose', 'Frame': 'Lijst', 'Retake': 'Opnieuw', 'Turn the camera round': 'Camera omdraaien',
  'Share': 'Delen', 'Save': 'Bewaren', 'Your photo': 'Jouw foto', '📷 Camera': '📷 Camera',

  // ---------- adding things ----------
  'Add an item': 'Iets toevoegen', 'Add an item…': 'Voeg toe…', 'Add item': 'Item toevoegen', 'Add to list': 'Aan lijst toevoegen', 'Add by voice': 'Toevoegen met je stem',
  'Add from a recipe': 'Toevoegen uit een recept', 'Add to this day': 'Aan deze dag toevoegen', 'Add a plan or birthday…': 'Voeg een plan of verjaardag toe…',
  'Change emoji': 'Emoji veranderen', 'Pick an emoji for': 'Kies een emoji voor', 'Tap an item\'s emoji, or long-press the item, to pick a different one.': 'Tik op de emoji van een item, of houd het item ingedrukt, om een andere te kiezen.',
  'Amount': 'Aantal', 'like 2, or 500 g': 'zoals 2, of 500 g', 'Units': 'Eenheden', 'Metric': 'Metrisch', 'US': 'VS', 'Delete': 'Verwijderen', 'Delete item': 'Item verwijderen', 'Clear list': 'Lijst leegmaken', 'Clear': 'Wissen',
  'Cancel': 'Annuleren', 'Close': 'Sluiten', 'Copy': 'Kopiëren', 'Try again': 'Opnieuw proberen', 'No thanks': 'Nee, dank je', 'Stop': 'Stoppen', 'Send': 'Versturen', 'Feed': 'Voeren',
  'Switch between the shopping list and the to-do list': 'Wissel tussen het boodschappenlijstje en de takenlijst', 'Lists': 'Lijsten',
  'Task': 'Taak', 'Item': 'Item', 'Due': 'Klaar op', 'Time': 'Tijd', 'Time (optional)': 'Tijd (optioneel)', 'No time': 'Geen tijd', 'Until': 'Tot', 'At': 'Om', 'For how long': 'Hoe lang',
  'Repeat': 'Herhalen', 'A repeating task comes back on its next day when you tick it off.': 'Een herhalende taak komt terug op de volgende dag als je hem afvinkt.',
  'Tick it anyway': 'Toch afvinken', 'Not yet': 'Nog niet', 'Not time yet!': 'Nog niet de tijd!', 'Items count as soon as you tick them off.': 'Items tellen meteen mee zodra je ze afvinkt.',
  'Items count once they\'ve been on your list for 15 minutes, and each item once a day.': 'Items tellen mee als ze 15 minuten op je lijstje staan, en elk item één keer per dag.',
  'Skip the 15-minute wait': 'De wachttijd van 15 minuten overslaan',

  // ---------- recipes ----------
  'New recipe': 'Nieuw recept', 'Let\'s cook': 'Laten we koken', 'Find ingredients': 'Ingrediënten zoeken', 'Paste a recipe link…': 'Plak een receptlink…', 'Paste a recipe link…\nor type one ingredient per line': 'Plak een receptlink…\nof typ één ingrediënt per regel', 'or type one ingredient per line': 'of typ één ingrediënt per regel',
  'As written': 'Zoals geschreven', 'will find the ingredients ✦': 'zoekt de ingrediënten ✦', 'What is it?': 'Wat is het?', '🎂 Birthday': '🎂 Verjaardag', '📌 Plan': '📌 Plan',
  'Links need a small helper online (see worker/README.md). Pasted ingredients work without it.': 'Links hebben een klein hulpprogramma online nodig (zie worker/README.md). Geplakte ingrediënten werken zonder.',
  'Recipe helper address': 'Adres van de receptenhulp', 'Paste a link or type a note.': 'Plak een link of typ een notitie.', 'https://… or a note': 'https://… of een notitie',

  // ---------- calendar ----------
  'Calendar: birthdays and plans': 'Kalender: verjaardagen en plannen', 'Previous month': 'Vorige maand', 'Next month': 'Volgende maand', 'Days of the week': 'Dagen van de week', 'Or pick a day': 'Of kies een dag',
  'Hour': 'Uur', 'Minute': 'Minuut', 'Month': 'Maand', 'Year': 'Jaar', 'AM or PM': 'AM of PM', 'Stamp Book': 'Stempelboek',

  // ---------- profile, gifts, goals ----------
  'Profile: your name and birthday': 'Profiel: je naam en verjaardag', 'Your name': 'Jouw naam', 'Your birthday': 'Jouw verjaardag', 'Edit your name': 'Je naam aanpassen', 'Edit your birthday': 'Je verjaardag aanpassen',
  'Hello, friend!': 'Hallo, vriend!', 'Daily gift': 'Dagelijks cadeautje', 'Gift': 'Cadeau', 'Goals': 'Doelen', 'Top 10': 'Top 10', 'Collection': 'Verzameling', 'Receipt': 'Bonnetje',
  'Add your birthday in your profile for extra boxes on the day.': 'Vul je verjaardag in bij je profiel voor extra doosjes op die dag.',
  '✦ a preview, nothing is for sale yet ✦': '✦ een voorproefje, er is nog niets te koop ✦', '✦ little things to work towards ✦': '✦ kleine dingen om naartoe te werken ✦', '✦ the things you love most ✦': '✦ de dingen waar je het meest van houdt ✦',
  'what you buy most': 'wat je het meest koopt', 'your trips and tasks': 'jouw winkelrondes en taken', 'unlock new pets and hats': 'ontgrendel nieuwe huisdieren en hoeden', 'your progress': 'jouw voortgang', 'Add a to-do…': 'Voeg een taak toe…',
  'to unlock new friends and hats. Only a few count each day, so come back tomorrow for more.': 'om nieuwe vriendjes en hoeden te ontgrendelen. Er tellen maar een paar per dag mee, dus kom morgen terug voor meer.',
  'hasn\'t seen you buy anything yet. Tick things off and your favourites show up here.': 'heeft je nog niets zien kopen. Vink dingen af en je favorieten verschijnen hier.',
  'Tap to feed': 'Tik om te voeren', 'Throw the toy': 'Gooi het speeltje', 'Lamp: pull the cord down to switch it': 'Lamp: trek aan het koord om hem aan of uit te doen',

  // ---------- options ----------
  'Options': 'Opties', 'Language': 'Taal', 'Appearance': 'Uiterlijk van de app', 'Sounds': 'Geluid', 'Background sounds': 'Achtergrondgeluiden', 'Vibration': 'Trillen', 'Sort by aisle': 'Sorteren per schap', '24-hour time': '24-uurs tijd',
  'Goal progress display': 'Voortgang van doelen tonen', 'Shopping suggestions': 'Boodschappensuggesties', 'Fair-play tips': 'Eerlijk-spelen-tips', 'The rules still apply when off.': 'De regels gelden ook als dit uit staat.',
  'Voice language': 'Spraaktaal', 'Auto': 'Automatisch', 'English': 'English', 'Nederlands': 'Nederlands', 'Light': 'Licht', 'Dark': 'Donker', 'Sweet': 'Snoepjes', 'Quest': 'Quest', 'Old School': 'Old School', 'Bonfire': 'Kampvuur',
  'Developer tools': 'Ontwikkelaarstools', 'For testing only. These change your pet\'s progress and list right away.': 'Alleen om te testen. Dit verandert meteen de voortgang en de lijst van je huisdier.',
  'Animation player': 'Animatiespeler', 'Animation player (developer tool)': 'Animatiespeler (ontwikkelaarstool)', 'Find an animation': 'Zoek een animatie', 'Find an animation by name…': 'Zoek een animatie op naam…',
  'Recent errors': 'Recente fouten', 'Copy details': 'Details kopiëren', 'Sync log': 'Synchronisatielog', 'Clear the log': 'Log wissen', 'Check merging': 'Samenvoegen controleren',

  // ---------- backup, sync, send ----------
  'Backup & sync': 'Back-up en synchronisatie', 'Start a backup': 'Back-up starten', 'Show my code': 'Toon mijn code', 'Copy code': 'Code kopiëren', 'Already have a code?': 'Heb je al een code?',
  'Join with this code': 'Meedoen met deze code', 'Sync now': 'Nu synchroniseren', 'Sign out of this device': 'Uitloggen op dit apparaat', 'Delete my backup': 'Mijn back-up verwijderen', 'Your backup code': 'Je back-upcode',
  'Keep this code safe. It is the only way to restore your data, and anyone with it can see your list and pet.': 'Bewaar deze code goed. Het is de enige manier om je gegevens terug te zetten, en iedereen met de code kan je lijstje en huisdier zien.',
  'Syncs your shopping list and': 'Synchroniseert je boodschappenlijstje en', 'between devices. No password: you get a code.': 'tussen apparaten. Geen wachtwoord: je krijgt een code.', 'brings it to your other device.': 'brengt het naar je andere apparaat.',
  'Send to another device': 'Naar ander apparaat', 'What to send': 'Wat wil je sturen', 'Copy link for another device': 'Link kopiëren voor een ander apparaat', 'Received lately': 'Onlangs ontvangen',
  'Server address': 'Serveradres', 'Sync server address': 'Adres van de synchronisatieserver',

  // ---------- credits ----------
  'Emoji by': 'Emoji van', 'OpenMoji': 'OpenMoji', ', CC BY-SA 4.0': ', CC BY-SA 4.0',

  // ---------- species ----------
  'Birdie': 'Vogeltje', 'Cat': 'Kat', 'Dog': 'Hond', 'Mochi': 'Mochi', 'Pig': 'Varken', 'Bunny': 'Konijn', 'Cow': 'Koe', 'Hamster': 'Hamster', 'Frog': 'Kikker', 'Hedgehog': 'Egel', 'Axolotl': 'Axolotl', 'Mouse': 'Muis', 'Monkey': 'Aap', 'Dragon': 'Draak',

  // ---------- skins ----------
  'Original': 'Origineel', 'Penguin': 'Pinguïn', 'Parrot': 'Papegaai', 'Kiwi': 'Kiwi', 'Pigeon': 'Duif', 'Pigeon (old)': 'Duif (oud)', 'Chicken': 'Kip', 'Strawberry': 'Aardbei', 'Chocolate': 'Chocolade', 'Taro': 'Taro',
  'Black cat': 'Zwarte kat', 'Calico': 'Lapjeskat', 'Orange cat': 'Rode kat', 'Munchkin': 'Munchkin', 'Ragdoll': 'Ragdoll', 'Scottish fold': 'Scottish fold', 'Siamese': 'Siamees',
  'Chihuahua': 'Chihuahua', 'Pomeranian': 'Pomeriaan', 'Black Pomeranian': 'Zwarte pomeriaan', 'Golden retriever': 'Golden retriever', 'Pink shiba': 'Roze shiba', 'French bulldog': 'Franse bulldog', 'German shepherd': 'Duitse herder', 'Cairn terrier': 'Cairn terriër',
  'Chocolate milk': 'Chocolademelk', 'Highland cattle': 'Schotse hooglander', 'Strawberry milk': 'Aardbeienmelk', 'Dirty piggy': 'Vies varkentje', 'Boar': 'Everzwijn', 'Potbelly pig': 'Hangbuikzwijn',
  'Floppy ears': 'Hangoren', 'Dutch': 'Hollander', 'Himalayan': 'Himalaya', 'Poison dart frog': 'Pijlgifkikker', 'Toad': 'Pad', 'Fast hedgehog': 'Snelle egel', 'Brandt\'s hedgehog': 'Brandts egel', 'Rainbow': 'Regenboog',
  'White hamster': 'Witte hamster', 'Long-haired': 'Langharig', 'Thrush': 'Lijster', 'Snow monkey': 'Sneeuwaap', 'Red dragon': 'Rode draak',

  // ---------- goals ----------
  'Fish fan': 'Visfan', 'Feed your pet 20 fish or seafood': 'Voer je huisdier 20 keer vis of zeevruchten', 'Veggie hero': 'Groentenheld', 'Feed your pet 15 vegetables': 'Voer je huisdier 15 keer groente',
  'Bakery buddy': 'Bakkerijvriendje', 'Feed your pet 10 breads or pastries': 'Voer je huisdier 10 keer brood of gebak', 'Milk & cheese': 'Melk en kaas', 'Feed your pet 15 dairy foods': 'Voer je huisdier 15 keer zuivel',
  'Snack stash': 'Snoepvoorraad', 'Feed your pet 12 nuts, grains or cereals': 'Voer je huisdier 12 keer noten, granen of ontbijtgranen', 'Fruit basket': 'Fruitmand', 'Feed your pet 20 pieces of fruit': 'Voer je huisdier 20 stukken fruit',
  'Tidy shopper': 'Nette shopper', 'Finish a list of 3 or more items on 5 different days': 'Rond op 5 verschillende dagen een lijstje van 3 of meer items af',

  // ---------- personalities ----------
  'Cheerful': 'Vrolijk', 'Bouncy and loud. Loves every food!': 'Stuiterend en luid. Houdt van al het eten!', 'Loves a bit of everything': 'Houdt een beetje van alles',
  'Sweetheart': 'Schatje', 'Gushy and kind. Dessert first ♡': 'Zacht en lief. Eerst het toetje ♡', 'Feed it 10 sweets or baked treats': 'Voer hem 10 keer snoep of gebak',
  'Zen': 'Zen', 'Calm and wholesome. Fresh fruit and veg.': 'Rustig en gezond. Vers fruit en groente.', 'Feed it 15 fruit or vegetables': 'Voer hem 15 keer fruit of groente',
  'Grumpy Chef': 'Mopperende Chef', 'Grumbly but loving. Serious about cooking.': 'Moppert maar is lief. Serieus over koken.', 'Feed it 15 proteins, dairy or pantry foods': 'Voer hem 15 keer eiwit, zuivel of houdbaar eten',
  'Sleepy Head': 'Slaapkop', 'Slow and yawny. Lives for cozy drinks.': 'Traag en gapend. Leeft voor gezellige drankjes.', 'Feed it 10 drinks': 'Voer hem 10 drankjes',
  'Diva': 'Diva', 'Dramatic and fabulous. Only the finest.': 'Dramatisch en fantastisch. Alleen het beste.', 'Feed it 15 drinks': 'Voer hem 15 drankjes',
  'Nerd': 'Nerd', 'Full of fun facts. Brain food, please!': 'Vol leuke weetjes. Hersenvoer, graag!', 'Feed it 12 proteins or fruit': 'Voer hem 12 keer eiwit of fruit',
  'Caring': 'Zorgzaam', 'Warm and motherly. Always looks after you.': 'Warm en moederlijk. Zorgt altijd voor je.', 'Feed it 12 vegetables or dairy': 'Voer hem 12 keer groente of zuivel',
  'Joker': 'Grappenmaker', 'Super silly. Jokes and giggles all day.': 'Supergek. De hele dag grapjes en gegiechel.', 'Feed it 12 sweets or spicy foods': 'Voer hem 12 keer snoep of pittig eten',
  'Feisty': 'Pittig', 'Sassy and stubborn. Never backs down.': 'Brutaal en koppig. Geeft nooit op.', 'Feed it 10 spicy or pantry foods': 'Voer hem 10 keer pittig of houdbaar eten',

  // ---------- room and gifts ----------
  'Rug': 'Kleedje', 'Window': 'Raam', 'Beanbag': 'Zitzak', 'Cuckoo clock': 'Koekoeksklok', 'Gaming desk': 'Gamebureau', 'Bookshelf': 'Boekenkast', 'Floor lamp': 'Staande lamp', 'Fish bowl': 'Vissenkom',
  'Star sticker': 'Sterrenstickertje', 'Candy': 'Snoepje', 'Cookie': 'Koekje', 'Ribbon': 'Lintje', 'Cupcake (rare)': 'Cupcake (zeldzaam)', 'Party popper': 'Knaller', 'Balloon': 'Ballon', 'Cake': 'Taart',
  'Daily box': 'Dagelijks doosje', 'Special box': 'Speciaal doosje', 'Birthday box': 'Verjaardagsdoosje',
  'New Year\'s Day': 'Nieuwjaarsdag', 'Valentine\'s Day': 'Valentijnsdag', 'Good Friday': 'Goede Vrijdag', 'Easter': 'Pasen', 'Easter Monday': 'Tweede paasdag', 'King\'s Day': 'Koningsdag', 'Halloween': 'Halloween',
  'Sinterklaas': 'Sinterklaas', 'Christmas': 'Kerst', 'New Year\'s Eve': 'Oudejaarsavond', 'Birthday!': 'Verjaardag!',

  // ---------- wardrobe ----------
  'Top hat': 'Hoge hoed', 'Butterfly clip': 'Vlinderspeldje', 'Red ribbon': 'Rode strik', 'Goggles': 'Stofbril', 'Cat friend': 'Kattenvriendje', 'Maid\'s hairband': 'Dienstmeisjeshaarband', 'Sun hat': 'Zonnehoed',
  'Lad\'s cap': 'Jongenspet', 'Cow hoodie': 'Koeienhoodie', 'Pig hoodie': 'Varkenshoodie', 'Strawberry dress': 'Aardbeienjurk', 'Lilac dress': 'Lila jurk', 'Overalls dress': 'Tuinbroekjurk', 'Hard hat': 'Bouwhelm',
  'Bandana': 'Bandana', 'Head­phones': 'Koptelefoon', 'Chef hat': 'Koksmuts', 'Knight helmet': 'Ridderhelm', 'Strawberry beret': 'Aardbeienbaret', 'Banana peel': 'Bananenschil', 'Trash can lid': 'Prullenbakdeksel',
  'Clown wig': 'Clownspruik', 'Jester cap': 'Nar-muts', 'Cowboy hat': 'Cowboyhoed', 'Orange cap': 'Oranje pet', 'Winter scarf': 'Wintersjaal', 'Feather boa': 'Veren boa', 'Toast in mouth': 'Toast in de mond',
  'Leaf in mouth': 'Blaadje in de mond', 'Hay in mouth': 'Hooi in de mond', 'Necktie': 'Stropdas', 'Hideous tie': 'Afschuwelijke das', 'Fake mustache': 'Nepsnor', 'Boots': 'Laarzen', 'Feather slides': 'Veren slippers',
  'Bunny slippers': 'Konijnenpantoffels', 'Cowboy boots': 'Cowboylaarzen', 'Wooden clogs': 'Klompen', 'Clown shoes': 'Clownsschoenen', 'Heart shades': 'Hartjesbril', 'Red specs': 'Rode bril', 'Eye patch': 'Ooglapje',
  'Taped specs': 'Gerepareerde bril', 'Round tints': 'Ronde glazen', 'Face bandage': 'Pleister', 'Clown nose': 'Clownsneus',
  'ooh, so fancy!': 'ooh, zo chic!', 'very distinguished': 'heel deftig', 'a hat for tea time?': 'een hoed voor het theeuurtje?', 'so sparkly!': 'zo glinsterend!', 'flutter flutter': 'fladder fladder', 'y2k cutie': 'y2k-schatje',
  'tied up nicely!': 'netjes vastgestrikt!', 'a present for me?': 'een cadeautje voor mij?', 'so dainty!': 'zo sierlijk!', 'ready for takeoff!': 'klaar voor de start!', 'wheee, goggles!': 'wheee, stofbril!', 'safety first!': 'veiligheid voorop!',
  'a friend on my head!': 'een vriendje op mijn hoofd!', 'mew! (not me)': 'miauw! (ik niet)', 'shh, it is napping': 'sst, hij slaapt', 'at your service!': 'tot uw dienst!', 'so frilly!': 'zo fladderig!', 'I\'ll tidy the snacks': 'ik ruim de snacks op',
  'beach day?!': 'strandweer?!', 'picnic time!': 'picknicktijd!', 'so summery!': 'zo zomers!', 'very proper!': 'heel netjes!', 'off to the market!': 'op naar de markt!', 'class is in session!': 'de les begint!',
  'moo! so cozy!': 'boe! zo knus!', 'a cow? me?!': 'een koe? ik?!', 'so soft and fluffy!': 'zo zacht en pluizig!', 'oink oink!': 'knor knor!', 'in the pink!': 'in het roze!', 'snout cute!': 'snuitig schattig!',
  'berry pretty!': 'bessie mooi!', 'twirl twirl!': 'draai draai!', 'sweet as can be': 'zo zoet als maar kan', 'tulle-y fabulous!': 'tule-lijk fantastisch!', 'a proper sailor!': 'een echte matroos!', 'tea party ready!': 'klaar voor het theekransje!',
  'pocket full of snacks!': 'zakken vol snacks!', 'so handy!': 'zo handig!', 'ready to work!': 'klaar om te werken!', 'let\'s build a snack fort!': 'laten we een snackfort bouwen!', 'construction crew!': 'bouwploeg!',
  'ready for adventure!': 'klaar voor avontuur!', 'so cool, so comfy!': 'zo cool, zo comfy!', 'tied it myself!': 'zelf gestrikt!', 'my jam!': 'mijn lied!', 'turn it up!': 'zet hem harder!', '♪ shopping beats ♪': '♪ boodschappenbeats ♪',
  'oui, chef!': 'oui, chef!', 'what are we cooking?': 'wat gaan we koken?', 'taste test time!': 'tijd om te proeven!', 'for the snacks!': 'voor de snacks!', 'I shall guard the fridge': 'ik bewaak de koelkast', 'brave and shiny!': 'dapper en glimmend!',
  'berry chic!': 'bessie chic!', 'très sweet!': 'très zoet!', 'ooh la la!': 'ooh la la!', 'slippery when worn!': 'glad als je hem draagt!', 'a-peeling, right?': 'aan-schil-lijk, toch?', 'going bananas!': 'ik word helemaal bananas!',
  'one man\'s trash!': 'des ene zijn vuil!', 'clang clang!': 'kling klang!', 'raccoon approved': 'goedgekeurd door wasberen', 'honk honk!': 'toet toet!', 'send in the clowns!': 'stuur de clowns maar binnen!', 'big top energy!': 'circustent-energie!',
  'jingle jingle!': 'bel bel!', 'the royal fool!': 'de koninklijke nar!', 'jest for you!': 'grapje voor jou!', 'yeehaw!': 'jiehaa!', 'howdy, partner!': 'hoi, maat!', 'giddy up!': 'vooruit paardje!',
  'hup Holland hup!': 'hup Holland hup!', 'oranje boven!': 'oranje boven!', 'lekker bezig!': 'lekker bezig!', 'gezellig!': 'gezellig!', 'so toasty!': 'zo lekker warm!', 'snow day?': 'sneeuwdag?', 'cozy cozy cozy': 'knus knus knus',
  'dahling!': 'schatje!', 'fabulous, simply fabulous': 'fantastisch, gewoon fantastisch', 'strike a pose!': 'zet een pose!', 'mmf mmf!': 'mmf mmf!', 'late for the shop!': 'te laat voor de winkel!', 'buttery!': 'boterachtig!',
  'nom… leafy': 'nom… bladerig', 'very natural': 'heel natuurlijk', 'crunchy greens!': 'knapperig groen!', 'yeehaw…': 'jiehaa…', 'just chillin': 'lekker chillen', 'farm life': 'boerenleven',
  'dressed for success!': 'gekleed voor succes!', 'meeting at nine!': 'vergadering om negen uur!', 'very businesslike': 'heel zakelijk', 'it was a gift': 'ik kreeg hem cadeau', 'bold choice, right?': 'gedurfde keuze, hè?', 'my lucky tie!': 'mijn geluksdas!',
  'ahem, good day!': 'ahum, goedendag!', 'is it on straight?': 'zit hij recht?', 'puddle time!': 'tijd voor plassen!', 'stomp stomp!': 'stamp stamp!', 'ready for a walk!': 'klaar voor een wandeling!',
  'dahling, I have arrived': 'schatje, ik ben er', 'fabulous toes!': 'fantastische tenen!', 'only the fluffiest': 'alleen de pluizigste', 'so fuzzy!': 'zo pluizig!', 'cozy toes!': 'knusse tenen!', 'hop hop hop!': 'hop hop hop!',
  'boot scootin!': 'laarzen-dansen!', 'line dance time!': 'tijd voor linedance!', 'clip clop!': 'klipperdeklop!', 'very dutch!': 'heel Nederlands!', 'tulip time!': 'tulpentijd!', 'flap flap flap!': 'flap flap flap!', 'tripping on purpose!': 'expres struikelen!',
  'too cool for school!': 'te cool voor school!', 'the future is bright!': 'de toekomst is rooskleurig!', 'no paparazzi, please!': 'geen paparazzi, alsjeblieft!', 'very studious!': 'heel leergierig!', 'peering over my glasses…': 'over mijn bril heen kijkend…',
  'sharp eyes, sharp mind.': 'scherpe ogen, scherpe geest.', 'arr, matey!': 'arr, maatje!', 'yo ho, snacks ho!': 'joho, snacks hoho!', 'I see half the treats!': 'ik zie de helft van de lekkers!', 'well, actually…': 'nou, eigenlijk…',
  'I read the label!': 'ik lees het etiket!', 'these have seen things.': 'deze hebben dingen gezien.', 'rose-tinted world!': 'de wereld door een roze bril!', 'very mysterious': 'heel mysterieus', 'groovy, baby!': 'groovy, schatje!',
  'tough cookie!': 'stoere kerel!', 'it doesn\'t even hurt': 'het doet niet eens pijn', 'battle scar!': 'gevechtslitteken!', 'squeeze my nose!': 'knijp in mijn neus!', 'send in the clown!': 'stuur de clown maar binnen!'
};

// ---------- more: the rest of the sheets, backgrounds, faces, repeats ----------
Object.assign(Dutch, {
  'Add a plan…': 'Voeg een plan toe…', 'Bell': 'Bel', 'Teddy': 'Knuffelbeer', 'Night light': 'Nachtlampje', 'Play': 'Spelen', 'Species, skin and persona': 'Soort, uiterlijk en karakter',
  'No skins for this one yet.': 'Hier zijn nog geen uiterlijken voor.', 'Hello': 'Hallo', 'Happy': 'Blij', 'Hearts': 'Hartjes', 'Love': 'Verliefd', 'Shy': 'Verlegen', 'Smile': 'Glimlach', 'Sparkle': 'Fonkelend',
  'Mouth': 'Mond', 'Glasses': 'Brillen', 'Bare feet': 'Blote voeten', 'Extras': 'Extra\'s', 'Hip': 'Heup', 'Empty paw': 'Lege poot', 'No glasses': 'Geen bril', 'No frame': 'Geen lijst', 'None': 'Geen', 'Nothing': 'Niets', 'Never': 'Nooit', 'Off': 'Uit',
  'Every day': 'Elke dag', 'Every 3 days': 'Elke 3 dagen', 'Every week': 'Elke week', 'Every month': 'Elke maand', 'Every year': 'Elk jaar', 'Weekdays (Mon to Fri)': 'Doordeweeks (ma t/m vr)', 'Weekends': 'Weekenden',
  'Nothing planned yet.': 'Nog niets gepland.', '0 items': '0 items', 'Show fewer': 'Minder tonen', 'Clear the list': 'Lijst leegmaken', 'Background': 'Achtergrond', 'Polaroid': 'Polaroid',
  'Beach': 'Strand', 'Farm': 'Boerderij', 'Kitchen': 'Keuken', 'Meadow': 'Weide', 'Starry night': 'Sterrennacht', 'Aquarium': 'Aquarium', 'Pantry': 'Voorraadkast', 'Household': 'Huishouden',
  'Fruit & veg': 'Groente en fruit', 'Dairy & eggs': 'Zuivel en eieren', 'Treats': 'Lekkers',
  'Meat & fish': 'Vlees en vis', 'Bakery': 'Brood en gebak', 'Drinks': 'Drinken', 'Health': 'Gezondheid', 'Other': 'Overig',
  'Cheerful:': 'Vrolijk:', 'Fumufumu Plus': 'Fumufumu Plus', 'Premium': 'Premium', '€2.99 / month': '€2,99 / maand', 'Little extras for you and Fumu': 'Kleine extra\'s voor jou en Fumu', 'Yearly': 'Jaarlijks', 'Monthly': 'Maandelijks', '€14.99': '€14,99', '€2.99': '€2,99', '/ year': '/ jaar', '/ month': '/ maand', '€1.25 a month': '€1,25 per maand', 'Pay as you go': 'Betaal per maand', 'Save 58%': 'Bespaar 58%', 'Get Fumufumu Plus': 'Neem Fumufumu Plus', 'Cosmetic packs': 'Cosmetische pakketten', 'Packs': 'Pakketten', '‹ All packs': '‹ Alle pakketten', 'psst, try something on!': 'psst, pas eens iets!', 'tap a thing, I\'ll name it': 'tik iets aan, ik zeg wat het is', 'best shop in town ♡': 'beste winkel van de stad ♡', 'the till is only for show': 'de kassa is alleen voor de sier', 'Welcome! Have a look: nothing is for sale yet.': 'Welkom! Kijk gerust rond: er is nog niets te koop.', 'Sets': 'Sets', 'Duo packs': 'Duopakketten', 'Plus': 'Plus', 'From €1.25 a month': 'Vanaf €1,25 per maand',
  'Household syncing': 'Synchroniseren met je huishouden', 'Extra goals and rewards': 'Extra doelen en beloningen', 'Mini Fumu on your desktop': 'Mini Fumu op je bureaublad', 'Syncing between your phone and computer': 'Synchroniseren tussen je telefoon en computer',
  'Cosy Night pack': 'Gezellige-nacht-pakket', 'Robe, teddy and bear slippers': 'Badjas, knuffelbeer en berensloffen', 'Dress-up pack': 'Verkleedpakket', 'Tiara, gown and glass slippers': 'Tiara, baljurk en glazen muiltjes', 'Try on': 'Passen',
  'Fluffy robe': 'Zachte badjas', 'Teddy friend': 'Knuffelbeer', 'Fairy lights': 'Lichtslinger', 'Toothbrush': 'Tandenborstel', 'Bear slippers': 'Berensloffen', 'Tea apron': 'Theeschort', 'Teacup': 'Theekopje', 'Biscuit': 'Koekje', 'Lace collar': 'Kanten kraag', 'Ribbon flats': 'Strikballerina\'s',
  'Knights & Wizards pack': 'Ridders-en-tovenaarspakket', 'Armour for one, magic for the other': 'Harnas voor de een, magie voor de ander', 'Chocolate & Vanilla pack': 'Chocolade-en-vanillepakket', 'Two flavours, one sweet tooth': 'Twee smaken, één zoetekauw',
  'Lost Kingdom pack': 'Verloren-koninkrijkpakket', 'A maiden in a green cloak and a knight in dark steel': 'Een jonkvrouw in een groene mantel en een ridder in donker staal', 'Green Maiden': 'Groene jonkvrouw', 'Lost Knight': 'Verdwaalde ridder',
  'Maiden cloak': 'Jonkvrouwenmantel', 'Emerald charm': 'Smaragdhanger', 'Homeward feather': 'Thuisveer', 'Ember flask': 'Gloedflesje', 'Traveller boots': 'Reislaarzen', 'Lost knight helm': 'Verdwaalde helm', 'Lost knight plate': 'Verdwaald harnas', 'Fur mantle': 'Bontkraag', 'Greatsword': 'Groot zwaard', 'Plated greaves': 'Scheenplaten',
  'Dutch Classics pack': 'Hollandse-klassiekerspakket', 'Dutch Classics': 'Hollandse klassiekers', 'Lace, stripes and tulips, or everything in orange': 'Kant, strepen en tulpen, of alles in oranje', 'Volendam': 'Volendam', 'Orange Fever': 'Oranjekoorts',
  'Volendam lace cap': 'Volendammer hul', 'Volendam dress': 'Volendammer jurk', 'Coral beads': 'Bloedkoralen', 'Bunch of tulips': 'Bosje tulpen', 'Delft blue clogs': 'Delfts blauwe klompen',
  'Orange lion hat': 'Oranje leeuwenmuts', 'Orange party suit': 'Oranje feestpak', 'Flag cheeks': 'Vlaggenwangen', 'Orange tompouce': 'Oranje tompouce', 'Orange trainers': 'Oranje sneakers',
  'Sushi Bar pack': 'Sushibarpakket', 'Sushi Bar': 'Sushibar', 'Wrapped up as salmon sushi, or a bowl of ramen to go': 'Ingepakt als zalmsushi, of als kom ramen om mee te nemen', 'Nigiri': 'Nigiri', 'Ramen': 'Ramen',
  'Salmon slice': 'Plak zalm', 'Rice ball outfit': 'Rijstpakje', 'Pickled ginger bow': 'Gemberstrik', 'Soy sauce fish': 'Sojavisje', 'Wooden sandals': 'Houten sandalen',
  'Noodle bowl hat': 'Noedelkomhoed', 'Cook\'s jacket': 'Koksjasje', 'Fishcake cheeks': 'Viskoekwangen', 'Noodle chopsticks': 'Stokjes met noedels', 'Dumpling slippers': 'Gyozasloffen',
  'Under the Sea pack': 'Onder-de-zeepakket', 'Under the Sea': 'Onder de zee', 'A wobbly jellyfish and a mermaid with a shell handbag': 'Een wiebelige kwal en een zeemeermin met een schelpentasje', 'Jellyfish': 'Kwal', 'Mermaid': 'Zeemeermin',
  'Jellyfish hat': 'Kwallenhoed', 'Jelly ruffle dress': 'Kwallenjurk', 'Bubble necklace': 'Bellenketting', 'Bubble wand': 'Bellenblaas', 'Pearl slippers': 'Parelslofjes',
  'Shell and starfish clip': 'Schelp met zeester', 'Mermaid scale dress': 'Schubbenjurk', 'Scale freckles': 'Schubbensproeten', 'Shell handbag': 'Schelpentasje', 'Fin shoes': 'Vinschoenen',
  'Bob wig': 'Bobpruik', 'Twin tails wig': 'Staartjespruik', 'new hair, who dis': 'nieuw haar, wie dit', 'the fringe was a choice': 'de pony was een keuze', 'swish swish': 'zwiep zwiep',
  'twice the swish': 'twee keer zwiepen', 'ribbons tied tight': 'strikjes goed vast', 'they bounce when I nod': 'ze wippen als ik knik',
  'Space buns wig': 'Knotjespruik', 'double bun energy': 'dubbele knotjeskracht', 'to the moon!': 'naar de maan!', 'please do not squish the buns': 'niet in de knotjes knijpen',
  'Princess cut wig': 'Prinsessenpruik', 'a hundred strokes a night': 'elke avond honderd slagen', 'do not step on my hair': 'niet op mijn haar staan', 'so silky, so dramatic': 'zo zijdezacht, zo dramatisch',
  'Braids wig': 'Vlechtenpruik', 'over, under, over, under': 'over, onder, over, onder', 'braided it all by myself': 'helemaal zelf gevlochten', 'ready for a picnic': 'klaar voor een picknick',
  'Ringlets wig': 'Pijpenkrullen', 'ohoho~!': 'ohoho~!', 'boing boing boing': 'boing boing boing', 'I am a lady, you know': 'ik ben een dame, hoor',
  'Cloud curls wig': 'Wolkenpruik', 'fluffier than a sheep': 'pluiziger dan een schaap', 'I lost a snack in here': 'er zit nog een snack in', 'boop my puffs': 'boep mijn wolkjes',
  'Spiky wig': 'Stekeltjespruik', 'main character hair': 'haar voor de hoofdrol', 'no comb can stop me': 'geen kam houdt me tegen', 'it woke up like this': 'zo werd het wakker',
  '2 themes': '2 thema\'s', 'Knights': 'Ridders', 'Wizards': 'Tovenaars', 'Chocolate': 'Chocolade', 'Vanilla': 'Vanille',
  'Knight tabard': 'Riddertuniek', 'Scabbard': 'Zwaardschede', 'Toy sword': 'Speelgoedzwaard', 'Armour boots': 'Harnaslaarzen', 'Wizard hat': 'Tovenaarshoed', 'Star robe': 'Sterrenmantel', 'Wizard beard': 'Tovenaarsbaard', 'Curly-toe shoes': 'Krulschoenen',
  'Wizard specs': 'Tovenaarsbrilletje', 'Chocolate smudge': 'Chocoladeveeg', 'Sprinkle freckles': 'Hagelslagsproetjes',
  'Cocoa headdress': 'Cacaohoofdband', 'Cocoa dress': 'Cacaojurk', 'Chocolate bar': 'Chocoladereep', 'Cocoa boots': 'Cacaolaarsjes', 'Cream bonnet': 'Roomkapje', 'Vanilla dress': 'Vanillejurk', 'Vanilla pop': 'Vanille-ijsje', 'Cream tea shoes': 'Roomkleurige theeschoenen',
  '80s pack': 'Jaren-80-pakket', 'Neon, a cassette player and leg warmers': 'Neon, een cassettespeler en beenwarmers', '90s pack': 'Jaren-90-pakket', 'Flannel, a beanie and stompy boots': 'Flanel, een muts en stampschoenen', '2010s pack': 'Jaren-10-pakket', 'Flower crown, galaxy print and bubble tea': 'Bloemenkrans, galaxyprint en bubbelthee',
  'Sweatband': 'Zweetband', 'Windbreaker': 'Windjack', 'Neon shades': 'Neonzonnebril', 'Cassette player': 'Cassettespeler', 'Leg warmers': 'Beenwarmers', 'Slouchy beanie': 'Slobbermuts', 'Flannel shirt': 'Flanellen hemd', 'Yo-yo': 'Jojo', 'CD player': 'Cd-speler', 'Stompy boots': 'Stampschoenen',
  'Flower crown': 'Bloemenkrans', 'Galaxy hoodie': 'Galaxyhoodie', 'Bubble tea': 'Bubbelthee', 'Spinner charm': 'Spinnerhanger', 'Checker slip-ons': 'Geblokte instappers',
  'Ball gown': 'Baljurk', 'Tiara': 'Tiara', 'Feather hat': 'Verenhoedje', 'Gem necklace': 'Edelsteenketting', 'Masquerade mask': 'Balmasker', 'Glass slippers': 'Glazen muiltjes',
  'Tea Time pack': 'Theetijd-pakket', 'Teacup, apron and a biscuit': 'Theekopje, schort en een koekje', '· set up': '· instellen', 'Send a link or note': 'Stuur een link of notitie', 'Receive from my other devices': 'Ontvangen van mijn andere apparaten',
  'is ready when you are. Add something to the list to go shopping together!': 'staat klaar als jij er klaar voor bent. Zet iets op het lijstje om samen boodschappen te doen!',
  'one, two, one, two!': 'één, twee, één, twee!', 'left, left~': 'links, links~', 'right, right~': 'rechts, rechts~',

  // ---------- what he says (the common ones; his personalities' own lines are still English) ----------
  'fumu fumu~': 'fumu fumu~', 'mhm, mhm!': 'mhm, mhm!', 'for me?': 'voor mij?', 'yes please': 'ja graag', 'noted!': 'genoteerd!', 'ooh, new look!': 'ooh, een nieuwe look!',
  'on the calendar!': 'op de kalender!', 'I\'ll remind you!': 'ik herinner je eraan!', 'noted ✦': 'genoteerd ✦', 'every year, got it!': 'elk jaar, begrepen!', 'got it!': 'begrepen!',
  'so dizzy…': 'wat duizelig…', 'wheee!': 'wheee!', 'hehe, up we go': 'hehe, daar gaan we', 'where to?': 'waarheen?', 'how do I look?': 'hoe zie ik eruit?', 'like this?': 'zo?',
  'Ow! I\'m okay': 'Au! Het gaat wel', 'Ow! …I\'m okay!': 'Au! …het gaat wel!', 'Ouch! I\'m okay~': 'Auw! Het gaat wel~',
  'downloading something new…': 'iets nieuws aan het downloaden…', 'a new me is on the way~': 'een nieuwe ik is onderweg~', 'getting an update…': 'ik haal een update op…',
  'a new version is ready! restart me when you like': 'er is een nieuwe versie! start me opnieuw op wanneer je wilt', 'I have an update! ♡': 'ik heb een update! ♡', 'new me incoming~': 'nieuwe ik komt eraan~',
  'good job!': 'goed gedaan!', 'yay, done!': 'yes, klaar!', 'well done ♡': 'knap hoor ♡', 'ok, I\'ll remind you!': 'oké, ik herinner je eraan!', 'back in 10 minutes!': 'over 10 minuten terug!', 'I\'ll poke you later ♡': 'ik porrel je straks wel ♡',
  'nice walk~': 'fijne wandeling~', 'hmm hm hm ♪': 'hmm hm hm ♪', 'hehe, boo!': 'hehe, boe!', 'peekaboo!': 'kiekeboe!', 'found you!': 'gevonden!', 'up here!': 'hierboven!', 'nice view~': 'mooi uitzicht~', 'hehe, a perch': 'hehe, een zitstokje',
  'you can click me now!': 'je kunt me nu aanklikken!', 'here I am~': 'hier ben ik~', 'grab me!': 'pak me!', 'back to the game!': 'terug naar het spel!', 'I\'ll stay out of the way': 'ik blijf uit de weg', 'shh, play on~': 'sst, speel maar door~', 'back down~': 'weer naar beneden~',
  'the natural look?': 'de natuurlijke look?', 'just me!': 'gewoon ik!', 'all natural!': 'helemaal natuurlijk!', 'comfy… *yawn*': 'comfy… *gaap*', 'fresh look!': 'frisse look!',
  'ooh, what is it?': 'ooh, wat is het?', 'a present!': 'een cadeautje!', 'thank you! ♡': 'dankjewel! ♡', 'so exciting!': 'zo spannend!',
  '*yaaawn*': '*gaaap*', 'hwaaa~ good nap': 'hwaaa~ lekker geslapen', '*stretch*': '*rek*', '♪ hm hm hmm ♪': '♪ hm hm hmm ♪', 'nap time?': 'tijd voor een dutje?', 'squee~': 'jippie~',
  'what\'s in the cart?': 'wat zit er in het karretje?', 'so much loot!': 'wat een buit!', 'cart buddy!': 'karretjesmaatje!', 'achoo!': 'hatsjoe!', 'a-choo!': 'ha-tsjoe!', 'hatchoo!': 'hatsjoeoe!', 'burp! oops': 'boer! oeps', 'hehe, full': 'hehe, vol',
  '*yawn*… sleepy': '*gaap*… slaperig', 'hwaaa~': 'hwaaa~', 'hmm… ♪': 'hmm… ♪', 'mmm… ♡': 'mmm… ♡', 'mmm… teddy ♡': 'mmm… knuffel ♡', 'there you are…': 'daar ben je…', '…teddy ♡': '…knuffel ♡', 'teddy… ♡': 'knuffel… ♡',
  'oh… you came back…': 'oh… je bent terug…', 'hey… teddy?': 'hé… knuffel?', 'mm? …teddy…': 'mm? …knuffel…', 'where… teddy…': 'waar… knuffel…', 'mm… warm… ♡': 'mm… warm… ♡', 'ding ding~': 'ding ding~', 'tinkle~': 'tingel~',
  'huh… mm…': 'huh… mm…', '…ding…?': '…ding…?', 'wha—? who rang?': 'wat—? wie belde er?', 'ding…? I\'m awake…': 'ding…? ik ben wakker…',
  'A test reminder: time for your task!': 'Een testherinnering: tijd voor je taak!', 'jiggle jiggle!': 'wiebel wiebel!', 'wobble wobble~': 'wiebel wobbel~', 'squishy tummy!': 'zacht buikje!', 'boing boing': 'boing boing', 'mm… yum…': 'mm… lekker…',
  'no more snacks today…': 'geen snacks meer vandaag…', 'I\'m full for today ♡': 'ik zit vol voor vandaag ♡', 'dance dance!': 'dansen dansen!', 'hello~': 'hallo~', 'hi hi!': 'hoi hoi!', 'hello~ ': 'hallo~', 'hi! ♡': 'hoi! ♡',
  'off it goes!': 'daar gaat ie!', 'on its way ♡': 'onderweg ♡', 'fumu fumu~ sent!': 'fumu fumu~ verstuurd!',
  'all that shopping ♡': 'al die boodschappen ♡', 'one stamp per trip!': 'één stempel per winkelronde!', 'no trips yet… soon?': 'nog geen winkelrondes… binnenkort?', 'buy everything on the list!': 'koop alles van het lijstje!',
  'look at all those!': 'kijk eens hoeveel!', 'so many stamps!': 'zo veel stempels!', 'not yet… soon?': 'nog niet… binnenkort?', 'an empty spot!': 'een lege plek!', '*yaaawn* hi!': '*gaaap* hoi!',
  '*tiptoe*': '*op de tenen*', 'nom nom nom~': 'nom nom nom~', 'mmm, stolen tastes best': 'mmm, gestolen smaakt het lekkerst', 'don\'t tell anyone~': 'vertel het aan niemand~', '*munch munch* hehe': '*knabbel knabbel* hehe',
  'mine now~': 'nu van mij~', 'yoink was worth it': 'hap-snap was het waard', '…what?': '…wat?', '*gulp* nothing happened': '*slik* er is niets gebeurd', 'hehe… yum': 'hehe… lekker', 'I didn\'t see anything~': 'ik heb niets gezien~',
  'a-ah! it wasn\'t me!': 'a-ah! ik was het niet!', 's-sorry! ♡': 'sorry! ♡', 'I was only keeping it safe!': 'ik hield het alleen maar veilig!', '*whistles*': '*fluit*', 'hm? nothing here~': 'hm? hier is niets~', 'nothing to steal…': 'niets om te stelen…',
  'proud of you… zzz': 'trots op je… zzz', 'back to sleep… ♡': 'weer slapen… ♡', 'nn… good job… zzz': 'nn… goed gedaan… zzz', 'sweet dreams… yay you…': 'slaap lekker… hoera jij…', 'hmm, let me look…': 'hmm, laat me kijken…',
  'note to self…': 'notitie voor mezelf…', 'writing it down!': 'ik schrijf het op!', 'tap "+ date/time" to set a reminder!': 'tik op "+ datum/tijd" om een herinnering te maken!', 'I will remind you!': 'ik herinner je eraan!', 'on my calendar!': 'op mijn kalender!', 'on my clock!': 'op mijn klok!',
  'grab it and throw it!': 'pak hem en gooi hem!', 'throw me… I mean it!': 'gooi me… echt waar!', 'hey, that\'s too high!': 'hé, dat is te hoog!', 'hmph… give it?': 'hmpf… geef je hem?', 'no fair~': 'niet eerlijk~', 'can I have it now?': 'mag ik hem nu?',
  'tap my thought cloud to feed me!': 'tik op mijn gedachtewolk om me te voeren!', 'hm? say it again?': 'hm? zeg het nog eens?',
  'the wrecking ball… careful!': 'de sloopkogel… voorzichtig!', 'ooh, a big spiky one!': 'ooh, een grote stekelige!', 'no toy, then~': 'dan geen speeltje~', 'all put away!': 'allemaal opgeruimd!', 'the nice ball again ♡': 'weer de lieve bal ♡', 'back to the ball~': 'terug naar de bal~',
  'my eyes are closed to windows…': 'mijn ogen zijn dicht voor vensters…', 'oh no, it broke!': 'o nee, het ging kapot!', 'stop! stop!': 'stop! stop!', 'my windows!!': 'mijn vensters!!', 'stop it!': 'hou op!', 'come back!': 'kom terug!', 'bad ball!': 'stoute bal!', 'wait wait wait!': 'wacht wacht wacht!',
  'phew… ok, fixing it~': 'pfoe… oké, ik repareer het~', 'abracadabra!': 'abracadabra!', 'time for magic~': 'tijd voor magie~', 'my things!!': 'mijn spullen!!',
  'easy one! just a few things': 'makkelijk! maar een paar dingen', 'quick and simple, I like it': 'snel en simpel, mooi zo', 'ooh, that looks yummy!': 'ooh, dat ziet er lekker uit!', 'yum! what are we making?': 'lekker! wat gaan we maken?', 'sounds tasty!': 'klinkt lekker!',
  'ooh, how about {x}?': 'ooh, wat dacht je van {x}?', 'can we get {x}?': 'kunnen we {x} halen?', '{x}, please?': '{x}, alsjeblieft?', 'could I have {x}?': 'mag ik {x}?', 'ooh… {x}?': 'ooh… {x}?',
  'psst… tap the cloud, I want {x}!': 'psst… tik op de wolk, ik wil {x}!', 'I\'m peckish…': 'ik heb trek…', 'snack time?': 'snacktijd?',
  'I\'m {name}!!': 'ik ben {name}!!', '{name}, that\'s me!': '{name}, dat ben ik!', 'Gift: {n} box to open': 'Cadeau: {n} doosje om te openen', 'Gift: {n} boxes to open': 'Cadeau: {n} doosjes om te openen', 'Profile: your name and birthday ({x})': 'Profiel: je naam en verjaardag ({x})',
  '{n} plans further ahead in the calendar': '{n} plannen verderop in de kalender', '{n} plan further ahead in the calendar': '{n} plan verderop in de kalender', 'Build {n}': 'Versie {n}', 'Trip #{n} stamped!': 'Winkelronde #{n} gestempeld!', '{n} items': '{n} items', '{n} item': '{n} item'
});

// month and day names (the calendar writes them in English)
(function () {
  var M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  var D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var DN = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'];
  M.forEach(function (m, i) { Dutch[m] = MN[i]; Dutch[m + ' {y}'] = MN[i] + ' {y}'; });
  D.forEach(function (d, i) { Dutch[d] = DN[i]; Dutch[d + ' {d} {m}'] = DN[i] + ' {d} {m}'; });
})();

// ---------- more: to-do list, stamp book, goals ----------
Object.assign(Dutch, {
  'Add a to-do, like call mum': 'Voeg een taak toe, zoals mama bellen', 'Add to-do': 'Taak toevoegen', 'Add a to-do': 'Taak toevoegen', 'Done': 'Klaar', '{n} of {m} today': '{n} van {m} vandaag',
  'Care': 'Zorg', 'Chores': 'Klusjes', 'Cooking': 'Koken', 'Errands': 'Karweitjes', 'Fitness': 'Sport', 'Fun': 'Plezier', 'Money': 'Geld', 'Social': 'Sociaal', 'Travel': 'Reizen', 'Trips': 'Winkelrondes', 'Work': 'Werk',
  '{x}, up to {n} a day': '{x}, maximaal {n} per dag',
  'Everything is unlocked for now. Your progress still counts, so rewards can come back later. Only a few count each day.': 'Alles is nu ontgrendeld. Je voortgang telt nog steeds mee, dus beloningen kunnen later terugkomen. Er tellen maar een paar per dag mee.',
  'Finish a shopping trip or tick off tasks for your first stamp ♡': 'Rond een winkelronde af of vink taken af voor je eerste stempel ♡',
  'Nothing noted yet. Tick something off or add an item.': 'Nog niets genoteerd. Vink iets af of voeg een item toe.', 'Nothing saved yet. Dress up, name the outfit and save it here.': 'Nog niets bewaard. Kleed je huisdier aan, geef de outfit een naam en bewaar hem hier.',
  'Pink studio': 'Roze studio', 'Tap “+ date/time” on a task to set when it\'s due, a time and a repeat. Tap its emoji, or long-press it, to pick a different one.': 'Tik op “+ datum/tijd” bij een taak om te kiezen wanneer hij klaar moet zijn, een tijd en een herhaling. Tik op de emoji, of houd hem ingedrukt, voor een andere.',
  'has nothing to do! Add a task, like "call mum", then tap it to give it a date, a time or a repeat.': 'heeft niets te doen! Voeg een taak toe, zoals "mama bellen", en tik erop voor een datum, tijd of herhaling.',
  'to-do list': 'takenlijst', 'touch your toes!': 'raak je tenen aan!', 'wiggle wiggle~': 'wiebel wiebel~', 'yaaay!': 'jaaa!', '★ {x}': '★ {x}', '{x} skin': '{x}-uiterlijk', 'Wrecking ball': 'Sloopkogel', 'Laser dot': 'Laserstip'
});
Object.assign(Dutch, { 'Check off {x}': 'Vink {x} af', 'Change emoji for {own}': 'Emoji van {own} veranderen' });

// ---------- batch: eating, idle talk, the to-do list's cheers ----------
Object.assign(Dutch, {
  // eating and the shopping trip
  '*happy belly pat*': '*tevreden buikje aaien*', 'ah, {item}, my favourite to see': 'ah, {item}, mijn lievelingetje', 'all done! so proud!': 'allemaal klaar! zo trots!', 'all done… *yawn*… so proud!': 'allemaal klaar… *gaap*… zo trots!',
  'best late trip ever…': 'beste late winkelronde ooit…', 'best trip ever!': 'beste winkelronde ooit!', 'did you really buy that?': 'heb je dat echt gekocht?', 'for me…': 'voor mij…', 'full and sleepy ♡': 'vol en slaperig ♡',
  'full belly, full book ✧': 'volle buik, vol boek ✧', 'hmm, that was quick…': 'hmm, dat ging snel…', 'list empty… sleepy now ♡': 'lijstje leeg… nu slaperig ♡', 'mm… later…': 'mm… straks…', 'not yet? ok': 'nog niet? oké',
  'ooh, mystery!': 'ooh, mysterie!', 'oops, sorry': 'oeps, sorry', 'snack…': 'snack…', 'so full! thank you!': 'zo vol! dankjewel!', 'so full… *yawn*… thank you!': 'zo vol… *gaap*… dankjewel!', 'spit! my bad': 'ptoe! mijn fout',
  'stamped! best trip ever!': 'gestempeld! beste winkelronde ooit!', 'stamped… so full… zzz': 'gestempeld… zo vol… zzz', 'straight from the list?': 'rechtstreeks van het lijstje?', 'to-do list: empty!': 'takenlijst: leeg!', 'to-do… zzz': 'taken… zzz',
  'tomorrow…': 'morgen…', 'trip {n}, stamped! ♡': 'winkelronde {n}, gestempeld! ♡', 'trip {n}… *yawn*… stamped ♡': 'winkelronde {n}… *gaap*… gestempeld ♡', 'we do love {item}': 'we houden echt van {item}', 'what a day! ♡': 'wat een dag! ♡',
  'you did it all! ✧': 'je hebt alles gedaan! ✧', '{item}, a regular!': '{item}, een vaste klant!', 'what\'s next?': 'wat is de volgende?', 'In a week': 'Over een week', 'No date': 'Geen datum', 'Today': 'Vandaag', 'Tomorrow': 'Morgen',
  // waiting around
  '*rub rub*': '*wrijf wrijf*', 'a butterfly!': 'een vlinder!', 'ahh, sunshine': 'ahh, zonnetje', 'can\'t wait!': 'ik kan niet wachten!', 'don\'t forget: {x}': 'vergeet niet: {x}', 'eyes are heavy…': 'mijn ogen zijn zwaar…', 'good shopping!': 'veel plezier met winkelen!',
  'hmm, what to buy…': 'hmm, wat moeten we kopen…', 'hmmm…': 'hmmm…', 'huh! I\'m awake!': 'huh! ik ben wakker!', 'just a little longer…': 'nog heel even…', 'keep… eyes… open…': 'ogen… open… houden…', 'let me think…': 'laat me even denken…',
  'look how much we got!': 'kijk hoeveel we hebben!', 'my favourite!': 'mijn favoriet!', 'one, two! one, two!': 'één, twee! één, twee!', 'ooh, {x}!': 'ooh, {x}!', 'ooh?!': 'ooh?!', 'pop pop!': 'pop pop!', 'psst… {x}, today!': 'psst… {x}, vandaag!',
  'shopping time?': 'tijd voor boodschappen?', 'should we {x}?': 'zullen we {x}?', 'so excited!': 'zo opgewonden!', 'so pretty…': 'zo mooi…', 'so sleepy…': 'zo slaperig…', 'squint squint': 'knijp knijp', 'stretchy stretch!': 'rek en strek!',
  'such a long receipt!': 'wat een lang bonnetje!', 'sunny day ♡': 'zonnige dag ♡', 'suspicious…': 'verdacht…', 'thinking…': 'aan het denken…', 'tick tick?': 'tik tik?', 'to-do time?': 'tijd voor taken?', 'w-what? shopping!': 'w-wat? boodschappen!',
  'w-what? tasks!': 'w-wat? taken!', 'warm and cozy…': 'warm en knus…', 'wasn\'t sleeping!': 'ik sliep niet!', 'we should {x}!': 'we moeten {x}!', 'what was that?': 'wat was dat?', 'workout time!': 'tijd om te sporten!', '{x}… soon!': '{x}… straks!',
  // food faces
  'HOT HOT HOT': 'HEET HEET HEET', 'I can see sounds!': 'ik kan geluiden zien!', 'MORE?': 'MEER?', 'a surprise?!': 'een verrassing?!', 'amai~ (sweet!)': 'amai~ (zoet!)', 'brrr! brain freeze!': 'brrr! ijskoud hoofd!',
  'chocolate makes us sick… for you!': 'chocolade maakt ons ziek… voor jou!', 'creamy ♡': 'romig ♡', 'crunch crunch!': 'knap knap!', 'fire! fire!': 'brand! brand!', 'for the grown-ups!': 'voor de grote mensen!', 'fresh & healthy': 'vers en gezond',
  'fruity ♡': 'fruitig ♡', 'fuwa fuwa ♡': 'fuwa fuwa ♡', 'gokun gokun': 'slok slok', 'good for me!': 'goed voor mij!', 'hii~ spicy!': 'hiii~ pittig!', 'hiyaa~ cold!': 'hiyaa~ koud!', 'hmm… for later': 'hmm… voor later',
  'into the bag, sadly~': 'de tas in, helaas~', 'into the bag~': 'de tas in~', 'is this… for ME?!': 'is dit… voor MIJ?!', 'kari kari!': 'knars knars!', 'kira kira!': 'glinster glinster!', 'midnight snack ♡': 'middernachtelijke snack ♡',
  'mmm, bready': 'mmm, broodachtig', 'mm… so good…': 'mm… zo lekker…', 'mogu mogu': 'knabbel knabbel', 'my face!!': 'mijn gezicht!!', 'mystery snack!': 'mysteriesnack!', 'no chocolate for pets!': 'geen chocolade voor huisdieren!',
  'nom… *yawn*': 'nom… *gaap*', 'not for me!': 'niet voor mij!', 'one more?': 'nog eentje?', 'ooh, yum': 'ooh, lekker', 'saving it for later!': 'bewaar ik voor later!', 'sleepy yum~': 'slaperig lekker~', 'smells good, but no!': 'ruikt lekker, maar nee!',
  'so cold!': 'zo koud!', 'so crispy!': 'zo krokant!', 'so juicy!': 'zo sappig!', 'so smooth': 'zo zacht', 'so sour!!': 'zo zuur!!', 'sour sour sour!': 'zuur zuur zuur!', 'strong snack!': 'sterke snack!', 'that\'s not food': 'dat is geen eten',
  'tiny snack!': 'klein snackje!', 'treat time ♡': 'tijd voor een traktatie ♡', 'treats?! for me?!': 'traktaties?! voor mij?!', 'tuck it away': 'opbergen', 'veggies ♡': 'groentjes ♡', 'warm & chewy': 'warm en taai', 'water?!': 'water?!', 'wide awake!!': 'klaarwakker!!',
  'yum yum!': 'njam njam!', 'yummy… *yawn*': 'lekker… *gaap*',
  // the to-do list
  '+ date/time': '+ datum/tijd', 'Book dentist': 'Tandarts boeken', 'Buy Oma a birthday gift': 'Cadeau voor oma kopen', 'Call mum': 'Mama bellen', 'Do laundry': 'Was doen', 'Go for a run': 'Gaan hardlopen', 'Pay rent': 'Huur betalen',
  'Reply to emails': 'E-mails beantwoorden', 'Water the plants': 'Planten water geven', 'It cannot end before it starts.': 'Het kan niet eindigen voordat het begint.', 'Picking a repeat sets the date to today.': 'Een herhaling kiezen zet de datum op vandaag.',
  'That is too soon: it would only happen once. Pick a later day.': 'Dat is te snel: het zou maar één keer gebeuren. Kies een latere dag.', 'That repeat is longer than the time you chose, so it would only happen once. "For how long" went back to Forever.': 'Die herhaling is langer dan de tijd die je koos, dus het zou maar één keer gebeuren. "Hoe lang" staat weer op Altijd.',
  'Until a day I pick…': 'Tot een dag die ik kies…', 'Certain days of the week…': 'Bepaalde dagen van de week…', 'On certain days…': 'Op bepaalde dagen…', 'Forever': 'Altijd', '1 week': '1 week', '2 weeks': '2 weken', '1 month': '1 maand', '2 months': '2 maanden', '3 months': '3 maanden', '6 months': '6 maanden',
  'on the days you pick': 'op de dagen die je kiest', 'yesterday': 'gisteren', 'today': 'vandaag', 'tomorrow': 'morgen', '{n}d late': '{n}d te laat', 'Overdue': 'Te laat',
  'see you {x}!': 'tot {x}!', 'back {x}!': 'terug {x}!', 'again {x}!': 'weer {x}!', 'noted, {x}!': 'genoteerd, {x}!', 'I will tell you at {x}!': 'ik zeg het je om {x}!', 'ding at {x}!': 'ding om {x}!', 'Comes back {x}, when you tick it off.': 'Komt terug {x}, als je het afvinkt.',
  '“{own}” is for {y}. Tick it off anyway?': '“{own}” is voor {y}. Toch afvinken?', '{x} (too short)': '{x} (te kort)', 'Trip #{n} stamped!': 'Winkelronde #{n} gestempeld!',
  'adulting level up!': 'volwassen level omhoog!', 'adulting time!': 'tijd om volwassen te zijn!', 'adventure ahead!': 'avontuur in het verschiet!', 'aha! all in order!': 'aha! alles in orde!', 'all sparkly!': 'helemaal glanzend!', 'all taken out!': 'allemaal buiten gezet!',
  'aww, how nice ♡': 'aww, wat fijn ♡', 'aww, lovely!': 'aww, lief!', 'back on the list!': 'weer op het lijstje!', 'back to the shops!': 'terug naar de winkel!', 'better late than never!': 'beter laat dan nooit!', 'big brain!': 'grote hersenen!',
  'bon voyage!': 'goede reis!', 'brave face for bills!': 'dapper gezicht voor rekeningen!', 'busy, busy!': 'druk, druk!', 'bye bye trash!': 'dag dag afval!', 'checked off!': 'afgevinkt!', 'chef Fumu!': 'chef Fumu!', 'chef time!': 'kokstijd!',
  'chores… we can do it!': 'klusjes… dat kunnen we!', 'clean socks!': 'schone sokken!', 'detective Fumu!': 'detective Fumu!', 'ding ding! {x}!': 'ding ding! {x}!', 'ding! ready!': 'ding! klaar!', 'don\'t forget to call!': 'vergeet niet te bellen!',
  'don\'t forget {x}!': 'vergeet {x} niet!', 'done today! ✧': 'vandaag klaar! ✧', 'done! ✓': 'klaar! ✓', 'done… *yawn*': 'klaar… *gaap*', 'early bird!': 'vroege vogel!', 'email: done!': 'e-mail: klaar!', 'errand done!': 'karwei klaar!', 'errand noted!': 'karwei genoteerd!',
  'feel the burn!': 'voel de spieren!', 'finally! phew~': 'eindelijk! pfoe~', 'fluffy bed!': 'pluizig bed!', 'folded neat!': 'netjes opgevouwen!', 'found it!': 'gevonden!', 'fresh and fluffy!': 'fris en pluizig!', 'fresh and tidy!': 'fris en netjes!',
  'friends are nice!': 'vrienden zijn fijn!', 'fun time!': 'tijd voor plezier!', 'fun! finally!': 'plezier! eindelijk!', 'good caretaker!': 'goede verzorger!', 'good job… sleepy~': 'goed gedaan… slaperig~', 'grow, grow!': 'groei, groei!', 'health first ♡': 'gezondheid voorop ♡',
  'healthy you!': 'gezond jij!', 'hello? bye!': 'hallo? doei!', 'hey, it\'s early!': 'hé, het is nog vroeg!', 'hmm hmm hmm…': 'hmm hmm hmm…', 'hmm… let me look…': 'hmm… laat me kijken…', 'huff… puff… yay!': 'hijg… puf… yes!', 'inbox tamed!': 'inbox getemd!',
  'inspecting the list…': 'het lijstje inspecteren…', 'it\'s time: {x}!': 'het is tijd: {x}!', 'just in time!': 'precies op tijd!', 'late, but done!': 'laat, maar klaar!', 'let\'s get moving!': 'laten we in beweging komen!', 'let\'s get things done!': 'laten we dingen gedaan krijgen!',
  'looks good!': 'ziet er goed uit!', 'mmm, cooked!': 'mmm, gekookt!', 'money sorted!': 'geld geregeld!', 'nice break ♡': 'fijne pauze ♡', 'nice one!': 'mooi zo!', 'no cavities!': 'geen gaatjes!', 'no more dishes!': 'geen afwas meer!', 'off the list!': 'van het lijstje!',
  'off we go, soon!': 'straks gaan we!', 'oh, not done yet?': 'oh, nog niet klaar?', 'ok, later then!': 'oké, dan straks!', 'on the list!': 'op het lijstje!', 'one less trip!': 'één rit minder!', 'one less… *yawn*': 'eentje minder… *gaap*', 'ooh, snacks!': 'ooh, snacks!',
  'ooh, tasks!': 'ooh, taken!', 'open wide… done!': 'mond open… klaar!', 'pack the snacks!': 'pak de snacks in!', 'paid! no more worry': 'betaald! geen zorgen meer', 'party time!': 'feesttijd!', 'people time!': 'tijd voor mensen!', 'phew, the call!': 'pfoe, dat telefoontje!',
  'psst… not yet!': 'psst… nog niet!', 'psst… {x}?': 'psst… {x}?', 'ready for sleep!': 'klaar om te slapen!', 'ready to go!': 'klaar om te gaan!', 'right on the day!': 'precies op de dag!', 'ring ring! I\'ll remind you': 'ring ring! ik herinner je eraan', 'ring ring… done!': 'ring ring… klaar!',
  'scribble scribble': 'krabbel krabbel', 'sent! whoosh!': 'verstuurd! woesj!', 'shine shine!': 'glans glans!', 'shopping time!': 'winkeltijd!', 'smells good already!': 'ruikt nu al lekker!', 'smells so good!': 'ruikt zo lekker!', 'snack run!': 'snackronde!',
  'so cosy!': 'zo knus!', 'so fit!': 'zo fit!', 'so green ♡': 'zo groen ♡', 'so kind!': 'zo aardig!', 'so many sniffs!': 'zo veel snuffels!', 'so much to do!': 'zo veel te doen!', 'so organised!': 'zo georganiseerd!', 'so productive!': 'zo productief!',
  'so responsible!': 'zo verantwoordelijk!', 'so thoughtful ♡': 'zo attent ♡', 'sparkly teeth! ✧': 'glinsterende tanden! ✧', 'sparkly! ✧': 'glinsterend! ✧', 'squeaky clean!': 'piepschoon!', 'squeaky plates!': 'kraakheldere borden!', 'stretchy and strong!': 'rekbaar en sterk!',
  'sweaty time!': 'zweettijd!', 'sweaty! so strong!': 'bezweet! zo sterk!', 'tail wags!': 'kwispelstaart!', 'take care of you!': 'zorg goed voor jezelf!', 'taking good care!': 'goed voor jezelf zorgen!', 'talked it out!': 'het uitgepraat!', 'the plants say thanks!': 'de planten zeggen dank!',
  'they need you!': 'ze hebben je nodig!', 'they say thanks ♡': 'ze zeggen dank ♡', 'they will love it!': 'ze gaan het geweldig vinden!', 'tick tick tick!': 'tik tik tik!', 'tick tick!': 'tik tik!', 'ticked… zzz': 'afgevinkt… zzz', 'tidy tidy! I\'ll help': 'ruim ruim! ik help',
  'tidy tidy~': 'ruim ruim~', 'to-do time!': 'taken-tijd!', 'too soon?': 'te vroeg?', 'treat yourself!': 'trakteer jezelf!', 'way ahead of time!': 'ruim op tijd!', 'we can do this!': 'dit kunnen we!', 'we\'ve got this!': 'dit hebben we!', 'well looked after!': 'goed verzorgd!',
  'what do we have here…': 'wat hebben we hier…', 'woof! good walk!': 'woef! goede wandeling!', 'work done! ✧': 'werk klaar! ✧', 'work work!': 'werk werk!', 'yay, people!': 'yes, mensen!', 'yes, relax!': 'ja, ontspan!', 'you did it!': 'je hebt het gedaan!', 'you got this!': 'je kunt dit!',
  'Sun': 'zo', 'Mon': 'ma', 'Tue': 'di', 'Wed': 'wo', 'Thu': 'do', 'Fri': 'vr', 'Sat': 'za', 'Jan': 'jan', 'Feb': 'feb', 'Mar': 'mrt', 'Apr': 'apr', 'Jun': 'jun', 'Jul': 'jul', 'Aug': 'aug', 'Sep': 'sep', 'Oct': 'okt', 'Nov': 'nov', 'Dec': 'dec'
});
// short dates on tasks: "Mon 14:30", "12 Oct", "12 Oct 14:30"
(function () {
  var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], WDN = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  var MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], MON = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  WD.forEach(function (w, i) { Dutch[w + ' {t}'] = WDN[i] + ' {t}'; });
  MO.forEach(function (m, i) { Dutch['{d} ' + m] = '{d} ' + MON[i]; Dutch['{d} ' + m + ' {t}'] = '{d} ' + MON[i] + ' {t}'; });
  Dutch['today {t}'] = 'vandaag {t}'; Dutch['tomorrow {t}'] = 'morgen {t}';
})();

// ---------- batch: backup and sync, sending, bedtime, the small desktop window ----------
Object.assign(Dutch, {
  'Backup is on · {x}': 'Back-up staat aan · {x}', 'Checking the code…': 'De code controleren…', 'Code copied.': 'Code gekopieerd.', 'Could not copy. Select the code and copy it by hand.': 'Kopiëren lukte niet. Selecteer de code en kopieer hem zelf.',
  'Could not reach the server, so nothing was deleted.': 'De server was niet bereikbaar, dus er is niets verwijderd.', 'Could not reach the server. Check your connection.': 'De server was niet bereikbaar. Controleer je verbinding.', 'Hide my code': 'Verberg mijn code',
  'Link copied. Open it on the other device. Anyone with the link can see your list and pet.': 'Link gekopieerd. Open hem op het andere apparaat. Iedereen met de link kan je lijstje en huisdier zien.', 'Making your code…': 'Je code maken…', 'Needs attention': 'Heeft aandacht nodig',
  'Server address saved.': 'Serveradres bewaard.', 'Starting…': 'Starten…', 'That does not look like a code: it has 25 letters and numbers.': 'Dat lijkt niet op een code: een code heeft 25 letters en cijfers.', 'The server does not know that code. Check it and try again.': 'De server kent die code niet. Controleer hem en probeer het opnieuw.',
  'The server does not know this code. Syncing is paused.': 'De server kent deze code niet. Synchroniseren is gepauzeerd.', 'The server said no ({n}). Try again later.': 'De server zei nee ({n}). Probeer het later opnieuw.', 'The server said no ({n}).': 'De server zei nee ({n}).',
  'Signed out on this device. Your list and {name} stay here, and the backup stays on the server.': 'Uitgelogd op dit apparaat. Je lijstje en {name} blijven hier, en de back-up blijft op de server.',
  'This removes your backup from the server for good. Your list and {name} stay on this device.': 'Dit verwijdert je back-up voorgoed van de server. Je lijstje en {name} blijven op dit apparaat.',
  'Tap again to delete it': 'Tik nog eens om te verwijderen', 'Too many new backups from this connection. Try again in an hour, or join with the code you already have.': 'Te veel nieuwe back-ups vanaf deze verbinding. Probeer het over een uur opnieuw, of doe mee met de code die je al hebt.',
  'Your backup is deleted.': 'Je back-up is verwijderd.', 'code not accepted': 'code niet geaccepteerd', 'connected, not synced yet': 'verbonden, nog niet gesynchroniseerd', 'no connection': 'geen verbinding', 'not set up': 'niet ingesteld', 'nothing new': 'niets nieuws',
  'server problem ({n})': 'serverprobleem ({n})', 'syncing…': 'synchroniseren…', 'Offline': 'Offline', 'On': 'Aan', '{x} (last synced {t})': '{x} (laatst gesynchroniseerd {t})',
  // sending
  'An alert is already showing: close it first.': 'Er staat al een melding: sluit die eerst.', 'Claude replied': 'Claude heeft gereageerd', 'Copied ✓': 'Gekopieerd ✓', 'Copy a link or some text first, then try again.': 'Kopieer eerst een link of tekst en probeer het dan opnieuw.',
  'It arrives in a few seconds.': 'Het komt over een paar seconden aan.', 'Sending…': 'Versturen…', 'That is too long to send.': 'Dat is te lang om te versturen.', 'The server does not know this code. Check Backup & sync.': 'De server kent deze code niet. Controleer Back-up en synchronisatie.',
  'The server is not ready for this yet: it needs the new inbox table (see worker/sync/README.md).': 'De server is hier nog niet klaar voor: hij heeft de nieuwe inbox-tabel nodig (zie worker/sync/README.md).',
  'Turn on Backup & sync first, here and on your other device.': 'Zet eerst Back-up en synchronisatie aan, hier en op je andere apparaat.', 'Turn on Backup & sync first, on both devices.': 'Zet eerst Back-up en synchronisatie aan, op beide apparaten.',
  'Type or paste something to send.': 'Typ of plak iets om te versturen.', 'a link': 'een link', 'a note': 'een notitie', 'a link for you!': 'een link voor jou!', 'a note for you!': 'een notitie voor jou!', 'Got a {x}': 'Een {x} ontvangen', 'Sent a {x}': 'Een {x} verstuurd',
  'Sent a {x} to the other device': 'Een {x} naar het andere apparaat gestuurd', 'Got a {x} from your other device': 'Een {x} van je andere apparaat ontvangen',
  // bedtime
  '*grumble grumble*': '*mop mop*', '*yaaawn* morning!': '*gaaap* goedemorgen!', '*yawn* food?': '*gaap* eten?', '*yawn* lights off?': '*gaap* licht uit?', '*yawn* nice work!': '*gaap* goed gedaan!', 'I was sleeping…': 'ik lag te slapen…',
  'all done for today…': 'alles klaar voor vandaag…', 'blankie…?': 'dekentje…?', 'clipboard away…': 'klembord weg…', 'cold toes…': 'koude tenen…', 'cuddle time…': 'knuffeltijd…', 'g\'night ♡': 'welterusten ♡', 'g\'night… love you…': 'welterusten… hou van je…',
  'good morning!': 'goedemorgen!', 'hehe… zzz ♡': 'hehe… zzz ♡', 'hey… too bright…': 'hé… te helder…', 'huh? a snack?!': 'huh? een snack?!', 'lamp off please…': 'lamp uit alsjeblieft…', 'mm? you did it! ♡': 'mm? je hebt het gedaan! ♡',
  'mm… night night ♡': 'mm… nachtje nachtje ♡', 'my teddy ♡': 'mijn knuffel ♡', 'night night ♡': 'nachtje nachtje ♡', 'night night…': 'nachtje nachtje…', 'oh! something done? yay!': 'oh! is er iets klaar? yes!', 'sleepy…': 'slaperig…', 'sleepy… zzz': 'slaperig… zzz',
  'slept so well!': 'zo goed geslapen!', 'snug as a bug': 'zo knus als een muisje', 'so cozy…': 'zo knus…', 'so sleepy… bedtime?': 'zo slaperig… bedtijd?', 'sweet dreams~': 'slaap lekker~', 'sweet dreams… zzz': 'slaap lekker… zzz', 'teddy…': 'knuffel…',
  'tomorrow… more notes': 'morgen… meer notities', 'too bright…': 'te helder…', 'tuck me in…?': 'stop je me in…?',
  // the wrecking ball
  'NOT MY LIST!': 'NIET MIJN LIJSTJE!', 'NOT THE WINDOW!': 'NIET HET RAAM!', 'I can\'t see your windows… (privacy)': 'ik kan je vensters niet zien… (privacy)',
  // the small desktop window
  'A day has passed.': 'Er is een dag voorbij.', 'A new version is downloaded.': 'Een nieuwe versie is gedownload.', 'A test reminder': 'Een testherinnering', 'Add a task…': 'Voeg een taak toe…', 'Add to the shopping list…': 'Aan het boodschappenlijstje toevoegen…',
  'Added ✓ next one…': 'Toegevoegd ✓ de volgende…', 'Day, time and repeat': 'Dag, tijd en herhaling', 'Done ✓': 'Klaar ✓', 'He hops on or off a window.': 'Hij springt op of van een venster.', 'He lands on his head.': 'Hij landt op zijn hoofd.', 'He naps.': 'Hij doet een dutje.',
  'He peeks.': 'Hij gluurt.', 'He wanders.': 'Hij dwaalt rond.', 'In 10 min': 'Over 10 min', 'Like this?': 'Zo?', 'List cleared.': 'Lijst leeggemaakt.', 'Night light {x}': 'Nachtlampje {x}', 'No repeat': 'Geen herhaling', 'Not now.': 'Nu niet.',
  'Not while he is in bed.': 'Niet terwijl hij in bed ligt.', 'Real clock.': 'Echte klok.', 'Restart now': 'Nu herstarten', 'Ring menu open.': 'Ringmenu open.', 'Sample items added.': 'Voorbeelditems toegevoegd.', 'Sit / stand.': 'Zitten / staan.',
  'Task alert.': 'Taakmelding.', 'The bell is only out while he is in bed.': 'De bel is er alleen als hij in bed ligt.', 'Update card.': 'Updatekaart.', 'Update ready': 'Update klaar',
  'I am watching quietly ♡': 'ik kijk rustig mee ♡', 'I believe in you ♡': 'ik geloof in je ♡', 'I missed you ♡': 'ik heb je gemist ♡', 'I will guard your snacks~': 'ik bewaak je snacks~', 'Like this?': 'Zo?',
  'asking Claude again?': 'weer aan Claude vragen?', 'be nice to the tank ♡': 'wees aardig voor de tank ♡', 'bring snacks to the dungeon!': 'neem snacks mee naar de dungeon!', 'browsing, hm?': 'aan het surfen, hm?', 'can I be a battle pet?': 'mag ik een vechthuisdier zijn?',
  'can I watch too?': 'mag ik ook kijken?', 'careful careful…': 'voorzichtig voorzichtig…', 'chatting with friends?': 'chatten met vrienden?', 'documents… zzz': 'documenten… zzz', 'don\'t die!': 'ga niet dood!', 'don\'t stand in the fire!': 'ga niet in het vuur staan!',
  'draw me next!': 'teken mij de volgende keer!', 'drink some water~': 'drink wat water~', 'editing! fancy~': 'aan het bewerken! chique~', 'emails, ugh': 'e-mails, bah', 'focus focus~': 'focus focus~', 'for the Horde! …or the Alliance~': 'voor de Horde! …of de Alliantie~',
  'find anything good?': 'iets leuks gevonden?', 'so many tabs…': 'zoveel tabbladen…', 'can we look at cat videos?': 'kijken we kattenfilmpjes?', 'ooh, what is that?': 'ooh, wat is dat?', 'one more tab~': 'nog één tabblad~', 'scroll scroll scroll~': 'scrol scrol scrol~', 'any recipes in there?': 'staan er recepten in?', 'don\'t buy anything silly~': 'koop niks geks~', 'the internet is so big…': 'het internet is zo groot…', 'show me too!': 'laat mij ook zien!', 'is that a snack website?': 'is dat een snackwebsite?', 'remember to blink~': 'vergeet niet te knipperen~', 'research time! fumu fumu': 'speurtijd! fumu fumu', 'who are you talking to?': 'met wie praat je?', 'tell them I said hi ♡': 'zeg hoi van mij ♡', 'ooh, gossip?': 'ooh, roddels?', 'type type type~': 'typ typ typ~', 'any good news?': 'goed nieuws?', 'did someone send a cat picture?': 'stuurde iemand een kattenfoto?', 'ask Claude about snacks!': 'vraag Claude naar snacks!', 'Claude and me, best helpers~': 'Claude en ik, de beste hulpjes~', 'ask nicely! say please~': 'vraag het lief! zeg alsjeblieft~', 'what are you two building?': 'wat bouwen jullie samen?', 'hmm hm… very clever~': 'hmm hm… heel slim~', 'can Claude teach me tricks?': 'kan Claude mij trucjes leren?', 'two brains are better than one~': 'twee breinen weten meer dan één~', 'did Claude say something nice?': 'zei Claude iets liefs?', 'tell Claude I ate my veggies': 'zeg Claude dat ik mijn groente op heb', 'I\'m helping too! …moral support': 'ik help ook! …morele steun', 'ooh, a big question?': 'ooh, een grote vraag?', 'Discord! who is online?': 'Discord! wie is er online?', 'ooh, a voice channel?': 'ooh, een spraakkanaal?', 'any good memes today?': 'goede memes vandaag?', 'say hi to the server for me~': 'zeg hoi tegen de server~', 'ping! ping! hehe': 'ping! ping! hihi', 'can I have an emoji there?': 'krijg ik daar een emoji?', 'so many channels…': 'zoveel kanalen…', 'is that a cute sticker?': 'is dat een schattige sticker?', 'don\'t forget to sleep, gamers~': 'vergeet niet te slapen, gamers~', 'so many Chrome tabs~': 'zoveel Chrome-tabbladen~', 'Chrome is shiny today': 'Chrome glimt vandaag', 'a little fox! hello~': 'een vosje! hallo~', 'Edge? edgy~': 'Edge? stoer hoor~', 'work chat? good luck~': 'werkchat? succes~', 'so many little dots…': 'zoveel bolletjes…', 'who is texting?': 'wie appt er?', 'send them a heart ♡': 'stuur een hartje ♡', 'play a song for me?': 'speel je een liedje voor me?', 'can we dance? ♪': 'gaan we dansen? ♪', 'is this my song?': 'is dit mijn liedje?', 'coding? you are so smart': 'programmeren? jij bent zo slim', 'fix the bugs! not me though': 'los de bugs op! mij niet hoor', 'is it compiling?': 'is het aan het compileren?', 'typing magic words~': 'toverwoordjes typen~', 'hacker mode! ooh': 'hackermodus! ooh', 'so many letters!': 'zoveel letters!', 'look, a sale?': 'kijk, uitverkoop?', 'studying? so clever~': 'aan het leren? zo slim~', 'learning something new?': 'iets nieuws aan het leren?', 'quiz me after!': 'overhoor mij straks!', 'KoeStudio! your very own app ♡': 'KoeStudio! je eigen app ♡', 'drawing in your own app~': 'tekenen in je eigen app~', 'moo! …that is how Koe says hi': 'boe! …zo zegt Koe hoi', 'draw me in KoeStudio?': 'teken je mij in KoeStudio?', 'did you make a new brush?': 'heb je een nieuw penseel gemaakt?', 'such a fancy art program~': 'wat een chic tekenprogramma~', 'you made this app? wow!': 'heb jij deze app gemaakt? wow!', 'Dutch practice? goed zo!': 'Nederlands oefenen? goed zo!', 'say hi to Bigg for me~': 'zeg hoi tegen Bigg~', 'how do you say snack in Dutch?': 'hoe zeg je snack in het Nederlands?', 'de or het? hmm hm…': 'de of het? hmm hm…', 'flashcard time! you got this': 'flashcardtijd! jij kan dit', 'Bigg is cute… but I am cuter': 'Bigg is schattig… maar ik meer', 'keep your streak going!': 'hou je reeks vol!', 'pigeon in Dutch? duif!': 'duif in het Engels? pigeon!', 'oefening baart kunst~': 'oefening baart kunst~',
  'rolling dice? ✦': 'dobbelen? ✦', 'adventure night?': 'avonturenavond?', 'can I roll too?': 'mag ik ook gooien?', 'roll for initiative!': 'gooi voor initiatief!', 'nat 20! …I hope': 'nat 20! …hoop ik', 'can I be your familiar?': 'mag ik je familiar zijn?', 'level up time? ✦': 'tijd om te levelen? ✦', 'how many hit points left?': 'hoeveel hitpoints nog?', 'pick a cute feat~': 'kies een schattige feat~', 'is your character cute?': 'is je personage schattig?', 'I would be a bard ♪': 'ik zou een bard zijn ♪', 'do my math too?': 'reken je voor mij ook?',
  'fumu fumu~ (that means hi, Claude)': 'fumu fumu~ (dat betekent hoi, Claude)', 'go get \'em in {name}!': 'ga ze pakken in {name}!', 'going gaming?': 'ga je gamen?', 'good game~': 'goed gespeeld~', 'good teamwork!': 'goed teamwerk!', 'hard at work!': 'hard aan het werk!',
  'hello again ♡': 'hallo weer ♡', 'how was Azeroth?': 'hoe was Azeroth?', 'how was {name}?': 'hoe was {name}?', 'is that a rare spawn?!': 'is dat een zeldzame spawn?!', 'looking something up?': 'iets aan het opzoeken?', 'loot loot loot ✦': 'buit buit buit ✦',
  'make it cute!': 'maak het schattig!', 'may all your rolls be high~': 'moge al je worpen hoog zijn~', 'movie time?': 'filmtijd?', 'nice music~ ♪': 'mooie muziek~ ♪', 'no window with room above it to sit on': 'geen venster met ruimte erboven om op te zitten',
  'off to Azeroth! I\'ll keep watch ♡': 'op naar Azeroth! ik hou de wacht ♡', 'one more quest… promise?': 'nog één quest… beloofd?', 'one more round?': 'nog een rondje?', 'ooh, Claude! say hi from me~': 'ooh, Claude! zeg hoi van mij~',
  'ooh, are you drawing?': 'ooh, ben je aan het tekenen?', 'ooh, nice move!': 'ooh, mooie zet!', 'ooh, what was that?': 'ooh, wat was dat?', 'ooh, {name}! have fun~': 'ooh, {name}! veel plezier~', 'Azeroth awaits! have fun~': 'Azeroth wacht! veel plezier~',
  'Claude knows lots of things~': 'Claude weet veel dingen~', 'pretty colours~': 'mooie kleuren~', 'say hi from me!': 'zeg hoi van mij!', 'sit up straight!': 'zit rechtop!', 'snack break soon?': 'snackpauze straks?', 'so many emails…': 'zo veel e-mails…', 'so many tiny words…': 'zo veel kleine woordjes…',
  'so much internet~': 'zo veel internet~', 'stretch your hands a bit~': 'rek je handen even uit~', 'switch on "Sits on my windows" in the settings': 'zet "Zit op mijn vensters" aan in de instellingen', 'tap tap tap~': 'tik tik tik~', 'tell Claude I\'m the cute one': 'zeg tegen Claude dat ik de schattige ben',
  'the mounts are so cute~': 'de rijdieren zijn zo schattig~', 'there you are~': 'daar ben je~', 'thinking together? hmm hm': 'samen nadenken? hmm hm', 'welcome back from {name}!': 'welkom terug van {name}!', 'welcome back!': 'welkom terug!', 'welcome back, finally!': 'eindelijk welkom terug!',
  'welcome back, hero~': 'welkom terug, held~', 'what are we playing?': 'wat gaan we spelen?', 'what\'s playing?': 'wat wordt er gespeeld?', 'working hard!': 'hard aan het werk!', 'wow, you are so good at {name}!': 'wow, je bent zo goed in {name}!',
  'you are doing great ♡': 'je doet het geweldig ♡', 'you can do it!': 'je kunt het!', 'you were gone so long!': 'je was zo lang weg!', '{name}! I\'ll be quiet ♡': '{name}! ik ben stil ♡', 'awareness is on More privacy, so I cannot see your windows': 'de bewustzijnsstand is Meer privacy, dus ik kan je vensters niet zien',
  'a launcher': 'een launcher', 'Some other game': 'Een ander spel', 'every day': 'elke dag', 'every 3 days': 'elke 3 dagen', 'every week': 'elke week', 'every month': 'elke maand', 'every year': 'elk jaar', 'weekdays': 'doordeweeks', 'weekends': 'in het weekend',
  '{a} until {b}': '{a} tot {b}', 'on {x}': 'op {x}'
});

// ---------- batch: treats, gifts, goals, closet, recipes, toy, petting and the rest of what he says ----------
Object.assign(Dutch, {
  'a carrot': 'een wortel', 'a cookie': 'een koekje', 'a strawberry': 'een aardbei', 'an apple': 'een appel', 'some bread': 'wat brood', 'some broccoli': 'wat broccoli', 'some cheese': 'wat kaas', 'some fish': 'wat vis', 'some peanuts': 'wat pinda\'s',
  '{name} would like {x}. Tap to feed it.': '{name} wil graag {x}. Tik om te voeren.', 'He is already asking for {x}. Tap the cloud above his head.': 'Hij vraagt al om {x}. Tik op de wolk boven zijn hoofd.',
  'All {n} treats are used for today. "Skip to tomorrow" gives fresh ones.': 'Alle {n} traktaties zijn op voor vandaag. "Naar morgen" geeft nieuwe.', 'Fumu is asking for {x}. Close this sheet and tap the cloud.': 'Fumu vraagt om {x}. Sluit dit scherm en tik op de wolk.',
  'psst… tap the cloud, I want {x}!': 'psst… tik op de wolk, ik wil {x}!', 'ooh… {x}?': 'ooh… {x}?', 'thank you… *yawn*': 'dankjewel… *gaap*', 'thanks… so sweet ♡': 'bedankt… zo lief ♡', 'that was perfect ♡': 'dat was perfect ♡', 'you\'re the best!': 'je bent de beste!', 'yummy, thank you!': 'lekker, dankjewel!',
  // gifts
  'Coming up: {x} tomorrow': 'Straks: {x} morgen', 'Coming up: {x} in {n} days': 'Straks: {x} over {n} dagen', 'Back to the real day.': 'Terug naar de echte dag.', 'Come back every day for a new box.': 'Kom elke dag terug voor een nieuw doosje.', 'Today\'s boxes are shut again.': 'De doosjes van vandaag zijn weer dicht.',
  'Pretending it is {x}. Tap again for the next special day.': 'Doen alsof het {x} is. Tik nog eens voor de volgende speciale dag.',
  // goals
  '{x} · done for today': '{x} · vandaag klaar', '{x}: {n} of {m} today, more tomorrow': '{x}: {n} van {m} vandaag, morgen meer', 'Already counted that today': 'Dat telde vandaag al mee', 'Clock went back, goals paused': 'De klok ging terug, doelen gepauzeerd',
  'Too quick! Items count after 15 min': 'Te snel! Items tellen na 15 min mee', 'new friend: {x}!': 'nieuw vriendje: {x}!', 'new hat: {x}!': 'nieuwe hoed: {x}!', 'new skin: {x}!': 'nieuw uiterlijk: {x}!', 'I feel… {x}!': 'ik voel me… {x}!',
  // closet and dress-up
  'I love it!': 'ik vind het geweldig!', 'New name': 'Nieuwe naam', 'Put something on first!': 'Trek eerst iets aan!', 'Sure?': 'Zeker?', 'Already in the closet as "{own}".': 'Zit al in de kast als "{own}".', 'The closet is full ({n}). Remove one to make room.': 'De kast is vol ({n}). Haal er een weg om ruimte te maken.',
  'Saved "{own}"!': '"{own}" bewaard!', 'Wearing "{own}".': 'Draagt "{own}".', 'I\'m {name}!': 'ik ben {name}!', 'cute pajamas?': 'schattige pyjama?', 'kawaii?': 'kawaii?', 'mm… fancy…': 'mm… chique…', 'pretty… and sleepy': 'mooi… en slaperig', 'pretty… zzz': 'mooi… zzz',
  'so fancy!': 'zo chic!', 'so fancy… *yawn*': 'zo chic… *gaap*', 'ta-da… *yawn*': 'ta-da… *gaap*', 'Cream studio': 'Crème studio', 'Lilac studio': 'Lila studio', 'Mint studio': 'Munt studio',
  'The camera is off. Allow it in the browser’s settings for this page to try again.': 'De camera staat uit. Sta hem toe in de browserinstellingen voor deze pagina om het opnieuw te proberen.', 'This phone or browser has no camera for Fumu to use.': 'Deze telefoon of browser heeft geen camera die Fumu kan gebruiken.',
  'The camera is off. Allow it for Fumufumu in the phone’s settings.': 'De camera staat uit. Sta hem toe voor Fumufumu in de instellingen van je telefoon.', 'Open settings': 'Instellingen openen', 'Saving…': 'Bewaren…', 'Background': 'Achtergrond', 'Take the photo': 'Foto maken', 'Self-timer, 3 seconds': 'Zelfontspanner, 3 seconden', 'Drag to move · pinch to resize': 'Sleep om te verplaatsen · knijp om te schalen', 'Saved!': 'Bewaard!', 'Put the photo away': 'Foto wegleggen',
  'Windows is keeping the camera off. Allow it for desktop apps in Windows’ settings.': 'Windows houdt de camera uit. Sta hem toe voor desktop-apps in de instellingen van Windows.',
  'Update the app in Obtainium to use the camera.': 'Werk de app bij in Obtainium om de camera te gebruiken.', 'Update the Windows app to use the camera.': 'Werk de Windows-app bij om de camera te gebruiken.', 'Saved in your pictures (Fumufumu folder).': 'Bewaard bij je foto’s (map Fumufumu).',
  'I couldn’t save it here. Try Share instead.': 'Ik kon hem hier niet bewaren. Probeer Delen.', 'I couldn’t save it here.': 'Ik kon hem hier niet bewaren.',
  'Update the app in Obtainium to save pictures.': 'Werk de app bij in Obtainium om foto’s te bewaren.', 'Update the app in Obtainium to share pictures.': 'Werk de app bij in Obtainium om foto’s te delen.',
  'Waking the camera…': 'De camera wakker maken…', 'I couldn’t make the picture on this phone. A screenshot still works.': 'Ik kon de foto op deze telefoon niet maken. Een schermafbeelding werkt nog wel.',
  // adding, tidying, eating
  'all done ♡': 'allemaal klaar ♡', 'all tidy!': 'helemaal netjes!', 'bedtime…': 'bedtijd…', 'bye bye~': 'dag dag~', 'changed your mind?': 'bedacht je je?', 'fresh start!': 'nieuwe start!', 'let\'s do it!': 'laten we het doen!', 'nothing left to do!': 'niets meer te doen!',
  'okay, off the list': 'oké, van het lijstje', 'poof, gone!': 'poef, weg!', 'shopping?': 'boodschappen?', 'so full…': 'zo vol…', 'so proud of us!': 'zo trots op ons!', 'task? what task?': 'taak? welke taak?', 'what a feast!': 'wat een feest!', 'zzz… snack?': 'zzz… snack?',
  '{x} is on your list': '{x} staat op je lijstje', 'Add {own} to your list': '{own} aan je lijstje toevoegen', 'Fumu is suggesting {x}. Close this sheet to see it.': 'Fumu stelt {x} voor. Sluit dit scherm om het te zien.', 'Nothing left to suggest: every favourite is already on the list.': 'Niets meer om voor te stellen: elke favoriet staat al op het lijstje.',
  'Suggestions are only for the shopping list. Tap the title to switch.': 'Suggesties zijn er alleen voor het boodschappenlijstje. Tik op de titel om te wisselen.', 'aww, fine': 'aww, goed', 'ok, maybe next time': 'oké, misschien de volgende keer', 'Plants': 'Planten', 'no flowers yet… keep watering!': 'nog geen bloemen… blijf water geven!', 'tick off tasks to water the plant': 'vink taken af om het plantje water te geven', 'my garden grows ♡': 'mijn tuintje groeit ♡', 'so many pretty flowers!': 'zoveel mooie bloemen!', 'my plant has had enough water for today ♡': 'mijn plantje heeft genoeg water gehad voor vandaag ♡', 'Show Claude\'s alerts here': 'Toon alerts van Claude hier', 'They go to your PC first.': 'Ze gaan eerst naar je pc.', 'my plant is back!': 'mijn plantje is terug!', 'plant put away for now': 'plantje even opgeborgen', 'Plant': 'Plantje', 'You picked a flower! A new seed is in the pot.': 'Je hebt een bloem geplukt! Er zit een nieuw zaadje in de pot.', 'Your plant is in flower!': 'Je plantje bloeit!', 'Pick a place below.': 'Kies hieronder een plaats.', 'Your location': 'Je locatie', 'Type a city first.': 'Typ eerst een plaats.', 'Places': 'Plaatsen', 'Type a city or postcode first.': 'Typ eerst een plaats of postcode.', 'City or postcode': 'Plaats of postcode', 'City or postcode for the weather': 'Plaats of postcode voor het weer', 'Looking…': 'Zoeken…', 'No place found.': 'Geen plaats gevonden.', 'Could not look it up (are you online?).': 'Opzoeken lukt niet (ben je online?).', 'This device cannot tell where it is.': 'Dit apparaat weet niet waar het is.', 'Could not get the location.': 'Locatie ophalen lukt niet.', 'Clear': 'Helder', 'Rain': 'Regen', 'Storm': 'Onweer', 'Snow': 'Sneeuw', 'Cold': 'Koud', 'Hot': 'Heet', 'Weather': 'Weer', 'Units': 'Eenheid', 'He reacts to it. Only an area is sent to open-meteo.com.': 'Hij reageert erop. Alleen een gebied gaat naar open-meteo.com.', 'City': 'Plaats', 'Find': 'Zoek', 'My location': 'Mijn locatie', 'it is raining~': 'het regent~', 'pitter patter!': 'tikketik!', 'good thing I have my umbrella': 'gelukkig heb ik mijn paraplu', 'puddles!': 'plassen!', 'whoa, thunder!': 'wow, onweer!', 'stay cozy, okay?': 'blijf lekker warm, ja?', 'the sky is grumpy today': 'de lucht is chagrijnig vandaag', 'it is snowing!': 'het sneeuwt!', 'brrr, so pretty': 'brrr, zo mooi', 'snowflakes!': 'sneeuwvlokjes!', 'brrr, it is chilly': 'brrr, het is koud', 'my scarf keeps me toasty': 'mijn sjaal houdt me lekker warm', 'so cold today!': 'wat koud vandaag!', 'so warm~': 'lekker warm~', 'phew, hot today!': 'pfff, heet vandaag!', 'fan fan fan': 'waaier waaier waaier', 'ice cream weather?': 'ijsjesweer?', 'it is in flower! ♡': 'hij bloeit! ♡', 'look how pretty~': 'kijk hoe mooi~', 'it looks thirsty… tick something off!': 'hij ziet er dorstig uit… vink iets af!', 'my plant wants a drink': 'mijn plantje wil wat drinken', 'just a seed… tick something off to water it': 'nog maar een zaadje… vink iets af om water te geven', 'it is growing~': 'hij groeit~', 'a little bigger every day': 'elke dag een beetje groter', 'look, it bloomed!': 'kijk, hij bloeit!', 'my plant is in flower!': 'mijn plantje bloeit!', 'so pretty! ♡': 'zo mooi! ♡', 'Celebrate together?': 'Samen vieren?', 'Celebrate': 'Vieren', 'Not now': 'Nu niet', 'ok, maybe next time~': 'oké, misschien de volgende keer~', 'no party then ♡': 'dan geen feestje ♡', 'happy birthday! ♡': 'gefeliciteerd! ♡', 'merry christmas! ♡': 'vrolijk kerstfeest! ♡', 'happy halloween! ♡': 'fijne halloween! ♡', 'happy easter! ♡': 'fijne paasdagen! ♡', "happy king's day! ♡": 'fijne Koningsdag! ♡', 'Mini Fumu asks first: tap Celebrate on his card.': 'Mini Fumu vraagt eerst: tik op Vieren op zijn kaartje.',
  'hehe, tickles': 'hehe, kietelt', 'hehe, tickles!': 'hehe, het kietelt!', 'melting…': 'ik smelt…', 'I\'m a puddle~': 'ik ben een plasje~', 'gone… melted…': 'weg… gesmolten…', 'no bones left~': 'geen botten meer~', 'a bit more left~': 'iets meer naar links~', 'leaning in…': 'ik leun ertegenaan…', 'mmm, that spot': 'mmm, dat plekje', 'wheee!': 'wiieee!', 'spin spin!': 'draai draai!', 'I\'m so happy!': 'ik ben zo blij!', 'oh! s-shy…': 'oh! s-schuchter…', 'hehe… don\'t look': 'hehe… niet kijken', 'you\'re embarrassing me~': 'je maakt me verlegen~', 'ooh, shivers!': 'ooh, rillingen!', 'tingly~': 'tintelig~', 'eeeee!': 'eeeee!', 'ahh~ stretchy': 'ahh~ rekken', 'so relaxing…': 'zo ontspannend…', 'mmm, ahhh': 'mmm, ahhh', 'I love you!': 'ik hou van je!', 'best human~ ♡': 'beste mens~ ♡', 'you\'re my favourite!': 'jij bent mijn favoriet!', 'mmm, nice': 'mmm, lekker', 'more pets?': 'nog meer aaien?', 'right there ♡': 'precies daar ♡', 'so nice…': 'zo fijn…', 'that tickles!': 'dat kietelt!',
  'I\'ll remember your birthday! ♡': 'ik onthoud je verjaardag! ♡', 'I love it here!': 'ik vind het hier geweldig!', 'home sweet home!': 'oost west, thuis best!', 'so cozy!': 'zo knus!',
  'He is busy or asleep: try again in a moment.': 'Hij is bezig of slaapt: probeer het zo nog eens.', 'happy birthday': 'gefeliciteerd', 'yay, party time! ♡': 'yes, feestje! ♡', '🎂 Happy birthday': '🎂 Gefeliciteerd', 'happy birthday!! ♡': 'gefeliciteerd!! ♡',
  'boo! happy halloween! ♡': 'boe! fijne halloween! ♡', 'spooky~': 'griezelig~', 'look, a ghost!': 'kijk, een spook!', 'trick or treat! ♡': 'trick or treat! ♡', 'there is a treat in your Profile too~': 'er zit ook een traktatie in je Profiel~', 'boo!': 'boe!', 'A Halloween box is waiting in Profile!': 'Een Halloween-doos wacht op je in Profiel!', 'Play the Halloween celebration': 'Speel de Halloween-viering',
  'Mini Fumu\'s Halloween: bats, ghosts, a spider, spooky music and a treat. The hat is in a gift box in Profile on 31 October.': 'Mini Fumu\'s Halloween: vleermuizen, spoken, een spin, griezelige muziek en een traktatie. De hoed zit in een cadeaudoos in Profiel op 31 oktober.', 'The app\'s Halloween: a banner, bats, ghosts, a spider, spooky music, the party dance and a treat. The hat is in a gift box in Profile on 31 October.': 'Halloween in de app: een banner, vleermuizen, spoken, een spin, griezelige muziek, de feestdans en een traktatie. De hoed zit in een cadeaudoos in Profiel op 31 oktober.',
  'party time! ♡': 'feesttijd! ♡', 'happy new year!': 'gelukkig nieuwjaar!', 'woo hoo~': 'joepie~', 'Play the New Year\'s Day celebration': 'Speel de nieuwjaarsviering',
  'Mini Fumu\'s New Year\'s Day: a disco ball, the disco dance, and a party blower.': 'Mini Fumu\'s nieuwjaarsdag: een discobal, de discodans en een feesttoeter.', 'The app\'s New Year\'s Day: a banner, a disco ball, the disco dance, and a party blower with confetti.': 'Nieuwjaarsdag in de app: een banner, een discobal, de discodans en een feesttoeter met confetti.',
  'happy easter! ♡': 'fijne pasen! ♡', 'hop hop hop~': 'hop hop hop~', 'bunny hops!': 'konijnenhopjes!', 'an egg for you! ♡': 'een ei voor jou! ♡', 'peep!': 'piep!', 'An Easter egg is waiting in Profile!': 'Er wacht een paasei op je in Profiel!', 'Play the Easter celebration': 'Speel de paasviering',
  'Mini Fumu\'s Easter: bunny ears, the bunny dance, butterflies, hopping eggs and a chick. The hat is in a gift box in Profile on Easter Sunday.': 'Mini Fumu\'s Pasen: konijnenoren, de konijnendans, vlinders, springende eieren en een kuiken. De hoed zit in een cadeaudoos in Profiel op paaszondag.', 'The app\'s Easter: a card, bunny ears, the bunny dance, flags, petals, butterflies, hopping eggs and a chick. The hat is in a gift box in Profile on Easter Sunday.': 'Pasen in de app: een kaart, konijnenoren, de konijnendans, vlaggetjes, bloemblaadjes, vlinders, springende eieren en een kuiken. De hoed zit in een cadeaudoos in Profiel op paaszondag.',
  'happy king\'s day! ♡': 'fijne Koningsdag! ♡', 'hup Holland hup!': 'hup Holland hup!', 'oranje boven!': 'oranje boven!', 'a tasty tompouce for you! ♡': 'een heerlijke tompouce voor jou! ♡', 'A King\'s Day treat is waiting in Profile!': 'Een Koningsdag-traktatie wacht op je in Profiel!', 'Play the King\'s Day celebration': 'Speel de Koningsdag-viering',
  'Mini Fumu\'s King\'s Day: a crown, the royal dance, orange balloons and a tompouce. The hat is in a gift box in Profile on King\'s Day.': 'Mini Fumu\'s Koningsdag: een kroon, de koninklijke dans, oranje ballonnen en een tompouce. De hoed zit in een cadeaudoos in Profiel op Koningsdag.', 'The app\'s King\'s Day: a card, a crown, the royal dance, bunting, balloons, confetti and a tompouce. The hat is in a gift box in Profile on King\'s Day.': 'Koningsdag in de app: een kaart, een kroon, de koninklijke dans, vlaggetjes, ballonnen, confetti en een tompouce. De hoed zit in een cadeaudoos in Profiel op Koningsdag.',
  'Send to my other device': 'Naar mijn andere apparaat sturen', 'Both': 'Beide', 'All': 'Alle',
  'Gift days': 'Cadeaudagen', 'A gift box is waiting in Profile!': 'Er wacht een cadeaudoos op je in Profiel!', 'there is a hat for you in your Profile~': 'er ligt een hoed voor je in je Profiel~', 'A gift box comes on every holiday Fumu celebrates.': 'Op elke feestdag die Fumu viert, komt er een cadeaudoos.', 'Next gift': 'Volgend cadeau', 'tomorrow': 'morgen', 'in': 'over', 'days': 'dagen', 'New hat': 'Nieuwe hoed', 'Comes in the': 'Zit in de', 'gift box': 'cadeaudoos', 'a gift box': 'een cadeaudoos', 'use Fumufumu that day.': 'gebruik Fumufumu op die dag.', 'Gifts': 'Cadeaus', 'Hats from gifts': 'Hoeden uit cadeaus', 'Add your birthday in your profile for a party hat box on the day.': 'Vul je verjaardag in bij je profiel voor een feesthoeddoos op de dag.', 'Party hat': 'Feesthoed', 'Santa hat': 'Kerstmuts', 'Witch hat': 'Heksenhoed', 'New Year hat': 'Nieuwjaarshoed', 'Easter ears': 'Paasoren', 'Golden crown': 'Gouden kroon', 'New Year\'s box': 'Nieuwjaarsdoos', 'Birthday box': 'Verjaardagsdoos', 'Christmas box': 'Kerstdoos', 'Halloween box': 'Halloweendoos', 'Easter box': 'Paasdoos', 'King\'s Day box': 'Koningsdagdoos', 'Christmas Day': 'Eerste kerstdag', 'New Year': 'Nieuwjaar', 'Easter': 'Pasen', 'King\'s Day': 'Koningsdag', 'Halloween': 'Halloween', 'Christmas': 'Kerst', 'Birthday': 'Verjaardag', 'Coming up': 'Binnenkort', '✦ celebrations and gift hats ✦': '✦ vieringen en cadeauhoeden ✦', 'New Year\'s Day celebration': 'Nieuwjaarsviering', 'Easter celebration': 'Paasviering', 'King\'s Day celebration': 'Koningsdagviering', 'Halloween celebration': 'Halloweenviering', 'Christmas celebration': 'Kerstviering', 'Birthday celebration': 'Verjaardagsviering', 'Previous month': 'Vorige maand', 'Next month': 'Volgende maand',
  'ho ho ho! ♡': 'ho ho ho! ♡', 'jingle jingle~': 'tingeling~', 'look, it is snowing!': 'kijk, het sneeuwt!', 'merry christmas! a gift for you ♡': 'vrolijk kerstfeest! een cadeautje voor jou ♡', 'there is one in your Profile too~': 'er ligt er ook een in je Profiel~', 'A Christmas box is waiting in Profile!': 'Een kerstdoos wacht op je in Profiel!', 'Play the Christmas celebration': 'Speel de kerstviering',
  'Mini Fumu\'s Christmas: snow, lights, Jingle Bells and a gift. The hat is in a gift box in Profile on 25 December.': 'Mini Fumu\'s kerst: sneeuw, lichtjes, Jingle Bells en een cadeautje. De hoed zit in een cadeaudoos in Profiel op 25 december.', 'The app\'s Christmas: a banner, snow, lights, Jingle Bells, the party dance and a gift. The hat is in a gift box in Profile on 25 December.': 'Kerst in de app: een banner, sneeuw, lichtjes, Jingle Bells, de feestdans en een cadeautje. De hoed zit in een cadeaudoos in Profiel op 25 december.',
  'this cake is for you! ♡': 'deze taart is voor jou! ♡', 'happy birthday! cake for you ♡': 'gefeliciteerd! taart voor jou ♡', 'make a wish~': 'doe een wens~', 'blow out the candle!': 'blaas het kaarsje uit!',
  'Mini Fumu\'s birthday: balloons, fireworks, the party dance and a cake.': 'Mini Fumu\'s verjaardag: ballonnen, vuurwerk, de feestdans en een taart.', 'The app\'s birthday: confetti, a banner, fireworks, the party dance and a cake.': 'De verjaardag in de app: confetti, een banner, vuurwerk, de feestdans en een taart.',
  'Nothing was planned.': 'Er was niets gepland.', 'Tap to edit': 'Tik om aan te passen', 'Whose birthday?': 'Wiens verjaardag?', '{x}\'s birthday': 'verjaardag van {x}',
  // recipes
  '{x} (already on your list)': '{x} (staat al op je lijstje)', '{x} (optional)': '{x} (optioneel)', '{x} (have it?)': '{x} (heb je het?)', 'Add {n} thing to the list': '{n} ding aan het lijstje toevoegen', 'Add {n} things to the list': '{n} dingen aan het lijstje toevoegen',
  'I couldn\'t find a recipe on that page. Try pasting the ingredients instead.': 'Ik kon op die pagina geen recept vinden. Probeer de ingrediënten te plakken.', 'I couldn\'t find ingredients in that.': 'Ik kon daarin geen ingrediënten vinden.', 'I couldn\'t read that page. Try pasting the ingredients instead.': 'Ik kon die pagina niet lezen. Probeer de ingrediënten te plakken.',
  'Links need the recipe helper: add its address below. Or paste the ingredients.': 'Links hebben de receptenhulp nodig: vul hieronder het adres in. Of plak de ingrediënten.', 'Nothing ticked': 'Niets aangevinkt', 'Paste a recipe link or the ingredients first.': 'Plak eerst een receptlink of de ingrediënten.',
  'Reading the recipe…': 'Het recept lezen…', 'Saved the helper address.': 'Adres van de hulp bewaard.', 'so many yummy things!': 'zo veel lekkere dingen!',
  // ring menu, rooms, shop
  'Lights off': 'Licht uit', 'No toy': 'Geen speeltje', 'Play ball': 'Balspelen', 'Swap list': 'Lijst wisselen', 'Snack': 'Snack', 'Dance': 'Dansen', 'Wave': 'Zwaaien', '*yawn* bed time…': '*gaap* bedtijd…', 'lights off… so sleepy…': 'licht uit… zo slaperig…', 'to bed we go…': 'naar bed…',
  '*yawn* bed time again…': '*gaap* weer bedtijd…', 'mm… back to bed…': 'mm… terug naar bed…', 'oh… so sleepy… night night': 'oh… zo slaperig… nachtje nachtje', '…bed…': '…bed…', '…zzz…': '…zzz…',
  '{x}: not for sale yet.': '{x}: nog niet te koop.',
  // stamp book
  '✦ {n} stamp so far ✦': '✦ {n} stempel tot nu toe ✦', '✦ {n} stamps so far ✦': '✦ {n} stempels tot nu toe ✦', '{n} trip together!': '{n} winkelronde samen!', '{n} trips together!': '{n} winkelrondes samen!', '{n} of those, wow!': '{n} daarvan, wow!',
  // start
  'thinking about {item}…': 'ik denk aan {item}…', 'psst, more {item}?': 'psst, meer {item}?', 'hi! {item} soon?': 'hoi! straks {item}?', 'oh, hi!': 'oh, hoi!', 'hi, {own}!': 'hoi, {own}!', 'welcome back, {own}!': 'welkom terug, {own}!',
  // the microphone
  'I can\'t hear you… allow the microphone?': 'ik kan je niet horen… microfoon toestaan?', 'I didn\'t hear anything': 'ik heb niets gehoord', 'Listening…': 'Aan het luisteren…', 'hm, I couldn\'t listen just now': 'hm, ik kon net niet luisteren', 'tap the mic to talk to me': 'tik op de microfoon om met me te praten',
  'I\'m ready!': 'ik ben klaar!', 'I got it!': 'ik heb hem!', 'again! again!': 'nog eens! nog eens!', 'caught it!': 'gevangen!', 'fetched it!': 'opgehaald!', 'gonna get it!': 'ik pak hem!', 'gotcha! ribbit!': 'gotcha! kwaak!', 'hehe, gotcha!': 'hehe, gotcha!', 'hunting mode…': 'jachtmodus…',
  'mine mine mine!': 'mijn mijn mijn!', 'mine! ♡': 'van mij! ♡', 'nice throw!': 'mooie worp!', 'ooh! ball!': 'ooh! bal!', 'ooh! ooh!': 'ooh! ooh!', 'over here!': 'hierheen!', 'pounce time!': 'springtijd!', 'throw it again!': 'gooi hem nog eens!', 'throw it! throw it!': 'gooi hem! gooi hem!',
  'thwip! got it!': 'tjoep! gepakt!', 'wait for me!': 'wacht op mij!', 'wiggle wiggle…': 'wiebel wiebel…',
  'Close this sheet and watch the list. Poke him afterwards.': 'Sluit dit scherm en kijk naar het lijstje. Porrel hem daarna.', 'He already has one. Poke him to get it back.': 'Hij heeft er al een. Porrel hem om hem terug te krijgen.', 'He only steals from the shopping list. Switch to it first.': 'Hij steelt alleen van het boodschappenlijstje. Wissel eerst daarheen.',
  'Only in the app, not the small window.': 'Alleen in de app, niet in het kleine venster.', 'psst…': 'psst…',
  'baking spray': 'bakspray', 'cooking spray': 'kookspray', 'ice cubes': 'ijsblokjes', 'non-stick spray': 'anti-aanbakspray', 'nonstick spray': 'anti-aanbakspray', 'oil spray': 'olie-spray', 'check the to-do list ♡': 'kijk op de takenlijst ♡'
});

// ---------- his daydreams about what is on the list (logic.js) ----------
Object.assign(Dutch, {
  'a sweet one!! can I try?': 'een zoete!! mag ik proeven?', 'bacon!! I smell it already': 'spek!! ik ruik het nu al', 'baking day! yay!': 'bakdag! yay!', 'breakfast!! yay': 'ontbijt!! yay', 'carbs!! my favourite': 'koolhydraten!! mijn favoriet',
  'cheesy!! yes please': 'kaas!! ja graag', 'chicken night? yum!': 'kipavond? lekker!', 'chocolate?? lucky you!': 'chocolade?? geluksvogel!', 'cosy and warm…': 'knus en warm…', 'fresh and crunchy!': 'vers en knapperig!',
  'fresh bread… I can smell it': 'vers brood… ik ruik het', 'mmm, buttery…': 'mmm, boterig…', 'ooh, a big warm pot!': 'ooh, een grote warme pan!', 'ooh, a bit spicy!': 'ooh, een beetje pittig!', 'ooh, a yummy morning': 'ooh, een lekkere ochtend',
  'ooh, cheese!': 'ooh, kaas!', 'ooh, chicken!': 'ooh, kip!', 'ooh, comfy food!': 'ooh, troostvoer!', 'ooh, fishy!': 'ooh, vis!', 'ooh, spicy and yummy': 'ooh, pittig en lekker', 'ooh, treat time!': 'ooh, traktatietijd!',
  'so healthy! good job': 'zo gezond! goed gedaan', 'so many things! big cooking day': 'zo veel dingen! grote kookdag', 'so much cheese… I love it': 'zo veel kaas… ik hou ervan', 'splashy and yummy': 'spetterend en lekker', 'taco time!': 'tacotijd!',
  'Bananas': 'Bananen', 'Bread': 'Brood', 'Cheese': 'Kaas', 'Rice': 'Rijst', 'Curry': 'Curry', 'Strawberries': 'Aardbeien', 'Cookies': 'Koekjes', 'Ice cream': 'IJs', 'Pudding': 'Pudding', 'Donuts': 'Donuts', 'Chocolate': 'Chocolade',
  'Broccoli': 'Broccoli', 'Avocado': 'Avocado', 'Carrots': 'Wortels', 'Melon': 'Meloen', 'Tomatoes': 'Tomaten', 'Eggs': 'Eieren', 'Salmon': 'Zalm', 'Pasta': 'Pasta', 'Tea': 'Thee', 'Bubble tea': 'Bubble tea', 'Orange juice': 'Sinaasappelsap',
  'Coffee': 'Koffie', 'Smoothie': 'Smoothie', 'Champagne': 'Champagne', 'Mango': 'Mango', 'Cupcakes': 'Cupcakes', 'Dark chocolate': 'Pure chocolade', 'Sparkling water': 'Bruisend water', 'Blueberries': 'Blauwe bessen', 'Walnuts': 'Walnoten',
  'Green tea': 'Groene thee', 'Almonds': 'Amandelen', 'Soup': 'Soep', 'Milk': 'Melk', 'Apples': 'Appels', 'Oranges': 'Sinaasappels', 'Lollipops': 'Lollies', 'Gummy bears': 'Winegums', 'Hot sauce': 'Hete saus', 'Soda': 'Fris',
  'Chilli sauce': 'Chilisaus', 'Noodles': 'Noedels', 'Nachos': 'Nacho\'s'
});

// phone alerts (app-phone.js, build 729)
Object.assign(Dutch, {
  'Phone alerts': 'Meldingen op de telefoon', 'Task reminders': 'Herinneringen voor taken', "it's time!": 'het is tijd!', 'here it is again!': 'daar is hij weer!',
  'Notifications are off for Fumufumu in the phone\'s settings.': 'Meldingen voor Fumufumu staan uit in de instellingen van de telefoon.',
  'Alerts may be a few minutes late.': 'Meldingen kunnen een paar minuten te laat komen.', 'Allow exact times': 'Precieze tijden toestaan',
  'Morning alert': 'Ochtendmelding', 'Morning alert time': 'Tijd van de ochtendmelding', '1 to-do today': '1 taak vandaag', '{n} to-dos today': '{n} taken vandaag', '1 to-do is late': '1 taak is te laat', '{n} to-dos are late': '{n} taken zijn te laat', '1 late': '1 te laat', '{n} late': '{n} te laat', 'shall we catch up?': 'zullen we bijwerken?',
  'Day': 'Dag', 'Ends': 'Stopt',
  'Look': 'Uiterlijk', 'Sound': 'Geluid', 'Alerts': 'Meldingen', 'Devices': 'Apparaten', 'Show the weather': 'Weer tonen'
});

// households: the Shared tab and the Household sheet (app-household.js, build 736)
Object.assign(Dutch, {
  'Shared': 'Gedeeld', 'shared list': 'gedeelde lijst', 'Household': 'Huishouden',
  'Turn on Backup & sync first.': 'Zet eerst Back-up en synchronisatie aan.', 'Not ready on the server yet.': 'Nog niet klaar op de server.',
  'Share a shopping list. Everyone keeps their own pet and to-dos.': 'Deel een boodschappenlijstje. Iedereen houdt een eigen huisdier en eigen taken.',
  'Start a household': 'Huishouden starten', 'Got an invite?': 'Uitgenodigd?', 'Invite code or link': 'Uitnodigingscode of link', 'Join': 'Meedoen', 'Members': 'Leden',
  "Add your name in Profile so the others know it's you.": 'Zet je naam in je profiel, dan weten de anderen dat jij het bent.',
  'Copy invite link': 'Uitnodiging kopiëren', 'New invite code': 'Nieuwe uitnodiging', 'Leave household': 'Huishouden verlaten',
  'No name yet': 'Nog geen naam', 'you': 'jij', 'owner': 'eigenaar', 'you · owner': 'jij · eigenaar', 'Make owner': 'Maak eigenaar', 'Remove': 'Verwijderen', 'Tap again': 'Tik nog eens',
  'Someone': 'Iemand', 'Added by': 'Toegevoegd door', '{name} person': '{name} persoon', '{name} people': '{name} mensen',
  'They will manage the household instead of you.': 'Zij beheren dan het huishouden in plaats van jij.',
  'They lose the shared list. Their own lists and pet stay.': 'Ze raken de gedeelde lijst kwijt. Hun eigen lijsten en huisdier blijven.',
  'The old invite stops working.': 'De oude uitnodiging werkt dan niet meer.', 'The shared list leaves your devices. Your own list stays.': 'De gedeelde lijst gaat van je apparaten af. Je eigen lijst blijft.',
  'Your household is ready. Copy the invite link for the others.': 'Je huishouden is klaar. Kopieer de uitnodiging voor de anderen.',
  'You joined. The Shared tab is on your list.': 'Je doet mee. Het tabblad Gedeeld staat bij je lijst.',
  'That does not look like an invite: it has 25 letters and numbers.': 'Dat lijkt geen uitnodiging: die heeft 25 letters en cijfers.',
  'No household has that invite code.': 'Geen huishouden heeft die uitnodiging.', 'That household is full.': 'Dat huishouden is vol.',
  'You are already in a household. Leave it first.': 'Je zit al in een huishouden. Verlaat dat eerst.',
  'Too many new households from this connection. Try again in an hour.': 'Te veel nieuwe huishoudens vanaf deze verbinding. Probeer het over een uur.',
  'Invite link copied. They open it, or paste it under Got an invite?. Anyone with it can join until you make a new code.': 'Uitnodiging gekopieerd. Ze openen hem, of plakken hem onder Uitgenodigd?. Iedereen met de link kan meedoen tot je een nieuwe maakt.',
  'New invite code made.': 'Nieuwe uitnodiging gemaakt.', 'Removed.': 'Verwijderd.', 'Done.': 'Klaar.', 'You left the household.': 'Je hebt het huishouden verlaten.',
  'You are no longer in the household.': 'Je zit niet meer in het huishouden.',
  'our list!': 'onze lijst!', 'shopping together!': 'samen boodschappen!', 'team snacks!': 'teamsnacks!', 'the house list!': 'de huislijst!',
  'Syncs your lists and': 'Synchroniseert je lijsten en', "between your own devices. No password: you get a code. Don't share it.": 'tussen je eigen apparaten. Geen wachtwoord: je krijgt een code. Deel hem niet.'
});

// updates on the phone (app-update.js, build 738)
Object.assign(Dutch, {
  'Check for updates': 'Zoek naar updates', 'Update': 'Bijwerken', 'Updating…': 'Bijwerken…', 'Build {name} is ready': 'Build {name} staat klaar', 'You have {name}.': 'Jij hebt {name}.',
  'Still on its way. Try again in a few minutes.': 'Nog onderweg. Probeer het over een paar minuten.',
  'Checking…': 'Zoeken…', 'Up to date': 'Helemaal bij', 'Could not check': 'Zoeken lukte niet', 'Update to {name}': 'Bijwerken naar {name}'
});


// the Android app's update card (app-apk.js, build 741)
Object.assign(Dutch, { 'App update {name}': 'App-update {name}', 'Update it in Obtainium.': 'Werk hem bij in Obtainium.' });

// outfits, packs and furniture that had no Dutch yet (build 830)
Object.assign(Dutch, {
  'Picnic dress': 'Picknickjurk', 'Sailor dress': 'Matrozenjurk', 'Raincoat': 'Regenjas', 'Cosy sweater': 'Warme trui', 'Tuxedo': 'Smoking', 'Star pyjamas': 'Sterrenpyjama',
  'Aloha shirt': 'Hawaïhemd', 'Bee suit': 'Bijenpak', 'Blossom kimono': 'Bloesemkimono', 'Football shirt': 'Voetbalshirt', 'Denim jacket': 'Spijkerjasje', 'Duck floatie': 'Eendenzwemband',
  'Pom beanie': 'Pomponmuts', 'Mushroom cap': 'Paddenstoelhoed', 'Eggshell': 'Eierschaal', 'Little sprout': 'Klein spruitje', 'Propeller cap': 'Propellerpet', 'Pirate hat': 'Piratenhoed',
  'Nightcap': 'Slaapmuts', 'Halo': 'Aureool', 'Daisy crown': 'Madeliefjeskrans', 'Rain hat': 'Regenhoed', 'Bow tie': 'Vlinderdas', 'Bell collar': 'Belletjeshalsband',
  'Pearl necklace': 'Parelketting', 'Flower lei': 'Bloemenslinger', 'Gold medal': 'Gouden medaille', 'Frilly collar': 'Kraag met ruches', 'Neckerchief': 'Halsdoek', 'Heart locket': 'Hartjesmedaillon',
  'Lollipop': 'Lolly', 'Rose in mouth': 'Roos in de mond', 'Rain boots': 'Regenlaarzen', 'Mary Janes': 'Bandschoentjes', 'Roller skates': 'Rolschaatsen', 'Stripy socks': 'Streepsokken',
  'Flippers': 'Zwemvliezen', 'Dummy': 'Speen', 'Bubble gum': 'Kauwgom', 'Fish': 'Vis', 'Bone': 'Bot', 'Love letter': 'Liefdesbrief',
  'Monocle': 'Monocle', 'Star shades': 'Sterrenbril', 'Sleep mask': 'Slaapmasker', '3D glasses': '3D-bril', 'Cheek stickers': 'Wangstickers', 'Snorkel mask': 'Duikbril',
  'Hibiscus clips': 'Hibiscusspeldjes', 'Gal makeup': 'Gal-make-up', 'Leopard dress': 'Luipaardjurk', 'Deco phone': 'Versierde telefoon', 'Photo strip': 'Fotostrip', 'Loose socks': 'Slobsokken',
  'Fuzzy bucket hat': 'Pluizig vissershoedje', 'Tiny tints': 'Mini-zonnebril', 'Velour tracksuit': 'Velours trainingspak', 'Tattoo choker': 'Tattoochoker', 'Candy ring': 'Snoepring', 'Pocket pet': 'Zakdiertje',
  'Platform sneakers': 'Plateausneakers', 'Floppy hat': 'Flaphoed', 'Groovy shirt': 'Groovy hemd', 'Peace pendant': 'Vredeshanger', 'Disco cane': 'Discostok', 'Disco platforms': 'Discoplateaus',
  'Padded headband': 'Dikke haarband', 'Plaid blazer dress': 'Geruite blazerjurk', 'Sling backpack': 'Schoudertas', 'Feather pen': 'Pluimpen', 'Socks & loafers': 'Sokken en loafers', 'Snap clips': 'Klikspeldjes',
  'Knit vest & shirt': 'Spencer en hemd', 'Loose school tie': 'Losse schooldas', 'School bag': 'Schooltas', 'Gal platform sandals': 'Gal-plateausandalen', 'Pink denim jumpsuit': 'Roze denim jumpsuit',
  'Royal Ball pack': 'Koninklijk-balpakket', '70s & 80s pack': 'Jaren-70-en-80-pakket', 'Disco cane and flower power, then neon and aerobics': 'Discostok en flowerpower, dan neon en aerobics', '70s': 'Jaren 70', '80s': 'Jaren 80', 'Gyaru pack': 'Gyaru-pakket',
  'Tropical gal or kogal schoolgirl': 'Tropische gal of kogal-schoolmeisje', 'Tropical Gal': 'Tropische gal', 'Grunge in flannel or preppy in plaid': 'Grunge in flanel of preppy in ruitjes', '2000s & 2010s pack': 'Jaren-00-en-10-pakket', 'Velour and a pocket pet, then a flower crown and boba': 'Velours en een zakdiertje, dan een bloemenkrans en bubbelthee', '2010s': 'Jaren 10',
  'Cosy Night': 'Gezellige nacht', 'Tea Time': 'Theetijd', 'Royal Ball': 'Koninklijk bal', 'Knights & Wizards': 'Ridders en tovenaars', 'Chocolate & Vanilla': 'Chocolade en vanille', '70s & 80s': 'Jaren 70 en 80',
  '90s': 'Jaren 90', '2000s & 2010s': 'Jaren 00 en 10', 'Lost Kingdom': 'Verloren koninkrijk', '€1.99': '€1,99', '€2.49': '€2,49', '€3.49': '€3,49',
  'Little plant': 'Plantje', 'Toy chest': 'Speelgoedkist', 'Cherry blossom': 'Kersenbloesem', 'Snowy hills': 'Besneeuwde heuvels', '(today)': '(vandaag)', 'Download my data': 'Mijn gegevens downloaden',
  'is getting sleepy. Pull the lamp cord to switch it off, and tap to tuck it in.': 'wordt slaperig. Trek aan het lampkoord om het licht uit te doen en tik om in te stoppen.'
});

// the laser dot, reminders, the Top 10 and the labels a screen reader says, which had no Dutch yet (build 839)
Object.assign(Dutch, {
  'the red dot! …I\'ll just watch it~': 'het rode stipje! …ik kijk alleen even~', 'ooh, shiny dot~': 'ooh, glimmend stipje~', 'the red dot! tap it~': 'het rode stipje! tik erop~', 'ooh, the laser!': 'ooh, de laser!',
  'where did it go?': 'waar is het heen?', 'huh? it vanished…': 'huh? het is weg…', 'come back, dot~': 'kom terug, stipje~', 'the red dot!!': 'het rode stipje!!', 'I\'ll get it!': 'ik pak het!',
  'come back here~': 'kom terug hier~', 'move it around~': 'beweeg het eens~', 'you caught me!': 'je hebt me!', 'okay okay, I\'m done~': 'oké oké, ik stop al~',
  'hehe, that was fun!': 'hihi, dat was leuk!', 'phew… I almost had it!': 'pff… ik had het bijna!', '*pant pant* again later?': '*hijg hijg* straks weer?', 'that dot is too fast…': 'dat stipje is te snel…',
  'I need the new Fumufumu for that~': 'daar heb ik de nieuwe Fumufumu voor nodig~', 'update me first!': 'werk me eerst bij!', 'I can\'t leave my room… (wander mode)': 'ik kan mijn kamer niet uit… (zwerfmodus)',
  'let me out of my room first!': 'laat me eerst mijn kamer uit!', 'no no no!': 'nee nee nee!', 'a party?! I\'m up!': 'een feestje?! ik ben wakker!', 'wha— a celebration?!': 'hè— een feest?!', 'up up up~ party time!': 'op op op~ feest!',
  '↻ {x}': '↻ {x}', 'now': 'nu', 'now · +{n} more': 'nu · +{n} meer', 'at {time} · +{n} more': 'om {time} · +{n} meer', 'at {time}': 'om {time}', '+{n} more': '+{n} meer',
  '{x} is overdue…': '{x} is te laat…', '{x} is late!': '{x} is te laat!', '{x} is due today!': '{x} moet vandaag!', 'psst, {x} today!': 'psst, vandaag {x}!',
  '{n} to-dos are due!': '{n} taken wachten!', '{n} tasks need us!': '{n} taken hebben ons nodig!', 'busy day: {n} to-dos!': 'drukke dag: {n} taken!',
  '{x} — now!': '{x} — nu!', '{n} to-dos': '{n} taken', '{n} things are due now!': '{n} dingen moeten nu!',
  'bought {n} time': '{n} keer gekocht', 'bought {n} times': '{n} keer gekocht', '(already on your list)': '(staat al op je lijstje)', '(optional)': '(optioneel)', '(have it?)': '(heb je het?)',
  'Hi, {own}!': 'Hoi, {own}!', 'Which one': 'Welke', 'Try on {x}': '{x} passen', 'Edit item {own}': '{own} aanpassen', 'Edit task {own}': '{own} aanpassen', 'Edit {own}': '{own} aanpassen', 'Rename {own}': '{own} hernoemen', 'Remove {own}': '{own} verwijderen',
  'Add a date or time': 'Datum of tijd toevoegen', 'Change when: {x}': 'Wanneer aanpassen: {x}', 'Number {n}': 'Nummer {n}'
});
