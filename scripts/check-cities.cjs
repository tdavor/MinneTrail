const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), ts = require('typescript');
const cache = new Map();
function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file);
  const exports = {}; cache.set(file, exports);
  new Function('exports', 'require', ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText)(exports, name => {
    if (name.startsWith('.')) return load(path.resolve(path.dirname(file), name + '.ts'));
    throw Error('Unexpected import ' + name);
  });
  return exports;
}
const { countries, cities, cityLandmarks, cityProgress } = load('src/cities.ts');
const { landmarks, landmarkMapURL, landmarkXP, restoreLandmarkVisits } = load('src/landmarks.ts');
const { restoreFamily, visitLandmark, replacePlayer } = load('src/journal.ts');
const { initialRewards, reachedMilestones } = load('src/rewards.ts');
assert.deepEqual(countries.map(c => c.id), ['sweden', 'germany', 'denmark', 'norway']);
assert.deepEqual(cities.map(c => c.id), ['gothenburg', 'stockholm', 'malmo', 'helsingborg', 'kalmar', 'uppsala', 'lund', 'visby', 'kiruna', 'ostersund', 'berlin', 'hamburg', 'munich', 'cologne', 'dresden', 'lubeck', 'copenhagen', 'aarhus', 'odense', 'helsingor', 'oslo', 'bergen', 'stavanger', 'trondheim']);
const ids = new Set();
for (const city of cities) {
  assert(countries.some(country => country.id === city.countryId));
  const places = cityLandmarks(city);
  assert.equal(places.length, ['gothenburg','stockholm'].includes(city.id) ? 4 : city.countryId === 'sweden' ? 5 : 6);
  assert(city.description.length > 25);
  for (const place of places) {
    assert(!ids.has(place.id), 'globally unique IDs prevent cross-city XP collisions'); ids.add(place.id);
    assert(place.fact.length > 30 && place.fact.length < 330);
    assert(place.challenge.length > 20 && place.challenge.length < 220);
    const bounds = { sweden:[55,70,10,25], germany:[47,55.1,5.8,15.1], denmark:[54.5,58,8,15.3], norway:[58,71.5,4,32] }[city.countryId];
    assert(bounds, 'every country needs a coordinate sanity check');
    assert(place.latitude > bounds[0] && place.latitude < bounds[1] && place.longitude > bounds[2] && place.longitude < bounds[3]);
    const coordinates = place.latitude + ',' + place.longitude;
    assert.equal(new URL(landmarkMapURL(place, 'android')).searchParams.get('destination'), coordinates);
    assert.equal(new URL(landmarkMapURL(place, 'ios')).searchParams.get('daddr'), coordinates);
    assert.equal(new URL(landmarkMapURL(place, 'ios')).searchParams.get('q'), place.name);
  }
}
assert.equal(ids.size, landmarks.length);
const oldIds = ['lappstiftet', 'slottsskogen', 'alvsborgsbron', 'feskekorka', 'haga-skansen', 'poseidon', 'liseberg', 'sodra-skargarden'];
const memory = { id:'m', missionId:1, xp:25, date:'2026-11-24', photo:'kept.jpg', story:'Our day' };
const oldPlayer = { id:'old', profile:{name:'Child',avatar:'fox'}, memories:[memory], rewards:initialRewards, visitedLandmarks:oldIds };
const otherPlayer = { ...oldPlayer, id:'other', visitedLandmarks:[] };
let family = restoreFamily(JSON.parse(JSON.stringify({version:2,language:'sv',activeId:'old',players:[oldPlayer,otherPlayer]})));
assert.deepEqual(family.players[0].visitedLandmarks, oldIds);
assert.equal(landmarkXP(family.players[0].visitedLandmarks), 400, 'all eight old visits retain their XP');
assert.equal(cityProgress(cities[0], oldIds), 4, 'city counter excludes retired visits');
assert.equal(cityProgress(cities[1], oldIds), 0, 'Göteborg visits never count in Stockholm');
assert.deepEqual(family.players[0].rewards.unlocked, reachedMilestones(425));
assert.equal(visitLandmark(family.players[0], 'poseidon'), family.players[0], 'no repeat XP after migration');
assert.throws(() => visitLandmark(family.players[0], 'missing'));
assert.throws(() => visitLandmark(family.players[0], 'feskekorka'), 'retired places cannot earn new XP');
for (const place of cityLandmarks(cities[1])) {
  const previous = family.players[0];
  family = replacePlayer(family, 'old', player => visitLandmark(player, place.id));
  assert.equal(landmarkXP(family.players[0].visitedLandmarks) - landmarkXP(previous.visitedLandmarks), 50);
  assert.equal(visitLandmark(family.players[0], place.id), family.players[0]);
}
assert.equal(cityProgress(cities[1], family.players[0].visitedLandmarks), 4);
assert.equal(landmarkXP(family.players[0].visitedLandmarks), 600);
assert.equal(landmarkXP(family.players[1].visitedLandmarks), 0, 'check-ins remain per child');
assert.deepEqual(family.players[0].memories, [memory], 'missions/photos/stories are untouched');
const persisted = restoreFamily(JSON.parse(JSON.stringify(family)));
assert.equal(landmarkXP(persisted.players[0].visitedLandmarks), 600);
assert.equal(cityProgress(cities[1], persisted.players[0].visitedLandmarks), 4);
assert.deepEqual(restoreLandmarkVisits(['poseidon','poseidon','stockholm-vasa','bad',null,5]), ['poseidon','stockholm-vasa']);
assert.equal(cityProgress(cities[0], null), 0);
const v1 = restoreFamily({version:1,language:'sv',profile:oldPlayer.profile,memories:[memory],visitedLandmarks:oldIds,rewards:initialRewards});
assert.equal(landmarkXP(v1.players[0].visitedLandmarks), 400, 'original single-child journals also migrate without XP loss');
console.log('City guide: country/city catalogue, map URLs, per-city counters, legacy XP, duplicate check-ins, rewards, child isolation and persistence passed.');

const { guideCopy, englishLandmarks, localizeCity, localizeCountry, localizeLandmark } = load('src/city-copy.ts');
assert.deepEqual(Object.keys(guideCopy.en).sort(), Object.keys(guideCopy.sv).sort(), 'all guide labels need both languages');
assert.deepEqual(Object.keys(englishLandmarks).sort(), landmarks.map(p => p.id).sort(), 'English descriptions cover every landmark');
for (const language of ['sv','en']) {
  for (const city of cities) {
    const translated = localizeCity(city, language);
    assert(translated.name && translated.description);
    assert.deepEqual(translated.landmarkIds, city.landmarkIds);
    for (const place of cityLandmarks(city)) {
      const translatedPlace = localizeLandmark(place, language);
      assert.equal(translatedPlace.id, place.id);
      assert.equal(translatedPlace.latitude, place.latitude);
      assert.equal(translatedPlace.longitude, place.longitude);
      assert(translatedPlace.fact.length > 30 && translatedPlace.challenge.length > 20);
    }
  }
}
assert.equal(localizeCountry(countries[0], 'en').name, 'Sweden');
assert.equal(localizeCountry(countries[0], 'sv').name, 'Sverige');
assert.equal(localizeCity(cities[0], 'en').name, 'Gothenburg');
assert.equal(localizeCity(cities[0], 'sv').name, 'Göteborg');

// Render actual guide screens with lightweight host/hook mocks: this catches
// hard-coded text in components, not just missing dictionary entries.
let language = 'en', params = {};
const uiCache = new Map();
function renderLoad(file) {
  file = path.resolve(file);
  if (uiCache.has(file)) return uiCache.get(file);
  if (file.endsWith(path.join('src', 'ui.tsx'))) return { Button:'Button',Page:'Page',styles:{},colors:{} };
  if (file.endsWith(path.join('src', 'store.tsx'))) return { useJournal:()=>({journal:{language,profile:{name:'Alex'},memories:[],visitedLandmarks:['poseidon']},activePlayerId:'child',checkInLandmark:async()=>50}) };
  if (file.endsWith(path.join('src', 'parent-gate.tsx'))) return { useParentalGate:()=>({authorize:async()=>true}) };
  const exports = {}; uiCache.set(file,exports);
  new Function('exports','require',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText)(exports,name=>{
    if(name==='react/jsx-runtime')return {jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props}),Fragment:'Fragment'};
    if(name==='react')return {useState:value=>[value,()=>{}],useRef:value=>({current:value})};
    if(name==='react-native')return {Text:'Text',View:'View',Platform:{OS:'android'},Linking:{openURL:async()=>{}}};
    if(name==='expo-router')return {router:{back(){},push(){}},useLocalSearchParams:()=>params};
    if(name==='@expo/vector-icons/Ionicons')return {default:'Icon'};
    if(name.startsWith('.')){
      const base=path.resolve(path.dirname(file),name);
      return renderLoad(fs.existsSync(base+'.ts')?base+'.ts':base+'.tsx');
    }
    throw Error('Unexpected screen import '+name);
  });
  return exports;
}
function visibleText(node) {
  if(node==null||typeof node==='boolean')return '';
  if(typeof node==='string'||typeof node==='number')return String(node);
  if(Array.isArray(node))return node.map(visibleText).join(' ');
  if(typeof node.type==='function')return visibleText(node.type(node.props));
  return [node.props?.title,visibleText(node.props?.children)].filter(Boolean).join(' ');
}
const landing=renderLoad('app/discover-city/index.tsx').default;
const country=renderLoad('app/discover-city/[countryId].tsx').default;
const cityPage=renderLoad('app/city/[id].tsx').default;
const legacyPage=renderLoad('app/discover-gothenburg.tsx').default;
for (const selected of ['en','sv','en']) {
  language=selected;
  const t=guideCopy[language];
  const landingText=visibleText(landing());
  assert(landingText.includes(t.title));
  assert(landingText.includes(t.suggestPlace));
  assert(landingText.indexOf(t.title)<landingText.indexOf(t.suggestPlace));
  assert(landingText.indexOf(t.suggestPlace)<landingText.indexOf(t.intro));
  assert(visibleText(landing()).includes(localizeCountry(countries[0],language).name));
  for (const entry of countries) {
    assert(landingText.includes(localizeCountry(entry, language).name));
    params={countryId:entry.id};
    const countryText=visibleText(country());
    for (const city of cities) {
      assert.equal(countryText.includes(localizeCity(city,language).description), city.countryId === entry.id, 'countries only show their own cities');
    }
  }
  for(const city of cities){
    params={id:city.id};const text=visibleText(cityPage());
    assert(text.includes(localizeCity(city,language).description));
    assert(text.includes(t.map));assert(text.includes(t.checkIn));assert(text.includes(t.photo));
    assert(text.includes(t.progress(city.id==='gothenburg'?1:0,city.landmarkIds.length)));
    for(const place of cityLandmarks(city)){
      const translated=localizeLandmark(place,language);
      assert(text.includes(translated.fact));assert(text.includes(translated.challenge));
      if(language==='en')assert(!text.includes(place.fact),'Swedish facts must not leak into the English screen');
    }
    if(city.id==='gothenburg')assert(text.includes(t.stamp)&&text.includes(t.visited));
  }
  assert(visibleText(legacyPage()).includes(localizeCity(cities[0],language).description));
  params={id:'invalid'};assert(visibleText(cityPage()).includes(t.cityMissing));
  params={countryId:'invalid'};assert(visibleText(country()).includes(t.countryMissing));
}
console.log('SV/EN guide rendering passed: landing, countries, all 24 cities, all 132 descriptions/challenges, buttons, visited stamps, progress, missing pages, legacy links and language switching.');

const { appendCityPhoto } = load('src/city-photo.ts');
const { memoryTitle, memoryCity } = load('src/memory-labels.ts');
for (const city of cities.slice(2)) {
  let player = { id:'new-city-child', profile:{name:'Alex',avatar:'fox'}, memories:[], rewards:initialRewards };
  for (const [index, place] of cityLandmarks(city).entries()) {
    const draft = { id:place.id, date:'2026-12-01T10:00:00Z', photo:'city-'+place.id+'.jpg' };
    player = appendCityPhoto(player,place.id,draft);
    assert.equal(cityProgress(city,player.visitedLandmarks),index+1);
    assert.equal(landmarkXP(player.visitedLandmarks),(index+1)*50);
    for (const language of ['sv','en']) {
      assert.equal(memoryTitle(player.memories[0],language),localizeLandmark(place,language).name);
      assert.equal(memoryCity(player.memories[0],language),localizeCity(city,language).name);
    }
    assert.equal(appendCityPhoto(player,place.id,draft),player);
  }
  assert.equal(player.memories.length,city.landmarkIds.length);
  assert.equal(landmarkXP(player.visitedLandmarks),city.landmarkIds.length*50);
  assert.equal(cityProgress(city,restoreFamily({version:2,language:'sv',activeId:player.id,players:[player]}).players[0].visitedLandmarks),city.landmarkIds.length);
  for(const other of cities.filter(item=>item.id!==city.id))assert.equal(cityProgress(other,player.visitedLandmarks),0);
}
assert.equal(landmarks.length,132);
console.log('Four countries: 132 distinct tasks, bilingual album/photo titles, per-city progress, one-time XP and profile persistence passed.');

assert.equal(localizeCountry(countries[1], 'sv').name, 'Tyskland');
assert.equal(localizeCountry(countries[1], 'en').name, 'Germany');
for (const city of cities.filter(c => c.countryId === 'germany')) {
  let player = oldPlayer;
  for (const place of cityLandmarks(city)) player = visitLandmark(player, place.id);
  assert.equal(landmarkXP(player.visitedLandmarks), 700);
  assert.equal(cityProgress(city, player.visitedLandmarks), 6);
  assert.equal(cityProgress(cities[0], player.visitedLandmarks), 4);
  assert.deepEqual(player.memories, [memory]);
}

for (const [id,sv,en] of [['denmark','Danmark','Denmark'],['norway','Norge','Norway']]) {
  const country=countries.find(c=>c.id===id);
  assert.equal(localizeCountry(country,'sv').name,sv);
  assert.equal(localizeCountry(country,'en').name,en);
  assert.equal(cities.filter(c=>c.countryId===id).length,4);
}
const previousVisits=['lappstiftet','alvsborgsbron','berlin-gate'];
for(const city of cities.filter(c=>['denmark','norway'].includes(c.countryId))) {
  let player={...oldPlayer,visitedLandmarks:previousVisits};
  for(const place of cityLandmarks(city)) player=visitLandmark(player,place.id);
  const restored=restoreFamily(JSON.parse(JSON.stringify({version:2,language:'en',activeId:player.id,players:[player]}))).players[0];
  assert.equal(landmarkXP(restored.visitedLandmarks),450);
  assert(previousVisits.every(id=>restored.visitedLandmarks.includes(id)));
  assert.deepEqual(restored.memories,[memory]);
  assert.equal(cityProgress(city,restored.visitedLandmarks),6);
}
