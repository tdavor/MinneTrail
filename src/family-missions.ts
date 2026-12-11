import type { Mission } from './missions';

// Stable IDs follow the original 25 missions. Photos use the existing album flow.
export const familyMissions: readonly Mission[] = [
  {
    "id": 26,
    "category": "family",
    "xp": 90,
    "title": {
      "sv": "Museet om vår dag",
      "en": "The Museum of Our Day"
    },
    "description": {
      "sv": "Samla fem små fynd ute och skapa en utställning hemma. Din vuxen blir museets första besökare!",
      "en": "Collect five little finds outdoors and create an exhibition at home. Your grown-up becomes the museum’s first visitor!"
    },
    "duration": {
      "sv": "30–60 min",
      "en": "30–60 min"
    },
    "supplies": {
      "sv": "En liten påse, papper och pennor.",
      "en": "A small bag, paper and pencils."
    },
    "steps": {
      "sv": [
        "Välj en park eller stig tillsammans. Hitta fem saker som redan ligger lösa på marken och som ni får ta med er.",
        "Lägg fynden på ett bord hemma. Barnet hittar på namn och den vuxne skriver små skyltar.",
        "Barnet visar museet och berättar varför varje sak fick följa med. Den vuxne ställer nyfikna frågor.",
        "Fotografera utställningen. Lägg gärna till barnets favoritberättelse i minnesalbumet."
      ],
      "en": [
        "Choose a park or path together. Find five things already loose on the ground that you are allowed to take home.",
        "Arrange your finds on a table at home. The child invents names and the grown-up writes little labels.",
        "The child gives a museum tour and explains each find. The grown-up asks curious questions.",
        "Photograph the exhibition. You can add the child’s favourite story in the memory album."
      ]
    }
  },
  {
    "id": 27,
    "category": "family",
    "xp": 120,
    "title": {
      "sv": "Barnet leder utflykten",
      "en": "The Child Leads the Expedition"
    },
    "description": {
      "sv": "Den vuxne föreslår två trygga utflyktsmål. Barnet väljer och hjälper till att planera en riktig liten expedition.",
      "en": "The grown-up suggests two suitable places to visit. The child chooses and helps plan a real little expedition."
    },
    "duration": {
      "sv": "45–90 min",
      "en": "45–90 min"
    },
    "supplies": {
      "sv": "Ryggsäck, vatten och något att sitta på.",
      "en": "A backpack, water and something to sit on."
    },
    "steps": {
      "sv": [
        "Den vuxne väljer två möjliga utflyktsmål. Barnet bestämmer vilket ni ska besöka och ger expeditionen ett namn.",
        "Packa ryggsäcken tillsammans. Barnet väljer en sak att ta med och den vuxne ser till att allt viktigt finns med.",
        "Gå eller åk tillsammans. Låt barnet välja en pausplats och peka ut något som gruppen ska undersöka.",
        "Ta ett foto av expeditionsledaren eller platsen ni valde. Berätta för varandra vad ledaren gjorde extra bra."
      ],
      "en": [
        "The grown-up chooses two possible destinations. The child picks one and names the expedition.",
        "Pack together. The child chooses one thing to bring and the grown-up checks the essentials.",
        "Travel together. Let the child choose a pause spot and point out something for the team to investigate.",
        "Take a photo of the expedition leader or your chosen place. Tell each other what the leader did especially well."
      ]
    }
  },
  {
    "id": 28,
    "category": "family",
    "xp": 120,
    "title": {
      "sv": "Vår bilderbok i naturen",
      "en": "Our Outdoor Storybook"
    },
    "description": {
      "sv": "Hitta på en hjälte och upptäck fem platser för en berättelse. Era bilder blir början på en alldeles egen bilderbok.",
      "en": "Invent a hero and discover five places for a story. Your pictures become the beginning of a storybook of your own."
    },
    "duration": {
      "sv": "45–90 min",
      "en": "45–90 min"
    },
    "supplies": {
      "sv": "Fantasi och gärna en liten leksak som berättelsens hjälte.",
      "en": "Imagination and, if you like, a small toy to be your hero."
    },
    "steps": {
      "sv": [
        "Hitta på vem berättelsen handlar om. Vad vill hjälten hitta eller hjälpa till med?",
        "Gå ut tillsammans och välj fem små scener, till exempel ett stort träd, en sten och en bänk. Berätta vad hjälten gör där.",
        "Låt barnet berätta slutet. Hemma skriver den vuxne barnets ord eller ritar berättelsen tillsammans med barnet.",
        "Fotografera en favoritscen och spara den med berättelsen i albumet. Ni kan lägga till fler fotominnen till samma uppdrag senare."
      ],
      "en": [
        "Invent the hero of your story. What does the hero want to find or help with?",
        "Go outside together and choose five little scenes, such as a big tree, a stone and a bench. Tell what the hero does there.",
        "Let the child tell the ending. At home the grown-up writes the child’s words, or you draw the story together.",
        "Photograph a favourite scene and save it with the story in the album. You can add more photo memories to this mission later."
      ]
    }
  },
  {
    "id": 29,
    "category": "family",
    "xp": 90,
    "title": {
      "sv": "Våra familjenyheter",
      "en": "Our Family News Report"
    },
    "description": {
      "sv": "Bli reporter och fotograf för en stund. Undersök en park eller ett torg och presentera tre upptäckter för varandra.",
      "en": "Become a reporter and photographer for a while. Investigate a park or square and present three discoveries to each other."
    },
    "duration": {
      "sv": "30–60 min",
      "en": "30–60 min"
    },
    "supplies": {
      "sv": "En låtsasmikrofon, till exempel en pinne.",
      "en": "A pretend microphone, such as a stick."
    },
    "steps": {
      "sv": [
        "Välj en park eller ett torg. Barnet är först reporter och den vuxne är fotograf.",
        "Hitta tre saker att berätta om: ett mönster, ett ljud eller något som väcker en fråga. Den vuxne hjälper till att undersöka.",
        "Presentera en kort nyhet för varandra. Byt roller så att båda får rapportera om sin favoritupptäckt.",
        "Ta en bild till nyhetens förstasida och hitta på en rubrik tillsammans. Ett foto räcker; ni behöver inte spela in video."
      ],
      "en": [
        "Choose a park or square. The child is the reporter first and the grown-up is the photographer.",
        "Find three things to report: a pattern, a sound or something that raises a question. The grown-up helps investigate.",
        "Present a short news story to each other. Swap roles so both can report a favourite discovery.",
        "Take a picture for the front page and invent a headline together. A photo is enough; there is no need to record video."
      ]
    }
  },
  {
    "id": 30,
    "category": "family",
    "xp": 90,
    "title": {
      "sv": "En hälsning till någon vi tycker om",
      "en": "Post for Someone We Love"
    },
    "description": {
      "sv": "Skapa ett eget vykort inspirerat av något ni upptäcker ute. Skriv en hälsning och gör en gemensam tur till brevlådan.",
      "en": "Make your own postcard inspired by an outdoor discovery. Write a message and take a trip to the postbox together."
    },
    "duration": {
      "sv": "30–60 min",
      "en": "30–60 min"
    },
    "supplies": {
      "sv": "Papper, pennor, ett kuvert och ett frimärke om ni skickar med posten.",
      "en": "Paper, pencils, an envelope and a stamp if you post it."
    },
    "steps": {
      "sv": [
        "Gå ut och välj något att rita av eller berätta om. Barnet bestämmer vem som ska få hälsningen.",
        "Barnet ritar vykortet. Den vuxne hjälper till att skriva barnets meddelande och adressen.",
        "Fotografera bildsidan före kuvertering. Gå tillsammans till brevlådan, eller lämna kortet personligen om mottagaren bor nära.",
        "Spara fotot i albumet och berätta varför ni valde just den personen."
      ],
      "en": [
        "Go outside and choose something to draw or describe. The child decides who will receive the greeting.",
        "The child draws the postcard. The grown-up helps write the child’s message and the address.",
        "Photograph the picture side before putting it in the envelope. Go to the postbox together, or deliver it in person if the recipient lives nearby.",
        "Save the picture in your album and tell each other why you chose that person."
      ]
    }
  },
  {
    "id": 31,
    "category": "family",
    "xp": 90,
    "title": {
      "sv": "En stad i miniatyr",
      "en": "A City for Tiny Residents"
    },
    "description": {
      "sv": "Bygg en tillfällig liten stad av lösa naturmaterial. Bestäm tillsammans vilka som bor där och hur deras dag ser ut.",
      "en": "Build a temporary little city from loose natural materials. Decide together who lives there and what their day is like."
    },
    "duration": {
      "sv": "30–60 min",
      "en": "30–60 min"
    },
    "supplies": {
      "sv": "Lösa pinnar, stenar och fallna löv.",
      "en": "Loose sticks, stones and fallen leaves."
    },
    "steps": {
      "sv": [
        "Välj en plats bredvid en öppen stig där ni inte är i vägen. Samla några lösa pinnar, stenar och fallna löv.",
        "Bygg hus, en skola och en park. Barnet och den vuxne får varsin del av staden att skapa.",
        "Hitta på en invånare. Besök varandras delar av staden och berätta vad invånaren gör under dagen.",
        "Ta ett foto från invånarens låga perspektiv. Lägg tillbaka materialen när ni är klara och lämna platsen som ni fann den."
      ],
      "en": [
        "Choose a spot beside an open path where you will not block anyone. Gather a few loose sticks, stones and fallen leaves.",
        "Build homes, a school and a park. The child and grown-up each create part of the city.",
        "Invent a resident. Visit each other’s parts of the city and tell what the resident does during the day.",
        "Take a photo from the resident’s low viewpoint. Return the materials afterwards and leave the place as you found it."
      ]
    }
  },
  {
    "id": 32,
    "category": "family",
    "xp": 120,
    "title": {
      "sv": "Från torget till vårt bord",
      "en": "From Market to Our Table"
    },
    "description": {
      "sv": "Välj en ingrediens tillsammans och följ den från inköp till en enkel maträtt. Barnet får en egen viktig uppgift i köket.",
      "en": "Choose an ingredient together and follow it from shopping to a simple dish. The child has an important job of their own in the kitchen."
    },
    "duration": {
      "sv": "45–90 min",
      "en": "45–90 min"
    },
    "supplies": {
      "sv": "En ingrediens, ett enkelt recept och vanliga köksredskap.",
      "en": "An ingredient, a simple recipe and ordinary kitchen tools."
    },
    "steps": {
      "sv": [
        "Besök en marknad eller butik tillsammans. Barnet väljer en ingrediens ni känner igen; ni kan också använda något ni redan har hemma.",
        "Bestäm vad ni kan göra av ingrediensen. Den vuxne visar vilka moment barnet kan hjälpa till med.",
        "Laga något enkelt tillsammans. Barnet kan till exempel skölja, blanda, riva sallad eller dekorera medan den vuxne sköter heta och vassa redskap.",
        "Fotografera ingrediensen eller den färdiga maten. Ge rätten ett eget namn och berätta vad var och en bidrog med."
      ],
      "en": [
        "Visit a market or shop together. The child chooses an ingredient you recognise; you can also use something you already have at home.",
        "Decide what to make. The grown-up shows which parts the child can help with.",
        "Make something simple together. The child can rinse, mix, tear salad leaves or decorate while the grown-up handles hot and sharp tools.",
        "Photograph the ingredient or finished food. Give the dish a name of its own and describe what each of you contributed."
      ]
    }
  },
  {
    "id": 33,
    "category": "family",
    "xp": 90,
    "title": {
      "sv": "Teater under bar himmel",
      "en": "Theatre Under the Sky"
    },
    "description": {
      "sv": "Gör figurer och hitta en liten utomhusscen. Hitta på och spela en kort föreställning tillsammans.",
      "en": "Make characters and find a little outdoor stage. Invent and perform a short show together."
    },
    "duration": {
      "sv": "30–60 min",
      "en": "30–60 min"
    },
    "supplies": {
      "sv": "Lösa naturmaterial eller enkla figurer hemifrån.",
      "en": "Loose natural materials or simple characters from home."
    },
    "steps": {
      "sv": [
        "Välj två figurer, till exempel en kotte och ett löv eller två små leksaker. Bestäm vad de heter.",
        "Hitta en scen ute, kanske en bänk eller en plan sten. Den vuxne hjälper barnet att hitta på början, ett problem och ett slut.",
        "Spela varsin roll och gör föreställningen för varandra eller familjen. Byt gärna röst och låt figurerna hjälpa varandra.",
        "Fotografera scenen och figurerna som en teateraffisch. Skriv föreställningens namn i albumets berättelsefält."
      ],
      "en": [
        "Choose two characters, such as a pinecone and a leaf or two little toys. Decide their names.",
        "Find an outdoor stage, perhaps a bench or a flat stone. The grown-up helps the child invent a beginning, a problem and an ending.",
        "Play one role each and perform for each other or the family. Try different voices and let the characters help each other.",
        "Photograph the stage and characters as a theatre poster. Add the show’s name in the album’s story field."
      ]
    }
  },
  {
    "id": 34,
    "category": "family",
    "xp": 60,
    "title": {
      "sv": "När min vuxen var sex år",
      "en": "When My Grown-up Was Six"
    },
    "description": {
      "sv": "Din vuxen visar en lek eller ett litet skapandeprojekt från sin barndom. Sedan hittar barnet på en ny version.",
      "en": "Your grown-up shares a game or little making project from childhood. Then the child invents a new version."
    },
    "duration": {
      "sv": "20–40 min",
      "en": "20–40 min"
    },
    "supplies": {
      "sv": "Det som behövs till den valda leken eller pysslet.",
      "en": "Whatever you need for your chosen game or craft."
    },
    "steps": {
      "sv": [
        "Den vuxne berättar om något roligt från sin barndom och visar hur det gick till.",
        "Prova tillsammans ute eller förbered något hemma att ta med ut, som en pappersbåt att testa i en skål med vatten.",
        "Barnet ändrar en regel eller lägger till en ny idé. Prova båda versionerna och berätta vad ni tyckte om dem.",
        "Ta ett foto av er gemensamma version. Spara gärna både det gamla och det nya namnet i berättelsen."
      ],
      "en": [
        "The grown-up tells a happy childhood memory and shows how the activity worked.",
        "Try it together outside, or prepare something at home to take out, such as a paper boat to test in a bowl of water.",
        "The child changes a rule or adds a new idea. Try both versions and tell each other what you liked.",
        "Take a photo of your shared version. You can save both its old and new names in the story."
      ]
    }
  },
  {
    "id": 35,
    "category": "family",
    "xp": 120,
    "title": {
      "sv": "Vår tidskapsel",
      "en": "Our Time Capsule"
    },
    "description": {
      "sv": "Gör en liten utflykt och samla dagens bästa minnen i en låda hemma. Bestäm när ni ska öppna den tillsammans igen.",
      "en": "Take a little outing and collect your favourite memories of the day in a box at home. Decide when to open it together again."
    },
    "duration": {
      "sv": "45–90 min",
      "en": "45–90 min"
    },
    "supplies": {
      "sv": "En återanvänd låda, papper och pennor.",
      "en": "A reused box, paper and pencils."
    },
    "steps": {
      "sv": [
        "Planera en liten utflykt och välj något ni vill minnas från den. Turas om att bestämma en del av dagen.",
        "Hemma ritar barnet sin favoritstund. Den vuxne skriver ett kort meddelande till era framtida jag med barnets egna ord.",
        "Lägg teckningen och meddelandet i lådan. Skriv ett datum på den när ni vill öppna den igen och förvara lådan hemma.",
        "Fotografera kapseln eller utflyktens bästa stund till albumet. Berätta vad ni tror att ni kommer att minnas när lådan öppnas."
      ],
      "en": [
        "Plan a little outing and choose something you want to remember. Take turns deciding part of the day.",
        "At home the child draws a favourite moment. The grown-up writes a short message to your future selves using the child’s own words.",
        "Put the drawing and message in the box. Write a date for opening it again and keep the box at home.",
        "Photograph the capsule or a favourite moment from your outing for the album. Tell each other what you think you will remember when you open it."
      ]
    }
  }
];
