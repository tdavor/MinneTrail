# Lär känna din stad

Home → country → city → four, five or six places. The entire guide follows the app’s Swedish/English setting, including descriptions, challenges, counters, map actions, stamps and errors. English landmark text is exhaustive by ID in `src/city-copy.ts`; new cities must also supply an `en` name and description. Each place has a short read-aloud description, an outdoor mini-challenge, a map link and a one-time 50 XP check-in per child.

`src/cities.ts` is the catalogue: add a country to `countries`, add its cities with matching `countryId`, then add stable landmark IDs in `src/landmarks.ts` and reference them in `landmarkIds`. No navigation screen changes are needed for another country. Keep IDs globally unique and stable.

Göteborg now shows Läppstiftet, Slottsskogen, Skansen Kronan and Poseidon. Stockholm shows Stadshuset, Kungliga slottet, Stortorget and Vasamuseet. All challenges can be done outdoors; museum admission is not required. City counters count only that city’s catalogue entries (four for Göteborg/Stockholm, five for the other Swedish cities, six for German, Danish and Norwegian cities). Previously saved visits to the four older Göteborg places retain their XP and reward progress. Those retired IDs cannot receive a new check-in. Existing Göteborg deep links remain supported.

Checks: `node scripts/check-cities.cjs` covers catalogue relationships, coordinates/map links, per-city progress, both journal versions, old XP and rewards, duplicate check-ins, independent child profiles and JSON persistence.

Fact references (accessed 2026-11-24; descriptions are original child-friendly paraphrases):
- https://vasakronan.se/lappstiftet/
- https://goteborg.se/wps/portal/enhetssida/slottsskogen/in-english
- https://www.goteborg.com/platser/skansen-kronan
- https://www.goteborg.com/platser/poseidon
- https://stadshuset.stockholm/utforska-stadshuset/stadshusets-historia/de-tre-kronorna-pa-stadshustornet/
- https://visitsweden.com/where-to-go/middle-sweden/stockholm/the-royal-palace-stockholm/
- https://www.visitstockholm.com/o/stortorget/
- https://faq.vasamuseet.se/category/45/article/4508

## Photos in the shared album

Every landmark has a photo action. Camera and system photo picker lead to a preview and explicit save. Saved pictures are ordinary per-child album memories with a stable `landmarkId` and `missionId: 0` (no normal mission uses that ID). Their photo XP is zero: saving atomically checks in the landmark, awarding 50 XP only if it has not already been visited. More photos and retries do not award additional XP. Existing missions and memories retain their original format and XP rules.

City photos use the existing album detail, stories, colouring, artwork, sharing/printing, slideshow and family-book PDF features. Titles and city names follow Swedish/English, including Stockholm postcards and exported books. Files are copied into the normal memory directory; a failed journal write removes only the new copy. Camera results are ignored after leaving or switching profiles, and a queued save rejects a changed active profile.

`node scripts/check-city-photos.cjs` exercises camera/picker handlers, cancellation/denial, preview and explicit save, late results, profile isolation, file rollback, persistence and one-time XP.

## Expanded Swedish catalogue (2026-12-01)

`src/sweden-cities.ts` supplies eight more cities and their 40 bilingual landmarks. All are referenced by the existing catalogue, with the same maps, photo capture, shared album, check-in and XP behaviour. Original IDs and visits remain unchanged. The guide now contains 10 cities and 48 active places.

| City | Five places |
| --- | --- |
| Malmö | Turning Torso, Malmöhus slott, Sankt Petri kyrka, Lilla torg, Slottsmöllan |
| Helsingborg | Kärnan, Terrasstrapporna, Rådhuset, Mariakyrkan, Dunkers kulturhus |
| Kalmar | Kalmar slott, Domkyrkan, Gamla vattentornet, Klapphuset, Västerport |
| Uppsala | Domkyrkan, Slottet, Botaniska trädgården, Carolina Rediviva, Kungshögarna |
| Lund | Domkyrkan, Lundagård, Universitetshuset, Kulturen, Allhelgonakyrkan |
| Visby | Norderport, Kruttornet, Sankta Maria domkyrka, Almedalen, Botaniska trädgården |
| Kiruna | Kristallen, Klocktornet, Kiruna kyrka, Luossavaara, Hjalmar Lundbohmsgården |
| Östersund | Rådhuset, Badhusparken, Jamtli, Frösöstenen, Frösö kyrka |

Descriptions and challenges are original Swedish/English text. Activities use public outdoor paths; no ticket is needed. Kiruna church coordinates use its relocated 2025 site; the house uses its relocated site on Lotten Erikssons gata. Luossavaara links to Luossabacken at the foot of the slope, not the summit. Klocktornet links to the square beside the new city hall.

Fact references, checked 2026-12-01:
- https://visitsweden.com/where-to-go/southern-sweden/malmo/
- https://visithelsingborg.com/uppleva-gora/latvardagenvanta/
- https://stadslexikon.helsingborg.se/helsingborgsmotiv/
- https://kalmar.com/upptack/kultur-och-historia/historiska-byggnader
- https://destinationuppsala.se/se-gora-ata-kategori/sevardheter/
- https://www.uu.se/vara-botaniska-tradgardar/besok-vara-tradgardar/hitta-hit
- https://www.svenskakyrkan.se/lund/lundsdomkyrka/planera-ditt-besok
- https://lund.se/uppleva-och-gora/natur-lekplatser-och-parker/parker/lundagard
- https://gotland.com/besoka-uppleva/kultur-noje/en-dag-i-visby/
- https://kiruna.se/stadsomvandling/startsida/invanare/kirunas-gamla-stadsplan/kiruna-kyrka.html
- https://kiruna.se/konst-och-kulturhistoria/startsida/kulturmiljoer/kulturstigar/kiruna-stadsvandring/kristallen--kin-museum.html
- https://kirunalapland.se/aktiviteter/hjalmar-lundbohmsgarden/
- https://kiruna.se/uppleva--gora/utomhusaktiviteter/luossavaara-fritidsanlaggning.html
- https://visitostersund.se/vandra-i-ostersund/
- https://visitostersund.se/froson/

Coordinates cross-checked using Wikimedia coordinate data and OpenStreetMap/Nominatim. OpenStreetMap data © OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright. Map buttons open the external provider with latitude/longitude and retain its navigation behaviour.


## Denmark and Norway (2026-12-12)

The catalogue now has four countries, 24 cities and 132 active landmarks. `src/nordic-cities.ts` adds Denmark (Copenhagen, Aarhus, Odense, Helsingør) and Norway (Oslo, Bergen, Stavanger, Trondheim), six places each. All new facts and challenges are original Swedish/English text. City routes, maps, camera/picker, common album, stamps and once-per-child 50 XP use the existing shared implementation. Legacy Swedish/German IDs and retired Göteborg visits stay valid.

Challenges use public outdoor viewing areas: Oslo Opera is viewed from the ground-level square, Holmenkollen from the public road outside the venue, Marselisborg from the public Memorial Park below the palace garden, and Fløibanen from outside its lower station. No paid entry or journey is required. Follow local closures and signs when visiting.

Reference sources checked 2026-12-12:
- https://www.visitdenmark.com/denmark/destinations/copenhagen/must-sees
- https://www.visitcopenhagen.com/copenhagen/things-to-do/museums-and-attractions/hans-christian-andersens-copenhagen
- https://www.visitaarhus.dk/sites/visitaarhus.com/files/2024-06/Aarhus-map-2024.pdf
- https://www.visitaarhus.com/aarhus-region/plan-your-trip/marselisborg-memorial-park-gdk653302
- https://www.visitodense.com/tourist/see-do/the-iconic-buildings
- https://hcandersenshus.dk/en/plan-your-visit/
- https://www.visitodense.com/tourist/what-do/footsteps-hans-christian-andersen
- https://www.visitcopenhagen.com/copenhagen/planning/helsingor-cathedral-skt-olai-gdk620731
- https://detskerihelsingor.dk/brug-byen/kunst-i-det-offentlige-rum/
- https://www.visitoslo.com/activities-and-attractions/10-suggestions/top-attractions
- https://www.visitoslo.com/activities-and-attractions/boroughs/city-centre/attractions
- https://en.visitbergen.com/ideas-and-inspiration/suggested-itineraries/48-hours-in-bergen
- https://en.visitbergen.com/dbimgs/Bergen-map-2025.pdf
- https://www.edgeofnorway.com/en/destinations/swords-in-rock
- https://www.stavanger.kommune.no/kultur-og-fritid/tur-og-natur/52-hverdagsturer/bykulturen/
- https://visittrondheim.no/en/activities-attractions/sightseeing/old-town-bridge/
- https://visittrondheim.no/en/get-inspired/top-7-best-photo-spots-in-trondheim/
- https://visittrondheim.no/en/about/trondheim/the-history-of-trondheim/
