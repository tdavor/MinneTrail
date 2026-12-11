export const familyRewards = [
  {
    "id": "choice",
    "milestone": 300,
    "title": {
      "sv": "Idag väljer jag",
      "en": "Today I Choose"
    },
    "text": {
      "sv": "Jag får välja nästa lilla familjeutflykt. Vi planerar en plats och en aktivitet som passar oss tillsammans.",
      "en": "I get to choose our next little family outing. Together we plan a place and activity that suit us."
    }
  },
  {
    "id": "together",
    "milestone": 600,
    "title": {
      "sv": "Tid bara för oss",
      "en": "Time Just for Us"
    },
    "text": {
      "sv": "En timme med min vuxen och en aktivitet jag väljer, med mobilerna undanlagda. Vi bestämmer tillsammans vad vi ska göra.",
      "en": "An hour with my grown-up doing an activity I choose, with phones put away. We decide together what to do."
    }
  },
  {
    "id": "premiere",
    "milestone": 1000,
    "title": {
      "sv": "Vår familjepremiär",
      "en": "Our Family Premiere"
    },
    "text": {
      "sv": "Vi ordnar en liten premiär för vår bilderbok, föreställning eller nyhetsrapport. Familjen blir vår publik och jag får presentera det vi skapat.",
      "en": "We arrange a little premiere for our storybook, show or news report. The family becomes our audience and I introduce what we made."
    }
  },
  {
    "id": "frame",
    "milestone": 1000,
    "title": {
      "sv": "Ett minne i ram",
      "en": "A Memory in a Frame"
    },
    "text": {
      "sv": "Vi väljer ett favoritfoto och gör en dekorerad ram av material vi redan har. Sedan väljer vi en plats där minnet får synas.",
      "en": "We choose a favourite photo and make a decorated frame from materials we already have. Then we choose a place to display the memory."
    }
  },
  {
    "id": "surprise",
    "milestone": 1500,
    "title": {
      "sv": "Vår hemliga utflykt",
      "en": "Our Secret Family Outing"
    },
    "text": {
      "sv": "Min vuxen ordnar en liten överraskningsutflykt med ledtrådar. Vi väljer en dag och gör ett nytt minne tillsammans.",
      "en": "My grown-up arranges a little surprise outing with clues. We choose a day and make a new memory together."
    }
  }
] as const;
export type FamilyRewardId = typeof familyRewards[number]['id'];

export const milestones = [300, 600, 1000, 1500] as const;
export type Milestone = typeof milestones[number];
export type Accessory = 'binoculars' | 'backpack' | 'hat';
export type RewardText = 'fika' | 'ticket' | FamilyRewardId;

export type Rewards = {
  unlocked: Milestone[];
  accessories: Accessory[];
  captain: boolean;
  texts: Partial<Record<RewardText, string>>;
  favorite?: string;
};

export const initialRewards: Rewards = { unlocked: [], accessories: [], captain: false, texts: {} };
export const reachedMilestones = (xp: number) => milestones.filter(mark => xp >= mark);
export function currentRun<T>(memories: readonly T[], previousRunCount = 0) {
  return memories.slice(0, Math.max(0, memories.length - previousRunCount));
}
export const totalXP = (memories: readonly { xp: number }[]) => memories.reduce((total, memory) => total + memory.xp, 0);
export function missionXP(memories: readonly { missionId: number }[], missionId: number, base: number) {
  return memories.some(memory => memory.missionId === missionId) ? base / 2 : base;
}

export const rewardsCopy = {
  en: {
    chest: 'Treasure Chest', next: 'Next reward', all: 'All treasure levels unlocked!',
    familyIntro: 'Shared experiences are treasures too. Your grown-up can adapt each coupon by holding its edit button for three seconds.',
    locked: 'Locked', unlocked: 'Unlocked!', equip: 'Wear', equipped: 'Wearing',
    titles: ['First Explorer Step', 'Fika Reward', 'Secret Map & Gear', 'Grand Captain Finale'],
    summaries: ['Binoculars, the Adventure Slideshow and Today I Choose', 'Explorer Backpack, a Fika Treat Coupon and Time Just for Us', 'Legendary Quests, Explorer Gear, Our Family Premiere and A Memory in a Frame', 'Golden Captain Seal, Captain’s Hat, diploma, Golden Ticket and Our Secret Family Outing'],
    accessories: { binoculars: 'Binoculars', backpack: 'Explorer Backpack', hat: 'Captain’s Hat' },
    captain: 'Golden Captain Seal', slideshow: 'Play Adventure Slideshow', pause: 'Pause', play: 'Play', previous: 'Previous photo', nextPhoto: 'Next photo',
    edit: 'Hold for 3 seconds to edit', save: 'Save', fika: 'Fika Treat Coupon', ticket: 'Grand Golden Adventure Ticket',
    fikaDefault: 'Time for a cozy Fika! Kanelbulle, hot chocolate, or ice cream after our walk.',
    ticketDefault: 'Grand Choice: Ferry trip to Styrsö, Universeum visit, or Slottsskogen picnic!',
    gear: 'Real Explorer Gear', gearText: 'Choose a small explorer gift together, like a magnifying glass, flashlight, or kids’ compass.',
    diploma: 'MinneTrail Captain', print: 'Share or print diploma', favorite: 'Use this photo on my diploma',
    chosen: 'Diploma photo selected', count: 'Missions completed', celebrate: 'New treasure!',
    dismiss: 'Keep exploring', sharingError: 'Could not share the diploma.',
  },
  sv: {
    chest: 'Skattkista', next: 'Nästa belöning', all: 'Alla skattnivåer är upplåsta!',
    familyIntro: 'Gemensamma upplevelser är också skatter. Din vuxen kan anpassa varje kupong genom att hålla inne ändringsknappen i tre sekunder.',
    locked: 'Låst', unlocked: 'Upplåst!', equip: 'Ta på', equipped: 'På',
    titles: ['Första upptäckarsteget', 'Fikabelöning', 'Hemlig karta och utrustning', 'Stora kaptensfinalen'],
    summaries: ['Kikare, Äventyrsfilm och Idag väljer jag', 'Upptäckarryggsäck, fikakupong och Tid bara för oss', 'Legendariska uppdrag, upptäckarutrustning, Vår familjepremiär och Ett minne i ram', 'Gyllene kaptenssäl, kaptensmössa, diplom, guldbiljett och Vår hemliga utflykt'],
    accessories: { binoculars: 'Kikare', backpack: 'Upptäckarryggsäck', hat: 'Kaptensmössa' },
    captain: 'Gyllene kaptenssäl', slideshow: 'Spela Äventyrsfilm', pause: 'Pausa', play: 'Spela', previous: 'Föregående foto', nextPhoto: 'Nästa foto',
    edit: 'Håll i 3 sekunder för att ändra', save: 'Spara', fika: 'Fikakupong', ticket: 'Stora gyllene äventyrsbiljetten',
    fikaDefault: 'Dags för en mysig fika! Kanelbulle, varm choklad eller glass efter promenaden.',
    ticketDefault: 'Stora valet: Färjetur till Styrsö, besök på Universeum eller picknick i Slottsskogen!',
    gear: 'Riktig upptäckarutrustning', gearText: 'Välj en liten upptäckarpresent tillsammans, till exempel ett förstoringsglas, en ficklampa eller en barnkompass.',
    diploma: 'MinneTrail-kapten', print: 'Dela eller skriv ut diplom', favorite: 'Använd fotot på mitt diplom',
    chosen: 'Diplomfoto valt', count: 'Avklarade uppdrag', celebrate: 'Ny skatt!',
    dismiss: 'Fortsätt upptäcka', sharingError: 'Det gick inte att dela diplomet.',
  },
};

export function rewardCoupon(kind: RewardText, language: 'sv' | 'en') {
  const r = rewardsCopy[language];
  if (kind === 'fika') return { label: r.fika, text: r.fikaDefault };
  if (kind === 'ticket') return { label: r.ticket, text: r.ticketDefault };
  const reward = familyRewards.find(item => item.id === kind);
  if (!reward) throw new Error('Unknown reward coupon');
  return { label: reward.title[language], text: reward.text[language] };
}
