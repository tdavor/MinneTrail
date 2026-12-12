// German city adventures. Stable IDs preserve per-child visits and photo memories.
export const germanyCities = [
  {
    "id": "berlin",
    "countryId": "germany",
    "name": "Berlin",
    "description": "En port med hästar, ett torn med en kula och ett galleri under bar himmel. Berlin är fullt av berättelser att upptäcka tillsammans!",
    "en": {
      "name": "Berlin",
      "description": "A gate with horses, a tower with a ball and an open-air gallery. Berlin is full of stories to discover together!"
    },
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "landmarkIds": [
      "berlin-gate",
      "berlin-reichstag",
      "berlin-tower",
      "berlin-cathedral",
      "berlin-gallery",
      "berlin-square"
    ]
  },
  {
    "id": "hamburg",
    "countryId": "germany",
    "name": "Hamburg",
    "description": "Välkommen till hamnstaden! Här väntar båtar, tegelhus vid kanaler och ett konserthus med ett tak som havets vågor.",
    "en": {
      "name": "Hamburg",
      "description": "Welcome to the harbour city! Boats, brick buildings beside canals and a concert hall with an ocean-wave roof await."
    },
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "landmarkIds": [
      "hamburg-elphi",
      "hamburg-warehouses",
      "hamburg-piers",
      "hamburg-cityhall",
      "hamburg-michel",
      "hamburg-tunnel"
    ]
  },
  {
    "id": "munich",
    "countryId": "germany",
    "name": "München",
    "description": "Två kyrktorn, ett riktigt slott och en park för mästare. Följ med på sex små familjeäventyr i München!",
    "en": {
      "name": "Munich",
      "description": "Twin church towers, a real palace and a park for champions. Join six little family adventures in Munich!"
    },
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "landmarkIds": [
      "munich-square",
      "munich-cathedral",
      "munich-market",
      "munich-palace",
      "munich-olympic",
      "munich-garden"
    ]
  },
  {
    "id": "cologne",
    "countryId": "germany",
    "name": "Köln",
    "description": "Här möter spetsiga torn en stor flod. Leta efter sagans små hjälpare, en gammal port och hus som liknar hamnkranar!",
    "en": {
      "name": "Cologne",
      "description": "Pointed towers meet a great river here. Look for storybook helpers, an old gate and buildings shaped like harbour cranes!"
    },
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "landmarkIds": [
      "cologne-cathedral",
      "cologne-bridge",
      "cologne-elves",
      "cologne-martin",
      "cologne-cranes",
      "cologne-gate"
    ]
  },
  {
    "id": "dresden",
    "countryId": "germany",
    "name": "Dresden",
    "description": "Kupoler, en gyllene ryttare och en hel parad på en vägg. Dresden är som en bilderbok att upptäcka tillsammans!",
    "en": {
      "name": "Dresden",
      "description": "Domes, a golden rider and a whole parade on a wall. Dresden is like a picture book to discover together!"
    },
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "landmarkIds": [
      "dresden-church",
      "dresden-opera",
      "dresden-zwinger",
      "dresden-procession",
      "dresden-terrace",
      "dresden-rider"
    ]
  },
  {
    "id": "lubeck",
    "countryId": "germany",
    "name": "Lübeck",
    "description": "Gå på upptäcktsfärd bland röda tegelhus, höga torn och gamla stadsportar. Vid floden kan det vänta en spegelvärld!",
    "en": {
      "name": "Lübeck",
      "description": "Explore red-brick houses, tall towers and old city gates. A reflected world may be waiting beside the river!"
    },
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "landmarkIds": [
      "lubeck-holsten",
      "lubeck-salt",
      "lubeck-cityhall",
      "lubeck-mary",
      "lubeck-burgtor",
      "lubeck-trave"
    ]
  }
] as const;

export const germanyLandmarks = [
  {
    "id": "berlin-gate",
    "name": "Brandenburger Tor",
    "neighborhood": "Mitte · Pariser Platz",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Den stora porten har en vagn med fyra hästar på taket. Som en sagovagn högt över staden!",
    "challenge": "Spana efter hästarna från torget. Hitta tillsammans på vart deras vagn ska resa.",
    "en": {
      "name": "Brandenburger Tor",
      "neighborhood": "Mitte · Pariser Platz",
      "fact": "This grand gate has a chariot with four horses on its roof. A storybook carriage high above the city!",
      "challenge": "Find the horses from the square. Together, invent a destination for their carriage."
    },
    "latitude": 52.51627,
    "longitude": 13.3777
  },
  {
    "id": "berlin-reichstag",
    "name": "Reichstag",
    "neighborhood": "Mitte · Platz der Republik",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Här arbetar Tysklands riksdag. På taket sitter en stor glaskupol, nästan som en genomskinlig bubbla!",
    "challenge": "Titta på kupolen utifrån. Gör tillsammans en egen kupol med armarna över huvudet.",
    "en": {
      "name": "Reichstag",
      "neighborhood": "Mitte · Platz der Republik",
      "fact": "Germany’s parliament works here. A big glass dome sits on top, almost like a see-through bubble!",
      "challenge": "Look at the dome from outside. Make your own dome together with your arms above your heads."
    },
    "latitude": 52.5186,
    "longitude": 13.3761
  },
  {
    "id": "berlin-tower",
    "name": "Fernsehturm",
    "neighborhood": "Mitte · Alexanderplatz",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Tv-tornet har en stor rund kula högt uppe. Det ser nästan ut som en rymdboll på en lång pinne!",
    "challenge": "Låt din vuxen hitta en fotovinkel där det ser ut som att du håller kulan i handen.",
    "en": {
      "name": "Fernsehturm",
      "neighborhood": "Mitte · Alexanderplatz",
      "fact": "The TV tower has a big round ball high above the city. It looks like a space ball on a very long stick!",
      "challenge": "Ask your grown-up to find a photo angle that makes it look as though you are holding the ball."
    },
    "latitude": 52.52082,
    "longitude": 13.40945
  },
  {
    "id": "berlin-cathedral",
    "name": "Berliner Dom",
    "neighborhood": "Mitte · Lustgarten",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Den stora kyrkan har gröna kupoler och många utsmyckningar. Titta upp, här finns former att upptäcka!",
    "challenge": "Leta efter en form som liknar en krona. Visa varandra hur er egen sagokrona skulle se ut.",
    "en": {
      "name": "Berliner Dom",
      "neighborhood": "Mitte · Lustgarten",
      "fact": "This grand church has green domes and lots of decorations. Look up: there are shapes to discover!",
      "challenge": "Find a shape that reminds you of a crown. Show each other what your own storybook crown would look like."
    },
    "latitude": 52.51906,
    "longitude": 13.40108
  },
  {
    "id": "berlin-gallery",
    "name": "East Side Gallery",
    "neighborhood": "Friedrichshain · Mühlenstraße",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "En del av den gamla Berlinmuren har blivit ett långt bildgalleri utomhus. Konstnärer har fyllt väggen med färg och berättelser.",
    "challenge": "Välj varsin målning och berätta vad ni tror händer i bilden. Titta utan att röra målningarna.",
    "en": {
      "name": "East Side Gallery",
      "neighborhood": "Friedrichshain · Mühlenstraße",
      "fact": "Part of the old Berlin Wall is now a long outdoor picture gallery. Artists have filled it with colours and stories.",
      "challenge": "Each choose a painting and tell each other what you think is happening. Look without touching the paintings."
    },
    "latitude": 52.505,
    "longitude": 13.4397
  },
  {
    "id": "berlin-square",
    "name": "Gendarmenmarkt",
    "neighborhood": "Mitte",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Runt torget står stora hus med torn och pelare. Ett av dem är ett konserthus där musiken får ta plats!",
    "challenge": "Välj ett hus och hitta på en liten berättelse om vad som skulle kunna hända där.",
    "en": {
      "name": "Gendarmenmarkt",
      "neighborhood": "Mitte",
      "fact": "Grand buildings with towers and columns surround this square. One is a concert hall where music takes centre stage!",
      "challenge": "Choose a building and invent a little story about what could happen there."
    },
    "latitude": 52.5136,
    "longitude": 13.3927
  },
  {
    "id": "hamburg-elphi",
    "name": "Elbphilharmonie",
    "neighborhood": "HafenCity · Platz der Deutschen Einheit",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Det här är ett konserthus vid vattnet. Glastaket böjer sig som vågor på ett stort hav!",
    "challenge": "Titta på taket utifrån. Gör tillsammans en långsam havsvåg med armarna.",
    "en": {
      "name": "Elbphilharmonie",
      "neighborhood": "HafenCity · Platz der Deutschen Einheit",
      "fact": "This is a concert hall by the water. Its glass roof curves like waves on a great sea!",
      "challenge": "Look at the roof from outside. Make a slow ocean wave together with your arms."
    },
    "latitude": 53.5413,
    "longitude": 9.9841
  },
  {
    "id": "hamburg-warehouses",
    "name": "Speicherstadt",
    "neighborhood": "HafenCity · Brooksbrücke",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "De stora tegelhusen vid kanalerna byggdes för att förvara varor. Tänk så många saker som har rest hit med båt!",
    "challenge": "Stanna på gångvägen och hitta på en hemlig last som ni skulle förvara i ett av husen.",
    "en": {
      "name": "Speicherstadt",
      "neighborhood": "HafenCity · Brooksbrücke",
      "fact": "The big brick buildings beside the canals were built to store goods. Imagine all the things that travelled here by boat!",
      "challenge": "Stay on the footpath and invent a secret cargo you would keep in one of the buildings."
    },
    "latitude": 53.5438,
    "longitude": 9.9899
  },
  {
    "id": "hamburg-piers",
    "name": "Landungsbrücken",
    "neighborhood": "St. Pauli · Hamnen",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Här finns bryggor där båtar kommer och går. Hamnen är som en stor mötesplats för resor på vattnet!",
    "challenge": "Välj en båt på avstånd. Ge den ett namn, en destination och en tokig låtsaspassagerare.",
    "en": {
      "name": "Landungsbrücken",
      "neighborhood": "St. Pauli · Harbour",
      "fact": "Boats come and go at these piers. The harbour is like a big meeting place for journeys on the water!",
      "challenge": "Choose a boat from a distance. Give it a name, a destination and a funny pretend passenger."
    },
    "latitude": 53.546,
    "longitude": 9.9664
  },
  {
    "id": "hamburg-cityhall",
    "name": "Hamburgs rådhus",
    "neighborhood": "Altstadt · Rathausmarkt",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "I det stora rådhuset fattas beslut om Hamburg. Huset har ett högt torn och massor av små detaljer!",
    "challenge": "Du är borgmästare för en minut! Föreslå en regel som skulle göra barnen i staden glada.",
    "en": {
      "name": "Hamburg City Hall",
      "neighborhood": "Altstadt · Rathausmarkt",
      "fact": "Decisions about Hamburg are made in this grand city hall. It has a tall tower and lots of little details!",
      "challenge": "Be mayor for a minute! Suggest a rule that would make the city’s children happy."
    },
    "latitude": 53.5504,
    "longitude": 9.9922
  },
  {
    "id": "hamburg-michel",
    "name": "St. Michaelis – Michel",
    "neighborhood": "Neustadt · Englische Planke",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Den här kyrkan kallas Michel. På det höga tornet sitter en stor klocka som syns långt bort!",
    "challenge": "Leta efter tornets klocka. Använd armarna som visare och visa när ert nästa äventyr börjar.",
    "en": {
      "name": "St. Michaelis – Michel",
      "neighborhood": "Neustadt · Englische Planke",
      "fact": "This church is nicknamed Michel. A big clock on its tall tower can be seen from far away!",
      "challenge": "Find the tower clock. Use your arms as clock hands to show when your next adventure begins."
    },
    "latitude": 53.5484,
    "longitude": 9.9789
  },
  {
    "id": "hamburg-tunnel",
    "name": "Alter Elbtunnel",
    "neighborhood": "St. Pauli · Landungsbrücken",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Här finns ingången till en tunnel under floden Elbe. Medan människor går där nere kan båtar färdas ovanför!",
    "challenge": "Hitta tunnelentrén utifrån. Föreställ er en båt ovanför tunneln och rita den senare hemma.",
    "en": {
      "name": "Alter Elbtunnel",
      "neighborhood": "St. Pauli · Landungsbrücken",
      "fact": "Here is the entrance to a tunnel beneath the River Elbe. While people walk below, boats can travel above!",
      "challenge": "Find the tunnel entrance from outside. Imagine a boat above the tunnel and draw it later at home."
    },
    "latitude": 53.5459,
    "longitude": 9.966
  },
  {
    "id": "munich-square",
    "name": "Marienplatz och Neues Rathaus",
    "neighborhood": "Altstadt · Marienplatz",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "På det stora rådhuset finns ett klockspel med små figurer. De är som skådespelare i en teater högt över torget!",
    "challenge": "Leta efter figurerna utan att vänta på klockspelet. Välj varsin figur och härma dess pose.",
    "en": {
      "name": "Marienplatz and New Town Hall",
      "neighborhood": "Altstadt · Marienplatz",
      "fact": "The grand town hall has a musical clock with little figures. They are like actors in a theatre high above the square!",
      "challenge": "Find the figures without waiting for the clock show. Each choose a figure and copy its pose."
    },
    "latitude": 48.1374,
    "longitude": 11.5755
  },
  {
    "id": "munich-cathedral",
    "name": "Frauenkirche",
    "neighborhood": "Altstadt · Frauenplatz",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Kyrkan har två höga torn med rundade tak. De står bredvid varandra som två stora vänner!",
    "challenge": "Titta på tornens tak. Berätta för varandra vad de påminner er om.",
    "en": {
      "name": "Frauenkirche",
      "neighborhood": "Altstadt · Frauenplatz",
      "fact": "This church has two tall towers with rounded roofs. They stand side by side like two big friends!",
      "challenge": "Look at the tower roofs. Tell each other what they remind you of."
    },
    "latitude": 48.1386,
    "longitude": 11.573
  },
  {
    "id": "munich-market",
    "name": "Viktualienmarkt",
    "neighborhood": "Altstadt",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "På den här marknaden säljs mat mitt i staden. Här kan färger och dofter få fantasin att vakna!",
    "challenge": "Hitta tre färger bland varorna och planera en låtsaslunch tillsammans. Ni behöver inte köpa något.",
    "en": {
      "name": "Viktualienmarkt",
      "neighborhood": "Altstadt",
      "fact": "Food is sold at this market in the middle of the city. Its colours and smells can wake up your imagination!",
      "challenge": "Find three colours among the goods and plan a pretend lunch together. You do not need to buy anything."
    },
    "latitude": 48.1351,
    "longitude": 11.5761
  },
  {
    "id": "munich-palace",
    "name": "Schloss Nymphenburg",
    "neighborhood": "Neuhausen-Nymphenburg",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Det långa slottet var en sommarbostad för Bayerns härskare. Tänk att ha ett så stort sommarhus!",
    "challenge": "Titta på slottet från utsidan. Hitta på ett namn åt er kungafamilj och en rolig familjetradition.",
    "en": {
      "name": "Nymphenburg Palace",
      "neighborhood": "Neuhausen-Nymphenburg",
      "fact": "This long palace was a summer home for Bavaria’s rulers. Imagine having a summer house this big!",
      "challenge": "Look at the palace from outside. Invent a name for your royal family and a funny family tradition."
    },
    "latitude": 48.1582,
    "longitude": 11.5033
  },
  {
    "id": "munich-olympic",
    "name": "Olympiapark",
    "neighborhood": "Milbertshofen · Olympiapark",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Parken byggdes till de olympiska spelen. De böjda taken liknar stora tält för sport och fest!",
    "challenge": "Välj en egen gren till familjens låtsas-OS. Ta sedan en bild av er gemensamma segerpose.",
    "en": {
      "name": "Olympiapark",
      "neighborhood": "Milbertshofen · Olympiapark",
      "fact": "This park was built for the Olympic Games. Its curved roofs look like huge tents for sport and celebrations!",
      "challenge": "Invent an event for your family’s pretend Olympics. Then photograph your shared victory pose."
    },
    "latitude": 48.1731,
    "longitude": 11.55
  },
  {
    "id": "munich-garden",
    "name": "Hofgarten",
    "neighborhood": "Altstadt-Lehel · Odeonsplatz",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Det här var en trädgård för hovet. Mitt bland gångarna står en liten byggnad som heter Dianatemplet.",
    "challenge": "Låt barnet välja en kunglig viloplats längs gångarna. Berätta varför just den platsen passar er.",
    "en": {
      "name": "Hofgarten",
      "neighborhood": "Altstadt-Lehel · Odeonsplatz",
      "fact": "This was a garden for the royal court. A little building called the Temple of Diana stands among its paths.",
      "challenge": "Let the child choose a royal resting spot along the paths. Explain why that spot suits your family."
    },
    "latitude": 48.1428,
    "longitude": 11.5804
  },
  {
    "id": "cologne-cathedral",
    "name": "Kölner Dom",
    "neighborhood": "Altstadt-Nord · Domkloster",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Katedralen har två spetsiga torn som sträcker sig högt mot himlen. Vi människor ser riktigt små ut bredvid den!",
    "challenge": "Försök få med hela kyrkan i en bild från torget. Visa sedan hur små ni är bredvid den.",
    "en": {
      "name": "Cologne Cathedral",
      "neighborhood": "Altstadt-Nord · Domkloster",
      "fact": "The cathedral has two pointed towers reaching high into the sky. We look really small beside it!",
      "challenge": "Try to fit the whole church into a photo from the square. Then show how small you are beside it."
    },
    "latitude": 50.9413,
    "longitude": 6.9583
  },
  {
    "id": "cologne-bridge",
    "name": "Hohenzollernbrücke",
    "neighborhood": "Altstadt-Nord · Rhen",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Tåg rullar över den stora bron över Rhen. Bredvid spåren finns en väg för människor som går.",
    "challenge": "Stanna på gångvägen tillsammans. Hitta på en berättelse om en passagerare som kommer till staden.",
    "en": {
      "name": "Hohenzollernbrücke",
      "neighborhood": "Altstadt-Nord · Rhine",
      "fact": "Trains roll across this big bridge over the Rhine. Beside the tracks is a path for people on foot.",
      "challenge": "Stay together on the pedestrian path. Invent a story about a passenger arriving in the city."
    },
    "latitude": 50.9414,
    "longitude": 6.9653
  },
  {
    "id": "cologne-elves",
    "name": "Heinzelmännchenbrunnen",
    "neighborhood": "Altstadt-Nord · Am Hof",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Fontänen berättar en saga om små hjälpare som arbetade när stadens människor sov. Tänk att vakna till färdiga sysslor!",
    "challenge": "Leta efter de små figurerna. Vilket jobb skulle ni två hjälpa till med under en magisk natt?",
    "en": {
      "name": "Heinzelmännchen Fountain",
      "neighborhood": "Altstadt-Nord · Am Hof",
      "fact": "This fountain tells a story about little helpers who worked while the city slept. Imagine waking up to finished chores!",
      "challenge": "Look for the little figures. What job would the two of you help with during a magical night?"
    },
    "latitude": 50.94,
    "longitude": 6.9574
  },
  {
    "id": "cologne-martin",
    "name": "Groß St. Martin",
    "neighborhood": "Altstadt-Nord · Martinsgässchen",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Den här gamla kyrkan har ett kraftigt torn med små torn runtomkring. Som en borg mitt bland stadens hus!",
    "challenge": "Titta på tornet från utsidan. Hitta på en vänlig tornväktare och ge väktaren ett namn.",
    "en": {
      "name": "Groß St. Martin",
      "neighborhood": "Altstadt-Nord · Martinsgässchen",
      "fact": "This old church has a sturdy tower with little towers around it. It looks like a castle among the city’s houses!",
      "challenge": "Look at the tower from outside. Invent a friendly tower keeper and give the keeper a name."
    },
    "latitude": 50.9385,
    "longitude": 6.9625
  },
  {
    "id": "cologne-cranes",
    "name": "Kranhäuser",
    "neighborhood": "Altstadt-Süd · Rheinauhafen",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "De här husen liknar jättestora hamnkranar. Men i husen finns rum för människor, inte krokar för att lyfta last!",
    "challenge": "Titta från promenadvägen. Försök tillsammans göra husens vinklade form med era kroppar.",
    "en": {
      "name": "Kranhäuser",
      "neighborhood": "Altstadt-Süd · Rheinauhafen",
      "fact": "These buildings look like giant harbour cranes. But they hold rooms for people, rather than hooks for lifting cargo!",
      "challenge": "Look from the promenade. Work together to make the buildings’ bent shape with your bodies."
    },
    "latitude": 50.927,
    "longitude": 6.9637
  },
  {
    "id": "cologne-gate",
    "name": "Hahnentor",
    "neighborhood": "Neustadt-Süd · Rudolfplatz",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Den gamla stadsporten har två runda torn. Förr var den en del av muren som skyddade Köln.",
    "challenge": "Stanna på torgets gångyta. Låtsas vara resenärer från förr och berätta vad ni har i era resväskor.",
    "en": {
      "name": "Hahnentor",
      "neighborhood": "Neustadt-Süd · Rudolfplatz",
      "fact": "This old city gate has two round towers. Long ago, it was part of the wall protecting Cologne.",
      "challenge": "Stay in the square’s pedestrian area. Pretend to be travellers from long ago and describe your luggage."
    },
    "latitude": 50.9365,
    "longitude": 6.9392
  },
  {
    "id": "dresden-church",
    "name": "Frauenkirche",
    "neighborhood": "Altstadt · Neumarkt",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "Kyrkans stora kupol liknar en rund klocka av sten. Huset byggdes upp igen efter att ha förstörts.",
    "challenge": "Titta på kupolen från torget. Rita dess form med ett finger i luften och jämför era luftteckningar.",
    "en": {
      "name": "Frauenkirche",
      "neighborhood": "Altstadt · Neumarkt",
      "fact": "The church’s big dome looks like a round stone bell. The building was rebuilt after being destroyed.",
      "challenge": "Look at the dome from the square. Trace its shape in the air with a finger and compare your air drawings."
    },
    "latitude": 51.0519,
    "longitude": 13.7416
  },
  {
    "id": "dresden-opera",
    "name": "Semperoper",
    "neighborhood": "Altstadt · Theaterplatz",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "Här får sång, musik och teater mötas. Operahuset har stora bågar och ser nästan ut som ett sagopalats!",
    "challenge": "Stå på torget och gör en gemensam teaterbugning. Vad hette föreställningen ni just låtsades spela?",
    "en": {
      "name": "Semperoper",
      "neighborhood": "Altstadt · Theaterplatz",
      "fact": "Singing, music and theatre meet here. The opera house has grand arches and looks almost like a storybook palace!",
      "challenge": "Stand in the square and take a theatrical bow together. What was your pretend performance called?"
    },
    "latitude": 51.0541,
    "longitude": 13.7358
  },
  {
    "id": "dresden-zwinger",
    "name": "Zwinger",
    "neighborhood": "Altstadt · Sophienstraße",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "Det här stora byggnadskomplexet har portar, figurer och många krusiduller. Förr ordnades storslagna fester här!",
    "challenge": "Leta efter en ovanlig utsmyckning från utsidan. Ge den ett namn och hitta på en fest som den skulle gilla.",
    "en": {
      "name": "Zwinger",
      "neighborhood": "Altstadt · Sophienstraße",
      "fact": "This grand group of buildings has gates, figures and lots of flourishes. Long ago, magnificent celebrations were held here!",
      "challenge": "Find an unusual decoration from outside. Give it a name and invent a celebration it would enjoy."
    },
    "latitude": 51.053,
    "longitude": 13.7339
  },
  {
    "id": "dresden-procession",
    "name": "Fürstenzug",
    "neighborhood": "Altstadt · Augustusstraße",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "På väggen syns en lång parad med ryttare och hästar. Bilden är gjord av många porslinsplattor!",
    "challenge": "Välj varsin häst i bilden. Hitta tillsammans på vart hästarna är på väg.",
    "en": {
      "name": "Fürstenzug",
      "neighborhood": "Altstadt · Augustusstraße",
      "fact": "A long parade of riders and horses stretches across this wall. The picture is made from many porcelain tiles!",
      "challenge": "Each choose a horse in the picture. Together, imagine where the horses are going."
    },
    "latitude": 51.0527,
    "longitude": 13.7392
  },
  {
    "id": "dresden-terrace",
    "name": "Brühlsche Terrasse",
    "neighborhood": "Altstadt · Vid Elbe",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "Den långa terrassen ligger ovanför floden Elbe. Här kan ni titta på vattnet och staden från en upphöjd promenadväg.",
    "challenge": "Stanna en bit från räcket tillsammans. Berätta en historia om en flodresa med en mening var, tre gånger.",
    "en": {
      "name": "Brühlsche Terrasse",
      "neighborhood": "Altstadt · By the Elbe",
      "fact": "This long terrace sits above the River Elbe. From its raised walkway, you can look out over the water and the city.",
      "challenge": "Stop together away from the railing. Tell a river-journey story by taking turns adding a sentence, three times."
    },
    "latitude": 51.0536,
    "longitude": 13.743
  },
  {
    "id": "dresden-rider",
    "name": "Goldener Reiter",
    "neighborhood": "Neustadt · Neustädter Markt",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "En gyllene ryttare sitter på en häst mitt på torget. Statyn föreställer en härskare som kallades August den starke.",
    "challenge": "Stanna på marken och gör en ryttarpose. Låt din vuxen berätta början på ditt låtsasäventyr.",
    "en": {
      "name": "Goldener Reiter",
      "neighborhood": "Neustadt · Neustädter Markt",
      "fact": "A golden rider sits on a horse in the square. The statue shows a ruler known as Augustus the Strong.",
      "challenge": "Stay on the ground and strike a rider’s pose. Let your grown-up tell the beginning of your pretend adventure."
    },
    "latitude": 51.0593,
    "longitude": 13.7417
  },
  {
    "id": "lubeck-holsten",
    "name": "Holstentor",
    "neighborhood": "Altstadt · Holstentorplatz",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Den gamla stadsporten har två stora runda torn. Den ser ut som ingången till en saga av rött tegel!",
    "challenge": "Se på porten från gräset eller gångvägen. Hitta på ett hemligt lösenord till er gemensamma saga.",
    "en": {
      "name": "Holstentor",
      "neighborhood": "Altstadt · Holstentorplatz",
      "fact": "This old city gate has two big round towers. It looks like the entrance to a red-brick fairy tale!",
      "challenge": "Look at the gate from the lawn or footpath. Invent a secret password for your shared fairy tale."
    },
    "latitude": 53.8662,
    "longitude": 10.6797
  },
  {
    "id": "lubeck-salt",
    "name": "Salzspeicher",
    "neighborhood": "Altstadt · Obertrave",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "I de gamla tegelhusen förvarades salt. Det skickades vidare till andra platser, bland annat till Skandinavien!",
    "challenge": "Låtsas vara handelsresande. Vad skulle ni byta en säck salt mot? Välj en sak var och förklara varför.",
    "en": {
      "name": "Salzspeicher",
      "neighborhood": "Altstadt · Obertrave",
      "fact": "Salt was stored in these old brick buildings. It was sent on to other places, including Scandinavia!",
      "challenge": "Pretend to be travelling merchants. What would you exchange a sack of salt for? Each choose something and explain why."
    },
    "latitude": 53.8654,
    "longitude": 10.6804
  },
  {
    "id": "lubeck-cityhall",
    "name": "Lübecks rådhus",
    "neighborhood": "Altstadt · Markt",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "I rådhuset har människor bestämt saker om staden i många hundra år. Det gamla huset har massor av detaljer att upptäcka.",
    "challenge": "Hitta tre olika detaljer på huset från torget. Rösta sedan fram den mest ovanliga.",
    "en": {
      "name": "Lübeck City Hall",
      "neighborhood": "Altstadt · Markt",
      "fact": "People have made decisions about the city in this town hall for hundreds of years. The old building has lots of details to discover.",
      "challenge": "Find three different details on the building from the square. Then vote for the most unusual one."
    },
    "latitude": 53.8669,
    "longitude": 10.6849
  },
  {
    "id": "lubeck-mary",
    "name": "Marienkirche",
    "neighborhood": "Altstadt · Marienkirchhof",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Kyrkans två höga torn reser sig över tegelhusen. De hjälper oss att känna igen Lübeck på långt håll!",
    "challenge": "Titta upp från marken. Bygg tillsammans en siluett med två kyrktorn med händerna.",
    "en": {
      "name": "Marienkirche",
      "neighborhood": "Altstadt · Marienkirchhof",
      "fact": "The church’s two tall towers rise above the brick houses. They help us recognise Lübeck from far away!",
      "challenge": "Look up from the ground. Together, use your hands to make a silhouette with two church towers."
    },
    "latitude": 53.868,
    "longitude": 10.685
  },
  {
    "id": "lubeck-burgtor",
    "name": "Burgtor",
    "neighborhood": "Altstadt · Große Burgstraße",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Den här tegelporten står vid den norra delen av gamla stan. Förr behövde resenärer passera stadens portar.",
    "challenge": "Stanna vid sidan på gångbanan. Barnet är portvakt och ställer en rolig fråga som den vuxna måste svara på.",
    "en": {
      "name": "Burgtor",
      "neighborhood": "Altstadt · Große Burgstraße",
      "fact": "This brick gate stands at the northern end of the old town. Long ago, travellers needed to pass through the city gates.",
      "challenge": "Stop to the side on the pavement. The child is gatekeeper and asks a funny question the grown-up must answer."
    },
    "latitude": 53.8735,
    "longitude": 10.6919
  },
  {
    "id": "lubeck-trave",
    "name": "Obertrave",
    "neighborhood": "Altstadt · An der Obertrave",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Vid floden står gamla hus tätt tillsammans. När vattnet är lugnt kan husen få en uppochnedvänd tvilling i floden!",
    "challenge": "Stanna på promenadvägen och leta efter en spegling. Ta en uppochnedvänd vykortsbild om ni hittar en.",
    "en": {
      "name": "Obertrave",
      "neighborhood": "Altstadt · An der Obertrave",
      "fact": "Old houses stand close together beside the river. When the water is calm, they can have an upside-down twin in the river!",
      "challenge": "Stay on the promenade and look for a reflection. Take an upside-down postcard photo if you find one."
    },
    "latitude": 53.8639,
    "longitude": 10.6811
  }
] as const;

export const germanyEnglishLandmarks = Object.fromEntries(
  germanyLandmarks.map(place => [place.id, place.en]),
) as { [Place in typeof germanyLandmarks[number] as Place['id']]: Place['en'] };
