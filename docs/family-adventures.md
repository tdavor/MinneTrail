# Family adventures and mission scoring (1.7.12)

Original mission IDs 1–25 are preserved, with newly earned base points rebalanced to 30/60/90/120 XP by effort. The ten approved Parent & Child projects use IDs 26–35 and add duration, materials and four shared steps in Swedish and English. They are available immediately, independent of the existing legendary unlock. Camera capture and normal album completion, stories, colouring and print remain shared with the original missions.

`completeMission` is the pure completion operation used by the store. Duplicate memory IDs return the original completion without adding another memory or points. Repeating a mission in the current adventure still awards half its current base XP. Reset/adventure boundaries retain their original semantics. Existing memories store their earned XP and are never repriced during restore, editing or this update; city visit XP remains 50 once per landmark. Restore of both single-child version-1 and family version-2 journals is checked.

Five new editable coupons are attached to existing milestones: choice (300), together (600), premiere and frame (1000), surprise (1500). Their defaults use both languages and the existing three-second edit action. Old fika/ticket text, accessories, diploma photograph and captain state remain intact. Children who already reached a tier can access its new coupons without losing previous rewards. No extra purchase or digital currency is introduced.

Discover your city displays the approved suggestion/contact sentence immediately below the heading in both languages, with `tdavor@gmail.com` exactly as supplied. The About author address is independent and unchanged.

Validation: `node scripts/check-family-missions.cjs`, `node scripts/check-cities.cjs`, `node scripts/check-city-photos.cjs` and `npm run typecheck`. The family check also renders the real mission/reward screens in both languages, selects the new category, captures and saves a photo, checks its album label, tests locked/unlocked coupons and edits all five new coupon texts while preserving old customisations. The Windows builder runs the added checks for both signed distributions.
