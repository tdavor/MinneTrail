export const missionPointLevels = [30, 60, 90, 120] as const;
export const missionScoringCopy = {
  sv: {
    title: 'Så får ni XP',
    intro: 'Poängen följer uppdragets steg och gemensamma arbete. Fotots kvalitet och barnets snabbhet påverkar inte poängen.',
    repeat: 'Samma uppdrag ger hälften så många XP när ni gör det igen under samma äventyrsomgång. Tidigare intjänade poäng behålls.',
    tiers: { 30: 'Liten upptäckt', 60: 'Aktivitet i flera steg', 90: 'Skapa och utforska', 120: 'Eget litet projekt' },
    steps: 'Gör så här tillsammans', supplies: 'Ni behöver', duration: 'Ungefärlig tid',
  },
  en: {
    title: 'How you earn XP',
    intro: 'Points reflect the mission’s steps and shared effort. Photo quality and the child’s speed do not affect points.',
    repeat: 'Repeating a mission during the same adventure earns half its XP. Previously earned points are kept.',
    tiers: { 30: 'Quick discovery', 60: 'Several steps', 90: 'Create and explore', 120: 'A little project' },
    steps: 'Try this together', supplies: 'You need', duration: 'Approximate time',
  },
};
