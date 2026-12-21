import type { McuBridgeEntry } from '../types/atlas';

export const MCU_BRIDGE: McuBridgeEntry[] = [
  // ── DOOM (2) ──────────────────────────────────────────────────────────────
  {
    id: 'doom-rdj',
    characterOrTeam: 'Doctor Doom / Victor von Doom',
    mcuActorOrGroup: 'Robert Downey Jr.',
    group: 'doom',
    doomsdayStatus:
      'In Avengers: Doomsday (released Dec 18, 2026), Doom originates from Earth-828, blames the Avengers’ timeline tampering for his family’s loss during an incursion, wears a face identical to Tony Stark (revealed when Thor rips off his mask), defeats the coalition, extracts the World Heart from Loki, and builds Battleworld under his rule.',
    comicCounterpart: 'God Emperor Doom (Supreme Sovereign of Battleworld)',
    comicDomainId: 'doomstadt',
    bridgeExplanation:
      'In Hickman’s 2015 Secret Wars, Victor von Doom destroys the Beyonders using Owen Reece (Molecule Man) as a multiversal bomb, salvages remnants of dead realities into Battleworld, and rules from Castle Doom in Doomstadt for eight years while insisting his dictatorship is mercy.',
    secretWarsWatchlist:
      'Watch how the MCU handles Doom’s Tony Stark face (after he remarks he has "killed thousands of Starks") alongside his rivalry with Reed Richards and his obsession with control when people refuse to forget the old world.',
    confidence: 'verified-mcu',
    sources: [
      'https://en.wikipedia.org/wiki/Avengers:_Doomsday',
      'IGN (Dec 2026 review & ending)',
      'Forbes (Dec 2026 ending analysis)',
    ],
  },
  {
    id: 'molecule-man-analog',
    characterOrTeam: 'The "Battery" Behind Godhood (Molecule Man Analog)',
    mcuActorOrGroup: 'Unconfirmed (Loki / Franklin / James Rogers theory)',
    group: 'doom',
    doomsdayStatus:
      'Doomsday uses God Loki’s World Heart and Steve Rogers’s young son James as ritual anchors to build Battleworld, while also capturing Franklin Richards and Wanda Maximoff. Owen Reece (Molecule Man) has not appeared on screen in the MCU.',
    comicCounterpart: 'Owen Reece / Molecule Man (Multiversal Fulcrum)',
    comicDomainId: 'doomstadt',
    bridgeExplanation:
      'In the 2015 comics, Doom never actually held infinite power himself. He only channeled energy stored inside a terrified human, Owen Reece, locked in Castle Doom’s hidden vault. Whenever Owen lost faith in Doom, godhood vanished on the spot.',
    secretWarsWatchlist:
      'Reader theory: MCU Secret Wars swaps Owen Reece’s role for a captive living nexus (Loki’s World Heart, Franklin Richards, Scarlet Witch, or Steve’s son James) who hands power away from Doom, perhaps after a small act of kindness echoing Miles Morales’s cheeseburger.',
    confidence: 'theory',
  },

  // ── FANTASTIC FOUR (6) ────────────────────────────────────────────────────
  {
    id: 'reed-richards',
    characterOrTeam: 'Reed Richards / Mister Fantastic',
    mcuActorOrGroup: 'Pedro Pascal',
    group: 'fantastic-four',
    doomsdayStatus:
      'Travels from Earth-828 to Earth-616 to warn the Avengers of colliding worlds and coordinate plasma-cannon defenses alongside Doom. Survives the final collapse only to be captured into Doom’s stasis/collection chamber for Battleworld with altered memories.',
    comicCounterpart: 'Reed Richards (Earth-616 Life Raft Survivor)',
    comicDomainId: 'manhattan',
    bridgeExplanation:
      'Comic Reed survives the final incursion aboard a dimensional Life Raft with T’Challa, Peter Parker, Miles Morales, and others. He spends Secret Wars dismantling Doom’s mythos before facing Victor one-on-one in Secret Wars #9, winning only when Doom admits Reed would have done a better job saving the world.',
    secretWarsWatchlist:
      'Reed’s clash with Doom will likely drive the story once Reed’s memories break through Battleworld’s white cathedral illusion.',
    confidence: 'verified-mcu',
    sources: [
      'Marvel.com (Doomsday cast)',
      'Radio Times (Dec 2026 plot)',
      'ComicBookMovie (Dec 2026 finale)',
    ],
  },
  {
    id: 'sue-storm',
    characterOrTeam: 'Sue Storm / Invisible Woman',
    mcuActorOrGroup: 'Vanessa Kirby',
    group: 'fantastic-four',
    doomsdayStatus:
      'Joins the Earth-828 and Earth-616 diplomatic and planetary-defense effort against the incursions. Survives the collapse alongside her family and is preserved by Doom inside his collection chamber ahead of Battleworld’s rewriting.',
    comicCounterpart: 'Susan von Doom (Consort of Castle Doom)',
    comicDomainId: 'doomstadt',
    bridgeExplanation:
      'In the comics, the original Earth-616 Sue died during the Final Incursion as Reed’s lifeboat detached. On Battleworld, Doom replaced her with an alternate Sue who believed she was his wife and the mother of Franklin and Valeria, so recognizing 616 Reed hits her hard.',
    secretWarsWatchlist:
      'Since Doomsday kept Sue in Doom’s rewritten Battleworld court, watch for the classic comic turn: Sue breaking against Doom once she realizes her memories and family were stolen from Reed.',
    confidence: 'verified-mcu',
    sources: [
      'Forbes (Dec 2026 ending analysis)',
      'ComicBookMovie (Dec 2026 finale)',
    ],
  },
  {
    id: 'johnny-storm',
    characterOrTeam: 'Johnny Storm / Human Torch',
    mcuActorOrGroup: 'Joseph Quinn',
    group: 'fantastic-four',
    doomsdayStatus:
      'Helps prime a plasma cannon near the Baxter Building during the multiversal crisis before Earth-828’s collapse; survives into Doom’s collection chamber to be repurposed inside Battleworld.',
    comicCounterpart: 'Battleworld’s Living Sun',
    comicDomainId: 'the-sun',
    bridgeExplanation:
      'In Secret Wars (2015), God Emperor Doom punishes Johnny Storm by turning him into Battleworld’s literal artificial sun, burning in the sky above Doomstadt because he defied Victor’s order.',
    secretWarsWatchlist:
      'Watch Battleworld’s sky. Even if the MCU softens the body horror, Johnny serving as the sun (or breaking free during the final rebellion) is one of the best comic payoffs left to adapt.',
    confidence: 'verified-mcu',
    sources: [
      'Radio Times (Dec 2026 plot)',
      'ComicBookMovie (Dec 2026 finale)',
    ],
  },
  {
    id: 'ben-grimm',
    characterOrTeam: 'Ben Grimm / The Thing',
    mcuActorOrGroup: 'Ebon Moss-Bachrach',
    group: 'fantastic-four',
    doomsdayStatus:
      'Fights alongside Sue and the multiversal coalition during Earth-828’s defense; collected by Doom alongside Reed, Sue, Johnny, and Franklin as Battleworld is forged.',
    comicCounterpart: 'The Shield (Giant Living Wall)',
    comicDomainId: 'the-shield',
    bridgeExplanation:
      'In Secret Wars (2015), Doom convinced Ben Grimm that only his sacrifice kept monsters out of civilized Battleworld, sealing Ben as the gigantic stone wall called The Shield. When Thanos whispered that Reed was still alive, Ben stood up and tore the wall down.',
    secretWarsWatchlist:
      'When you look at the glowing emerald-gold barrier circling latitude -32° on this globe, think of comic Ben Grimm: Doom’s biggest defense may turn out to be a loyal friend lied to into holding the world together.',
    confidence: 'verified-mcu',
    sources: [
      'Radio Times (Dec 2026 plot)',
      'ComicBookMovie (Dec 2026 finale)',
    ],
  },
  {
    id: 'franklin-richards',
    characterOrTeam: 'Franklin Richards',
    mcuActorOrGroup: 'Earth-828 Child (Captured by Doom)',
    group: 'fantastic-four',
    doomsdayStatus:
      'Following his tease after The Fantastic Four: First Steps, Franklin is targeted and secured by Doctor Doom alongside Reed and the rest of the Fantastic Four in Doom’s Battleworld containment chamber.',
    comicCounterpart: 'Franklin von Doom (Prince of Castle Doom & Future Creator)',
    comicDomainId: 'doomstadt',
    bridgeExplanation:
      'In the comics, Franklin lives as Doom’s adopted son until Reed reclaims godhood from Molecule Man and hands the rebuilt multiverse to Franklin, who dreams new universes back into existence while Reed and Sue explore alongside him.',
    secretWarsWatchlist:
      'Franklin’s reality-warping powers make him the biggest wildcard for how the MCU resets its tangled universes after Secret Wars.',
    confidence: 'verified-mcu',
    sources: [
      'The Direct (Dec 2026 Franklin)',
      'ComicBookMovie (Dec 2026 finale)',
    ],
  },
  {
    id: 'valeria-richards',
    characterOrTeam: 'Valeria Richards (Comic Counterpart)',
    mcuActorOrGroup: 'Not confirmed in Doomsday',
    group: 'fantastic-four',
    doomsdayStatus:
      'Comic context only: Doomsday centers on Franklin Richards instead of Valeria, though Valeria remains central to Hickman’s Secret Wars if introduced or referenced in the sequel.',
    comicCounterpart: 'Valeria von Doom (Chief Scientist of the Foundation)',
    comicDomainId: 'doomstadt',
    bridgeExplanation:
      'In Hickman’s Secret Wars, Valeria is a standout figure in Castle Doom: a genius kid who calls Doom "father" and runs the Future Foundation’s investigations until she works out that her "Uncle" Doom actually broke reality to keep her alive.',
    secretWarsWatchlist:
      'Watch whether MCU Secret Wars adds a Battleworld daughter for Reed and Sue, or shifts Valeria’s detective role (exposing Doom’s lie) onto Franklin or Cassie Lang.',
    confidence: 'comic-canon',
  },

  // ── CLASSIC AVENGERS (7) ──────────────────────────────────────────────────
  {
    id: 'steve-rogers',
    characterOrTeam: 'Steve Rogers / "Nomad"',
    mcuActorOrGroup: 'Chris Evans',
    group: 'avengers',
    doomsdayStatus:
      'His Endgame choice to stay in the past with Peggy Carter, left unpruned by Loki’s relaxed TVA, kicks off the anomalies Doom blames for killing his family. At the end of Doomsday, while everyone else gets memory-wiped, Doom leaves Steve with his full memories and drops him into a Battleworld gladiator pit as crowds chant "Nomad."',
    comicCounterpart: 'Gladiator Steve Rogers (Greenland) & General Rogers (Warzone)',
    comicDomainId: 'greenland',
    bridgeExplanation:
      'Comic Secret Wars splits Steve Rogers across Battleworld: in Planet Hulk, a grizzled gladiator Steve rides Devil Dinosaur across Greenland to rescue Bucky Barnes; in Civil War, General Steve leads the Blue rebels inside The Warzone against Tony Stark.',
    secretWarsWatchlist:
      'Because Steve is deliberately left remembering the real multiverse, expect him to kick off the Battleworld underground, especially once he runs into the crashed Earth-1438 Tony Stark variant.',
    confidence: 'verified-mcu',
    sources: [
      'The Guardian (Dec 2026)',
      'Forbes (Dec 2026 ending analysis)',
    ],
  },
  {
    id: 'thor-corps',
    characterOrTeam: 'Thor Odinson & The Thor Corps',
    mcuActorOrGroup: 'Chris Hemsworth',
    group: 'avengers',
    doomsdayStatus:
      'Empowered by the Odinforce, Thor storms Doomstadt and tears off Doom’s mask, only to freeze at seeing Tony Stark’s face underneath. Doom takes the opening and kills him during the climax.',
    comicCounterpart: 'Unworthy Thor / The Thor Corps Police Force',
    comicDomainId: 'doomgard',
    bridgeExplanation:
      'In Secret Wars (2015), Thor Odinson dies fighting the Beyonders before Battleworld starts, yet Doom installs thousands of alternate-universe Thors in Doomgard as his hammer-wielding police force until Jane Foster’s Thor turns them against him.',
    secretWarsWatchlist:
      'Even with 616 Thor dead at Doom’s hands, comic canon keeps the hammer in play: watch for multiversal Thor variants policing Battleworld and a Thor Corps rebellion.',
    confidence: 'verified-mcu',
    sources: [
      'Forbes (Dec 2026 ending analysis)',
      'Primetimer (Dec 2026 casualties)',
    ],
  },
  {
    id: 'sam-wilson',
    characterOrTeam: 'Sam Wilson / Captain America',
    mcuActorOrGroup: 'Anthony Mackie',
    group: 'avengers',
    doomsdayStatus:
      'Leads Earth-616’s Avengers coalition alongside Shuri and Reed Richards to install incursion countermeasures and assault Doom’s Latverian fortress, before Doom neutralizes the assault force and collapses the remaining realities.',
    comicCounterpart: 'Captain America (All-New Avengers & Warzones)',
    comicDomainId: 'the-warzone',
    bridgeExplanation:
      'In Hickman’s Time Runs Out, Sam Wilson’s Captain America opposes the Illuminati’s brutal world-destroying pragmatism, keeping moral clarity alive even as heroes argue over who gets to survive.',
    secretWarsWatchlist:
      'On Battleworld, Sam’s leadership offers the cleanest bridge between the scattered classic Avengers and younger survivors rallying around Steve Rogers and the New Avengers.',
    confidence: 'verified-mcu',
    sources: [
      'Marvel.com (Doomsday cast)',
      'Radio Times (Dec 2026 plot)',
    ],
  },
  {
    id: 'loki-world-heart',
    characterOrTeam: 'Loki, God of Stories',
    mcuActorOrGroup: 'Tom Hiddleston',
    group: 'avengers',
    doomsdayStatus:
      'After relocating Steve and Peggy to shield them from TVA pruning as God of Stories, Loki’s looser timeline rules allow incursions to happen. Doom then rips the "World Heart" from Loki’s chest to power Battleworld’s creation.',
    comicCounterpart: 'Loki: Agent of Asgard & Cosmic Anchor',
    comicDomainId: 'doomgard',
    bridgeExplanation:
      'Comic Loki survives the end of Earth-616 in Al Ewing’s Last Days arc as the "God of Stories," bottling the tales of Asgard outside the ruined multiverse while Owen Reece acts as Doom’s power source.',
    secretWarsWatchlist:
      'Doomsday folded the cosmic-battery role directly onto Loki’s World Heart. Even off his throne, Loki still remembers every dying timeline, which makes him dangerous to Doom’s lie.',
    confidence: 'verified-mcu',
    sources: [
      'The Movie Spoiler (Dec 2026)',
      'Hollywood Life (Dec 2026 ending)',
    ],
  },
  {
    id: 'ant-man-cassie',
    characterOrTeam: 'Ant-Man (Scott Lang) & Cassie Lang',
    mcuActorOrGroup: 'Paul Rudd & Kathryn Newton',
    group: 'avengers',
    doomsdayStatus:
      'Scott Lang sacrifices himself on screen to shut down Doom’s plasma cannon in the Fantastic Four’s universe, leaving Cassie a final phone call disguised as a family cake recipe (widely read as a coded Quantum Realm survival plan).',
    comicCounterpart: 'Quantum Survivors / Young Avengers Legacy',
    comicDomainId: 'valley-of-doom',
    bridgeExplanation:
      'In the comics, Scott Lang fights with the Future Foundation while Cassie carries the Stature legacy. Battleworld also hides pockets outside Doom’s sightlines for refugees trying to wait out his reign.',
    secretWarsWatchlist:
      'Cassie’s "cake recipe" clue sets up an easy Quantum Realm hideout linking Young Avengers / Champions characters outside Doom’s memory wipe.',
    confidence: 'verified-mcu',
    sources: [
      'CinemaBlend (Dec 2026 Ant-Man)',
      'Gulf News (Dec 2026 cast)',
    ],
  },
  {
    id: 'shuri-black-panther',
    characterOrTeam: 'Black Panther / Shuri (vs. Comic T’Challa)',
    mcuActorOrGroup: 'Letitia Wright',
    group: 'avengers',
    doomsdayStatus:
      'Joins M’Baku and Sam Wilson in Wakanda’s frontline coalition assaulting Latveria; following the collapse of the remaining Earths, Shuri is captured inside Doom’s preservation chamber alongside the Fantastic Four.',
    comicCounterpart: 'T’Challa / King of the Dead (Infinity Gauntlet Wielder)',
    comicDomainId: 'egyptia',
    bridgeExplanation:
      'In Secret Wars (2015), T’Challa and Namor recover a stash of Infinity Gems hidden inside Sheriff Strange’s Isle of Agamotto. T’Challa wears a full Infinity Gauntlet against God Emperor Doom in issue #9, buying time for Reed and Owen Reece to end the war.',
    secretWarsWatchlist:
      'If the MCU adapts comic T’Challa’s "I am the King of the Dead" Infinity Gauntlet duel against Doom, Shuri (already inside Doom’s vault) is the obvious candidate alongside a multiversal T’Challa variant.',
    confidence: 'verified-mcu',
    sources: [
      'GamesRadar (Dec 2026 plot)',
      'ComicBookMovie (Dec 2026 finale)',
    ],
  },
  {
    id: 'shang-chi',
    characterOrTeam: 'Shang-Chi',
    mcuActorOrGroup: 'Simu Liu',
    group: 'avengers',
    doomsdayStatus:
      'Deploys plasma cannons with Sam Wilson and Reed Richards, then joins Magneto and Namor in a desperate climax using the Ten Rings to physically push colliding worlds apart. Never shown dying on screen; status left ambiguous heading into Secret Wars.',
    comicCounterpart: 'Shang-Chi, Exile of K’un-Lun',
    comicDomainId: 'k-un-lun',
    bridgeExplanation:
      'In the Master of Kung Fu Battleworld tie-in, an exiled Shang-Chi leads a shadow dojo rebellion inside the martial-arts domain of K’un-Lun to overthrow Emperor Zheng Zu and restore balance to the Ten Rings school.',
    secretWarsWatchlist:
      'With his Ten Rings echoing Battleworld’s cosmic beacons and his fate explicitly unconfirmed, expect Shang-Chi to resurface inside an eastern Battleworld enclave leading resistance fighters.',
    confidence: 'verified-mcu',
    sources: [
      'Radio Times (Dec 2026 plot)',
      'Primetimer (Dec 2026 fates)',
    ],
  },

  // ── NEW AVENGERS / THUNDERBOLTS (3) ───────────────────────────────────────
  {
    id: 'yelena-belova',
    characterOrTeam: 'Yelena Belova (New Avengers / Thunderbolts*)',
    mcuActorOrGroup: 'Florence Pugh',
    group: 'new-avengers',
    doomsdayStatus:
      'Leads the "New Avengerz" contingent fourteen months after Thunderbolts* (2025), helping coax Sentry into the fight and holding out against the colliding Earths. Last seen injured, with her fate open heading into Secret Wars.',
    comicCounterpart: 'Battleworld Resistance Operatives & Red Room Echoes',
    comicDomainId: 'the-warzone',
    bridgeExplanation:
      'Yelena wasn’t a headliner in Hickman’s 2015 main event, though street-level spies and survivors fill out Secret Wars tie-ins like Black Widow (Last Days) and Battleworld’s covert resistance cells.',
    secretWarsWatchlist:
      'Watch Yelena ground the story alongside Bucky and Steve on Battleworld, keeping ordinary tactics in the mix next to gods and reality warpers.',
    confidence: 'verified-mcu',
    sources: [
      'Lifestyle Asia (Dec 2026 cast)',
      'Mary & Blake (Dec 2026 recap)',
    ],
  },
  {
    id: 'bucky-us-agent',
    characterOrTeam: 'Bucky Barnes & U.S. Agent (with Red Guardian & Ghost)',
    mcuActorOrGroup: 'Sebastian Stan, Wyatt Russell, David Harbour & Hannah John-Kamen',
    group: 'new-avengers',
    doomsdayStatus:
      'Fight together representing the New Avengers roster during the multiversal assault. John Walker survives into the shifting Battleworld transition, while Red Guardian and Ghost face uncertain fates in the final incursion fallout.',
    comicCounterpart: 'Bucky Barnes (Greenland) & Battleworld Soldiers',
    comicDomainId: 'greenland',
    bridgeExplanation:
      'In the Planet Hulk Battleworld tie-in, rescuing a captured Bucky Barnes is what drives Gladiator Steve Rogers and Devil Dinosaur into Greenland’s colosseum, echoing Doomsday’s Infinity Vision Red Hulk/dinosaur teaser.',
    secretWarsWatchlist:
      'A reunion between memory-intact "Nomad" Steve Rogers and a Battleworld-trapped Bucky would adapt Planet Hulk’s core brotherhood arc.',
    confidence: 'verified-mcu',
    sources: [
      'https://en.wikipedia.org/wiki/Avengers:_Doomsday',
      'LADbible (Dec 2026 fates)',
    ],
  },
  {
    id: 'sentry-bob',
    characterOrTeam: 'Sentry / Bob Reynolds',
    mcuActorOrGroup: 'Lewis Pullman',
    group: 'new-avengers',
    doomsdayStatus:
      'Initially reluctant to enter the multiversal fight before Professor X, Yelena, and Gambit help pull him into the climax; his immense power clashes with the collapse of Earth-616 and Earth-828, feeding directly into the crisis.',
    comicCounterpart: 'The Void & Cosmic Heavyweights of Battleworld',
    comicDomainId: 'dystopia',
    bridgeExplanation:
      'Sentry sits out Hickman’s core nine-issue Secret Wars run, though Doom’s world regularly pits heavyweights (Hyperion, Maestro, Gladiator, Hulk armies) against one another, making an unstable powerhouse like Bob a real threat to Doom’s peace.',
    secretWarsWatchlist:
      'If God Emperor Doom forces Bob’s memory rewrite or unleashes the Void inside a Battleworld domain, Sentry becomes one of the few beings who could match Doom’s brute cosmic energy head-on.',
    confidence: 'verified-mcu',
    sources: [
      'The Movie Spoiler (Dec 2026)',
      'The Sacred Timeline (Dec 2026)',
    ],
  },

  // ── X-MEN / MULTIVERSAL (4) ───────────────────────────────────────────────
  {
    id: 'xavier-cyclops',
    characterOrTeam: 'Professor Charles Xavier & Cyclops',
    mcuActorOrGroup: 'Sir Patrick Stewart & James Marsden',
    group: 'x-men',
    doomsdayStatus:
      'Lead Earth-10005’s mutant defense against the oncoming incursion with Tobey Maguire’s Spider-Man universe; both die during the planetary collisions. Doomsday also includes a memorial title card honoring Sir Patrick Stewart following his passing on October 28, 2026.',
    comicCounterpart: 'Westchester X-Men & Phoenix-Egg Cyclops (Life Raft)',
    comicDomainId: 'westchester',
    bridgeExplanation:
      'In Secret Wars (2015), Earth-616 Cyclops sneaks onto the Life Raft fused with a Phoenix Egg. He briefly faces down God Emperor Doom before Doom snaps his neck in Secret Wars #4, sparking the Battleworld rebellion.',
    secretWarsWatchlist:
      'With the Fox X-Men given their send-off here, it remains open whether a younger recast Cyclops or Phoenix-powered variant takes Scott Summers’s stand against Doom.',
    confidence: 'verified-mcu',
    sources: [
      'SlashFilm (Dec 2026 X-Men fates)',
      'LA Times (Stewart tribute)',
    ],
  },
  {
    id: 'magneto',
    characterOrTeam: 'Magneto / Erik Lehnsherr',
    mcuActorOrGroup: 'Ian McKellen',
    group: 'x-men',
    doomsdayStatus:
      'Plays a cold early role destroying an opposing Earth to shield Earth-10005 before teaming with Shang-Chi and Namor to push back the final incursion. Rendered powerless and presumed lost in the collapse, leaving room for a Battleworld variant.',
    comicCounterpart: 'House of Magnus (Monarchy of M)',
    comicDomainId: 'monarchy-of-m',
    bridgeExplanation:
      'On Battleworld, Magneto rules the Monarchy of M, a royal mutant dynasty guarding a fragile peace against the Sentinel Territories and Apocalypse’s war machines.',
    secretWarsWatchlist:
      'Even if Earth-10005 Magneto fell, Doom has a taste for ironic monarchies, so an alternate Erik ruling a mutant kingdom on Battleworld is very plausible.',
    confidence: 'verified-mcu',
    sources: [
      'SlashFilm (Dec 2026 X-Men fates)',
      'ComicBook.com (Dec 2026 opening)',
    ],
  },
  {
    id: 'x-men-team',
    characterOrTeam: 'Beast, Nightcrawler, Mystique & Gambit',
    mcuActorOrGroup: 'Kelsey Grammer, Alan Cumming, Rebecca Romijn & Channing Tatum',
    group: 'x-men',
    doomsdayStatus:
      'Stand beside Xavier and Magneto as Earth-10005 fractures: Beast falls on-screen, Mystique is lost during Earth-10005’s collapse (no body recovered), Nightcrawler dies searching for her, and Gambit’s fate alongside Magneto remains unclear as Battleworld forms.',
    comicCounterpart: 'Apocalypse, Sentinel Territories & X-Men ’92 Domains',
    comicDomainId: 'domain-of-apocalypse',
    bridgeExplanation:
      'Battleworld has more mutant domains than any other Marvel corner (Westchester, Monarchy of M, Sentinel Territories, Mutopia, and Domain of Apocalypse), splitting X-Men variants across very different allegiances under Doom.',
    secretWarsWatchlist:
      'Because Mystique’s and Gambit’s bodies are never definitively shown, watch for both (and younger X-Men recasts) to emerge inside Battleworld’s mutant kingdoms.',
    confidence: 'verified-mcu',
    sources: [
      'Marvel.com (Doomsday cast)',
      'The Sacred Timeline (Dec 2026)',
    ],
  },
  {
    id: 'deadpool-wolverine',
    characterOrTeam: 'Deadpool & Wolverine',
    mcuActorOrGroup: 'Ryan Reynolds & Hugh Jackman',
    group: 'x-men',
    doomsdayStatus:
      'Appear in Doomsday’s opening incursion sequence, sent onto a colliding Earth to plant an antimatter device where they fight Tobey Maguire’s Spider-Man before getting swept into the collapse.',
    comicCounterpart: 'Old Man Logan & Deadpool’s Secret Secret Wars',
    comicDomainId: 'the-wastelands',
    bridgeExplanation:
      'On Battleworld, an aged Logan from The Wastelands makes a solo trek across domain borders through Perfection, The Deadlands, and Manhattan, while Wade Wilson crashes the original 1984 Secret Wars in fourth-wall chaos.',
    secretWarsWatchlist:
      'Expect Logan and Wade to work as Battleworld’s wildcards, crossing Doom’s forbidden borders where more disciplined Avengers hesitate.',
    confidence: 'verified-mcu',
    sources: [
      'GamesRadar (Dec 2026 cameos)',
      'Us Weekly (Dec 2026 cameos)',
    ],
  },

  // ── COSMIC / MYSTIC WILDCARDS (6) ─────────────────────────────────────────
  {
    id: 'doctor-strange',
    characterOrTeam: 'Doctor Strange',
    mcuActorOrGroup: 'Benedict Cumberbatch',
    group: 'cosmic-mystic',
    doomsdayStatus:
      'Tracked down, defeated, and frozen inside stasis in Doom’s vault/ark alongside Wong and Hulk so he cannot interfere with the collapse of the multiverse.',
    comicCounterpart: 'Sheriff Stephen Strange (Doom’s Right Hand & Secret Traitor)',
    comicDomainId: 'the-eye-of-agamotto',
    bridgeExplanation:
      'In Secret Wars (2015), Stephen Strange turns down godhood himself and lets Doom claim it. He works as Battleworld’s weary Sheriff while secretly hiding Earth-616’s Life Raft survivors and an Infinity Gauntlet on his Isle of Agamotto. When he finally frees them, Doom kills him.',
    secretWarsWatchlist:
      'The biggest comic hook still on the table: whether Doom releases Strange to act as his reluctant Battleworld Sheriff, giving him a chance to smuggle the heroes and Gauntlet into place.',
    confidence: 'verified-mcu',
    sources: [
      'Mashable (Dec 2026 Doom vault)',
      'LADbible (Dec 2026 captures)',
    ],
  },
  {
    id: 'scarlet-witch',
    characterOrTeam: 'Scarlet Witch / Wanda Maximoff',
    mcuActorOrGroup: 'Elizabeth Olsen',
    group: 'cosmic-mystic',
    doomsdayStatus:
      'Confirmed returned and resurrected by Doctor Doom after Multiverse of Madness; Doom admits she put up the hardest fight of anyone he targeted before draining/seizing her chaos magic ("Your power is mine") and locking her inside his ark.',
    comicCounterpart: 'Chaos Magic Nexus & House of M Legacy',
    comicDomainId: 'monarchy-of-m',
    bridgeExplanation:
      'Wanda didn’t drive Hickman’s 2015 main event, though she shaped the earlier House of M reality whose Battleworld kingdom sits beside Magneto’s throne. On Battleworld, chaos-level reality warpers are Doom’s worst problem.',
    secretWarsWatchlist:
      'If Wanda wakes inside Doom’s stasis ark with her chaos magic tied to Doom’s spellwork, she could blow open Battleworld’s entire illusion in a single "No more Battleworld" moment.',
    confidence: 'verified-mcu',
    sources: [
      'Mashable (Dec 2026 Doom vault)',
      'ComicBookMovie (Dec 2026 Wanda)',
    ],
  },
  {
    id: 'captain-marvel',
    characterOrTeam: 'Captain Marvel / Carol Danvers',
    mcuActorOrGroup: 'Brie Larson (with Monica Rambeau)',
    group: 'cosmic-mystic',
    doomsdayStatus:
      'Brings cosmic firepower against Doom’s incursion campaign, only to be captured alongside Monica Rambeau and sealed in Doom’s magical stasis prison to neutralize her energy.',
    comicCounterpart: 'Captain Marvel (Life Raft Survivor & Carol Corps Baron)',
    comicDomainId: 'hala-field',
    bridgeExplanation:
      'In Secret Wars (2015), Carol Danvers escapes the Final Incursion aboard the Life Raft and fights Doom in Manhattan, while an alternate Carol leads Battleworld’s air-force squadron, the Carol Corps, above the barricaded walls of Bar Sinister.',
    secretWarsWatchlist:
      'Watch for Carol and Monica escaping Doom’s ark together to rally Battleworld’s flying fleets and cosmic factions from space.',
    confidence: 'verified-mcu',
    sources: [
      'Mashable (Dec 2026 Doom vault)',
      'LADbible (Dec 2026 captures)',
    ],
  },
  {
    id: 'spider-man-multiverse',
    characterOrTeam: 'Spider-Man (616, Tobey Maguire & Miles Morales)',
    mcuActorOrGroup: 'Tom Holland & Tobey Maguire (Miles: comic-canon)',
    group: 'cosmic-mystic',
    doomsdayStatus:
      'Tobey Maguire’s Spider-Man appears in the opening incursion fight against Deadpool and Wolverine, while Tom Holland’s MCU Spider-Man is captured inside Doom’s stasis ark ahead of Secret Wars. Miles Morales has not debuted in live-action MCU yet.',
    comicCounterpart: 'Peter Parker (616) & Miles Morales (1610) — The Cheeseburger Heroes',
    comicDomainId: 'manhattan',
    bridgeExplanation:
      'Both Peter Parker and Miles Morales survive Earth-616 and Earth-1610’s destruction on the Life Raft. In a small twist across Secret Wars #6 and #9, Miles hands an eight-year-old pocket cheeseburger to a starving Owen Reece, saving his family and earning a place in the restored Earth-616.',
    secretWarsWatchlist:
      'Having multiple live-action Spider-Men inside Doom’s vault sets up a Manhattan team-up and keeps fans watching for any symbiote suit callback (1984 Secret Wars #8) or Miles Morales cameo.',
    confidence: 'verified-mcu',
    sources: [
      'Us Weekly (Dec 2026 cameos)',
      'LADbible (Dec 2026 captures)',
    ],
  },
  {
    id: 'the-maker',
    characterOrTeam: 'The Maker (Ultimate Reed Richards)',
    mcuActorOrGroup: 'Comic Counterpart (Not confirmed in Doomsday)',
    group: 'cosmic-mystic',
    doomsdayStatus:
      'Comic context only: Doomsday includes Pedro Pascal’s heroic Reed Richards from Earth-828, while evil multiversal Reed variant The Maker remains unannounced in live action.',
    comicCounterpart: 'The Maker (Reed Richards of Earth-1610)',
    comicDomainId: 'manhattan',
    bridgeExplanation:
      'An amoral, dome-helmeted Reed who survives on the Cabal’s Life Raft alongside Thanos, tries to out-scheme God Emperor Doom during the siege, and gets sliced into fragments across separate universes by Molecule Man, effectively making him immortal across the new multiverse.',
    secretWarsWatchlist:
      'Even if the MCU skips The Maker in favor of Earth-1438 Tony Stark as Doom’s dark mirror, knowing The Maker shows why 2015 Secret Wars is largely a battle of geniuses rather than just fists.',
    confidence: 'comic-canon',
  },
  {
    id: 'stark-1438-vs-doom',
    characterOrTeam: 'Earth-1438 Tony Stark Variant vs. Doom',
    mcuActorOrGroup: 'Robert Downey Jr. (Dual Role — Prediction)',
    group: 'cosmic-mystic',
    doomsdayStatus:
      'Doomsday’s mid-credits stinger shows a Stark Solutions escape pod crash-landing onto Battleworld with a Tony Stark variant from Earth-1438 who remembers the old multiverse. The Infinity Vision post-credits tease shows Red Hulks riding dinosaurs in a Savage Land-style domain.',
    comicCounterpart: 'Earth-616 Reed Richards / Armor Wars Tony Stark',
    comicDomainId: 'technopolis',
    bridgeExplanation:
      'Robert Downey Jr.’s mirror match doesn’t exist in the comics, where the main rivalry is heroic Reed Richards against Victor von Doom. Having Tony Stark face "himself" in Doom’s armor borrows both Reed’s foil role and the Iron Man hubris arc.',
    secretWarsWatchlist:
      'Prediction: RDJ vs. RDJ becomes Secret Wars’ main psychological matchup, pitting an altruistic Stark who remembers every sacrifice against a grieving Doom wearing his face, while a Savage Land Red Hulk uprising tears through Battleworld’s wilderness.',
    confidence: 'theory',
    sources: [
      "Tom's Guide (Dec 2026 credits)",
      'IGN (Infinity Vision stinger)',
    ],
  },
];
