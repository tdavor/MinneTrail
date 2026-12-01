// Additional Swedish city adventures. Stable IDs preserve per-child visits and photos.
export const swedenCities = [
  {
    "id": "malmo",
    "countryId": "sweden",
    "name": "Malmö",
    "description": "I Malmö möts havet, gamla tegelhus och ett torn som vrider på sig. Leta efter små detaljer och gör fem upptäckter tillsammans!",
    "en": {
      "name": "Malmö",
      "description": "In Malmö, the sea meets old brick buildings and a tower that twists. Look for little details and make five discoveries together!"
    },
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "landmarkIds": [
      "malmo-torso",
      "malmo-castle",
      "malmo-petri",
      "malmo-lillatorg",
      "malmo-mill"
    ]
  },
  {
    "id": "helsingborg",
    "countryId": "sweden",
    "name": "Helsingborg",
    "description": "I Helsingborg finns ett gammalt torn ovanför staden och spännande hus nära havet. Följ med och leta efter former, klockor och tak som ser ut som vågor!",
    "en": {
      "name": "Helsingborg",
      "description": "Helsingborg has an old tower above the city and wonderful buildings near the sea. Come and find shapes, clocks and roofs that look like waves!"
    },
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "landmarkIds": [
      "helsingborg-karnan",
      "helsingborg-stairs",
      "helsingborg-cityhall",
      "helsingborg-maria",
      "helsingborg-dunkers"
    ]
  },
  {
    "id": "kalmar",
    "countryId": "sweden",
    "name": "Kalmar",
    "description": "I Kalmar väntar ett slott, en gammal stadsport och ett litet hus där man tvättade förr. Här kan ni upptäcka hur en stad bär på många berättelser!",
    "en": {
      "name": "Kalmar",
      "description": "Kalmar has a castle, an old city gate and a little house once used for washing. Discover how one city can hold lots of stories!"
    },
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "landmarkIds": [
      "kalmar-castle",
      "kalmar-cathedral",
      "kalmar-tower",
      "kalmar-klapphuset",
      "kalmar-vasterport"
    ]
  },
  {
    "id": "uppsala",
    "countryId": "sweden",
    "name": "Uppsala",
    "description": "Uppsala har höga kyrktorn, ett rosa slott och gamla kullar fulla av historia. Leta, fantisera och samla fem små stadsäventyr tillsammans!",
    "en": {
      "name": "Uppsala",
      "description": "Uppsala has tall church towers, a pink castle and ancient hills full of history. Look, imagine and collect five little city adventures together!"
    },
    "icon": "compass-outline",
    "color": "#E0EDDD",
    "landmarkIds": [
      "uppsala-cathedral",
      "uppsala-castle",
      "uppsala-garden",
      "uppsala-library",
      "uppsala-mounds"
    ]
  },
  {
    "id": "lund",
    "countryId": "sweden",
    "name": "Lund",
    "description": "I Lund står gamla kyrkor nära hus där människor lär sig nya saker. Leta efter stentorn, röda tegelbitar och träd som viskar i vinden!",
    "en": {
      "name": "Lund",
      "description": "Lund’s old churches stand near buildings where people learn new things. Look for stone towers, red bricks and trees whispering in the wind!"
    },
    "icon": "compass-outline",
    "color": "#FFE2DC",
    "landmarkIds": [
      "lund-cathedral",
      "lund-park",
      "lund-university",
      "lund-kulturen",
      "lund-allhelgona"
    ]
  },
  {
    "id": "visby",
    "countryId": "sweden",
    "name": "Visby",
    "description": "Visby är staden med en gammal ringmur, små gränder och havet nära. Fem upptäckter väntar mellan portar, torn och gröna små rum!",
    "en": {
      "name": "Visby",
      "description": "Visby is a city of old walls, little lanes and a nearby sea. Five discoveries await among gates, towers and little green spaces!"
    },
    "icon": "compass-outline",
    "color": "#DDF3F6",
    "landmarkIds": [
      "visby-norderport",
      "visby-kruttornet",
      "visby-cathedral",
      "visby-almedalen",
      "visby-garden"
    ]
  },
  {
    "id": "kiruna",
    "countryId": "sweden",
    "name": "Kiruna",
    "description": "I Kiruna har hela hus fått flytta! Upptäck den nya stadskärnan och gamla berättelser nära fjäll och sjö. Följ öppna gångvägar tillsammans med din vuxen.",
    "en": {
      "name": "Kiruna",
      "description": "Whole buildings have moved in Kiruna! Discover the new town centre and old stories near mountains and water. Follow open footpaths with your grown-up."
    },
    "icon": "compass-outline",
    "color": "#FFF0CC",
    "landmarkIds": [
      "kiruna-kristallen",
      "kiruna-clock",
      "kiruna-church",
      "kiruna-luossavaara",
      "kiruna-house"
    ]
  },
  {
    "id": "ostersund",
    "countryId": "sweden",
    "name": "Östersund",
    "description": "Vid Storsjön ligger Östersund med ett sagolikt rådhus och spår från förr. Leta efter torn, gamla tecken och kanske en egen fantasivarelse!",
    "en": {
      "name": "Östersund",
      "description": "Östersund sits by Lake Storsjön with a storybook-like City Hall and traces of the past. Look for towers, old signs and perhaps a creature from your own imagination!"
    },
    "icon": "compass-outline",
    "color": "#EDE4FA",
    "landmarkIds": [
      "ostersund-cityhall",
      "ostersund-park",
      "ostersund-jamtli",
      "ostersund-runestone",
      "ostersund-church"
    ]
  }
] as const;

export const swedenLandmarks = [
  {
    "id": "malmo-torso",
    "name": "Turning Torso",
    "neighborhood": "Västra Hamnen",
    "icon": "business-outline",
    "color": "#DDF3F6",
    "fact": "Det här höga huset ser ut att vrida på kroppen! Våningarna pekar lite åt olika håll, nästan som när du försiktigt vänder dig för att titta bakom dig.",
    "challenge": "Stå stadigt bredvid din vuxen och vrid överkroppen lite åt sidan. Kan ni härma husets form tillsammans?",
    "en": {
      "name": "Turning Torso",
      "neighborhood": "Västra Hamnen",
      "fact": "This tall building looks as if it is twisting its body! Its floors turn a little at a time, like you gently turning to look behind you.",
      "challenge": "Stand firmly beside your grown-up and gently turn your upper body. Can you copy the building’s shape together?"
    },
    "latitude": 55.61333333,
    "longitude": 12.97638889
  },
  {
    "id": "malmo-castle",
    "name": "Malmöhus slott",
    "neighborhood": "Malmöhus",
    "icon": "shield-outline",
    "color": "#FFF0CC",
    "fact": "Ett riktigt slott av rött tegel med vatten runt omkring! Vattnet kallas vallgrav och hjälpte förr till att skydda slottet.",
    "challenge": "Titta på slottet från gångvägen och hitta tre fönster. Hitta sedan på ett hemligt lösenord till ert eget låtsasslott.",
    "en": {
      "name": "Malmö Castle",
      "neighborhood": "Malmöhus",
      "fact": "A real red-brick castle with water around it! The water is called a moat and once helped protect the castle.",
      "challenge": "Look at the castle from the path and find three windows. Then invent a secret password for your own pretend castle."
    },
    "latitude": 55.605,
    "longitude": 12.9875
  },
  {
    "id": "malmo-petri",
    "name": "Sankt Petri kyrka",
    "neighborhood": "Gamla staden",
    "icon": "business-outline",
    "color": "#EDE4FA",
    "fact": "Kyrkans höga torn sticker upp över de gamla husen. Titta på allt tegel: många små bitar har tillsammans blivit ett jättestort hus!",
    "challenge": "Leta efter en spetsig form på kyrkan. Rita formen i luften med fingret så att din vuxen kan gissa vilken du hittade.",
    "en": {
      "name": "St Peter’s Church",
      "neighborhood": "Gamla staden",
      "fact": "The church’s tall tower rises above the old houses. Look at all the bricks: lots of little pieces have become one enormous building!",
      "challenge": "Find a pointed shape on the church. Draw it in the air with your finger so your grown-up can guess which one you found."
    },
    "latitude": 55.6069481,
    "longitude": 13.0033198
  },
  {
    "id": "malmo-lillatorg",
    "name": "Lilla torg",
    "neighborhood": "Gamla staden",
    "icon": "home-outline",
    "color": "#E0EDDD",
    "fact": "Runt det lilla torget finns gamla hus med synliga träbalkar. Balkarna bildar mönster, ungefär som ett stort pussel på väggen.",
    "challenge": "Välj ett hus och hitta en fyrkant i väggen. Visa varandra vilken färg ni skulle välja till ett eget litet hus.",
    "en": {
      "name": "Lilla Torg Square",
      "neighborhood": "Gamla staden",
      "fact": "Old houses around this little square have wooden beams you can see. The beams make patterns, like a big puzzle on the wall.",
      "challenge": "Choose a house and find a square on its wall. Tell each other which colour you would choose for your own little house."
    },
    "latitude": 55.6050909,
    "longitude": 12.9987743
  },
  {
    "id": "malmo-mill",
    "name": "Slottsmöllan",
    "neighborhood": "Slottsparken",
    "icon": "flower-outline",
    "color": "#FFE2DC",
    "fact": "Här står en gammal väderkvarn med stora vingar. Förr hjälpte vinden kvarnen att mala säd till mjöl, som man kan baka bröd av.",
    "challenge": "Räkna kvarnens vingar från marken. Sträck sedan ut armarna och visa hur en väderkvarn kan se ut.",
    "en": {
      "name": "Slottsmöllan Windmill",
      "neighborhood": "Slottsparken",
      "fact": "Here is an old windmill with big sails. Long ago, the wind helped the mill grind grain into flour for making bread.",
      "challenge": "Count the windmill’s sails from the ground. Then stretch out your arms and show what a windmill looks like."
    },
    "latitude": 55.6030855,
    "longitude": 12.9860515
  },
  {
    "id": "helsingborg-karnan",
    "name": "Kärnan",
    "neighborhood": "Slottshagen",
    "icon": "shield-outline",
    "color": "#DDF3F6",
    "fact": "Det ensamma tegeltornet var en gång en del av en stor borg. Tänk så många människor som har tittat ut genom dess fönster!",
    "challenge": "Stå nedanför tornet och leta efter ett litet fönster. Gör sedan er roligaste vaktpose, sida vid sida.",
    "en": {
      "name": "Kärnan Tower",
      "neighborhood": "Slottshagen",
      "fact": "This lone brick tower was once part of a large castle. Imagine all the people who have looked out through its windows!",
      "challenge": "Stand below the tower and look for a little window. Then make your funniest guard poses, side by side."
    },
    "latitude": 56.0482891,
    "longitude": 12.6974928
  },
  {
    "id": "helsingborg-stairs",
    "name": "Terrasstrapporna",
    "neighborhood": "Centrum · Stortorget",
    "icon": "walk-outline",
    "color": "#FFF0CC",
    "fact": "De stora trapporna binder ihop torget med höjden vid Kärnan. De ser nästan ut som en pampig entré till en sagostad.",
    "challenge": "Titta på trapporna tillsammans och räkna fem steg med blicken. Låt fingrarna låtsas gå uppför en trappa på din vuxens hand.",
    "en": {
      "name": "The Terrace Steps",
      "neighborhood": "City centre · Stortorget",
      "fact": "These grand steps connect the square to the hill near Kärnan. They look almost like the entrance to a fairy-tale city.",
      "challenge": "Look at the steps together and count five with your eyes. Let your fingers pretend to climb a staircase on your grown-up’s hand."
    },
    "latitude": 56.0479226,
    "longitude": 12.696967
  },
  {
    "id": "helsingborg-cityhall",
    "name": "Helsingborgs rådhus",
    "neighborhood": "Centrum · Drottninggatan",
    "icon": "business-outline",
    "color": "#EDE4FA",
    "fact": "Rådhuset har ett högt torn med en stor klocka. Här arbetar människor med att ta hand om stadens gemensamma saker.",
    "challenge": "Leta efter klockan på tornet. Visa med armarna hur två klockvisare kan peka åt olika håll.",
    "en": {
      "name": "Helsingborg City Hall",
      "neighborhood": "City centre · Drottninggatan",
      "fact": "City Hall has a tall tower with a big clock. People here work on looking after the things the city shares.",
      "challenge": "Find the clock on the tower. Use your arms to show how two clock hands can point in different directions."
    },
    "latitude": 56.0467425,
    "longitude": 12.6928983
  },
  {
    "id": "helsingborg-maria",
    "name": "Mariakyrkan",
    "neighborhood": "Mariatorget",
    "icon": "home-outline",
    "color": "#E0EDDD",
    "fact": "Mitt bland stadens hus står en mycket gammal tegelkyrka. Dess stora fönster och valv har många former att upptäcka.",
    "challenge": "Välj ett fönster och följ dess form med fingret i luften. Är toppen rund eller spetsig?",
    "en": {
      "name": "St Mary’s Church",
      "neighborhood": "Mariatorget",
      "fact": "A very old brick church stands among the city’s houses. Its big windows and arches have lots of shapes to discover.",
      "challenge": "Choose a window and trace its shape in the air with your finger. Is its top rounded or pointed?"
    },
    "latitude": 56.0463598,
    "longitude": 12.6964906
  },
  {
    "id": "helsingborg-dunkers",
    "name": "Dunkers kulturhus",
    "neighborhood": "Norra Hamnen",
    "icon": "color-palette-outline",
    "color": "#FFE2DC",
    "fact": "Det här huset är fullt av konst och kultur. De böljande taken kan påminna om vågor som passar fint bredvid havet.",
    "challenge": "Titta på takets former från strandpromenaden. Rita en egen takvåg i luften och låt din vuxen härma den.",
    "en": {
      "name": "Dunkers Cultural Centre",
      "neighborhood": "Norra Hamnen",
      "fact": "This building is a home for art and culture. Its curving roofs can look like waves, just right beside the sea.",
      "challenge": "Look at the roof shapes from the waterfront path. Draw your own roof-wave in the air and let your grown-up copy it."
    },
    "latitude": 56.04777778,
    "longitude": 12.68916667
  },
  {
    "id": "kalmar-castle",
    "name": "Kalmar slott",
    "neighborhood": "Slottsområdet",
    "icon": "shield-outline",
    "color": "#DDF3F6",
    "fact": "Slottet står vid vattnet med kraftiga murar och runda torn. Det ser ut som om en sagobok har öppnats mitt framför oss!",
    "challenge": "Leta efter ett runt torn från den torra gångvägen. Hitta sedan på vem som bor i ert eget sagoslott.",
    "en": {
      "name": "Kalmar Castle",
      "neighborhood": "Slottsområdet",
      "fact": "The castle stands by the water with strong walls and round towers. It looks as if a storybook has opened right in front of us!",
      "challenge": "Find a round tower from the dry footpath. Then imagine who lives in your own fairy-tale castle."
    },
    "latitude": 56.65805556,
    "longitude": 16.35555556
  },
  {
    "id": "kalmar-cathedral",
    "name": "Kalmar domkyrka",
    "neighborhood": "Kvarnholmen · Stortorget",
    "icon": "business-outline",
    "color": "#FFF0CC",
    "fact": "På torget står en stor kyrka med ljusa och gula väggar. Pelare och fönster gör fasaden till en riktig skattjakt för ögonen.",
    "challenge": "Hitta något gult och något ljust på kyrkan. Välj sedan vilket fönster som ser mest spännande ut.",
    "en": {
      "name": "Kalmar Cathedral",
      "neighborhood": "Kvarnholmen · Stortorget",
      "fact": "A large church with pale and yellow walls stands in the square. Its columns and windows make the outside a treasure hunt for your eyes.",
      "challenge": "Find something yellow and something pale on the church. Then choose the window that looks most interesting."
    },
    "latitude": 56.66472222,
    "longitude": 16.36555556
  },
  {
    "id": "kalmar-tower",
    "name": "Gamla vattentornet",
    "neighborhood": "Kvarnholmen",
    "icon": "water-outline",
    "color": "#EDE4FA",
    "fact": "Det höga tegeltornet hjälpte förr till att förvara stadens vatten. Tänk dig en jättestor vattenflaska som fått ett eget hus!",
    "challenge": "Titta på tornets nederdel och överdel. Visa med armarna vilken del som verkar bredast.",
    "en": {
      "name": "The Old Water Tower",
      "neighborhood": "Kvarnholmen",
      "fact": "This tall brick tower once helped store the city’s water. Imagine a giant water bottle with a house of its own!",
      "challenge": "Look at the bottom and the top of the tower. Use your arms to show which part seems widest."
    },
    "latitude": 56.6636825,
    "longitude": 16.3598993
  },
  {
    "id": "kalmar-klapphuset",
    "name": "Klapphuset",
    "neighborhood": "Kattrumpan",
    "icon": "shirt-outline",
    "color": "#E0EDDD",
    "fact": "Det lilla huset vid vattnet användes förr när man tvättade kläder. Då fick händerna arbeta mycket mer än en tvättmaskin gör i dag!",
    "challenge": "Titta på huset från land och låtsas tvätta en liten strumpa mellan händerna. Hur skulle det låta om strumpan kunde prata?",
    "en": {
      "name": "The Washing House",
      "neighborhood": "Kattrumpan",
      "fact": "This little house by the water was once used for washing clothes. Hands had to work much harder before washing machines could help!",
      "challenge": "Look at the house from dry land and pretend to wash a little sock between your hands. What would the sock say if it could talk?"
    },
    "latitude": 56.6669785,
    "longitude": 16.3709025
  },
  {
    "id": "kalmar-vasterport",
    "name": "Västerport",
    "neighborhood": "Kvarnholmen",
    "icon": "home-outline",
    "color": "#FFE2DC",
    "fact": "Den gamla porten är en öppning genom stadens försvarsmur. Här kunde människor förr komma in till staden genom en stor båge.",
    "challenge": "Titta på portens båge från gångvägen. Gör en liten port tillsammans med era händer och välj ett namn åt den.",
    "en": {
      "name": "The West Gate",
      "neighborhood": "Kvarnholmen",
      "fact": "This old gate is an opening through the city’s protective wall. People once entered the city through its big arch.",
      "challenge": "Look at the arch from the footpath. Make a little gate with your hands together and choose a name for it."
    },
    "latitude": 56.6633691,
    "longitude": 16.359938
  },
  {
    "id": "uppsala-cathedral",
    "name": "Uppsala domkyrka",
    "neighborhood": "Domkyrkoplan",
    "icon": "business-outline",
    "color": "#DDF3F6",
    "fact": "Två höga torn sträcker sig upp mot himlen. De hör till en stor gammal kyrka som syns från många håll i staden.",
    "challenge": "Spana efter båda tornens spetsar. Stå bredvid varandra och låt varsin arm bli ett högt kyrktorn.",
    "en": {
      "name": "Uppsala Cathedral",
      "neighborhood": "Domkyrkoplan",
      "fact": "Two tall towers reach towards the sky. They belong to a huge old church that can be seen from many parts of the city.",
      "challenge": "Look for the pointed tops of both towers. Stand beside each other and turn one arm each into a tall church tower."
    },
    "latitude": 59.85813056,
    "longitude": 17.63357778
  },
  {
    "id": "uppsala-castle",
    "name": "Uppsala slott",
    "neighborhood": "Slottsbacken",
    "icon": "shield-outline",
    "color": "#FFF0CC",
    "fact": "Uppe på höjden ligger ett stort rosa slott. Dess runda torn gör att huset nästan kan se ut som ett slott byggt av stora klossar.",
    "challenge": "Välj en del av slottet som ni skulle bygga med klossar. Visa med händerna om klossen behöver vara rund eller fyrkantig.",
    "en": {
      "name": "Uppsala Castle",
      "neighborhood": "Slottsbacken",
      "fact": "A big pink castle stands on the hill. Its round towers can make it look like a castle built from enormous building blocks.",
      "challenge": "Choose a part of the castle you would build with blocks. Show with your hands whether the block should be round or square."
    },
    "latitude": 59.85333333,
    "longitude": 17.63583333
  },
  {
    "id": "uppsala-garden",
    "name": "Botaniska trädgården",
    "neighborhood": "Vid slottet",
    "icon": "leaf-outline",
    "color": "#EDE4FA",
    "fact": "Här samlar man växter från många delar av världen. En trädgård kan vara som ett bibliotek, fast med blad och grenar i stället för böcker.",
    "challenge": "Leta från gångvägen efter två olika blad- eller grenformer. Berätta vilken som skulle passa i en sagoträdgård.",
    "en": {
      "name": "The Botanical Garden",
      "neighborhood": "By the castle",
      "fact": "Plants from many parts of the world are collected here. A garden can be like a library, with leaves and branches instead of books.",
      "challenge": "From the path, find two different leaf or branch shapes. Say which one would belong in a fairy-tale garden."
    },
    "latitude": 59.8525,
    "longitude": 17.62916667
  },
  {
    "id": "uppsala-library",
    "name": "Carolina Rediviva",
    "neighborhood": "Drottninggatan",
    "icon": "library-outline",
    "color": "#E0EDDD",
    "fact": "Det stora huset är ett bibliotek med många böcker och gamla berättelser. Tänk så många äventyr som kan gömma sig bakom en enda dörr!",
    "challenge": "Titta på huset utifrån och hitta på titeln till en bok om er dag. Låt båda få välja ett ord till titeln.",
    "en": {
      "name": "Carolina Rediviva Library",
      "neighborhood": "Drottninggatan",
      "fact": "This big building is a library with many books and old stories. Imagine how many adventures could hide behind a single door!",
      "challenge": "Look at the building from outside and invent a title for a book about your day. Let each of you choose a word for the title."
    },
    "latitude": 59.855,
    "longitude": 17.63111111
  },
  {
    "id": "uppsala-mounds",
    "name": "Kungshögarna i Gamla Uppsala",
    "neighborhood": "Gamla Uppsala",
    "icon": "leaf-outline",
    "color": "#FFE2DC",
    "fact": "De stora gräskullarna är mycket gamla gravhögar. De hjälper oss att minnas människor som levde här för länge sedan.",
    "challenge": "Stanna på den öppna gångvägen och jämför kullarnas former. Vilken ser rundast ut när ni pekar tillsammans?",
    "en": {
      "name": "The Royal Mounds at Gamla Uppsala",
      "neighborhood": "Gamla Uppsala",
      "fact": "These big grassy hills are very old burial mounds. They help us remember people who lived here long ago.",
      "challenge": "Stay on the open path and compare the shapes of the mounds. Which looks roundest when you point together?"
    },
    "latitude": 59.89444444,
    "longitude": 17.63888889
  },
  {
    "id": "lund-cathedral",
    "name": "Lunds domkyrka",
    "neighborhood": "Lundagård",
    "icon": "business-outline",
    "color": "#DDF3F6",
    "fact": "Domkyrkan är en gammal stenkyrka med två kraftiga torn. Stenarna har olika nyanser, nästan som bitar i ett jättestort grått pussel.",
    "challenge": "Titta på väggen utan att röra den och hitta två olika grå nyanser. Vem hittar den ljusaste stenen?",
    "en": {
      "name": "Lund Cathedral",
      "neighborhood": "Lundagård",
      "fact": "The cathedral is an old stone church with two sturdy towers. The stones have different shades, like pieces in a giant grey puzzle.",
      "challenge": "Look at the wall without touching it and find two different shades of grey. Who can spot the palest stone?"
    },
    "latitude": 55.7040644,
    "longitude": 13.1935936
  },
  {
    "id": "lund-park",
    "name": "Lundagård",
    "neighborhood": "Universitetskvarteren",
    "icon": "leaf-outline",
    "color": "#FFF0CC",
    "fact": "Mitt bland de gamla husen finns en park med stora träd. Här kan man vila mellan alla tankar, precis som när du tar en liten paus i leken.",
    "challenge": "Stå stilla tillsammans en kort stund och lyssna på träden. Kan ni härma hur vinden låter med en mjuk viskning?",
    "en": {
      "name": "Lundagård Park",
      "neighborhood": "University quarter",
      "fact": "A park with big trees sits among the old buildings. It is a place to rest between thoughts, just like taking a little break from playing.",
      "challenge": "Stand still together for a moment and listen to the trees. Can you copy the wind with a gentle whisper?"
    },
    "latitude": 55.7052675,
    "longitude": 13.1938747
  },
  {
    "id": "lund-university",
    "name": "Universitetshuset",
    "neighborhood": "Lundagård",
    "icon": "school-outline",
    "color": "#EDE4FA",
    "fact": "I det stora vita universitetshuset hör många års lärande hemma. Ett universitet är en plats där vuxna får fortsätta vara nyfikna och ställa frågor.",
    "challenge": "Leta efter en pelare eller ett stort fönster. Ställ sedan varsin nyfiken fråga som ni skulle vilja veta svaret på.",
    "en": {
      "name": "The University Main Building",
      "neighborhood": "Lundagård",
      "fact": "This big white university building has a long history of learning. A university is a place where grown-ups can keep being curious and asking questions.",
      "challenge": "Find a column or a big window. Then each ask a curious question you would love to know the answer to."
    },
    "latitude": 55.7058225,
    "longitude": 13.1933408
  },
  {
    "id": "lund-kulturen",
    "name": "Kulturen i Lund",
    "neighborhood": "Tegnérsplatsen",
    "icon": "home-outline",
    "color": "#E0EDDD",
    "fact": "Bakom museets entré finns gamla hus som berättar om livet förr. Det är nästan som en liten stad som sparats i en tidsmaskin.",
    "challenge": "Titta på museets entré från gatan. Berätta varsin sak ni tror att barn lekte med innan det fanns datorer.",
    "en": {
      "name": "Kulturen Museum",
      "neighborhood": "Tegnérsplatsen",
      "fact": "Behind the museum entrance are old houses that tell stories about life long ago. It is almost like a little town saved in a time machine.",
      "challenge": "Look at the museum entrance from the street. Each name something you think children played with before computers existed."
    },
    "latitude": 55.7048384,
    "longitude": 13.1973252
  },
  {
    "id": "lund-allhelgona",
    "name": "Allhelgonakyrkan",
    "neighborhood": "Allhelgonabacken",
    "icon": "business-outline",
    "color": "#FFE2DC",
    "fact": "Den röda tegelkyrkan har ett smalt torn som pekar uppåt. Alla tegelstenarna tillsammans bildar ett hus med många fina mönster.",
    "challenge": "Spana efter en spets på kyrkan och forma en likadan med händerna. Hur liten kan er handspets bli?",
    "en": {
      "name": "All Saints’ Church",
      "neighborhood": "Allhelgonabacken",
      "fact": "This red-brick church has a slender tower pointing upwards. All its bricks together form a building with lots of beautiful patterns.",
      "challenge": "Find a pointed shape on the church and make one with your hands. How tiny can your hand-made point become?"
    },
    "latitude": 55.70972222,
    "longitude": 13.19388889
  },
  {
    "id": "visby-norderport",
    "name": "Norderport",
    "neighborhood": "Norra ringmuren",
    "icon": "shield-outline",
    "color": "#DDF3F6",
    "fact": "Här finns en gammal port genom Visbys stadsmur. Muren ringlar runt den gamla staden som ett långt bälte av sten.",
    "challenge": "Betrakta porten från en trygg gångväg. Titta genom öppningen och nämn något ni kan se på andra sidan.",
    "en": {
      "name": "Norderport Gate",
      "neighborhood": "Northern city wall",
      "fact": "Here is an old gate through Visby’s city wall. The wall winds around the old town like a long belt made of stone.",
      "challenge": "Look at the gate from a safe footpath. Peek through the opening and name something you can see on the other side."
    },
    "latitude": 57.6446851,
    "longitude": 18.3010605
  },
  {
    "id": "visby-kruttornet",
    "name": "Kruttornet",
    "neighborhood": "Ringmuren · Strandgatan",
    "icon": "business-outline",
    "color": "#FFF0CC",
    "fact": "Det fyrkantiga Kruttornet är det äldsta tornet i Visbys ringmur. Det stod här redan innan resten av muren började byggas!",
    "challenge": "Jämför tornets form med ett runt torn ni kan föreställa er. Rita en fyrkant och en cirkel i luften tillsammans.",
    "en": {
      "name": "The Powder Tower",
      "neighborhood": "City wall · Strandgatan",
      "fact": "The square Powder Tower is the oldest tower in Visby’s city wall. It stood here before the rest of the wall was built!",
      "challenge": "Compare the tower’s shape with a round tower you can imagine. Draw a square and a circle in the air together."
    },
    "latitude": 57.6422754,
    "longitude": 18.291369
  },
  {
    "id": "visby-cathedral",
    "name": "Sankta Maria domkyrka",
    "neighborhood": "Kyrkberget",
    "icon": "home-outline",
    "color": "#EDE4FA",
    "fact": "Den gamla domkyrkan har ljusa väggar och torn som syns över Visbys tak. Den har funnits här medan många generationer barn har vuxit upp.",
    "challenge": "Hitta ett ljust och ett mörkt område på kyrkan från marken. Låt sedan din vuxen gissa vilka delar du menar.",
    "en": {
      "name": "St Mary’s Cathedral",
      "neighborhood": "Kyrkberget",
      "fact": "The old cathedral has pale walls and towers rising over Visby’s rooftops. It has stood here while many generations of children have grown up.",
      "challenge": "From the ground, find a pale part and a dark part of the church. Then let your grown-up guess which parts you mean."
    },
    "latitude": 57.6418658,
    "longitude": 18.2980627
  },
  {
    "id": "visby-almedalen",
    "name": "Almedalen",
    "neighborhood": "Gamla hamnen",
    "icon": "boat-outline",
    "color": "#E0EDDD",
    "fact": "Där det nu finns en grön park låg förr en hamn. Tänk att båtar kunde ligga där människor nu tar en paus bland gräs och träd!",
    "challenge": "Stå på gångvägen och välj en plats för en låtsasbåt. Berätta för varandra vad båten skulle heta.",
    "en": {
      "name": "Almedalen Park",
      "neighborhood": "Old harbour",
      "fact": "There used to be a harbour where this green park now stands. Imagine boats resting where people now pause among grass and trees!",
      "challenge": "Stand on the path and choose a spot for a pretend boat. Tell each other what the boat would be called."
    },
    "latitude": 57.64055556,
    "longitude": 18.29083333
  },
  {
    "id": "visby-garden",
    "name": "Botaniska trädgården",
    "neighborhood": "Vid ringmuren",
    "icon": "flower-outline",
    "color": "#FFE2DC",
    "fact": "Trädgården ligger skyddad innanför ringmuren. Här kan små växter och stora träd dela på ett grönt rum mitt i staden.",
    "challenge": "Leta från gångvägen efter något runt och något spetsigt bland blad eller grenar. Visa dina fynd utan att plocka något.",
    "en": {
      "name": "Visby Botanical Garden",
      "neighborhood": "By the city wall",
      "fact": "The garden is sheltered inside the city wall. Little plants and big trees share a green room right in the town.",
      "challenge": "From the path, find something rounded and something pointed among leaves or branches. Show your discoveries without picking anything."
    },
    "latitude": 57.644012,
    "longitude": 18.2942382
  },
  {
    "id": "kiruna-kristallen",
    "name": "Stadshuset Kristallen",
    "neighborhood": "Nya centrum",
    "icon": "business-outline",
    "color": "#DDF3F6",
    "fact": "Stadshuset heter Kristallen, som en glittrande sten. Här möts stadens beslut och konst i ett modernt hus mitt i det nya centrumet.",
    "challenge": "Titta på husets utsida och hitta en ljus och en mörk yta. Vilken del skulle ni välja till en låtsaskristall?",
    "en": {
      "name": "Kristallen City Hall",
      "neighborhood": "New city centre",
      "fact": "City Hall is called Kristallen, like a sparkling crystal. The city’s decisions and art meet in a modern building in the new town centre.",
      "challenge": "Look at the outside and find a light surface and a dark one. Which part would you choose for a pretend crystal?"
    },
    "latitude": 67.849002,
    "longitude": 20.3027702
  },
  {
    "id": "kiruna-clock",
    "name": "Klocktornet",
    "neighborhood": "Nya centrum · Stadshustorget",
    "icon": "time-outline",
    "color": "#FFF0CC",
    "fact": "Klocktornet stod förr vid det gamla stadshuset. Det flyttades hit och fick fortsätta berätta om tiden bredvid Kristallen.",
    "challenge": "Spana efter en klocka på tornet. Turas om att göra ett litet klockljud: hur låter er egen vänliga klocka?",
    "en": {
      "name": "The Clock Tower",
      "neighborhood": "New city centre · Stadshustorget",
      "fact": "The clock tower once stood beside the old City Hall. It was moved here and could keep telling the time beside Kristallen.",
      "challenge": "Look for a bell on the tower. Take turns making a little bell sound: what does your own friendly bell sound like?"
    },
    "latitude": 67.849152,
    "longitude": 20.3023202
  },
  {
    "id": "kiruna-church",
    "name": "Kiruna kyrka",
    "neighborhood": "Nya kyrkplatsen",
    "icon": "home-outline",
    "color": "#EDE4FA",
    "fact": "Den stora röda träkyrkan har åkt på en alldeles riktig flytt! År 2025 flyttades hela huset till en ny plats utan att plockas isär.",
    "challenge": "Titta från en öppen gångväg utanför avspärrningar. Visa med händerna hur försiktigt ni skulle bära ett litet låtsashus.",
    "en": {
      "name": "Kiruna Church",
      "neighborhood": "New church site",
      "fact": "This big red wooden church has been on a real moving adventure! In 2025 the whole building was moved to a new place without being taken apart.",
      "challenge": "Look from an open footpath outside any barriers. Show with your hands how carefully you would carry a tiny pretend house."
    },
    "latitude": 67.85013889,
    "longitude": 20.29027778
  },
  {
    "id": "kiruna-luossavaara",
    "name": "Luossavaara",
    "neighborhood": "Luossavaara · Luossabacken",
    "icon": "leaf-outline",
    "color": "#E0EDDD",
    "fact": "Berget Luossavaara ligger nära staden. På vintern kan man åka skidor i backen, och bergets form går att spana på året runt.",
    "challenge": "Stå på en öppen gångväg vid backens fot med din vuxen. Följ bergets kontur med ett finger i luften och ge berget ett sagonamn.",
    "en": {
      "name": "Luossavaara Hill",
      "neighborhood": "Luossavaara · Luossabacken",
      "fact": "Luossavaara is a hill close to the town. People ski on its slope in winter, and you can look for its shape all year round.",
      "challenge": "Stand on an open path at the foot of the slope with your grown-up. Trace the hill’s outline in the air and invent a storybook name for it."
    },
    "latitude": 67.8727339,
    "longitude": 20.2100247
  },
  {
    "id": "kiruna-house",
    "name": "Hjalmar Lundbohmsgården",
    "neighborhood": "Luossavaara · Lotten Erikssons gata",
    "icon": "home-outline",
    "color": "#FFE2DC",
    "fact": "Det gamla trähuset berättar om Kirunas första tid. Även det här huset har fått flytta, nästan som när man försiktigt flyttar ett stort dockhus.",
    "challenge": "Titta på huset från den öppna gångvägen. Välj tillsammans en sak som ni skulle packa först om ert låtsashus skulle flytta.",
    "en": {
      "name": "Hjalmar Lundbohm’s House",
      "neighborhood": "Luossavaara · Lotten Erikssons gata",
      "fact": "This old wooden house tells stories about Kiruna’s early days. This house has moved too, almost like carefully moving a giant doll’s house.",
      "challenge": "Look at the house from the open footpath. Together choose one thing you would pack first if your pretend house had to move."
    },
    "latitude": 67.8693838,
    "longitude": 20.20655
  },
  {
    "id": "ostersund-cityhall",
    "name": "Östersunds rådhus",
    "neighborhood": "Rådhusgatan",
    "icon": "business-outline",
    "color": "#DDF3F6",
    "fact": "Rådhuset har ett högt torn och ser nästan ut som en borg. Här arbetar människor med att planera och ta hand om staden.",
    "challenge": "Välj ett fönster på rådhuset och hitta på vem som sitter där i er saga. Vad skulle den personen hjälpa staden med?",
    "en": {
      "name": "Östersund City Hall",
      "neighborhood": "Rådhusgatan",
      "fact": "City Hall has a tall tower and looks almost like a castle. People here work on planning and looking after the city.",
      "challenge": "Choose a window and imagine who sits there in your story. What would that person help the city with?"
    },
    "latitude": 63.1775936,
    "longitude": 14.6414928
  },
  {
    "id": "ostersund-park",
    "name": "Badhusparken",
    "neighborhood": "Vid Storsjön",
    "icon": "water-outline",
    "color": "#FFF0CC",
    "fact": "Från parken kan ni titta ut över Storsjön. I berättelser sägs ett sjöodjur bo här, men i er saga får det gärna vara riktigt snällt!",
    "challenge": "Stå på land och hitta på ett vänligt sjöodjur tillsammans. Har det prickar, stora öron eller kanske en rolig mössa?",
    "en": {
      "name": "Badhusparken Park",
      "neighborhood": "By Lake Storsjön",
      "fact": "From this park you can look out across Lake Storsjön. Stories tell of a lake monster here, but in your story it can be wonderfully friendly!",
      "challenge": "Stay on dry land and invent a friendly lake monster together. Does it have spots, big ears or perhaps a funny hat?"
    },
    "latitude": 63.1802777,
    "longitude": 14.6303775
  },
  {
    "id": "ostersund-jamtli",
    "name": "Jamtli",
    "neighborhood": "Museiplan",
    "icon": "home-outline",
    "color": "#EDE4FA",
    "fact": "På Jamtli finns gamla hus och berättelser om hur människor levde förr. Ett museum kan vara som en dörr till en annan tid.",
    "challenge": "Titta på entréskylten från den öppna vägen utanför. Hitta bokstaven J och forma den tillsammans med ett finger i luften.",
    "en": {
      "name": "Jamtli Museum",
      "neighborhood": "Museiplan",
      "fact": "Jamtli has old buildings and stories about how people lived long ago. A museum can be like a doorway into another time.",
      "challenge": "Look at the entrance sign from the open path outside. Find the letter J and draw it together with a finger in the air."
    },
    "latitude": 63.18638889,
    "longitude": 14.63583333
  },
  {
    "id": "ostersund-runestone",
    "name": "Frösöstenen",
    "neighborhood": "Frösön · Vid bron",
    "icon": "document-text-outline",
    "color": "#E0EDDD",
    "fact": "På den gamla stenen finns runor, som är en sorts gamla bokstäver. Texten berättar bland annat om en bro som byggdes för länge sedan.",
    "challenge": "Titta på tecknen utan att röra stenen. Välj en runa och rita dess form i luften för din vuxen.",
    "en": {
      "name": "The Frösö Runestone",
      "neighborhood": "Frösön · By the bridge",
      "fact": "This old stone has runes, a kind of ancient lettering. The writing tells, among other things, of a bridge built long ago.",
      "challenge": "Look at the signs without touching the stone. Choose a rune and draw its shape in the air for your grown-up."
    },
    "latitude": 63.1833974,
    "longitude": 14.6186559
  },
  {
    "id": "ostersund-church",
    "name": "Frösö kyrka",
    "neighborhood": "Frösön",
    "icon": "leaf-outline",
    "color": "#FFE2DC",
    "fact": "Den gamla kyrkan ligger högt på ön med utsikt mot Storsjön. Här kan hus, träd och vatten se små ut på håll, nästan som en modellvärld.",
    "challenge": "Stanna på den öppna gångvägen och titta på utsikten tillsammans. Hitta tre färger som ni vill ha med i en teckning av dagen.",
    "en": {
      "name": "Frösö Church",
      "neighborhood": "Frösön",
      "fact": "The old church stands high on the island with views towards Lake Storsjön. Buildings, trees and water can look tiny in the distance, almost like a model world.",
      "challenge": "Stay on the open footpath and enjoy the view together. Find three colours you would put in a drawing of your day."
    },
    "latitude": 63.17911667,
    "longitude": 14.52016667
  }
] as const;

export const swedenEnglishLandmarks = Object.fromEntries(
  swedenLandmarks.map(place => [place.id, place.en]),
) as { [Place in typeof swedenLandmarks[number] as Place['id']]: Place['en'] };
