import { familyMissions } from './family-missions';

export type Language = 'sv' | 'en';
export type Category = 'forest' | 'sea' | 'city' | 'legendary' | 'family';
export type LocalText = Record<Language, string>;

export type MissionPoints = 30 | 60 | 90 | 120;

export type Mission = {
  id: number;
  category: Category;
  xp: MissionPoints;
  title: LocalText;
  description: LocalText;
  duration?: LocalText;
  supplies?: LocalText;
  steps?: Record<Language, readonly string[]>;
};

const rows: [Category, MissionPoints, string, string, string, string][] = [
  ['forest', 30, 'The Giant Leaf', 'Jättelövet', 'Find a fallen leaf that is bigger than your own hand.', 'Hitta ett löv på marken som är större än din egen hand.'],
  ['forest', 90, 'Bug Hotel', 'Insektshotellet', 'Build a tiny house out of sticks, moss, and bark for a forest bug.', 'Bygg ett litet hus av pinnar, mossa och bark åt en insekt i skogen.'],
  ['forest', 30, 'Tree Hugger', 'Trädkramaren', 'Find the thickest tree in the park and give it a big hug.', 'Hitta parkens tjockaste träd och ge det en stor kram.'],
  ['forest', 60, 'Animal Spotter', 'Djurspanaren', 'Spot an animal in a park or in nature, such as a bird, duck, or squirrel, and mimic its sound.', 'Spana efter ett djur i en park eller i naturen, till exempel en fågel, anka eller ekorre, och härma hur det låter.'],
  ['forest', 60, 'Pinecone Bowling', 'Kottbowling', 'Collect 5 pinecones and try to knock over a standing stick from 3 steps away.', 'Samla 5 kottar och försök välta en stående pinne från 3 stegs avstånd.'],
  ['forest', 30, 'Soft & Hard', 'Mjukt och hårt', 'Touch something very soft (like green moss) and something very hard (like a granite rock).', 'Känn på något riktigt mjukt (som grön mossa) och något riktigt hårt (som en granitsten).'],
  ['forest', 60, 'Forest Balance Beam', 'Skogens balansbom', 'Walk across a fallen tree log from one end to the other while holding hands.', 'Gå från ena änden till den andra på en fallen trädstam medan ni håller varandra i handen.'],
  ['sea', 60, 'Stone Tower', 'Stentornet', 'Stack 4 flat stones on top of each other near the water without them falling.', 'Stapla 4 platta stenar vid vattnet utan att tornet rasar.'],
  ['sea', 30, 'Blue & Yellow Boat', 'Blå och gul båt', 'Spot a boat or a ferry on the water and wave to the captain.', 'Spana efter en båt eller färja och vinka till kaptenen.'],
  ['sea', 60, 'Shell & Crab Hunt', 'Snäck- och krabbjakt', 'Find an empty seashell or peek into shallow water to spot a tiny crab.', 'Hitta ett tomt snäckskal eller kika ner i grunt vatten efter en liten krabba.'],
  ['sea', 30, 'Roundest Pebble', 'Rundaste stenen', 'Search the shore to find the smoothest, roundest stone.', 'Leta längs stranden efter den slätaste och rundaste stenen.'],
  ['sea', 30, 'Water Splash', 'Vattenplask', 'Throw a stone into the sea or a lake and watch the ripples grow.', 'Kasta en sten i havet eller en sjö och se ringarna på vattnet växa.'],
  ['sea', 30, 'Wind Listener', 'Lyssna på vinden', 'Close your eyes near the water for 10 seconds and listen to the wind and seagulls.', 'Blunda nära vattnet i 10 sekunder och lyssna på vinden och måsarna.'],
  ['city', 30, 'Wave to the Driver', 'Vinka till föraren', 'Spot a tram or bus and wave at the driver from a safe place beside your grown-up.', 'Spana efter en spårvagn eller buss och vinka till föraren från en trygg plats bredvid din vuxen.'],
  ['city', 60, 'Puddle Jumper', 'Pölhopparen', 'Find a rainwater puddle and jump over it—or splash right in the middle with boots!', 'Hitta en vattenpöl och hoppa över den – eller plaska mitt i pölen med stövlar!'],
  ['city', 30, 'Color Hunt: Yellow', 'Färgjakt: gult', 'Find 3 different yellow things during your walk (a flower, a sign, a house, or a car).', 'Hitta 3 olika gula saker under promenaden (en blomma, en skylt, ett hus eller en bil).'],
  ['city', 60, 'Shadow Monster', 'Skuggmonstret', 'Make a funny giant shadow shape together on the pavement or a wall.', 'Gör en rolig jätteskugga tillsammans på trottoaren eller en vägg.'],
  ['city', 60, 'Lion & Statue Search', 'Lejon- och statyjakt', 'Find a statue in the city (like a lion or a horse) and strike the exact same pose next to it.', 'Hitta en staty i stan (som ett lejon eller en häst) och ställ er bredvid i precis samma pose.'],
  ['city', 30, 'Cloud Shapes', 'Molnfigurer', 'Look up at the sky and find a cloud that looks like an animal or a vehicle.', 'Titta upp och hitta ett moln som liknar ett djur eller ett fordon.'],
  ['city', 60, 'Stick Music', 'Pinnmusik', 'Find two wooden sticks and tap out a rhythm together like forest drummers.', 'Hitta två pinnar och knacka en rytm tillsammans som skogens trumslagare.'],
  ['legendary', 90, 'Night Flashlight Walk', 'Ficklampspromenad', 'Take a short walk after dusk with flashlights and spot 3 glowing reflections.', 'Gå en kort promenad efter skymningen med ficklampor och hitta 3 lysande reflexer.'],
  ['legendary', 120, 'Archipelago Ferry Captain', 'Skärgårdskapten', 'Take a ferry trip together and look for a lighthouse or a harbour along the way.', 'Ta en färjetur tillsammans och spana efter en fyr eller en hamn längs vägen.'],
  ['legendary', 90, 'Stick Raft Builder', 'Bygg en pinnflotte', 'Build a small raft from sticks and bark and test if it floats.', 'Bygg en liten flotte av pinnar och bark och testa om den flyter.'],
  ['legendary', 90, 'Fika in the Wild', 'Fika i det fria', 'Have an outdoor picnic with warm drinks and buns on a rock or blanket.', 'Fika utomhus med varm dryck och bullar på en klippa eller filt.'],
  ['legendary', 30, 'Star & Moon Gazer', 'Stjärn- och månspanaren', 'Spot the moon or the first evening star before bedtime.', 'Spana efter månen eller kvällens första stjärna före läggdags.'],
];

export const missions: Mission[] = [...rows.map(([category, xp, enTitle, svTitle, enText, svText], index) => ({
  id: index + 1, category, xp,
  title: { en: enTitle, sv: svTitle },
  description: { en: enText, sv: svText },
})), ...familyMissions];

export const categories = {
  all: { en: 'All', sv: 'Alla' },
  family: { en: 'Parent & Child', sv: 'Förälder och barn' },
  forest: { en: 'Forest & Parks', sv: 'Skog och parker' },
  sea: { en: 'By the Sea', sv: 'Vid havet' },
  city: { en: 'Neighborhood', sv: 'I kvarteret' },
  legendary: { en: 'Legendary Quests', sv: 'Legendariska uppdrag' },
};

// Keep historical local tags so existing album captions remain readable.
export const quickTags: Record<string, LocalText> = {
  slottsskogen: { en: 'Slottsskogen', sv: 'Slottsskogen' },
  delsjon: { en: 'Delsjön', sv: 'Delsjön' },
  haga: { en: 'Haga', sv: 'Haga' },
  archipelago: { en: 'Archipelago', sv: 'Skärgården' },
  park: { en: 'My Park', sv: 'Min park' },
  forest: { en: 'Forest', sv: 'Skog' },
  beach: { en: 'Beach', sv: 'Strand' },
  neighborhood: { en: 'My neighborhood', sv: 'Mitt kvarter' },
};

// Only location-independent suggestions are shown for new ordinary missions.
export const missionPlaceTags = ['park', 'forest', 'beach', 'neighborhood', 'archipelago'] as const;

export const avatars = {
  moose: { en: 'Moose', sv: 'Älg' },
  seal: { en: 'Seal', sv: 'Säl' },
  fox: { en: 'Fox', sv: 'Räv' },
  puffin: { en: 'Puffin', sv: 'Lunnefågel' },
};

export type Avatar = keyof typeof avatars;
export const levelFor = (xp: number) => Math.min(10, Math.floor(xp / 150));
