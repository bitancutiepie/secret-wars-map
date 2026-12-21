import type { ReadingOrderItem } from '../types/atlas';

export const READING_ORDER: ReadingOrderItem[] = [
  // ── PRELUDE ───────────────────────────────────────────────────────────────
  {
    id: 'hickman-ff-primer',
    tier: 'prelude',
    title: 'Fantastic Four & FF (Optional Foundation)',
    issues: 'Dark Reign: FF #1–5; Fantastic Four #570–588, #600–611; FF #1–23',
    creator: 'Jonathan Hickman, Dale Eaglesham, Steve Epting & Barry Kitson',
    whyRead:
      'Introduces the Council of Reeds, Valeria and Franklin’s cosmic roles, and Hickman’s take on the rivalry between Reed Richards and Victor von Doom. You do not need it to follow Secret Wars, but it makes issue #9 hit much harder.',
    relatedDomainIds: ['doomstadt', 'manhattan'],
  },
  {
    id: 'avengers-new-avengers-build',
    tier: 'prelude',
    title: 'Avengers & New Avengers: The Incursion Build',
    issues: 'Avengers (2012) #1–17; New Avengers (2013) #1–12',
    creator: 'Jonathan Hickman, Jerome Opeña, Steve Epting & Mike Deodato Jr.',
    whyRead:
      'Read Avengers #1–3 before New Avengers #1–3. Sets up the Builders’ cosmic threat alongside the Illuminati’s discovery that parallel Earths are colliding in Incursions, splitting Marvel’s heroes over how far to go to survive.',
    relatedDomainIds: ['manhattan', 'higher-avalon'],
  },
  {
    id: 'infinity-crossover',
    tier: 'prelude',
    title: 'Infinity',
    issues: 'Infinity #1–6 (woven with Avengers #18–23 & New Avengers #8–11)',
    creator: 'Jonathan Hickman, Jim Cheung, Jerome Opeña & Dustin Weaver',
    whyRead:
      'While the Avengers fight the Builders in deep space, Thanos and his Black Order invade an unguarded Earth, introducing Proxima Midnight, Corvus Glaive, and the fallout that leads straight into the Cabal.',
    relatedDomainIds: ['new-xandar', 'domain-of-apocalypse'],
  },
  {
    id: 'time-runs-out',
    tier: 'prelude',
    title: 'Time Runs Out (Essential Countdown)',
    issues: 'Avengers (2012) #35–44; New Avengers (2013) #24–33',
    creator: 'Jonathan Hickman, Stefano Caselli, Mike Deodato Jr., Kev Walker & Valerio Schiti',
    whyRead:
      'Jumps eight months forward to the final hours of the multiverse. Alternate issues directly (Avengers #35, New Avengers #24, etc.) to watch Namor’s Cabal, The Maker, Thor’s last stand against the Beyonders, and Doom’s hidden identity as Rabum Alal collide.',
    relatedDomainIds: ['manhattan', 'doomstadt', 'the-shield'],
  },

  // ── ESSENTIAL ─────────────────────────────────────────────────────────────
  {
    id: 'secret-wars-2015',
    tier: 'essential',
    title: 'Secret Wars (2015 Main Event)',
    issues: 'Secret Wars #0 (FCBD) & #1–9 (9 main issues)',
    creator: 'Jonathan Hickman & Esad Ribić',
    whyRead:
      'The main event behind this atlas. Issue #0 previews Battleworld; #1 destroys Earth-616 and Earth-1610; #2–#9 cover eight years of God Emperor Doom’s reign, Sheriff Strange’s defiance, the Life Raft rebellion, the siege of Castle Doom, and the final confrontation between Reed and Victor.',
    relatedDomainIds: ['doomstadt', 'manhattan', 'the-shield', 'the-sun', 'the-deadlands'],
  },

  // ── FLAGSHIP TIE-INS ──────────────────────────────────────────────────────
  {
    id: 'sw-thors',
    tier: 'flagship-tie-in',
    title: 'Thors',
    issues: '4 issues (#1–4)',
    creator: 'Jason Aaron & Chris Sprouse',
    whyRead:
      'The one Battleworld tie-in tied directly to the main plot. A noir police procedural starring Battleworld’s hammer-wielding cops (Ultimate Thor, Beta Ray Bill, Stormborn, Frog Thor) investigating murdered Jane Fosters, leading right into the Thor Corps’ mutiny in Secret Wars #8.',
    relatedDomainIds: ['doomgard', 'doomstadt'],
  },
  {
    id: 'sw-siege',
    tier: 'flagship-tie-in',
    title: 'Siege',
    issues: '4 issues (#1–4)',
    creator: 'Kieron Gillen & Filipe Andrade',
    whyRead:
      'Set on top of The Shield, the living southern wall where Abigail Brand holds a grim garrison against Zombies, Ultrons, and the Annihilation Wave. Sets up Ben Grimm rising from the Wall during the climax.',
    relatedDomainIds: ['the-shield', 'the-deadlands', 'perfection', 'new-xandar'],
  },
  {
    id: 'sw-a-force',
    tier: 'flagship-tie-in',
    title: 'A-Force',
    issues: '5 issues (#1–5)',
    creator: 'G. Willow Wilson, Marguerite Bennett & Jorge Molina',
    whyRead:
      'Introduces the island nation of Arcadia, Baroness She-Hulk, and Singularity. When a stray Megalodon and a dimensional portal break Arcadia’s peace, Doom’s border rules turn brutal fast.',
    relatedDomainIds: ['arcadia', 'the-deadlands'],
  },
  {
    id: 'sw-civil-war',
    tier: 'flagship-tie-in',
    title: 'Civil War',
    issues: '5 issues (#1–5)',
    creator: 'Charles Soule & Leinil Francis Yu',
    whyRead:
      'Reimagines the original Marvel Civil War as a six-year cold war that never ended: General Tony Stark’s Iron Nation against President Steve Rogers’s Blue rebels, with a dark secret behind what breaks the truce.',
    relatedDomainIds: ['the-warzone'],
  },
  {
    id: 'sw-old-man-logan',
    tier: 'flagship-tie-in',
    title: 'Old Man Logan',
    issues: '5 issues (#1–5)',
    creator: 'Brian Michael Bendis & Andrea Sorrentino',
    whyRead:
      'Moody, visually sharp story following the aging Wastelands Wolverine after he finds an Ultron head and climbs over domain walls into Perfection, the Deadlands, and Manhattan. The cleanest single-character tour of Battleworld.',
    relatedDomainIds: ['the-wastelands', 'perfection', 'the-deadlands', 'manhattan'],
  },
  {
    id: 'sw-renew-your-vows',
    tier: 'flagship-tie-in',
    title: 'Amazing Spider-Man: Renew Your Vows',
    issues: '5 issues (#1–5)',
    creator: 'Dan Slott & Adam Kubert',
    whyRead:
      'Peter Parker, Mary Jane, and their daughter Annie try to stay under the radar beneath Regent, a tyrant who harvests superhero powers across The Regency.',
    relatedDomainIds: ['the-regency'],
  },
  {
    id: 'sw-infinity-gauntlet',
    tier: 'flagship-tie-in',
    title: 'Infinity Gauntlet',
    issues: '5 issues (#1–5)',
    creator: 'Gerry Duggan & Dustin Weaver',
    whyRead:
      'A post-apocalyptic family survival story set in the bug-infested crater of New Xandar south of The Shield, centered on a Nova Corps family and a scheming Thanos.',
    relatedDomainIds: ['new-xandar', 'the-shield'],
  },
  {
    id: 'sw-planet-hulk',
    tier: 'flagship-tie-in',
    title: 'Planet Hulk',
    issues: '5 issues (#1–5)',
    creator: 'Sam Humphries & Marc Laming',
    whyRead:
      'Gladiator Steve Rogers rides an armored Devil Dinosaur into the gamma-mutated jungles of Greenland to rescue Bucky Barnes from the Red King’s colosseum.',
    relatedDomainIds: ['greenland'],
  },
  {
    id: 'sw-future-imperfect',
    tier: 'flagship-tie-in',
    title: 'Future Imperfect',
    issues: '5 issues (#1–5)',
    creator: 'Peter David & Greg Land',
    whyRead:
      'Maestro runs Dystopia from a ruined, radioactive future city while scheming against God Emperor Doom, ending with a twist linking him to Odin and Doom.',
    relatedDomainIds: ['dystopia'],
  },
  {
    id: 'sw-weirdworld',
    tier: 'flagship-tie-in',
    title: 'Weirdworld',
    issues: '5 issues (#1–5)',
    creator: 'Jason Aaron & Michael Del Mundo',
    whyRead:
      'Arkon wanders floating crystal islands, swamp-thing kings, and arcane monsters looking for a homeland that no longer exists. One of the weirdest, best-looking tie-ins in the whole event.',
    relatedDomainIds: ['weirdworld'],
  },
  {
    id: 'sw-1872',
    tier: 'flagship-tie-in',
    title: '1872',
    issues: '4 issues (#1–4)',
    creator: 'Gerry Duggan & Nik Virella',
    whyRead:
      'A brisk Western recasting Sheriff Steve Rogers, alcoholic tinkerer Tony Stark, and Bruce Banner in the dusty town of Timely against Governor Wilson Fisk.',
    relatedDomainIds: ['valley-of-doom'],
  },
  {
    id: 'sw-armor-wars',
    tier: 'flagship-tie-in',
    title: 'Armor Wars',
    issues: '5 issues (#1–5)',
    creator: 'James Robinson & Marcio Takara',
    whyRead:
      'In Technopolis, a deadly airborne virus forces every citizen to wear life-sustaining armor crafted by Baron Tony Stark or rival Arno Stark. Classic murder-mystery intrigue wearing gleaming repulsor plate.',
    relatedDomainIds: ['technopolis'],
  },
  {
    id: 'sw-master-of-kung-fu',
    tier: 'flagship-tie-in',
    title: 'Master of Kung Fu',
    issues: '4 issues (#1–4)',
    creator: 'Haden Blackman & Dalibor Talajić',
    whyRead:
      'A disgraced, exiled Shang-Chi rises from wuxia K’un-Lun to challenge Emperor Zheng Zu’s tournament and the Ten Rings school. Worth a look if you like MCU Shang-Chi.',
    relatedDomainIds: ['k-un-lun'],
  },
  {
    id: 'sw-squadron-sinister',
    tier: 'flagship-tie-in',
    title: 'Squadron Sinister',
    issues: '4 issues (#1–4)',
    creator: 'Marc Guggenheim & Carlos Pacheco',
    whyRead:
      'Hyperion and the ruthless Squadron Sinister conquer neighboring fiefdoms through sheer brutality until their own paranoia and a looming reckoning with Doom’s throne test their alliance.',
    relatedDomainIds: ['utopolis'],
  },
  {
    id: 'sw-x-men-92',
    tier: 'flagship-tie-in',
    title: "X-Men '92",
    issues: '4 issues (#1–4)',
    creator: 'Chris Sims, Chad Bowers & Scott Koblish',
    whyRead:
      'Saturday-morning nostalgia with sharper teeth: the animated-series X-Men defend Westchester from Baron Robert Kelly and Cassandra Nova’s mutant rehabilitation center.',
    relatedDomainIds: ['westchester'],
  },
  {
    id: 'sw-ultron-vs-zombies',
    tier: 'flagship-tie-in',
    title: 'Age of Ultron vs. Marvel Zombies',
    issues: '4 issues (#1–4)',
    creator: 'James Robinson & Steve Pugh',
    whyRead:
      'Two apocalyptic extinction engines sit side by side south of The Shield: cold robotic hive Perfection versus ravenous necrotic hordes in the Deadlands, caught in an eternal war with exiled human stragglers trapped between.',
    relatedDomainIds: ['perfection', 'the-deadlands', 'the-shield'],
  },
  {
    id: 'sw-korvac-saga',
    tier: 'flagship-tie-in',
    title: 'Korvac Saga',
    issues: '4 issues (#1–4)',
    creator: 'Dan Abnett & Otto Schmidt',
    whyRead:
      'A taut, underrated clash between Wonder Man’s loyal Avengers in Holy Wood and Baron Michael Korvac’s gleaming Guardians of the Galaxy in neighboring Forest Hills as a cosmic madness threatens Doom’s borders.',
    relatedDomainIds: ['manhattan'],
  },

  // ── DEEP CUTS ─────────────────────────────────────────────────────────────
  {
    id: 'sw-ultimate-end',
    tier: 'deep-cut',
    title: 'Ultimate End',
    issues: '5 issues (#1–5)',
    creator: 'Brian Michael Bendis & Mark Bagley',
    whyRead:
      'The bittersweet farewell to Marvel’s original Ultimate Universe (Earth-1610), unfolding directly inside the stitched-together twin boroughs of Battleworld’s Manhattan where 616 and 1610 heroes confront impossible duplicates.',
    relatedDomainIds: ['manhattan'],
  },
  {
    id: 'sw-deadpool-secret',
    tier: 'deep-cut',
    title: "Deadpool's Secret Secret Wars",
    issues: '4 issues (#1–4)',
    creator: 'Cullen Bunn, Matteo Lolli & Jacopo Camagni',
    whyRead:
      'A meta-comic that retroactively inserts Wade Wilson into the 1984 Secret Wars, revealing he wore the alien symbiote first and politely passed it off to Spider-Man.',
    relatedDomainIds: ['the-wastelands', 'manhattan'],
  },
  {
    id: 'sw-battleworld',
    tier: 'deep-cut',
    title: 'Secret Wars: Battleworld',
    issues: '4 issues (#1–4)',
    creator: 'Joshua Williamson, David F. Walker, Ivan Brandon, James Stokoe & various artists',
    whyRead:
      'Short anthology stories from Battleworld’s oddest corners, including a Punisher-possessed Doctor Strange, Blade and Howard the Duck in New Quack City, and a M.O.D.O.K. uprising.',
    relatedDomainIds: ['egyptia', 'bar-sinister', 'doomstadt'],
  },
  {
    id: 'sw-journal',
    tier: 'deep-cut',
    title: 'Secret Wars Journal',
    issues: '5 issues (#1–5)',
    creator: 'Frank Tieri, Kevin Maurer, Ryan North, Prudence Shen & various artists',
    whyRead:
      'An anthology about daily life across Doom’s domains, from slave rebellions in Egyptia to culinary fights among Kate Bishop, Kraven, and Killville’s residents.',
    relatedDomainIds: ['egyptia', 'domain-of-apocalypse', '2099'],
  },
];
