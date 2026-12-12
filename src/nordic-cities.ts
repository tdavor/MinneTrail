// Denmark and Norway: stable place IDs preserve per-child stamps and memories.
export const nordicCities = [
  {
    "id": "copenhagen",
    "countryId": "denmark",
    "name": "Köpenhamn",
    "description": "Färgglada hus, kungliga slott och en liten sjöjungfru väntar vid vattnet. Upptäck sex små stadsäventyr tillsammans!",
    "en": {
      "name": "Copenhagen",
      "description": "Colourful houses, royal palaces and a little mermaid await beside the water. Discover six little city adventures together!"
    },
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "landmarkIds": [
      "copenhagen-mermaid",
      "copenhagen-nyhavn",
      "copenhagen-amalienborg",
      "copenhagen-rosenborg",
      "copenhagen-roundtower",
      "copenhagen-christiansborg"
    ]
  },
  {
    "id": "aarhus",
    "countryId": "denmark",
    "name": "Aarhus",
    "description": "En regnbåge på ett tak och hus som ser ut som isberg! I Aarhus möts böcker, konst och hav i sex familjeäventyr.",
    "en": {
      "name": "Aarhus",
      "description": "A rooftop rainbow and houses shaped like icebergs! Books, art and the sea meet in six Aarhus family adventures."
    },
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "landmarkIds": [
      "aarhus-dokk1",
      "aarhus-aros",
      "aarhus-cathedral",
      "aarhus-cityhall",
      "aarhus-marselisborg",
      "aarhus-iceberg"
    ]
  },
  {
    "id": "odense",
    "countryId": "denmark",
    "name": "Odense",
    "description": "Välkommen till sagornas stad! Följ spåren efter H.C. Andersen och hitta på egna berättelser vid hus, statyer och gröna parker.",
    "en": {
      "name": "Odense",
      "description": "Welcome to a city of fairy tales! Follow Hans Christian Andersen’s traces and invent stories beside houses, statues and green parks."
    },
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "landmarkIds": [
      "odense-birthplace",
      "odense-andersen",
      "odense-cathedral",
      "odense-cityhall",
      "odense-castle",
      "odense-munke"
    ]
  },
  {
    "id": "helsingor",
    "countryId": "denmark",
    "name": "Helsingör",
    "description": "Vid Öresund väntar ett stort slott, en blank hamnfigur och gamla gator. Här kan er familjs egen saga börja!",
    "en": {
      "name": "Helsingør",
      "description": "A grand castle, a shiny harbour figure and old streets await beside the Sound. Your family’s own fairy tale can begin here!"
    },
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "landmarkIds": [
      "helsingor-kronborg",
      "helsingor-culture",
      "helsingor-han",
      "helsingor-cathedral",
      "helsingor-oldtown",
      "helsingor-harbour"
    ]
  },
  {
    "id": "oslo",
    "countryId": "norway",
    "name": "Oslo",
    "description": "Ett operahus som liknar is, ett kungligt slott och en jättestor skidbacke. Oslo är fullt av former och berättelser att upptäcka!",
    "en": {
      "name": "Oslo",
      "description": "An opera house like ice, a royal palace and a giant ski jump. Oslo is full of shapes and stories to discover!"
    },
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "landmarkIds": [
      "oslo-opera",
      "oslo-palace",
      "oslo-akershus",
      "oslo-vigeland",
      "oslo-cityhall",
      "oslo-holmenkollen"
    ]
  },
  {
    "id": "bergen",
    "countryId": "norway",
    "name": "Bergen",
    "description": "Gamla trähus står vid hamnen och en bergbana klättrar mot höjden. Följ med på sex upptäckter bland vatten, torn och sagolaster!",
    "en": {
      "name": "Bergen",
      "description": "Old wooden buildings line the harbour and a funicular climbs uphill. Join six discoveries among water, towers and storybook cargoes!"
    },
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "landmarkIds": [
      "bergen-bryggen",
      "bergen-market",
      "bergen-fortress",
      "bergen-rosenkrantz",
      "bergen-lake",
      "bergen-floibanen"
    ]
  },
  {
    "id": "stavanger",
    "countryId": "norway",
    "name": "Stavanger",
    "description": "Vita trähus, ett vakttorn och tre jättesvärd vid fjorden. Här väntar nya berättelser och en lekpark av gamla industridelar!",
    "en": {
      "name": "Stavanger",
      "description": "White wooden houses, a watchtower and three giant swords beside the fjord. New stories and a playground made from old industrial parts await!"
    },
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "landmarkIds": [
      "stavanger-oldtown",
      "stavanger-cathedral",
      "stavanger-swords",
      "stavanger-geopark",
      "stavanger-harbour",
      "stavanger-tower"
    ]
  },
  {
    "id": "trondheim",
    "countryId": "norway",
    "name": "Trondheim",
    "description": "En röd bro, färgglada trähus och en stenkyrka full av figurer. Leta efter Trondheims små berättelser tillsammans!",
    "en": {
      "name": "Trondheim",
      "description": "A red bridge, colourful wooden houses and a stone cathedral full of figures. Look for Trondheim’s little stories together!"
    },
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "landmarkIds": [
      "trondheim-cathedral",
      "trondheim-bridge",
      "trondheim-bakklandet",
      "trondheim-fortress",
      "trondheim-palace",
      "trondheim-statue"
    ]
  }
] as const;

export const nordicLandmarks = [
  {
    "id": "copenhagen-mermaid",
    "name": "Den lille havfrue",
    "neighborhood": "Langelinie",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Den lilla sjöjungfrun sitter på en sten vid vattnet. Hon kommer från en saga av H.C. Andersen.",
    "challenge": "Stanna på promenadvägen. Hitta på vad sjöjungfrun skulle säga om hon kunde prata med er.",
    "en": {
      "name": "The Little Mermaid",
      "neighborhood": "Langelinie",
      "fact": "The little mermaid sits on a rock beside the water. She comes from a fairy tale by Hans Christian Andersen.",
      "challenge": "Stay on the promenade. Imagine what the mermaid would say if she could talk to you."
    },
    "latitude": 55.6929,
    "longitude": 12.5993
  },
  {
    "id": "copenhagen-nyhavn",
    "name": "Nyhavn",
    "neighborhood": "Indre By",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Vid kanalen står hus i många färger. Båtarna ligger framför dem som gäster på en färgglad fest!",
    "challenge": "Välj två hus och hitta på vilka sagovänner som bor där. Ta en bild av era val från gångvägen.",
    "en": {
      "name": "Nyhavn",
      "neighborhood": "Indre By",
      "fact": "Houses in many colours stand beside the canal. The boats look like guests at a colourful party!",
      "challenge": "Choose two houses and imagine which storybook friends live there. Photograph your choices from the footpath."
    },
    "latitude": 55.6797,
    "longitude": 12.591
  },
  {
    "id": "copenhagen-amalienborg",
    "name": "Amalienborg",
    "neighborhood": "Frederiksstaden",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Fyra palats står runt ett torg med en ryttare i mitten. Här finns den danska kungafamiljens bostäder.",
    "challenge": "Hitta ryttaren från torget och gör er egen kungliga hälsning. Ge vakterna gott om plats.",
    "en": {
      "name": "Amalienborg Palace",
      "neighborhood": "Frederiksstaden",
      "fact": "Four palaces surround a square with a rider in the middle. This is home to the Danish royal family.",
      "challenge": "Find the rider from the square and invent your own royal greeting. Give the guards plenty of space."
    },
    "latitude": 55.6841,
    "longitude": 12.5931
  },
  {
    "id": "copenhagen-rosenborg",
    "name": "Rosenborg",
    "neighborhood": "Kongens Have",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Slottet har röda tegelväggar och höga torn. Här finns kungliga skatter inomhus, men sagan kan börja redan utanför!",
    "challenge": "Titta på slottet från parkens gångväg. Bestäm vilken snäll drake som skulle vilja vakta det.",
    "en": {
      "name": "Rosenborg Castle",
      "neighborhood": "Kongens Have",
      "fact": "The castle has red brick walls and tall towers. Royal treasures are kept inside, but your story can begin outside!",
      "challenge": "Look at the castle from the park path. Decide which friendly dragon would like to guard it."
    },
    "latitude": 55.6858,
    "longitude": 12.5772
  },
  {
    "id": "copenhagen-roundtower",
    "name": "Rundetårn",
    "neighborhood": "Indre By · Købmagergade",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Det runda tornet byggdes för att människor skulle kunna titta på stjärnorna. Ett riktigt spanartorn mot rymden!",
    "challenge": "Se tornet från gatan och ge er egen påhittade stjärna ett namn. Visa hur den skulle blinka.",
    "en": {
      "name": "The Round Tower",
      "neighborhood": "Indre By · Købmagergade",
      "fact": "The round tower was built so people could study the stars. A real lookout towards outer space!",
      "challenge": "Look at the tower from the street and name your own imaginary star. Show how it would twinkle."
    },
    "latitude": 55.6814,
    "longitude": 12.5758
  },
  {
    "id": "copenhagen-christiansborg",
    "name": "Christiansborg",
    "neighborhood": "Slotsholmen",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Här möts Danmarks folketing och fattar beslut om landet. Det stora slottet har ett högt torn över taken.",
    "challenge": "Titta på tornet från torget. Bestäm tillsammans en regel för ert eget sagoland.",
    "en": {
      "name": "Christiansborg Palace",
      "neighborhood": "Slotsholmen",
      "fact": "Denmark’s parliament meets here to make decisions about the country. The grand palace has a tall tower above the roofs.",
      "challenge": "Look at the tower from the square. Together, invent one rule for your own storybook country."
    },
    "latitude": 55.6759,
    "longitude": 12.5803
  },
  {
    "id": "aarhus-dokk1",
    "name": "Dokk1",
    "neighborhood": "Hack Kampmanns Plads",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Det stora huset vid hamnen är bland annat ett bibliotek. Ett hus där böcker, människor och nya idéer får mötas!",
    "challenge": "Titta på huset utifrån och hitta på titeln till en bok om ert äventyr idag.",
    "en": {
      "name": "Dokk1",
      "neighborhood": "Hack Kampmanns Plads",
      "fact": "This big building by the harbour is home to a library and more. A place where books, people and new ideas meet!",
      "challenge": "Look at the building from outside and invent the title of a book about today’s adventure."
    },
    "latitude": 56.1535,
    "longitude": 10.214
  },
  {
    "id": "aarhus-aros",
    "name": "ARoS",
    "neighborhood": "Aros Allé",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Konstmuseet har en rund regnbåge på taket. Den färgglada ringen ser nästan ut som en jättestor krona!",
    "challenge": "Spana på regnbågen från marken. Välj varsin färg och hitta något på era kläder som passar ihop med den.",
    "en": {
      "name": "ARoS Art Museum",
      "neighborhood": "Aros Allé",
      "fact": "The art museum has a round rainbow on its roof. The colourful ring looks almost like a giant crown!",
      "challenge": "Spot the rainbow from the ground. Each choose a colour and find something on your clothes that goes with it."
    },
    "latitude": 56.1539,
    "longitude": 10.1996
  },
  {
    "id": "aarhus-cathedral",
    "name": "Aarhus domkyrka",
    "neighborhood": "Store Torv",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Den gamla tegelkyrkan har ett torn högt över torget. Här har människor samlats i många hundra år.",
    "challenge": "Leta efter en båge eller spets på utsidan. Gör samma form tillsammans med händerna.",
    "en": {
      "name": "Aarhus Cathedral",
      "neighborhood": "Store Torv",
      "fact": "This old brick church has a tower high above the square. People have gathered here for hundreds of years.",
      "challenge": "Find an arch or a pointed shape on the outside. Make the same shape together with your hands."
    },
    "latitude": 56.1574,
    "longitude": 10.2108
  },
  {
    "id": "aarhus-cityhall",
    "name": "Aarhus rådhus",
    "neighborhood": "Rådhuspladsen",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Rådhusets klocktorn har en öppen form där man kan se mellan delarna. Här arbetar människor med stadens planer.",
    "challenge": "Titta på klocktornet. Låtsas att ni planerar en ny lekplats och beskriv en sak var som ska finnas där.",
    "en": {
      "name": "Aarhus City Hall",
      "neighborhood": "Rådhuspladsen",
      "fact": "The city hall’s clock tower has an open frame you can see through. People work here on plans for the city.",
      "challenge": "Look at the clock tower. Pretend to plan a new playground and each describe one thing it should have."
    },
    "latitude": 56.1504,
    "longitude": 10.2031
  },
  {
    "id": "aarhus-marselisborg",
    "name": "Marselisborgs minnespark",
    "neighborhood": "Marselisborg · Mindeparken",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Den stora parken ligger nedanför kungafamiljens slott. Här finns gröna ytor och utsikt mot bukten.",
    "challenge": "Stanna på parkens gångvägar och välj en plats för en kunglig låtsaspicknick. Vad serverar ni?",
    "en": {
      "name": "Marselisborg Memorial Park",
      "neighborhood": "Marselisborg · Mindeparken",
      "fact": "This large park lies below the royal palace grounds. It has green spaces and views towards the bay.",
      "challenge": "Stay on the park paths and choose a spot for a royal pretend picnic. What would you serve?"
    },
    "latitude": 56.1265,
    "longitude": 10.2071
  },
  {
    "id": "aarhus-iceberg",
    "name": "Isbjerget",
    "neighborhood": "Aarhus Ø · Mariane Thomsens Gade",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "De vita husen har spetsiga tak som liknar isberg. Men här bor människor, inte isbjörnar!",
    "challenge": "Titta från den allmänna gångvägen. Välj ett tak och hitta på ett vänligt ismonster som passar dess form.",
    "en": {
      "name": "The Iceberg",
      "neighborhood": "Aarhus Ø · Mariane Thomsens Gade",
      "fact": "These white buildings have pointed roofs that look like icebergs. But people live here, rather than polar bears!",
      "challenge": "Look from the public footpath. Choose a roof and invent a friendly ice monster that matches its shape."
    },
    "latitude": 56.1706,
    "longitude": 10.2278
  },
  {
    "id": "odense-birthplace",
    "name": "H.C. Andersens födelsehus",
    "neighborhood": "Hans Jensens Stræde 45",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Det lilla gula huset visas som sagoförfattaren H.C. Andersens födelsehus. Tänk att så stora sagor kan börja vid ett så litet hus!",
    "challenge": "Se huset från gatan och börja en egen saga med orden: Det var en gång ett litet gult hus...",
    "en": {
      "name": "Hans Christian Andersen’s Birthplace",
      "neighborhood": "Hans Jensens Stræde 45",
      "fact": "This little yellow house is presented as Hans Christian Andersen’s birthplace. Imagine such big stories beginning beside such a small house!",
      "challenge": "Look at the house from the street and begin your own tale: Once upon a time there was a little yellow house..."
    },
    "latitude": 55.3993,
    "longitude": 10.3892
  },
  {
    "id": "odense-andersen",
    "name": "H.C. Andersen i Eventyrhaven",
    "neighborhood": "Eventyrhaven",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "I sagoträdgården sitter H.C. Andersen som en staty. Han skrev bland annat om en liten sjöjungfru och en ankunge.",
    "challenge": "Stanna på marken vid statyn. Låt barnet välja en sagofigur och den vuxna hitta på figurens nästa äventyr.",
    "en": {
      "name": "Hans Christian Andersen in the Fairy Tale Garden",
      "neighborhood": "Eventyrhaven",
      "fact": "A statue of Hans Christian Andersen sits in the Fairy Tale Garden. He wrote about a little mermaid and a duckling, among others.",
      "challenge": "Stay on the ground by the statue. Let the child choose a story character and the grown-up invent its next adventure."
    },
    "latitude": 55.3947,
    "longitude": 10.3897
  },
  {
    "id": "odense-cathedral",
    "name": "Sankt Knuds kyrka",
    "neighborhood": "Klosterbakken",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Odenses domkyrka är byggd av tegel. Dess höga torn och långa fönster gör den lätt att känna igen.",
    "challenge": "Titta på utsidan och välj ett fönster. Hitta tillsammans på vilka färger ni skulle ge ert eget sagofönster.",
    "en": {
      "name": "Saint Canute’s Cathedral",
      "neighborhood": "Klosterbakken",
      "fact": "Odense’s cathedral is built from brick. Its tall tower and long windows make it easy to recognise.",
      "challenge": "Look at the outside and choose a window. Together, imagine the colours of your own storybook window."
    },
    "latitude": 55.3958,
    "longitude": 10.3885
  },
  {
    "id": "odense-cityhall",
    "name": "Odense rådhus",
    "neighborhood": "Flakhaven",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Det stora rådhuset står vid torget Flakhaven. Här arbetar människor med att ta hand om stadens gemensamma frågor.",
    "challenge": "Låtsas att ni öppnar ett familjeråd på torget. Bestäm en rolig sak som ni vill göra tillsammans.",
    "en": {
      "name": "Odense City Hall",
      "neighborhood": "Flakhaven",
      "fact": "The grand city hall stands beside Flakhaven square. People work here on things the city shares.",
      "challenge": "Pretend to open a family council in the square. Decide on one fun thing you want to do together."
    },
    "latitude": 55.3966,
    "longitude": 10.3885
  },
  {
    "id": "odense-castle",
    "name": "Odense slott",
    "neighborhood": "Kongens Have",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Det vita slottet står vid Kongens Have. Det har varit kunglig bostad och ser ut som ett mycket stort hem.",
    "challenge": "Titta på slottet från parkens gångväg. Hitta på en kunglig inbjudan till en vän och säg den högt.",
    "en": {
      "name": "Odense Castle",
      "neighborhood": "Kongens Have",
      "fact": "The white castle stands beside the King’s Garden. It has been a royal residence and looks like a very large home.",
      "challenge": "Look at the castle from the park path. Invent a royal invitation for a friend and say it aloud."
    },
    "latitude": 55.4016,
    "longitude": 10.3862
  },
  {
    "id": "odense-munke",
    "name": "Munke Mose",
    "neighborhood": "Vid Odense Å",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Den gröna parken ligger vid Odense Å. Här finns vatten, gångvägar och plats för små upptäckter mitt i staden.",
    "challenge": "Lyssna stilla från gångvägen. Välj två ljud och använd dem i er egen lilla sagoberättelse.",
    "en": {
      "name": "Munke Mose Park",
      "neighborhood": "By the Odense River",
      "fact": "This green park lies beside the Odense River. Water and paths make room for little discoveries in the city.",
      "challenge": "Listen quietly from the footpath. Choose two sounds and use them in your own little fairy tale."
    },
    "latitude": 55.3935,
    "longitude": 10.3828
  },
  {
    "id": "helsingor-kronborg",
    "name": "Kronborg",
    "neighborhood": "Kronborg · Kulturhavnen",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Det stora slottet vaktar vid Öresund. Dess torn ser ut som om de väntar på att en saga ska börja!",
    "challenge": "Se slottet från den yttre gångvägen. En är slottsvakt och en hittar på dagens hemliga lösenord.",
    "en": {
      "name": "Kronborg Castle",
      "neighborhood": "Kronborg · Kulturhavnen",
      "fact": "This grand castle stands guard beside the Sound. Its towers look as though they are waiting for a fairy tale to begin!",
      "challenge": "Look at the castle from the outer footpath. One of you is the castle guard and the other invents today’s secret password."
    },
    "latitude": 56.0388,
    "longitude": 12.6211
  },
  {
    "id": "helsingor-culture",
    "name": "Kulturværftet",
    "neighborhood": "Allégade · Kulturhavnen",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Där man förr byggde fartyg finns nu ett kulturhus. Här kan berättelser, musik och människor mötas.",
    "challenge": "Titta på husets glas och gamla tegel. Hitta på ett namn åt ett sagofartyg som ni skulle bygga tillsammans.",
    "en": {
      "name": "The Culture Yard",
      "neighborhood": "Allégade · Kulturhavnen",
      "fact": "A cultural centre now stands where ships were once built. Stories, music and people meet here.",
      "challenge": "Look at the glass and old brickwork. Invent a name for a storybook ship you would build together."
    },
    "latitude": 56.0358,
    "longitude": 12.6143
  },
  {
    "id": "helsingor-han",
    "name": "HAN",
    "neighborhood": "Kulturhavnen",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Den blanka figuren HAN sitter vid hamnen. Ljuset kan få stålytan att spegla både himlen och vattnet.",
    "challenge": "Titta från gångytan och välj en färg ni ser speglas. Gör sedan en egen sittande sagopose på en bänk.",
    "en": {
      "name": "HAN Sculpture",
      "neighborhood": "Kulturhavnen",
      "fact": "The shiny figure HAN sits beside the harbour. Light can make its steel surface reflect the sky and water.",
      "challenge": "Look from the pedestrian area and choose a reflected colour. Then make your own seated storybook pose on a bench."
    },
    "latitude": 56.0368,
    "longitude": 12.6164
  },
  {
    "id": "helsingor-cathedral",
    "name": "Sankt Olai domkyrka",
    "neighborhood": "Sct. Annagade",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Den gamla domkyrkan har röda tegelväggar och ett högt torn. Dess namn kommer från den norske kungen Olav.",
    "challenge": "Se kyrkan utifrån och leta efter två olika former. Använd dem till ett påhittat familjevapen.",
    "en": {
      "name": "Saint Olaf’s Cathedral",
      "neighborhood": "Sct. Annagade",
      "fact": "This old cathedral has red brick walls and a tall tower. Its name comes from the Norwegian King Olaf.",
      "challenge": "Look at the church from outside and find two different shapes. Use them to invent a family coat of arms."
    },
    "latitude": 56.0346,
    "longitude": 12.6129
  },
  {
    "id": "helsingor-oldtown",
    "name": "Helsingörs gamla stad",
    "neighborhood": "Stengade · Axeltorv",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "I de gamla gatorna står hus från olika tider nära varandra. Vissa har träbjälkar som ritar mönster i väggarna.",
    "challenge": "Gå på gångytorna och välj ert favorithus. Hitta på en liten butik som skulle passa där.",
    "en": {
      "name": "Helsingør Old Town",
      "neighborhood": "Stengade · Axeltorv",
      "fact": "Houses from different times stand close together along the old streets. Some have wooden beams drawing patterns on their walls.",
      "challenge": "Stay on the pedestrian areas and choose your favourite house. Invent a little shop that would fit there."
    },
    "latitude": 56.0343,
    "longitude": 12.6103
  },
  {
    "id": "helsingor-harbour",
    "name": "Helsingörs hamn",
    "neighborhood": "Havnepladsen",
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "fact": "Från hamnen går färjor över Öresund till Sverige. En kort bit vatten kan binda ihop två länder!",
    "challenge": "Spana på färjor från promenadvägen. Gör en låtsasbiljett med händerna och välj ert eget äventyrsresmål.",
    "en": {
      "name": "Helsingør Harbour",
      "neighborhood": "Havnepladsen",
      "fact": "Ferries cross the Sound from this harbour to Sweden. A short stretch of water can connect two countries!",
      "challenge": "Watch ferries from the promenade. Make a pretend ticket with your hands and choose your own adventure destination."
    },
    "latitude": 56.0333,
    "longitude": 12.6151
  },
  {
    "id": "oslo-opera",
    "name": "Operahuset",
    "neighborhood": "Bjørvika",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "Operahusets vita tak lutar mot vattnet, nästan som ett isberg. Inomhus finns sång, dans och musik.",
    "challenge": "Stanna på torget på marknivå. Gör en gemensam teaterbugning och hitta på namnet på er familjeföreställning.",
    "en": {
      "name": "Oslo Opera House",
      "neighborhood": "Bjørvika",
      "fact": "The opera house’s white roof slopes towards the water, almost like an iceberg. Inside there is singing, dancing and music.",
      "challenge": "Stay in the ground-level square. Take a theatrical bow together and invent a name for your family show."
    },
    "latitude": 59.9074,
    "longitude": 10.7532
  },
  {
    "id": "oslo-palace",
    "name": "Kungliga slottet",
    "neighborhood": "Slottsplassen",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "På höjden står Norges kungliga slott. Det är ett stort hus med pelare och en park runtomkring.",
    "challenge": "Titta på slottet från torget och lämna vakterna utrymme. Hitta på en kunglig hälsning som bara er familj kan.",
    "en": {
      "name": "The Royal Palace",
      "neighborhood": "Slottsplassen",
      "fact": "Norway’s royal palace stands on a hill. It is a grand building with columns and a park around it.",
      "challenge": "Look at the palace from the square and give the guards space. Invent a royal greeting that only your family knows."
    },
    "latitude": 59.9169,
    "longitude": 10.7276
  },
  {
    "id": "oslo-akershus",
    "name": "Akershus fästning",
    "neighborhood": "Akershusstranda",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "Den gamla fästningen ligger ovanför hamnen. Tjocka murar hjälpte till att skydda Oslo förr i tiden.",
    "challenge": "Titta på murarna från den offentliga gångvägen. Hitta på en vänlig borgväktare och vad den vill skydda.",
    "en": {
      "name": "Akershus Fortress",
      "neighborhood": "Akershusstranda",
      "fact": "This old fortress stands above the harbour. Thick walls helped protect Oslo long ago.",
      "challenge": "Look at the walls from the public footpath. Invent a friendly castle guardian and something it wants to protect."
    },
    "latitude": 59.906,
    "longitude": 10.7369
  },
  {
    "id": "oslo-vigeland",
    "name": "Vigelandsparken",
    "neighborhood": "Frognerparken",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "I parken finns många skulpturer av människor. De kan visa känslor och rörelser utan att säga ett enda ord!",
    "challenge": "Välj en staty att titta på från marken. Gör en egen pose som visar glädje och ta en familjebild.",
    "en": {
      "name": "Vigeland Sculpture Park",
      "neighborhood": "Frognerparken",
      "fact": "This park has many sculptures of people. They can show feelings and movements without saying a single word!",
      "challenge": "Choose a statue to look at from the ground. Make your own happy pose and take a family picture."
    },
    "latitude": 59.927,
    "longitude": 10.7009
  },
  {
    "id": "oslo-cityhall",
    "name": "Oslo rådhus",
    "neighborhood": "Rådhusplassen",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "Rådhuset har två stora tegeltorn. Här delas Nobels fredspris ut, ett pris för arbete för fred.",
    "challenge": "Titta på de två tornen och hitta på ert eget fredspris. Vem vill ni ge det till och varför?",
    "en": {
      "name": "Oslo City Hall",
      "neighborhood": "Rådhusplassen",
      "fact": "The city hall has two large brick towers. The Nobel Peace Prize is awarded here for work towards peace.",
      "challenge": "Look at the two towers and invent your own peace prize. Who would you give it to, and why?"
    },
    "latitude": 59.911,
    "longitude": 10.7336
  },
  {
    "id": "oslo-holmenkollen",
    "name": "Holmenkollen",
    "neighborhood": "Holmenkollen",
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "fact": "Den stora backen används för backhoppning på skidor. Hopparna glider iväg och flyger en stund genom luften!",
    "challenge": "Se backen från den offentliga vägen utanför anläggningen. Stå stadigt och gör en hoppares flygpose med armarna.",
    "en": {
      "name": "Holmenkollen Ski Jump",
      "neighborhood": "Holmenkollen",
      "fact": "This huge ramp is used for ski jumping. The jumpers slide off and fly through the air for a moment!",
      "challenge": "View the jump from the public road outside the venue. Stand firmly and make a ski jumper’s flying pose with your arms."
    },
    "latitude": 59.9635,
    "longitude": 10.6679
  },
  {
    "id": "bergen-bryggen",
    "name": "Bryggen",
    "neighborhood": "Vågen",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "De gamla trähusen står på rad vid hamnen. Förr arbetade handelsmän här med varor som kom med båt.",
    "challenge": "Välj ett hus och hitta på en hemlig sjölast till det. Rita lastens form med händerna.",
    "en": {
      "name": "Bryggen",
      "neighborhood": "Vågen",
      "fact": "Old wooden buildings stand in a row beside the harbour. Traders once worked here with goods arriving by boat.",
      "challenge": "Choose a building and invent a secret sea cargo for it. Draw the shape of the cargo with your hands."
    },
    "latitude": 60.397,
    "longitude": 5.3245
  },
  {
    "id": "bergen-market",
    "name": "Fisketorget",
    "neighborhood": "Torget",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Vid hamnen ligger Bergens fiskmarknad. Här har människor handlat mat från havet under lång tid.",
    "challenge": "Leta efter en fisk på en skylt eller vid marknaden. Hitta på ett roligt namn åt er egen sagofisk, utan att köpa något.",
    "en": {
      "name": "The Fish Market",
      "neighborhood": "Torget",
      "fact": "Bergen’s fish market sits beside the harbour. People have traded food from the sea here for a long time.",
      "challenge": "Find a fish on a sign or at the market. Invent a funny name for your own storybook fish, without buying anything."
    },
    "latitude": 60.3957,
    "longitude": 5.3254
  },
  {
    "id": "bergen-fortress",
    "name": "Bergenhus fästning",
    "neighborhood": "Bergenhus",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Den gamla fästningen ligger vid inloppet till hamnen. Stenhus och murar berättar om stadens långa historia.",
    "challenge": "Se murarna från den offentliga gångvägen. Bestäm tillsammans vilket sagoskepp ni skulle välkomna till hamnen.",
    "en": {
      "name": "Bergenhus Fortress",
      "neighborhood": "Bergenhus",
      "fact": "This old fortress stands at the harbour entrance. Stone buildings and walls tell of the city’s long history.",
      "challenge": "Look at the walls from the public footpath. Together, decide which storybook ship you would welcome into the harbour."
    },
    "latitude": 60.4003,
    "longitude": 5.3175
  },
  {
    "id": "bergen-rosenkrantz",
    "name": "Rosenkrantztornet",
    "neighborhood": "Bergenhus · Bradbenken",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Stentornet har varit både bostad och en del av stadens försvar. Ett hus kan ha många jobb genom historien!",
    "challenge": "Titta på tornet utifrån. Välj ett fönster och hitta på vem som skulle bo där i er egen saga.",
    "en": {
      "name": "Rosenkrantz Tower",
      "neighborhood": "Bergenhus · Bradbenken",
      "fact": "This stone tower has been both a home and part of the city’s defences. A building can have many jobs through history!",
      "challenge": "Look at the tower from outside. Choose a window and imagine who would live there in your own fairy tale."
    },
    "latitude": 60.3994,
    "longitude": 5.3175
  },
  {
    "id": "bergen-lake",
    "name": "Lille Lungegårdsvannet",
    "neighborhood": "Byparken",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Den lilla sjön ligger mitt i staden. I lugnt vatten kan himlen och husen få en spegelbild!",
    "challenge": "Stanna på gångvägen och leta efter en spegling. Berätta vad som är upp och ned i er spegelvärld.",
    "en": {
      "name": "Lille Lungegårdsvannet",
      "neighborhood": "Byparken",
      "fact": "This little lake sits in the middle of the city. In calm water, the sky and buildings can have a mirror image!",
      "challenge": "Stay on the footpath and look for a reflection. Describe what is upside down in your mirror world."
    },
    "latitude": 60.3899,
    "longitude": 5.3283
  },
  {
    "id": "bergen-floibanen",
    "name": "Fløibanens nedre station",
    "neighborhood": "Vetrlidsallmenningen",
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "fact": "Här börjar en bergbana som åker upp mot Fløyen. Vagnarna dras längs spår i den branta backen.",
    "challenge": "Titta på stationen utifrån utan att köpa biljett. Låtsas vara bergbanans förare och hälsa era passagerare välkomna.",
    "en": {
      "name": "Fløibanen Lower Station",
      "neighborhood": "Vetrlidsallmenningen",
      "fact": "A funicular railway starts here and climbs towards Mount Fløyen. Its carriages are pulled along tracks on the steep slope.",
      "challenge": "Look at the station from outside without buying a ticket. Pretend to drive the funicular and welcome your passengers."
    },
    "latitude": 60.3965,
    "longitude": 5.328
  },
  {
    "id": "stavanger-oldtown",
    "name": "Gamle Stavanger",
    "neighborhood": "Øvre Strandgate",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Här står små vita trähus längs gamla gator. De ser nästan ut som hus i en liten modellstad!",
    "challenge": "Gå på de allmänna gatorna och välj en fin dörr. Hitta på ett namn åt en sagovän som bor bakom den.",
    "en": {
      "name": "Old Stavanger",
      "neighborhood": "Øvre Strandgate",
      "fact": "Little white wooden houses line the old streets. They almost look like houses in a miniature town!",
      "challenge": "Stay on the public streets and choose a lovely door. Invent a name for a storybook friend living behind it."
    },
    "latitude": 58.9731,
    "longitude": 5.7265
  },
  {
    "id": "stavanger-cathedral",
    "name": "Stavanger domkyrka",
    "neighborhood": "Domkirkeplassen",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Den gamla stenkyrkan står nära hamnen och en liten sjö. Den har sett staden växa under många hundra år.",
    "challenge": "Titta på utsidan och välj en detalj var. Låt den andra gissa vilken detalj du beskriver.",
    "en": {
      "name": "Stavanger Cathedral",
      "neighborhood": "Domkirkeplassen",
      "fact": "This old stone church stands near the harbour and a little lake. It has watched the city grow for hundreds of years.",
      "challenge": "Look at the outside and each choose a detail. Let the other person guess which detail you are describing."
    },
    "latitude": 58.9691,
    "longitude": 5.7331
  },
  {
    "id": "stavanger-swords",
    "name": "Sverd i fjell",
    "neighborhood": "Hafrsfjord · Møllebukta",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Tre stora bronssvärd står fast i berget vid fjorden. De är ett monument som påminner om Norges historia.",
    "challenge": "Stanna på gångytan. Hitta på en saga om tre jättar som lade bort sina svärd och blev vänner.",
    "en": {
      "name": "Swords in Rock",
      "neighborhood": "Hafrsfjord · Møllebukta",
      "fact": "Three giant bronze swords stand fixed in the rock beside the fjord. They are a monument recalling Norway’s history.",
      "challenge": "Stay on the walking area. Invent a story about three giants who put away their swords and became friends."
    },
    "latitude": 58.9414,
    "longitude": 5.6718
  },
  {
    "id": "stavanger-geopark",
    "name": "Geoparken",
    "neighborhood": "Kjeringholmen",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Den här lekparken använder delar från oljeindustrin. Stora gamla saker har fått ett nytt liv för lek och upptäckter!",
    "challenge": "Välj en form från gångytan och föreställ er en rymdmaskin. Vad skulle den kunna göra?",
    "en": {
      "name": "Geoparken",
      "neighborhood": "Kjeringholmen",
      "fact": "This playground uses parts from the oil industry. Big old objects have found a new life for play and discovery!",
      "challenge": "Choose a shape from the walking area and imagine a space machine. What could it do?"
    },
    "latitude": 58.9741,
    "longitude": 5.739
  },
  {
    "id": "stavanger-harbour",
    "name": "Vågen",
    "neighborhood": "Skagenkaien",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Hamnen ligger som en vattenficka mitt bland stadens hus. Här kan båtar vila mellan sina resor.",
    "challenge": "Stanna på promenadvägen och välj en båt eller båtplats. Hitta på ett vykort från dess nästa resa.",
    "en": {
      "name": "Vågen Harbour",
      "neighborhood": "Skagenkaien",
      "fact": "The harbour sits like a pocket of water among the city’s buildings. Boats can rest here between journeys.",
      "challenge": "Stay on the promenade and choose a boat or mooring. Invent a postcard from its next journey."
    },
    "latitude": 58.9723,
    "longitude": 5.7302
  },
  {
    "id": "stavanger-tower",
    "name": "Valbergtårnet",
    "neighborhood": "Valberget",
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "fact": "Från det gamla vakttornet spanade stadens väktare. Ett högt hus hjälpte dem att hålla utkik över taken.",
    "challenge": "Titta på tornet från marken. Låtsas spana efter tre snälla sagovarelser och beskriv dem för varandra.",
    "en": {
      "name": "Valberg Tower",
      "neighborhood": "Valberget",
      "fact": "The city’s watchmen kept a lookout from this old tower. A tall building helped them watch over the rooftops.",
      "challenge": "Look at the tower from the ground. Pretend to spot three friendly storybook creatures and describe them to each other."
    },
    "latitude": 58.973,
    "longitude": 5.7326
  },
  {
    "id": "trondheim-cathedral",
    "name": "Nidarosdomen",
    "neighborhood": "Kongsgårdsgata",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Den stora stenkyrkan har många figurer på framsidan. Det är nästan som en bok med berättelser i sten!",
    "challenge": "Se kyrkan från torget. Välj en figur och hitta på vad den skulle berätta om dagen idag.",
    "en": {
      "name": "Nidaros Cathedral",
      "neighborhood": "Kongsgårdsgata",
      "fact": "This grand stone cathedral has many figures on its front. It is almost like a book of stories made from stone!",
      "challenge": "Look at the cathedral from the square. Choose a figure and imagine what it would say about today."
    },
    "latitude": 63.427,
    "longitude": 10.3969
  },
  {
    "id": "trondheim-bridge",
    "name": "Gamle Bybro",
    "neighborhood": "Nidelva · Bakklandet",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Den gamla bron går över Nidelva och har röda portar. På andra sidan väntar de gamla husen i Bakklandet.",
    "challenge": "Stanna tillsammans på gångytan. Skicka en önskan nedför floden med en låtsaspappersbåt, utan att släppa något i vattnet.",
    "en": {
      "name": "Old Town Bridge",
      "neighborhood": "Nidelva · Bakklandet",
      "fact": "This old bridge crosses the Nidelva and has red gates. The old houses of Bakklandet wait on the other side.",
      "challenge": "Stay together on the footway. Send a wish down the river in an imaginary paper boat, without putting anything in the water."
    },
    "latitude": 63.4279,
    "longitude": 10.4018
  },
  {
    "id": "trondheim-bakklandet",
    "name": "Bakklandet",
    "neighborhood": "Nedre Bakklandet",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Färgglada trähus står längs de små gatorna. Nära floden finns gamla hus där man en gång förvarade varor.",
    "challenge": "Välj två hus från den allmänna gatan. Berätta för varandra hur de skulle hälsa om de kunde prata.",
    "en": {
      "name": "Bakklandet",
      "neighborhood": "Nedre Bakklandet",
      "fact": "Colourful wooden houses line the little streets. Old buildings near the river once held goods for trade.",
      "challenge": "Choose two houses from the public street. Tell each other how they would greet you if they could talk."
    },
    "latitude": 63.4281,
    "longitude": 10.404
  },
  {
    "id": "trondheim-fortress",
    "name": "Kristiansten fästning",
    "neighborhood": "Festningsgata",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "På höjden står en gammal fästning med ett vitt torn. Den byggdes för att hjälpa till att skydda staden.",
    "challenge": "Se tornet från gångvägen och välj en färg i utsikten. Hitta på en familjeflagga med just den färgen.",
    "en": {
      "name": "Kristiansten Fortress",
      "neighborhood": "Festningsgata",
      "fact": "An old fortress with a white tower stands on the hill. It was built to help protect the city.",
      "challenge": "Look at the tower from the footpath and choose a colour in the view. Invent a family flag using that colour."
    },
    "latitude": 63.4268,
    "longitude": 10.4118
  },
  {
    "id": "trondheim-palace",
    "name": "Stiftsgården",
    "neighborhood": "Munkegata",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Det stora gula huset är byggt av trä och används som kunglig bostad. Trähus kan också vara riktiga palats!",
    "challenge": "Titta från gatan. Bestäm vad ni skulle bjuda på om en sagokung kom på besök hos er.",
    "en": {
      "name": "Stiftsgården Royal Residence",
      "neighborhood": "Munkegata",
      "fact": "This grand yellow wooden building is used as a royal residence. Wooden houses can be real palaces too!",
      "challenge": "Look from the street. Decide what you would serve if a storybook king came to visit your home."
    },
    "latitude": 63.4328,
    "longitude": 10.3959
  },
  {
    "id": "trondheim-statue",
    "name": "Olav Tryggvasons staty",
    "neighborhood": "Torvet",
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "fact": "Högt över torget står en staty av kungen Olav Tryggvason. Han brukar räknas som Trondheims grundare.",
    "challenge": "Titta upp från torget och låtsas grunda en egen stad. Vad ska den heta och vad blir dess bästa plats för barn?",
    "en": {
      "name": "Olav Tryggvason Statue",
      "neighborhood": "Torvet",
      "fact": "A statue of King Olav Tryggvason stands high above the square. He is remembered as Trondheim’s founder.",
      "challenge": "Look up from the square and pretend to found your own city. What is its name, and its best place for children?"
    },
    "latitude": 63.4305,
    "longitude": 10.3951
  }
] as const;

export const nordicEnglishLandmarks = Object.fromEntries(
  nordicLandmarks.map(place => [place.id, place.en]),
) as { [Place in typeof nordicLandmarks[number] as Place['id']]: Place['en'] };
