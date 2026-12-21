import type { DomainRecord } from '../types/atlas';

/**
 * Complete official 2015 Marvel *Secret Wars* Battleworld atlas (Earth-15513).
 *
 * `DOMAINS` contains all 40 surface landmasses (#1–#40) arranged cleanly across the
 * 3D sphere so no two Voronoi cells crowd or overlap. Official map entry #41
 * (The Shield) is modeled in `ORBITAL_LANDMARKS` alongside Knowhere (moon),
 * The Sun (Johnny Storm), and subterranean Monster Metropolis so the 3D globe
 * renders The Shield as a true continuous fortified ring wall along latitude -32°.
 */
export const DOMAINS: DomainRecord[] = [
  // =========================================================================
  // #19 — POLAR CROWN & CAPITAL SEAT
  // =========================================================================
  {
    id: 'doomstadt',
    mapNumber: 19,
    name: 'Doomstadt',
    subtitle: 'Imperial Seat of God Emperor Doom',
    category: 'capital',
    lat: 70,
    lon: 0,
    radiusWeight: 1.32,
    colorHex: '#c9a45c',
    sourceReality: 'Earth-15513 (Latverian Prime)',
    inspiredEvent: 'Secret Wars (2015) Core',
    baron: 'Victor von Doom',
    baronTitle: 'God Emperor of Battleworld',
    summary:
      'Doomstadt sits at the north pole around Castle Doom\'s obsidian-and-gold spires and the roots of Yggdrasil. Victor rules here with Susan, Franklin, and Valeria, issuing decrees through the Thor Corps while keeping Owen Reece sealed beneath the marble floors as the battery powering Battleworld.',
    keyCharacters: [
      'god-emperor-doom',
      'susan-von-doom',
      'valeria-von-doom',
      'franklin-von-doom',
      'molecule-man',
      'black-swan',
    ],
    factions: ['doom-court', 'thor-corps', 'life-raft', 'cabal'],
    neighbors: ['higher-avalon', 'egyptia', 'doomgard', 'the-eye-of-agamotto', 'valley-of-doom'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'As the Final Incursion obliterates Earth-616 and Earth-1610, Victor channels stolen Beyonder fire through Owen Reece and anchors Yggdrasil at Battleworld\'s north pole.',
      reign:
        'Eight years of enforced order: Valeria runs the Future Foundation, Castle Doom stages public trials, and the Killiseum keeps unruly Barons busy.',
      siege:
        'Rebel armies cross the snowfields, Groot bursts through Yggdrasil, Doom kills Thanos in one strike, and Reed Richards confronts Victor inside Owen Reece\'s vault.',
    },
    comicIssues: ['Secret Wars #1–#9 (2015)', 'Secret Wars Journal #1', 'Thors #1–#4'],
    mcuTieSummary:
      'Robert Downey Jr. is confirmed as Victor von Doom / Doctor Doom in Avengers: Doomsday (Dec 2026). Castle Doomstadt is where the comics\' Secret Wars climax plays out.',
    mcuConfidence: 'verified-mcu',
    funFact:
      'Doomstadt sits directly on the corpse of Yggdrasil, until Star-Lord jams a Groot toothpick into its heart in Secret Wars #8.',
  },
  {
    id: 'doomgard',
    mapNumber: 14,
    name: 'Doomgard',
    subtitle: 'Precinct Citadel of the Thor Corps',
    category: 'northern',
    lat: 69,
    lon: 114,
    radiusWeight: 1.15,
    colorHex: '#6da5bf',
    sourceReality: 'Earth-15513 (Asgardian Precinct)',
    inspiredEvent: 'Thors (2015)',
    baron: 'King Thor',
    baronTitle: 'Commander of the Thor Corps',
    summary:
      'A frost-rimmed fortress that houses the barracks, courthouse, and temple for hundreds of alternate-universe Thors. Every hammer-bearer on Battleworld swears loyalty to Doom here, policing borders and punishing heresy until detectives start finding dead Jane Fosters across the realms.',
    keyCharacters: ['king-thor', 'odinson-thor', 'jane-foster-thor', 'beta-ray-bill'],
    factions: ['thor-corps', 'doom-court'],
    neighbors: ['doomstadt', 'dystopia', 'greenland', 'weirdworld', 'king-james-england'],
    phaseNotes: {
      incursion:
        'Doom gathers surviving worthy hammer-bearers from collapsed realities, wiping their cosmic memories and consecrating Doomgard as Battleworld\'s peacekeeping citadel.',
      reign:
        'Precinct One patrols from Greenland to Bar Sinister while Detective Odinson and Beta Ray Bill investigate the Jane Foster murders.',
      siege:
        'Earth-616 Jane Foster reveals herself inside the Thor Corps, sparking a mutiny that turns Doom\'s own police force against Castle Doom.',
    },
    comicIssues: ['Thors #1–#4 (2015)', 'Secret Wars #2, #7'],
    mcuTieSummary:
      'Comics canon only. Chris Hemsworth returns in Avengers: Doomsday (Dec 2026), which has kept fans speculating about Thor Corps variants.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Battleworld\'s Thor Corps includes Frog Thor (Throg), Groot Thor, Beta Ray Bill, Storm-as-Thor, and Ultimate Thor working shifts like Homicide detectives.',
  },
  {
    id: 'the-eye-of-agamotto',
    mapNumber: 18,
    name: 'The Eye of Agamotto',
    subtitle: 'Hidden Isle of Sheriff Strange',
    category: 'northern',
    lat: 68,
    lon: -104,
    radiusWeight: 1.05,
    colorHex: '#a38950',
    sourceReality: 'Earth-15513 (Agamotto Sanctum)',
    inspiredEvent: 'Secret Wars #3–#6 (2015)',
    baron: 'Stephen Strange',
    baronTitle: 'Sheriff of Battleworld',
    summary:
      'Hidden in golden mist across the northern sea, this island holds the private sanctum of Sheriff Strange, Battleworld\'s chief magistrate and Doom\'s only friend. Beneath its garden pools sit contraband relics from the dead Multiverse, including Earth-616\'s Infinity Gauntlet.',
    keyCharacters: ['sheriff-strange', 'black-panther', 'namor'],
    factions: ['doom-court', 'cosmic', 'life-raft'],
    neighbors: ['doomstadt', 'domain-of-apocalypse', 'technopolis', 'k-un-lun', 'valley-of-doom'],
    phaseNotes: {
      incursion:
        'After refusing the Beyonders\' power alongside Doom, Stephen Strange raises this mist-veiled island to preserve fragile relics from the vanished Earth-616.',
      reign:
        'Strange settles Baron disputes from here while keeping the unopened 616 Life Raft in arcane stasis, right alongside a working Infinity Gauntlet.',
      siege:
        'After Strange\'s execution, T\'Challa and Namor slip into the unguarded sanctum and claim the Gauntlet and the Siege Courageous to start the final war.',
    },
    comicIssues: ['Secret Wars #3–#6 (2015)', 'Secret Wars: Battleworld #1'],
    mcuTieSummary:
      'Comics canon only: Strange\'s hidden vault explains how Black Panther shows up at Castle Doom wearing an Infinity Gauntlet.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Strange hid the 616 Infinity Gauntlet here despite Doom\'s claim that nothing from the old worlds survived. It still works because Doomstadt itself sits on salvaged 616 soil.',
  },

  // =========================================================================
  // NORTHERN KINGDOM BELT (10 realms)
  // =========================================================================
  {
    id: 'greenland',
    mapNumber: 1,
    name: 'Greenland',
    subtitle: 'Tribal Wastes of the Gamma Hulks',
    category: 'northern',
    lat: 46,
    lon: 94,
    radiusWeight: 1.15,
    colorHex: '#3f734f',
    sourceReality: 'Earth-71612',
    inspiredEvent: 'Planet Hulk (2006 / 2015)',
    baron: 'The Red King',
    baronTitle: 'Baron of Greenland',
    summary:
      'A volcanic jungle ruled by tribal Hulks and the Red King. Outside the walled arena cities, nothing survives for long; travelers who wander off the roads get hunted across sulfur canyons full of gamma-mutated beasts, gladiators, and feuding Hulk clans.',
    keyCharacters: ['red-king', 'gladiator-rogers'],
    factions: ['doom-court', 'avengers-legacy', 'rebels'],
    neighbors: ['doomgard', 'dystopia', 'weirdworld', 'the-regency', 'spider-island'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Salvaged from a Planet Hulk timeline where the Sakaar arena spilled over onto Earth itself, Doom fused Greenland along Battleworld\'s northeastern highlands.',
      reign:
        'Gladiator Steve Rogers rides Devil Dinosaur beside Doc Green through the gamma wastes to rescue Bucky Barnes from the Red King\'s execution pit.',
      siege:
        'After the Red King falls, Greenland\'s Hulk packs fracture into roaming warbands refusing to answer Castle Doom\'s emergency summons.',
    },
    comicIssues: ['Planet Hulk #1–#5 (2015)', 'Secret Wars: Battleworld #2'],
    mcuTieSummary:
      'Comics-only callback to Planet Hulk, whose Sakaar arena look already inspired Thor: Ragnarok.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Here, Bucky Barnes is a prisoner of the Red King in a realm overrun by hundreds of mindless gamma Hulks.',
  },
  {
    id: 'dystopia',
    mapNumber: 2,
    name: 'Dystopia',
    subtitle: 'Bronze Ruins of the Maestro',
    category: 'northern',
    lat: 46,
    lon: 58,
    radiusWeight: 1.1,
    colorHex: '#8d6c3e',
    sourceReality: 'Earth-69413',
    inspiredEvent: 'Future Imperfect (1992 / 2015)',
    baron: 'The Maestro',
    baronTitle: 'Baron of Dystopia',
    summary:
      'Under thick amber dust, Dystopia is a ruin of fallen domes where the aging Maestro displays trophies taken from dead heroes. Everyone there knows he obeys Doom only until he gets his hands on the Destroyer armor to make a play for the throne.',
    keyCharacters: ['maestro'],
    factions: ['doom-court', 'rebels', 'cabal'],
    neighbors: ['doomgard', 'egyptia', 'greenland', 'bar-sinister', 'spider-island'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Carved directly from Peter David\'s Future Imperfect nightmare, Dystopia retained its scarred bronze skyline and the Maestro\'s secret trophy vault.',
      reign:
        'Ruby Summers and rebel guerrillas fight the Maestro\'s armored enforcers while he plots against Victor over Odin\'s hidden Destroyer armor.',
      siege:
        'The Maestro joins the opportunistic march north on Castle Doom alongside forces from Bar Sinister and the Insurgency.',
    },
    comicIssues: ['Future Imperfect #1–#5 (2015)', 'Secret Wars #6–#7'],
    mcuTieSummary:
      'Comics canon only. A spotlight for the Maestro, one of the Hulk villains fans ask about most.',
    mcuConfidence: 'comic-canon',
    funFact:
      'The Maestro\'s trophy room holds Captain America\'s cracked shield, the Silver Surfer\'s board, and Wolverine\'s adamantium skeleton from a timeline older than Battleworld.',
  },
  {
    id: 'domain-of-apocalypse',
    mapNumber: 3,
    name: 'Domain of Apocalypse',
    subtitle: 'Survival Pyramids of En Sabah Nur',
    category: 'northern',
    lat: 45,
    lon: -122,
    radiusWeight: 1.18,
    colorHex: '#355c56',
    sourceReality: 'Earth-51518',
    inspiredEvent: 'Age of Apocalypse (1995 / 2015)',
    baron: 'Apocalypse',
    baronTitle: 'Baron of New Cairo',
    summary:
      'Obsidian pyramids cut through copper skies over mutant strongholds ruled by En Sabah Nur\'s survival-of-the-fittest law. The strong dine with the Four Horsemen while hunted humans and underground X-Men try to stay alive.',
    keyCharacters: ['apocalypse', 'proxima-midnight'],
    factions: ['x-men', 'doom-court'],
    neighbors: ['the-eye-of-agamotto', 'technopolis', 'k-un-lun', 'the-city', 'utopolis'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Doom salvaged the bloodiest stretch of Age of Apocalypse, freezing En Sabah Nur\'s conquest just short of total human extinction.',
      reign:
        'Apocalypse polices his mutant realm rigidly, keeping Magneto\'s X-Men rebels underground while managing tense borders with Doomstadt.',
      siege:
        'Called in to defend Doom\'s throne, Apocalypse\'s Horsemen fight Cabal assassins including Corvus Glaive and Proxima Midnight.',
    },
    comicIssues: ['Age of Apocalypse #1–#5 (2015)', 'Secret Wars #2, #7'],
    mcuTieSummary:
      'Comics canon only, separate from Fox\'s X-Men movies. X-Men characters do return in Avengers: Doomsday (Dec 2026).',
    mcuConfidence: 'comic-canon',
    funFact:
      'The domain\'s capital is called New Cairo, echoing Apocalypse\'s ancient Egyptian origins across millennia.',
  },
  {
    id: 'egyptia',
    mapNumber: 4,
    name: 'Egyptia',
    subtitle: 'Gilded Sands of Khonshu & Bast',
    category: 'northern',
    lat: 45,
    lon: 22,
    radiusWeight: 1.12,
    colorHex: '#b38b47',
    sourceReality: 'Earth-51910',
    inspiredEvent: 'Forever Yesterday (1991)',
    baron: 'Khonshu & Bast',
    baronTitle: 'Divine Co-Rulers of Egyptia',
    summary:
      'Futuristic pyramids stand over dark dunes in a realm where Egyptian gods never gave up their thrones. Guarded by Moon Knights and jackal priests, Egyptia is where Black Panther and Namor land after Sheriff Strange\'s fatal spell scatters the survivors.',
    keyCharacters: ['black-panther', 'namor'],
    factions: ['doom-court', 'rebels', 'life-raft'],
    neighbors: ['doomstadt', 'higher-avalon', 'dystopia', '2099', 'manhattan', 'bar-sinister'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Assembled from the alternate Forever Yesterday timeline alongside ancient lunar temples, Egyptia merged antique majesty with hard-edged mutant servitude.',
      reign:
        'Khonshu\'s priestly knights patrol the canals while enslaved mutants toil beneath gilded obelisks honoring Doom and the pharaonic pantheon.',
      siege:
        'T\'Challa and Namor awaken here after Strange scatters the Life Raft, forging their truce and uncovering the secret passage back to Strange\'s hidden Infinity Gauntlet.',
    },
    comicIssues: ['Secret Wars #5–#6 (2015)', 'Secret Wars Journal #2'],
    mcuTieSummary:
      'Comics canon only. Folds Moon Knight (Khonshu) and Black Panther (Bast) mythology into one kingdom.',
    mcuConfidence: 'comic-canon',
    funFact:
      'In Secret Wars Journal #2, Egyptia\'s Moon Knights police the midnight pyramid quarries as werewolves.',
  },
  {
    id: 'technopolis',
    mapNumber: 5,
    name: 'Technopolis',
    subtitle: 'The Plague-Armored Iron Metropolis',
    category: 'northern',
    lat: 44,
    lon: -86,
    radiusWeight: 1.05,
    colorHex: '#4f6d82',
    sourceReality: 'Earth-12311',
    inspiredEvent: 'Armor Wars (1987 / 2015)',
    baron: 'Tony Stark',
    baronTitle: 'Baron of Technopolis',
    summary:
      'A steel-and-gold city plagued by an airborne virus that kills anyone unsealed. Every citizen wears powered armor just to breathe, pitting Tony Stark against his brother Arno as Grand Marshal James Rhodes tries to keep order.',
    keyCharacters: ['baron-tony-stark'],
    factions: ['doom-court', 'avengers-legacy'],
    neighbors: ['the-eye-of-agamotto', 'domain-of-apocalypse', 'valley-of-doom', 'the-city', 'the-warzone'],
    phaseNotes: {
      incursion:
        'Earth-12311\'s virus-ravaged world survived the Final Incursion intact, sealed behind environmental domes on the northwest continent.',
      reign:
        'Spymaster murders ignite a paranoid investigation by Rhodey, exposing whether Tony or Arno Stark engineered the city\'s airborne curse.',
      siege:
        'Supply conduits linking Technopolis to The Warzone crack under rebel air raids as Stark factions choose sides against Castle Doom.',
    },
    comicIssues: ['Armor Wars #1–#5 (2015)'],
    mcuTieSummary:
      'Comics-only take on Armor Wars, separate from any MCU Armor Wars project.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Even babies and street vendors inside Technopolis wear life-support armor; Doom\'s border police refuse entry without bio-seal clearance.',
  },
  {
    id: 'valley-of-doom',
    mapNumber: 6,
    name: 'Valley of Doom',
    subtitle: 'Timely Frontier of 1872',
    category: 'western',
    lat: 40,
    lon: -52,
    radiusWeight: 1.0,
    colorHex: '#8c5d38',
    sourceReality: 'Earth-51920',
    inspiredEvent: '1872 (2015)',
    baron: 'Governor Roxxon',
    baronTitle: 'Frontier Magistrate (opposing Sheriff Rogers)',
    summary:
      'Red-rock canyons surround the boomtown of Timely, an Old West realm where Mayor Wilson Fisk hires Bullseye, Tony Stark drinks away his inventions, Red Wolf rides the plains, and Sheriff Steve Rogers keeps the peace with six-shooters.',
    keyCharacters: ['general-rogers'],
    factions: ['rebels', 'avengers-legacy'],
    neighbors: ['doomstadt', 'the-eye-of-agamotto', 'technopolis', 'higher-avalon', 'the-warzone', 'arcadia'],
    phaseNotes: {
      incursion:
        'Frozen permanently in the frontier dusk of 1872, Timely\'s wooden saloons and iron tracks were welded straight between Technopolis and Higher Avalon.',
      reign:
        'Sheriff Steve Rogers stares down Mayor Fisk\'s dam project alongside Red Wolf, uncovering corporate corruption backing Governor Roxxon.',
      siege:
        'Outlaw couriers ride border canyons carrying forbidden pamphlets dropped by Maximus the Prophet toward The Wastelands.',
    },
    comicIssues: ['1872 #1–#4 (2015)'],
    mcuTieSummary:
      'Comics-only Western named after Timely Comics, Marvel\'s 1939 predecessor.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Valley of Doom\'s breakout hero, Red Wolf, crossed over into Earth-616 after Secret Wars ended and headlined his own solo comic.',
  },
  {
    id: 'higher-avalon',
    mapNumber: 15,
    name: 'Higher Avalon',
    subtitle: 'Arthurian Stronghold of Captain Britain',
    category: 'northern',
    lat: 43,
    lon: -18,
    radiusWeight: 1.08,
    colorHex: '#3e6282',
    sourceReality: 'Earth-81518',
    inspiredEvent: 'Captain Britain / Secret Wars #2',
    baron: 'Brian Braddock',
    baronTitle: 'Baron of Higher Avalon',
    summary:
      'Stone towers and misty moors sit directly below Doomstadt\'s south slope. Ruled by Brian Braddock with Meggan and the scheming Jamie Braddock, Higher Avalon is Battleworld\'s chivalric borderland and home to one of its earliest royal scandals.',
    keyCharacters: ['brian-braddock'],
    factions: ['doom-court', 'avengers-legacy'],
    neighbors: ['doomstadt', 'egyptia', 'valley-of-doom', 'manhattan', 'arcadia'],
    phaseNotes: {
      incursion:
        'Forged from remnants of Otherworld and British alternate realities, Higher Avalon anchors Doomstadt\'s direct western frontier approach.',
      reign:
        'Accused of treasonous plotting by his own brother Jamie, Brian Braddock faces judgment in Castle Doom while Meggan pleads for mercy.',
      siege:
        'Avalon\'s knights gather along the ridge, split between loyalists defending Doom and rebels marching south toward Manhattan.',
    },
    comicIssues: ['Secret Wars #2, #4 (2015)', 'Secret Wars: Battleworld #3'],
    mcuTieSummary:
      'Comics canon only. Sets up the Braddock family feud early in Secret Wars.',
    mcuConfidence: 'comic-canon',
    funFact:
      'In Secret Wars #2, Doom lets Jamie Braddock take Brian\'s punishment and throws him over The Shield into the Deadlands.',
  },
  {
    id: 'weirdworld',
    mapNumber: 10,
    name: 'Weirdworld',
    subtitle: 'Arcane Archipelago of Floating Isles',
    category: 'northern',
    lat: 43,
    lon: 130,
    radiusWeight: 1.15,
    colorHex: '#2f8274',
    sourceReality: 'Earth-15238',
    inspiredEvent: 'Weirdworld (2015)',
    baron: 'Morgan le Fay',
    baronTitle: 'Witch Queen of Weirdworld',
    summary:
      'Floating basalt islands drift above bioluminescent emerald swamps and jagged crystal seas where physics surrenders to sword-and-sorcery. Ruled by the Witch Queen Morgan le Fay against Jennifer Kale\'s Swamp Queen, Weirdworld traps lost wanderers like Arkon beneath golden auroras.',
    keyCharacters: ['arkon', 'morgan-le-fay'],
    factions: ['cosmic', 'doom-court'],
    neighbors: ['doomgard', 'greenland', 'king-james-england', 'the-regency', 'arachnia'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Swept together from a dozen mystical fragments across the dying Multiverse, Weirdworld sits in perpetual hallucinatory twilight.',
      reign:
        'Arkon of Polemachus hacks past goblin kings, Man-Thing legions, and floating dragon citadels trying to reach a kingdom Doom never saved.',
      siege:
        'Arcane ley-lines linking Weirdworld to the Eye of Agamotto flicker wildly as reality thins across Battleworld\'s eastern rim.',
    },
    comicIssues: ['Weirdworld #1–#5 (2015)', 'Secret Wars: Battleworld #4'],
    mcuTieSummary:
      'Cult comics run drawn by Mike Del Mundo. No MCU tie-in, though fans often point to it for how strange multiversal visuals can get.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Weirdworld proved so beloved it survived Battleworld intact inside the restored Earth-616 reality as an island inside the Bermuda Triangle.',
  },
  {
    id: 'king-james-england',
    mapNumber: 9,
    name: 'King James\' England',
    subtitle: 'Jacobean Realm of Marvel 1602',
    category: 'northern',
    lat: 44,
    lon: 166,
    radiusWeight: 1.02,
    colorHex: '#685942',
    sourceReality: 'Earth-311',
    inspiredEvent: 'Marvel 1602 (2003) / Angela: Witch Hunter',
    baron: 'King James I',
    baronTitle: 'Monarch of England (Earth-311)',
    summary:
      'Cobblestone streets, globe theaters, and candlelit galleons preserve Neil Gaiman\'s 1602 Marvel world under King James\' wary eye. Witch-hunters Angela and Sera stalk faustian changelings across plague-haunted alleys while Elizabethan heroes hide powers behind doublets and cloaks.',
    keyCharacters: ['sheriff-strange'],
    factions: ['doom-court', 'cosmic'],
    neighbors: ['doomgard', 'weirdworld', 'k-un-lun', 'arachnia', 'marville'],
    phaseNotes: {
      incursion:
        'The anachronistic timeline of Earth-311, pushed four centuries early by a time-displaced Steve Rogers, survives intact on Battleworld\'s far northern arc.',
      reign:
        'Witch-hunter Angela executes dark pacts across London while Bardic whispers tell of forgotten worlds beyond the royal map.',
      siege:
        'Galleons watch the western horizon light up as Battleworld\'s golden seams begin snapping across the polar sea.',
    },
    comicIssues: ['1602 Witch Hunter Angela #1–#4 (2015)', 'Marvel 1602 (2003)'],
    mcuTieSummary:
      'Comics canon only, though Earth-311 inspired the Elizabethan episode of What If...? Season 2.',
    mcuConfidence: 'comic-canon',
    funFact:
      'King James\' England includes Jacobean versions of the Guardians of the Galaxy styled as a traveling theatrical troupe.',
  },
  {
    id: 'k-un-lun',
    mapNumber: 11,
    name: 'K\'un-Lun',
    subtitle: 'Empire of the Thirteen Chambers',
    category: 'northern',
    lat: 41,
    lon: -158,
    radiusWeight: 1.05,
    colorHex: '#9c783d',
    sourceReality: 'Earth-13116',
    inspiredEvent: 'Master of Kung Fu (2015)',
    baron: 'Zheng Zu',
    baronTitle: 'Emperor of K\'un-Lun',
    summary:
      'Jade pagodas sit above training courtyards where martial arts schools rule like feudal houses. Every decade Emperor Zheng Zu runs the Thirteen Chambers tournament, until his disgraced son Shang-Chi comes back from exile.',
    keyCharacters: ['shang-chi'],
    factions: ['rebels', 'cosmic', 'doom-court'],
    neighbors: ['the-eye-of-agamotto', 'domain-of-apocalypse', 'king-james-england', 'new-mars', 'utopolis'],
    phaseNotes: {
      incursion:
        'Welded from a wuxia-infused Earth-13116 reality, K\'un-Lun stands untouched by firearms or armored knights along the northwest ridge.',
      reign:
        'Shang-Chi masters the outlawed Ten Rings style beside Red Sai and Razorfist, fighting past lethal masters to challenge his father.',
      siege:
        'Victorious inside the Thirteen Chambers, Shang-Chi reforms K\'un-Lun\'s clans just as distant Siege beacons burn along the horizon.',
    },
    comicIssues: ['Master of Kung Fu #1–#4 (2015)'],
    mcuTieSummary:
      'Simu Liu (Shang-Chi) is confirmed for Avengers: Doomsday (Dec 2026). In the comics, Secret Wars remakes K\'un-Lun as a Ten Rings wuxia tournament.',
    mcuConfidence: 'verified-mcu',
    funFact:
      'Here the "Ten Rings" are ten forbidden martial arts techniques rather than metal wrist-bands.',
  },

  // =========================================================================
  // CORE EQUATORIAL / HERO BELT (12 realms)
  // =========================================================================
  {
    id: 'manhattan',
    mapNumber: 20,
    name: 'Kingdom of Manhattan',
    subtitle: 'Stitched Twin Core of Earth-616 & Earth-1610',
    category: 'core',
    lat: 20,
    lon: -10,
    radiusWeight: 1.35,
    colorHex: '#28a97b',
    sourceReality: 'Earth-616 + Earth-1610 + New Attilan',
    inspiredEvent: 'Ultimate End & Inhumans: Attilan Rising',
    baron: 'Medusa',
    baronTitle: 'Baroness of New Attilan (shared sectors)',
    summary:
      'Manhattan is where surviving neighborhoods of Earth-616 and Earth-1610 collide down dividing avenues beside Inhuman New Attilan, with Monster Metropolis right underneath. Rebels pack the Quiet Room while heroes run into alternate versions of themselves.',
    keyCharacters: [
      'reed-richards-616',
      'the-maker',
      'miles-morales',
      'peter-parker-616',
      'medusa',
      'black-bolt',
      'star-lord',
      'groot',
      'maximus',
    ],
    factions: ['life-raft', 'rebels', 'spider-totems', 'cabal', 'doom-court'],
    neighbors: [
      'higher-avalon',
      'egyptia',
      '2099',
      'monarchy-of-m',
      'the-wastelands',
      'arcadia',
    ],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Ground zero of the Final Incursion: Earth-616 and Earth-1610 collide directly over New York Harbor as the 616 Life Raft and the Maker\'s Ark tear skyward.',
      reign:
        'Twin Peters, twin Tonys, and wary Inhumans endure fragile coexistence under Baroness Medusa while Star-Lord plays lounge music and Black Bolt hides rebels inside the Quiet Room.',
      siege:
        'Reed Richards, Miles Morales, and Peter Parker slip back onto familiar avenues before pushing north to Castle Doom as Ultimate and 616 armies shatter the truce.',
    },
    comicIssues: ['Secret Wars #1, #5–#8', 'Ultimate End #1–#5', 'Inhumans: Attilan Rising #1–#5'],
    mcuTieSummary:
      'Comics canon centerpiece where Earth-616 and the Ultimate Universe overlap. Frequently brought up in MCU multiverse-collision theories.',
    mcuConfidence: 'comic-canon',
    funFact:
      'On the official 2015 map, Domain #20 is subdivided into four stacked zones: 20A New Attilan, 20B Manhattan-616, 20C Manhattan-1610, and 20D Monster Metropolis underground.',
  },
  {
    id: '2099',
    mapNumber: 27,
    name: '2099',
    subtitle: 'Alchemax Megaspire Dystopia',
    category: 'core',
    lat: 17,
    lon: 22,
    radiusWeight: 1.12,
    colorHex: '#2f6e78',
    sourceReality: 'Earth-23291',
    inspiredEvent: 'Secret Wars 2099 (2015)',
    baron: 'Miguel Stone',
    baronTitle: 'CEO of Alchemax & Baron of 2099',
    summary:
      'Rain-soaked neo-gothic towers rise through smog in a city run outright by Alchemax. Baron Miguel Stone deploys corporate Avengers 2099 (Iron Man, Black Widow, Hawkeye, and Captain America) to crush street cults and guard the chronal border with Manhattan.',
    keyCharacters: ['spider-man-2099'],
    factions: ['spider-totems', 'avengers-legacy', 'cosmic'],
    neighbors: ['egyptia', 'bar-sinister', 'manhattan', 'monarchy-of-m', 'sentinel-territories'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Pulled from an alternate cyberpunk timeline orbiting Earth-928\'s legacy, Nueva York attaches directly to Manhattan\'s eastern flank.',
      reign:
        'Miguel Stone\'s corporate Avengers battle the Defenders 2099 and Mayan-armored rebels beneath holographic gold Alchemax spires.',
      siege:
        'Alchemax lockdown protocols fail when chronal seam pulses ripple eastward from Manhattan\'s twin-universe clash.',
    },
    comicIssues: ['Secret Wars 2099 #1–#5 (2015)'],
    mcuTieSummary:
      'Comics canon only, separate from Sony\'s animated Spider-Verse films.',
    mcuConfidence: 'comic-canon',
    funFact:
      '2099\'s Captain America (Roberta Mendez) lives a double life and forgets she is a winged, shield-slinging hero whenever her corporate trigger phrase wears off.',
  },
  {
    id: 'bar-sinister',
    mapNumber: 36,
    name: 'Bar Sinister',
    subtitle: 'Decadent Clone Court of Sinister London',
    category: 'core',
    lat: 20,
    lon: 50,
    radiusWeight: 1.08,
    colorHex: '#8a3e3c',
    sourceReality: 'Earth-21919',
    inspiredEvent: 'Secret Wars #2, #5–#6 (Sinister London)',
    baron: 'Mister Sinister',
    baronTitle: 'Baron of Bar Sinister',
    summary:
      'Gaslit Victorian estates hide genetics labs inside Sinister London, where pale aristocrats share Nathaniel Essex\'s smirk and churn out disposable clone armies. Playing both sides between Doom and Thanos, Bar Sinister becomes the Cabal\'s secret staging ground.',
    keyCharacters: ['mister-sinister', 'thanos', 'corvus-glaive', 'proxima-midnight', 'terrax'],
    factions: ['cabal', 'doom-court', 'x-men'],
    neighbors: ['egyptia', 'dystopia', '2099', 'spider-island', 'sentinel-territories', 'mutopia'],
    phaseNotes: {
      incursion:
        'Sinister preserved a gilded nightmare of endless clones along Battleworld\'s eastern core, quickly spotting opportunity inside Doom\'s new order.',
      reign:
        'Caught mocking Baron Braddock in Castle Doom, Sinister cuts quiet deals with the Cabal and hides Thanos\'s survivors behind velvet curtains.',
      siege:
        'Carol Danvers crashes here during Strange\'s scatter spell, while Sinister commits his clone armies directly to Thanos\'s march toward The Shield.',
    },
    comicIssues: ['Secret Wars #2, #5–#7 (2015)'],
    mcuTieSummary:
      'Comics canon only. A major run for Mister Sinister, who X-Men fans have long wanted on screen.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Mister Sinister\'s flamboyant Victorian cape in Secret Wars hides surgical clones of himself ready to absorb fatal blows during Castle Doom\'s court debates.',
  },
  {
    id: 'spider-island',
    mapNumber: 7,
    name: 'Spider-Island',
    subtitle: 'Web-Choked Domain of the Spider-Queen',
    category: 'eastern',
    lat: 18,
    lon: 78,
    radiusWeight: 1.0,
    colorHex: '#944a45',
    sourceReality: 'Earth-19919',
    inspiredEvent: 'Spider-Island (2011 / 2015)',
    baron: 'Adriana Soria',
    baronTitle: 'The Spider-Queen, Baroness',
    summary:
      'Silk-draped skyscrapers loom over a Manhattan where the 2011 spider-plague never ended. Millions of citizens mutated into howling Man-Spiders under Baroness Adriana Soria. Only Agent Venom stands against her, leading a squad turned into Hulk, Captain America, and Iron Man variants.',
    keyCharacters: ['spider-queen'],
    factions: ['spider-totems', 'doom-court'],
    neighbors: ['dystopia', 'greenland', 'bar-sinister', 'the-regency', 'mutopia', 'westchester'],
    phaseNotes: {
      incursion:
        'Preserved at the apex of the Spider-Queen\'s triumph, this webbed island formed directly north of Mutopia and Westchester.',
      reign:
        'Agent Venom Flash Thompson wages desperate rooftop guerrilla strikes to liberate Peter Parker and undo Soria\'s hive mutation.',
      siege:
        'Stray web-tethers flicker along the western seam as Spider-Realms answer the ripple from Manhattan\'s rebellion.',
    },
    comicIssues: ['Spider-Island #1–#5 (2015)'],
    mcuTieSummary:
      'Comics-only "what if the villain won" sequel to Dan Slott\'s 2011 Spider-Island event.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Agent Venom cures Vision, Sharon Carter, and Peter Parker by deliberately mutating them with Lizard serum and vampire magic to counter the Spider-Queen\'s pheromone control.',
  },
  {
    id: 'the-regency',
    mapNumber: 8,
    name: 'The Regency',
    subtitle: 'Surveillance City of Renew Your Vows',
    category: 'eastern',
    lat: 17,
    lon: 106,
    radiusWeight: 1.0,
    colorHex: '#a85d4d',
    sourceReality: 'Earth-18119',
    inspiredEvent: 'Amazing Spider-Man: Renew Your Vows (2015)',
    baron: 'Augustus Roman',
    baronTitle: 'The Regent, Baron',
    summary:
      'Under constant scanner grids, Augustus Roman hunted and siphoned every superhero\'s power into cryo-tanks until only one retired Spider-Man was left. Married to Mary Jane with a super-powered daughter, Annie May, Peter Parker tries to keep his family safe until the Regent goes after his kid.',
    keyCharacters: ['regent', 'peter-parker-616'],
    factions: ['spider-totems', 'doom-court'],
    neighbors: ['greenland', 'weirdworld', 'spider-island', 'arachnia', 'westchester', 'killville'],
    phaseNotes: {
      incursion:
        'Carved from an idyllic timeline where Peter and MJ\'s marriage survived, The Regency hides tragic hero graves beneath sleek corporate facades.',
      reign:
        'Peter keeps his Spider-Man mask buried in floorboards to protect Annie May until Regent\'s troopers raid Midtown.',
      siege:
        'The Parker family rallies underground survivors to smash Roman\'s power-siphon vault and free captive Avengers.',
    },
    comicIssues: ['Amazing Spider-Man: Renew Your Vows #1–#5 (2015)'],
    mcuTieSummary:
      'Comics canon only. A favorite among Spider-Man readers for showing Peter Parker as a protective father.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Annie May Parker (Spiderling) proved so popular after Secret Wars that Renew Your Vows returned as an ongoing series inside Earth-18119.',
  },
  {
    id: 'arachnia',
    mapNumber: 16,
    name: 'Arachnia',
    subtitle: 'Norman Osborn\'s Web-Empire',
    category: 'eastern',
    lat: 19,
    lon: 134,
    radiusWeight: 1.02,
    colorHex: '#63494a',
    sourceReality: 'Earth-22191',
    inspiredEvent: 'Spider-Verse (2015)',
    baron: 'Norman Osborn',
    baronTitle: 'Mayor & Baron of Arachnia',
    summary:
      'Oscorp surveillance blimps drift over steel canyons run by Baron Norman Osborn. Arachnia has no Peter Parker of its own, so displaced Spider-Verse heroes (Spider-Gwen, Spider-UK, Spider-Ham, Noir, and Anya Corazon) end up forming an underground resistance here.',
    keyCharacters: ['norman-osborn-arachnia'],
    factions: ['spider-totems', 'doom-court'],
    neighbors: ['weirdworld', 'king-james-england', 'the-regency', 'marville', 'killville', 'far-east'],
    phaseNotes: {
      incursion:
        'Six stranded Spider-heroes wake inside Osborn\'s steel city with fragments of missing memories from the old Web of Life.',
      reign:
        'Led by Spider-UK and Spider-Gwen, the Web Warriors sabotage Osborn\'s Sinister Six enforcers from abandoned subway tunnels.',
      siege:
        'Arachnia\'s Web Warriors break free from Mayor Osborn\'s grip and swear to protect the fractured multiversal web.',
    },
    comicIssues: ['Spider-Verse #1–#5 (2015)'],
    mcuTieSummary:
      'Comics canon bridge connecting the 2014 Spider-Verse event to Web Warriors.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Arachnia\'s Oscorp vault literally hides fragments of the destroyed Web of Life spun by forgotten Master Weavers.',
  },
  {
    id: 'marville',
    mapNumber: 17,
    name: 'Marville',
    subtitle: 'Playful Realm of Little Avengers & X-Men',
    category: 'eastern',
    lat: 18,
    lon: 162,
    radiusWeight: 0.92,
    colorHex: '#b89b5e',
    sourceReality: 'Earth-15513 (A-Babies vs. X-Babies)',
    inspiredEvent: 'Giant-Size Little Marvel: AvX (2015)',
    baron: 'Unaligned (Twin Clubs)',
    baronTitle: 'Neighborhood Rivalries',
    summary:
      'A miniature pocket of bright cul-de-sacs sitting oddly close to brutal barbarian shores. Child-sized Avengers and X-Men fight endless backyard turf wars for neighborhood bragging rights, suggesting Doom kept a dry sense of mercy somewhere.',
    keyCharacters: ['howard-the-duck'],
    factions: ['avengers-legacy', 'x-men'],
    neighbors: ['king-james-england', 'arachnia', 'new-mars', 'far-east', 'valley-of-flame'],
    phaseNotes: {
      incursion:
        'Salvaged from Skottie Young\'s Little Marvel pocket, Marville drifted onto Battleworld\'s quiet far-east seam.',
      reign:
        'Treehouse wars between pint-sized Tony Stark and Scott Summers replace global crises while bewildered Thor Corps cops look the other way.',
      siege:
        'Even Marville\'s sunny skies darken faintly as Battleworld\'s outer armillary cracks during the final battle.',
    },
    comicIssues: ['Giant-Size Little Marvel: AvX #1–#4 (2015)'],
    mcuTieSummary:
      'Comics-only Skottie Young riff that gives the map a breather next to the grim southern border.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Tiny Zachary and Zoe move into Marville and spark an immediate neighborhood recruiting war that accidentally summons literal arcade monsters.',
  },
  {
    id: 'new-mars',
    mapNumber: 13,
    name: 'New Mars',
    subtitle: 'Red-Sand Outpost of Martian Masters',
    category: 'eastern',
    lat: 16,
    lon: -170,
    radiusWeight: 0.98,
    colorHex: '#8d4838',
    sourceReality: 'Earth-15513 (Killraven Legacy)',
    inspiredEvent: 'War of the Worlds / Killraven',
    baron: 'Martian Masters',
    baronTitle: 'Unreformed Frontier Overlords',
    summary:
      'Copper-dust mesas scarred by tripod footsteps preserve a pulp sci-fi wasteland where human resistance bands dodge giant Martian tripods along red canals. Castle Doom\'s diplomats rarely bother visiting, since New Mars sits on the far side of the world from Manhattan.',
    keyCharacters: ['star-lord'],
    factions: ['cosmic', 'rebels'],
    neighbors: ['k-un-lun', 'marville', 'utopolis', 'valley-of-flame', 'new-quack-city'],
    phaseNotes: {
      incursion:
        'A stranded Martian conquest timeline fused onto Battleworld\'s antimeridian seam between Marville and Utopolis.',
      reign:
        'Tripod patrols sweep the rust canyons while fugitive bands whisper stories of old green skies beyond the horizon.',
      siege:
        'Uncharted seismic cracks fracture New Mars\'s southern dunes as the Annihilation Wave churns south of The Shield.',
    },
    comicIssues: ['Secret Wars Official Map (2015)', 'Secret Wars: Battleworld'],
    mcuTieSummary:
      'Comics-only deep cut nodding to Marvel\'s 1970s Killraven / War of the Worlds series.',
    mcuConfidence: 'comic-canon',
    funFact:
      'New Mars is one of the few official 2015 map domains that never got its own tie-in miniseries.',
  },
  {
    id: 'utopolis',
    mapNumber: 12,
    name: 'Utopolis',
    subtitle: 'Imperial Realm of the Squadron Sinister',
    category: 'western',
    lat: 19,
    lon: -142,
    radiusWeight: 1.12,
    colorHex: '#4f7a9e',
    sourceReality: 'Earth-21195',
    inspiredEvent: 'Squadron Sinister (2015)',
    baron: 'Hyperion',
    baronTitle: 'King Hyperion, Baron',
    summary:
      'Sunlit marble avenues hide brutal tyranny in Utopolis, ruled by solar-powered tyrant Hyperion and his Squadron Sinister. Without Hyperion ever realizing it, Earth-616\'s silver Life Raft sat buried in Utopolis soil for eight years.',
    keyCharacters: ['hyperion', 'cyclops-phoenix', 'reed-richards-616'],
    factions: ['avengers-legacy', 'doom-court', 'life-raft'],
    neighbors: ['k-un-lun', 'domain-of-apocalypse', 'new-mars', 'the-city', 'new-quack-city', 'hala-field'],
    phaseNotes: {
      incursion:
        'Reed Richards\' 616 Life Raft drops out of dying space straight into Utopolis\'s ground, hidden under stone until Strange dares open it.',
      reign:
        'Hyperion annexes neighboring mini-provinces like Europix and Atlantis in cold displays of absolute power while Nighthawk schemes to topple him.',
      siege:
        'Opened by Sheriff Strange in Secret Wars #3, the buried Life Raft unleashes Battleworld\'s last hope straight toward Doomstadt.',
    },
    comicIssues: ['Squadron Sinister #1–#4 (2015)', 'Secret Wars #2–#3'],
    mcuTieSummary:
      'Comics canon only. The Squadron Sinister are Marvel\'s darker take on DC\'s Justice League.',
    mcuConfidence: 'comic-canon',
    funFact:
      'The first panel in Secret Wars where Reed Richards, T\'Challa, and Jane Foster step out into Battleworld happens right under Hyperion\'s nose inside Utopolis.',
  },
  {
    id: 'the-city',
    mapNumber: 21,
    name: 'The City',
    subtitle: 'Forest Hills & Holy Wood Divide',
    category: 'core',
    lat: 17,
    lon: -114,
    radiusWeight: 1.04,
    colorHex: '#596d78',
    sourceReality: 'Earth-15513 (Korvac Saga)',
    inspiredEvent: 'The Korvac Saga (2015)',
    baron: 'Michael Korvac',
    baronTitle: 'Lord of Forest Hills',
    summary:
      'A split metropolis sharing a tense truce line with Simon Williams\' neighboring Holy Wood. Guarded by the original 31st-century Guardians of the Galaxy (Vance Astro, Charlie-27, Yondu), Lord Korvac probes Battleworld\'s forbidden cosmic madness at the risk of Doom\'s wrath.',
    keyCharacters: ['korvac'],
    factions: ['avengers-legacy', 'cosmic'],
    neighbors: ['domain-of-apocalypse', 'technopolis', 'utopolis', 'the-warzone', 'hala-field', 'the-hydra-empire'],
    phaseNotes: {
      incursion:
        'Merged from Dan Abnett\'s Korvac Saga reality, Forest Hills rose between Utopolis and the simmering trenches of The Warzone.',
      reign:
        'Korvac and Wonder Man stare down escalating border riots fueled by mysterious "Madness" viruses whispering truths about past universes.',
      siege:
        'Border defenses crumble when Korvac chooses cosmic defiance over bending the knee to Castle Doom.',
    },
    comicIssues: ['Korvac Saga #1–#4 (2015)'],
    mcuTieSummary:
      'Comics-only nod to the original 1969 Guardians of the Galaxy and the 1978 Korvac Saga.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Korvac\'s Guardians are the original 3000 A.D. squad (Yondu, Major Victory, and Starhawk), not Star-Lord\'s team.',
  },
  {
    id: 'the-warzone',
    mapNumber: 22,
    name: 'The Warzone',
    subtitle: 'Eternal Stalemate of Civil War',
    category: 'core',
    lat: 18,
    lon: -76,
    radiusWeight: 1.2,
    colorHex: '#9c4c3e',
    sourceReality: 'Earth-32323',
    inspiredEvent: 'Civil War (2006 / 2015)',
    baron: 'Tony Stark & Steve Rogers',
    baronTitle: 'President (Iron) & General (Blue)',
    summary:
      'Trenches cut straight across America where the Superhero Registration War never ended. President Tony Stark runs the high-tech eastern Iron while General Steve Rogers commands the western Blue across a fortified steel wall, until Skrull saboteurs force a fragile truce.',
    keyCharacters: ['general-rogers', 'president-stark'],
    factions: ['avengers-legacy', 'doom-court', 'rebels'],
    neighbors: ['technopolis', 'valley-of-doom', 'the-city', 'arcadia', 'the-hydra-empire', 'limbo'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Frozen from a Civil War timeline whose final battle leveled St. Louis and killed millions, Doom preserved both armed halves across a razor-wire scar.',
      reign:
        'For six bitter years, Iron and Blue trade cannon fire across the Divide while Miriam Sharpe\'s neutral zone secretly harbors Skrull plots.',
      siege:
        'Uniting to crush the Skrull manipulation, exhausted soldiers of both halves gaze north toward Doomstadt as Battleworld\'s grand lie collapses.',
    },
    comicIssues: ['Civil War #1–#5 (2015)'],
    mcuTieSummary:
      'Comics-only alternate ending to the 2006 Civil War event that also inspired Captain America: Civil War.',
    mcuConfidence: 'comic-canon',
    funFact:
      'In this reality, Peter Parker leads General Rogers\' elite secret strike team while Tony Stark deploys a fully loyal Extremis-enhanced She-Hulk.',
  },
  {
    id: 'arcadia',
    mapNumber: 35,
    name: 'Arcadia',
    subtitle: 'Radiant Island Sanctuary of A-Force',
    category: 'core',
    lat: 16,
    lon: -42,
    radiusWeight: 1.14,
    colorHex: '#2c8a82',
    sourceReality: 'Earth-16191',
    inspiredEvent: 'A-Force (2015)',
    baron: 'Jennifer Walters',
    baronTitle: 'Baroness She-Hulk',
    summary:
      'Marble seawalls and lantern-lit harbors protect Arcadia, Battleworld\'s bright island nation run by Baroness She-Hulk and the all-female Avengers team A-Force. The calm breaks when a portal drops Singularity, a living pocket-universe hunted by Doom\'s Thor Corps, onto the shore.',
    keyCharacters: ['she-hulk', 'nico-minoru'],
    factions: ['avengers-legacy', 'doom-court', 'cosmic'],
    neighbors: ['higher-avalon', 'valley-of-doom', 'manhattan', 'the-warzone', 'limbo', 'the-wastelands'],
    phaseNotes: {
      incursion:
        'Built as a bright harbor beside Manhattan, Arcadia became a rare place where people could live without constant dread.',
      reign:
        'When America Chavez is exiled over The Shield for throwing a megalodon across the border, Nico Minoru and She-Hulk rebel to save Singularity.',
      siege:
        'Singularity sacrifices her form to shield Arcadia from an ocean of zombies bursting across the western bay.',
    },
    comicIssues: ['A-Force #1–#5 (2015)'],
    mcuTieSummary:
      'Comics canon only. Launched both the A-Force title and Singularity.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Arcadia sits along Battleworld\'s inner coastline, making it one of the very few domains struck directly by sea-borne megalodon breaches.',
  },

  // =========================================================================
  // LOWER TEMPERATE BELT — NORTH OF THE SHIELD (12 realms)
  // =========================================================================
  {
    id: 'the-wastelands',
    mapNumber: 31,
    name: 'The Wastelands',
    subtitle: 'Red-Ochre Hellscape of Old Man Logan',
    category: 'western',
    lat: -12,
    lon: -26,
    radiusWeight: 1.24,
    colorHex: '#8b4a2b',
    sourceReality: 'Earth-21923',
    inspiredEvent: 'Old Man Logan (2008 / 2015)',
    baron: 'Unruled (Anarchy)',
    baronTitle: 'Warlord-Split Territory',
    summary:
      'Sun-bleached desert canyons sit beneath huge rusted monument bones, fifty years after supervillains teamed up to kill Earth\'s heroes in one night. Living right against The Shield, Old Man Logan finds a fallen Ultron head that wrecks the story of Battleworld\'s sky.',
    keyCharacters: ['old-man-logan', 'terrax'],
    factions: ['rebels', 'x-men', 'extinction'],
    neighbors: ['manhattan', 'arcadia', 'limbo', 'monarchy-of-m', 'the-deadlands'],
    isFlagship: true,
    phaseNotes: {
      incursion:
        'Welded just north of The Shield, Earth-21923\'s desert served as a harsh buffer between Manhattan and the Deadlands.',
      reign:
        'Old Man Logan climbs the barrier wall after finding an Ultron head from another world, earning exile over The Shield.',
      siege:
        'When Thanos breaks Ben Grimm free, the Deadlands\' zombie hordes pour directly across The Wastelands\' canyon highways toward the north.',
    },
    comicIssues: ['Old Man Logan #1–#5 (2015)', 'Secret Wars #6'],
    mcuTieSummary:
      'Comics-only bridge that brought Old Man Logan from Earth-21923 into the main universe. Separate from the film Logan.',
    mcuConfidence: 'comic-canon',
    funFact:
      'The fallen Sentinel skull and Pym Falls over the Wastelands show just how completely the villains won this timeline.',
  },
  {
    id: 'monarchy-of-m',
    mapNumber: 29,
    name: 'The Monarchy of M',
    subtitle: 'Genoshan Court of House Magnus',
    category: 'core',
    lat: -8,
    lon: 6,
    radiusWeight: 1.12,
    colorHex: '#5a8f6a',
    sourceReality: 'Earth-58163',
    inspiredEvent: 'House of M (2005 / 2015)',
    baron: 'Magneto',
    baronTitle: 'King Magnus, Baron',
    summary:
      'Emerald spires rise above Genosha, where mutant royalty under House Magnus replaced human rule. Behind the palace walls, Erik Lehnsherr\'s court is already rotting: Quicksilver plots, Hawkeye rallies underground humans, and the Sentinel Territories press against the eastern border.',
    keyCharacters: ['magneto'],
    factions: ['x-men', 'doom-court', 'rebels'],
    neighbors: ['manhattan', '2099', 'the-wastelands', 'sentinel-territories', 'the-deadlands'],
    phaseNotes: {
      incursion:
        'Salvaged from the height of Wanda\'s "House of M" world with Magneto gripping fragile supremacy beside Manhattan\'s southern avenue.',
      reign:
        'King Magnus confronts betrayal from his own bloodline as underground human cells strike the palace gardens.',
      siege:
        'Mutant border legions collide with Sentinel Patrols before turning northward once The Shield fractures behind them.',
    },
    comicIssues: ['House of M #1–#4 (2015)'],
    mcuTieSummary:
      'Comics canon callback to House of M. Ian McKellen\'s X-Men return in Avengers: Doomsday (Dec 2026) keeps Magneto on fans\' minds.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Wanda Maximoff\'s disappearance haunts every royal portrait in the Monarchy of M, leaving Quicksilver desperate to lock down the crown.',
  },
  {
    id: 'sentinel-territories',
    mapNumber: 30,
    name: 'Sentinel Territories',
    subtitle: 'United Doomstates of Future Past',
    category: 'western',
    lat: -13,
    lon: 36,
    radiusWeight: 1.08,
    colorHex: '#4f5a69',
    sourceReality: 'Earth-25158',
    inspiredEvent: 'Years of Future Past (2015)',
    baron: 'Robert Kelly',
    baronTitle: 'President & Baron',
    summary:
      'Searchlights sweep concrete internment camps across the United Doomstates, where purple-and-steel Sentinels police every collared mutant. Sitting right above the southern barrier opposite Perfection, its human rulers worry about mutants inside and machines outside.',
    keyCharacters: ['magneto'],
    factions: ['x-men', 'doom-court', 'extinction'],
    neighbors: ['2099', 'bar-sinister', 'monarchy-of-m', 'mutopia', 'the-deadlands', 'perfection'],
    phaseNotes: {
      incursion:
        'Built from a harsh Days of Future Past echo, this bleak police state landed directly north of Ultron\'s chrome nightmare.',
      reign:
        'Aging Kitty Pryde and Colossus shield their mutant children Chrissie and Cameron from President Kelly\'s mutant-hunting Sentinel squads.',
      siege:
        'When Perfection\'s Ultron protocols spill past the crumbling Shield, Sentinel Territories\' automated defense grid locks into chilling resonance.',
    },
    comicIssues: ['Years of Future Past #1–#5 (2015)'],
    mcuTieSummary:
      'Comics canon revisit of Chris Claremont and John Byrne\'s Days of Future Past.',
    mcuConfidence: 'comic-canon',
    funFact:
      'President Robert Kelly actually served under God Emperor Doom\'s official moniker "United Doomstates of America" printed right on federal emblems.',
  },
  {
    id: 'mutopia',
    mapNumber: 32,
    name: 'Mutopia',
    subtitle: 'Neo-Mutant Campus of E Is For Extinction',
    category: 'eastern',
    lat: -9,
    lon: 64,
    radiusWeight: 1.04,
    colorHex: '#478260',
    sourceReality: 'Earth-55133',
    inspiredEvent: 'E Is For Extinction (2015)',
    baron: 'Magneto',
    baronTitle: 'Headmaster of the Atom Institute',
    summary:
      'A utopian enclave where mutant culture became the mainstream norm. On the Atom Institute campus, aging X-Men professors struggle to rein in arrogant teenage students until Cassandra Nova\'s psychic echoes reopen old fractures.',
    keyCharacters: ['magneto'],
    factions: ['x-men'],
    neighbors: ['bar-sinister', 'spider-island', 'sentinel-territories', 'westchester', 'perfection'],
    phaseNotes: {
      incursion:
        'Carved from a bold tribute to Grant Morrison\'s New X-Men run, Mutopia fused directly between Bar Sinister and Westchester.',
      reign:
        'A resurrected Magneto struggles to teach reckless prodigies Quentin Quire and the Stepford Cuckoos while Wolverine and Emma Frost drift apart.',
      siege:
        'Psychic tremors spike across Mutopia as Ultron drones buzz over The Shield\'s cracked horizon to the south.',
    },
    comicIssues: ['E Is For Extinction #1–#4 (2015)'],
    mcuTieSummary:
      'Comics-only nod to early-2000s New X-Men design and mutant youth culture.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Mutopia famously imagines a world where Cyclops, Jean, Beast, and Wolverine aged into eccentric legacy professors while mutant pop culture took over mainstream fashion.',
  },
  {
    id: 'westchester',
    mapNumber: 33,
    name: 'Westchester',
    subtitle: '90s Mall-Era Haven of X-Men \'92',
    category: 'western',
    lat: -12,
    lon: 92,
    radiusWeight: 1.06,
    colorHex: '#3f7887',
    sourceReality: 'Earth-15730',
    inspiredEvent: 'X-Men \'92 (2015)',
    baron: 'Senator Robert Kelly',
    baronTitle: 'Baron of Westchester',
    summary:
      'Shoulder pads, mall arcades, and Xavier\'s Mansion define Battleworld\'s 1990s X-Men domain. Senator Kelly oversees a bright truce on the surface while the Shadow King\'s rehabilitation facility operates behind neon ads.',
    keyCharacters: ['magneto'],
    factions: ['x-men', 'doom-court'],
    neighbors: ['spider-island', 'the-regency', 'mutopia', 'killville', 'perfection'],
    phaseNotes: {
      incursion:
        'Pulled from an animated-era 1990s X-Men universe, Westchester sits bright and retro just above Perfection\'s metallic gloom.',
      reign:
        'Rogue, Gambit, Storm, Wolverine, and Jubilee uncover Cassandra Nova\'s Clear Mountain Institute brainwashing mutants into docile citizens.',
      siege:
        'Storm and Jubilee lead Mansion defenders southward as dark crimson skies swallow the horizon behind The Shield.',
    },
    comicIssues: ['X-Men \'92 #1–#4 (2015)'],
    mcuTieSummary:
      'Comics canon precursor to the revival energy behind X-Men \'97.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Baron Robert Kelly runs Westchester alongside the same Xavier roster from the classic 1992 theme-song lineup.',
  },
  {
    id: 'killville',
    mapNumber: 34,
    name: 'Killville',
    subtitle: 'Murder-Guild Capital of Baron M.O.D.O.K.',
    category: 'eastern',
    lat: -10,
    lon: 120,
    radiusWeight: 1.0,
    colorHex: '#803a3f',
    sourceReality: 'Earth-11131',
    inspiredEvent: 'M.O.D.O.K. Assassin (2015)',
    baron: 'M.O.D.O.K.',
    baronTitle: 'Baron (usurped Karl Mordo)',
    summary:
      'A neon slaughterhouse city where murder is taxed, licensed, and ranked on daily leaderboards. Formerly run by Baron Karl Mordo, Killville gets flipped upside down when cyborg assassin M.O.D.O.K. falls for outsider Angela and overthrows the government.',
    keyCharacters: ['modok'],
    factions: ['doom-court', 'cabal'],
    neighbors: ['the-regency', 'arachnia', 'westchester', 'far-east', 'perfection'],
    phaseNotes: {
      incursion:
        'Carved from a grimly comic assassins\' playground, Killville absorbed lethal killers from dozens of fallen Marvel franchises.',
      reign:
        'Bullseye, Elektra, and Crossbones compete for guild bonuses until M.O.D.O.K. deposes Mordo and claims the Baron\'s chair.',
      siege:
        'Contract killers scatter northward along the eastern coast as Battleworld\'s central authority fractures.',
    },
    comicIssues: ['M.O.D.O.K. Assassin #1–#5 (2015)'],
    mcuTieSummary:
      'Comics-only dark comedy that casts M.O.D.O.K. as an unlikely romantic lead.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Killville has the highest legal homicide rate on Battleworld. Even jaywalking comes with a bounty contract.',
  },
  {
    id: 'far-east',
    mapNumber: 24,
    name: 'The Far East',
    subtitle: 'Pulp Jungle & Sky-Biplane Frontier',
    category: 'eastern',
    lat: -12,
    lon: 148,
    radiusWeight: 1.0,
    colorHex: '#526e4f',
    sourceReality: 'Earth-15513 (Where Monsters Dwell)',
    inspiredEvent: 'Where Monsters Dwell (2015)',
    baron: 'Tribal Chieftains',
    baronTitle: 'Frontier Enclaves',
    summary:
      'Humid archipelagos hide giant prehistoric lizards, ancient sky-temples, and reckless bush pilots. WWI ace Karl Kaufmann (the Phantom Eagle) crash-lands next to Valley of Flame\'s canopy alongside sharp-tongued reporter Clementine Franklin-Cox.',
    keyCharacters: ['howard-the-duck'],
    factions: ['rebels'],
    neighbors: ['arachnia', 'marville', 'killville', 'valley-of-flame', 'perfection'],
    phaseNotes: {
      incursion:
        'Drawn from Garth Ennis\'s classic pulp-adventure corner of the Multiverse, The Far East guards Battleworld\'s easternmost ocean.',
      reign:
        'Biplane smugglers dodge man-eating reptiles and ferocious Amazon tribes along mist-drenched jungle ridges.',
      siege:
        'Coastal sentries watch black clouds gather south across The Shield toward New Xandar\'s hive wastes.',
    },
    comicIssues: ['Where Monsters Dwell #1–#5 (2015)'],
    mcuTieSummary:
      'Comics-only pulp adventure written by Garth Ennis.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Unlike the grim northern kingdoms, The Far East has almost no spandex, just canvas biplanes, dinosaurs, and dry banter.',
  },
  {
    id: 'valley-of-flame',
    mapNumber: 25,
    name: 'Valley of Flame',
    subtitle: 'Kirby-Forged Land of Devil Dinosaur',
    category: 'eastern',
    lat: -9,
    lon: 176,
    radiusWeight: 0.98,
    colorHex: '#8a5533',
    sourceReality: 'Earth-15513 (Savage Land / Earth-78411 Echo)',
    inspiredEvent: 'Devil Dinosaur & Moon Boy',
    baron: 'Tribal Elders',
    baronTitle: 'Unaligned Prehistoric Realm',
    summary:
      'Active volcanoes light thick prehistoric canopies where Jack Kirby\'s crimson Tyrannosaurus legends thunder beside Moon Boy\'s Small-Folk tribes. Bordering New Quack City and The Far East, Valley of Flame preserves primal wildness untouched by Doom\'s gilded bureaucracies.',
    keyCharacters: ['gladiator-rogers'],
    factions: ['rebels'],
    neighbors: ['marville', 'new-mars', 'far-east', 'new-quack-city', 'new-xandar'],
    phaseNotes: {
      incursion:
        'Fused from ancient Savage Land and Earth-78411 strata, Valley of Flame ignited along Battleworld\'s antimeridian ocean.',
      reign:
        'Primal tribes war against Killer-Folk while occasional Thor Corps scouts drop by solely to record seismic eruptions.',
      siege:
        'Lava plumes darken the skies as Battleworld\'s tectonic seams separate during the final confrontation.',
    },
    comicIssues: ['Where Monsters Dwell #1–#5', 'Secret Wars Official Map (2015)'],
    mcuTieSummary:
      'Comics-only nod to Jack Kirby\'s 1978 Devil Dinosaur.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Valley of Flame is physically separate from Greenland, so Battleworld hosts more than one dinosaur ecosystem at once.',
  },
  {
    id: 'new-quack-city',
    mapNumber: 23,
    name: 'New Quack City',
    subtitle: 'Noir Metropolis of Howard the Human',
    category: 'fringe',
    lat: -12,
    lon: -156,
    radiusWeight: 0.96,
    colorHex: '#59635e',
    sourceReality: 'Earth-15513 (Duckworld Echo)',
    inspiredEvent: 'Secret Wars: Howard the Human (2015)',
    baron: 'Local Precincts',
    baronTitle: 'Noir Animal Metropolis',
    summary:
      'Rain-soaked alleys bustle with talking ducks, pigs, hounds, and feathered Avengers. The lone exception is a chain-smoking detective named Howard, the only bald, hairless human in town.',
    keyCharacters: ['howard-the-duck'],
    factions: ['rebels'],
    neighbors: ['new-mars', 'utopolis', 'valley-of-flame', 'hala-field', 'new-xandar'],
    phaseNotes: {
      incursion:
        'Dropped off the western edge of Utopolis like a stray joke from a dying comedy universe, New Quack City somehow remained intact.',
      reign:
        'Howard the Human investigates bizarre blackmail rings alongside Blade the Duck and feline gang bosses.',
      siege:
        'Even hardened detective Howard pauses to stare when the golden dome cracks north toward Doomstadt.',
    },
    comicIssues: ['Secret Wars: Howard the Human #1 (2015)'],
    mcuTieSummary:
      'Comics-only satire and one of Battleworld\'s strangest corners.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Here Howard is a regular guy stuck in an animal city, flipping his usual setup.',
  },
  {
    id: 'hala-field',
    mapNumber: 28,
    name: 'Hala Field',
    subtitle: 'Air-Base Garrison of the Carol Corps',
    category: 'eastern',
    lat: -10,
    lon: -128,
    radiusWeight: 1.04,
    colorHex: '#466f8f',
    sourceReality: 'Earth-31333',
    inspiredEvent: 'Captain Marvel & the Carol Corps (2015)',
    baron: 'Jacqueline Cochran',
    baronTitle: 'Baroness of Hala Field',
    summary:
      'Wind-swept runways and silver hangars roar with jet turbines under Baroness Jacqueline Cochran. Captain Marvel leads the Banshee Squadron, elite female aviators patrolling Battleworld\'s sky until curiosity drives them to test the outer ceiling.',
    keyCharacters: ['baroness-cochran', 'captain-marvel'],
    factions: ['avengers-legacy', 'doom-court', 'cosmic'],
    neighbors: ['utopolis', 'the-city', 'new-quack-city', 'the-hydra-empire', 'new-xandar'],
    phaseNotes: {
      incursion:
        'Carved from a Kree-shadowed military Earth, Hala Field guards Battleworld\'s southwestern sky corridors.',
      reign:
        'Carol Danvers\' Banshee pilots challenge Doom\'s taboo against flying higher than the sky-dome, risking exile from Baroness Cochran.',
      siege:
        'The Banshee Squadron breaks ranks to fly north in solidarity with Arcadia\'s defense wing.',
    },
    comicIssues: ['Captain Marvel and the Carol Corps #1–#4 (2015)'],
    mcuTieSummary:
      'Comics-only aviation thriller focused on Carol Danvers\' military background.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Baroness Jacqueline Cochran is named after the real-life pioneering American aviator who shattered the sound barrier in 1953.',
  },
  {
    id: 'the-hydra-empire',
    mapNumber: 26,
    name: 'The Hydra Empire',
    subtitle: 'Totalitarian Megastate of Hail Hydra',
    category: 'western',
    lat: -12,
    lon: -96,
    radiusWeight: 1.08,
    colorHex: '#3f5946',
    sourceReality: 'Earth-85826',
    inspiredEvent: 'Hail Hydra (2015)',
    baron: 'Arnim Zola',
    baronTitle: 'Supreme Leader, United Confederacy of Hydra',
    summary:
      'Green banners blanket concrete blocks in an Orwellian state where citizens earn rations based on how useful they are to Hydra. When nomad Ian Rogers (adopted son of Earth-616 Captain America) slips over the border wall, Zola\'s surveillance network closes in.',
    keyCharacters: ['general-rogers'],
    factions: ['doom-court', 'rebels'],
    neighbors: ['the-city', 'the-warzone', 'hala-field', 'limbo', 'new-xandar', 'the-deadlands'],
    phaseNotes: {
      incursion:
        'Preserved from a stark reality where Hydra crushed every Avenger and turned New York into a grey concrete factory state.',
      reign:
        'Arnim Zola runs endless loyalty parades while hidden Venom-bonded sleeper rebels smuggle Nomad through sewer relays.',
      siege:
        'Annihilation Wave insectoids surging up from New Xandar slam straight against The Hydra Empire\'s fortified southern ramparts.',
    },
    comicIssues: ['Hail Hydra #1–#4 (2015)'],
    mcuTieSummary:
      'Comics-only dystopia echoing the authoritarian vibe of Project Insight.',
    mcuConfidence: 'comic-canon',
    funFact:
      'The domain\'s Hydra-ized Avengers include green-uniformed iron enforcers serving Baron Zola with chilling efficiency.',
  },
  {
    id: 'limbo',
    mapNumber: 37,
    name: 'Limbo',
    subtitle: 'Demon-Scarred Towers of Inferno',
    category: 'core',
    lat: -10,
    lon: -60,
    radiusWeight: 1.08,
    colorHex: '#7d3439',
    sourceReality: 'Earth-72135',
    inspiredEvent: 'Inferno (1989 / 2015)',
    baron: 'Scott Summers',
    baronTitle: 'Baron of Limbo (later Madelyne Pryor)',
    summary:
      'Twisted Gothic towers leak hellfire over a demon-occupied Midtown where Colossus and his X-Men run annual raids just to rescue Illyana Rasputina from the Goblin Queen. Baron Scott Summers holds the quarantine line until Madelyne Pryor takes his throne.',
    keyCharacters: ['scott-summers-limbo', 'madelyne-pryor'],
    factions: ['x-men', 'doom-court', 'rebels'],
    neighbors: ['the-warzone', 'arcadia', 'the-hydra-empire', 'the-wastelands', 'the-deadlands'],
    phaseNotes: {
      incursion:
        'Snatched midway through an endless Inferno catastrophe, Limbo burned along Battleworld\'s inner core right north of The Shield.',
      reign:
        'Colossus leads a weary rescue team into goblin spires every single year while Baron Summers refuses to lower his guard.',
      siege:
        'Madelyne Pryor strikes an alliance with Baron Sinister, unleashing hellfire hordes onto the southern flank of the Siege.',
    },
    comicIssues: ['Inferno #1–#5 (2015)'],
    mcuTieSummary:
      'Comics-only sequel to 1989\'s Inferno X-Men crossover.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Limbo\'s Baron Scott Summers is an alternate version, separate from the 616 Phoenix-powered Cyclops who escaped on the Life Raft.',
  },

  // =========================================================================
  // SOUTHERN THREAT WASTES — SOUTH OF THE SHIELD (-32°)
  // =========================================================================
  {
    id: 'the-deadlands',
    mapNumber: 38,
    name: 'The Deadlands',
    subtitle: 'Quarantined Plague Pit of Marvel Zombies',
    category: 'southern-danger',
    lat: -58,
    lon: -12,
    radiusWeight: 1.35,
    colorHex: '#4f6b47',
    sourceReality: 'Earth-2149 Echo (Quarantine Zone)',
    inspiredEvent: 'Marvel Zombies / Age of Ultron vs. Marvel Zombies',
    baron: 'None (Containment Zone)',
    baronTitle: 'Exiled Horde South of The Shield',
    summary:
      'Isolated below latitude -32° behind the living rock wall of Ben Grimm, The Deadlands rots under thick necrotic mist. Starving, intelligent Marvel Zombies prowl ruined cities alongside criminals Doom throws over The Shield as a death sentence, until T\'Challa blows the Siege Courageous.',
    keyCharacters: ['zombie-red-skull', 'black-panther', 'namor', 'old-man-logan', 'thanos'],
    factions: ['extinction', 'rebels'],
    neighbors: ['the-wastelands', 'monarchy-of-m', 'sentinel-territories', 'limbo', 'the-hydra-empire', 'perfection', 'new-xandar'],
    isFlagship: true,
    isSouthernThreat: true,
    phaseNotes: {
      incursion:
        'Doom deliberately left this zombie-ravaged Earth outside his sacred peace as Battleworld\'s penal pit and ruthless deterrent.',
      reign:
        'Lawbreakers, including Jamie Braddock and Old Man Logan, are thrown south over The Shield while Deadlands hordes fight Ultron\'s drones endlessly.',
      siege:
        'Thanos breaches The Shield and T\'Challa uses the Siege Courageous to command the Deadlands\' rotting army straight north into Castle Doom\'s gates.',
    },
    comicIssues: ['Secret Wars #6–#8', 'Marvel Zombies #1–#4 (2015)', 'Age of Ultron vs. Marvel Zombies #1–#4'],
    mcuTieSummary:
      'Comics-only nightmare south of The Shield. Shares its premise with the animated Marvel Zombies.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Under Battleworld law, "Sent Over The Shield" is the death penalty: dropped down Ben Grimm\'s cliff into The Deadlands with no gear.',
  },
  {
    id: 'perfection',
    mapNumber: 39,
    name: 'Perfection',
    subtitle: 'Chrome Hive Continent of Lord Ultron',
    category: 'southern-danger',
    lat: -58,
    lon: 108,
    radiusWeight: 1.3,
    colorHex: '#4f5d6b',
    sourceReality: 'Earth-15513 (Age of Ultron Quarantine)',
    inspiredEvent: 'Age of Ultron vs. Marvel Zombies (2015)',
    baron: 'Lord Ultron',
    baronTitle: 'Machine Sovereign Beyond The Shield',
    summary:
      'Nothing organic breathes in Perfection, a continent of black obsidian towers, chrome grids, and cold optical arrays stretching to the south pole. Lord Ultron churns out drone armies nonstop to purge the zombies next door in The Deadlands.',
    keyCharacters: ['ultron'],
    factions: ['extinction'],
    neighbors: ['sentinel-territories', 'mutopia', 'westchester', 'killville', 'far-east', 'the-deadlands', 'new-xandar'],
    isFlagship: true,
    isSouthernThreat: true,
    phaseNotes: {
      incursion:
        'Doom isolated Ultron\'s victorious machine hive directly opposite the southern ocean, counting on eternal war with Zombies to contain both plagues.',
      reign:
        'Perfection expands outward in sterile symmetry while Jim Hammond, Wonder Man, and Vision infiltrate its hive heart to save humanity\'s last sparks.',
      siege:
        'Once The Shield cracks open, Ultron drone wings scream north over Sentinel Territories until Castle Doom itself becomes a warzone.',
    },
    comicIssues: ['Age of Ultron vs. Marvel Zombies #1–#4 (2015)', 'Secret Wars #6'],
    mcuTieSummary:
      'Comics canon only. A fan-favorite setup pitting Ultron against Marvel Zombies across Battleworld\'s southern wall.',
    mcuConfidence: 'comic-canon',
    funFact:
      'The glowing Ultron head Old Man Logan finds in The Wastelands came from Perfection, proving tech was leaking across Doom\'s borders.',
  },
  {
    id: 'new-xandar',
    mapNumber: 40,
    name: 'New Xandar',
    subtitle: 'Annihilation Wastes of Infinity Gauntlet',
    category: 'southern-danger',
    lat: -58,
    lon: -132,
    radiusWeight: 1.3,
    colorHex: '#7d4d2c',
    sourceReality: 'Earth-15513 (Infinity Gauntlet Quarantine)',
    inspiredEvent: 'Infinity Gauntlet (2015)',
    baron: 'Annihilus (Contested)',
    baronTitle: 'Insectoid Hive Wastes',
    summary:
      'Ravaged skies rain green spore-ash across shattered Nova Corps monuments overrun by the endless Annihilation Wave. Trapped beyond The Shield without Doom\'s protection, young Anwen Bakian and a tiny surviving family hunt Infinity Stones while Thanos lurks amid the ruins.',
    keyCharacters: ['nova-anwen-bakian', 'gamora'],
    factions: ['extinction', 'cosmic', 'rebels'],
    neighbors: ['valley-of-flame', 'new-quack-city', 'hala-field', 'the-hydra-empire', 'the-deadlands', 'perfection'],
    isSouthernThreat: true,
    phaseNotes: {
      incursion:
        'Doom anchored this Annihilation-scoured realm along Battleworld\'s farthest southern arc beside Perfection and The Deadlands.',
      reign:
        'The Bakian family adopts a loyal Nova dog and unites their surviving sector against bug armies swarming out of craters.',
      siege:
        'Insectoid waves surge northward past the cracked Shield, slamming into The Hydra Empire\'s borderlands.',
    },
    comicIssues: ['Infinity Gauntlet #1–#5 (2015)', 'Secret Wars #6'],
    mcuTieSummary:
      'Comics-only tie-in that turns the Infinity Stones hunt into a family survival story.',
    mcuConfidence: 'comic-canon',
    funFact:
      'New Xandar\'s Infinity Stones actually include the rare Reality, Mind, Power, Time, Space, and Soul gems hunted independently of Strange\'s hidden 616 Gauntlet.',
  },
];

/**
 * Special orbital, planetary-scale barrier, and subterranean landmarks that sit
 * outside the 40-cell spherical Voronoi partition so the 3D globe renders them as
 * true physical structures (The Shield ring wall at -32°, Knowhere moon, The Sun,
 * and subterranean Monster Metropolis below Manhattan).
 */
export const ORBITAL_LANDMARKS: DomainRecord[] = [
  {
    id: 'the-shield',
    mapNumber: 0,
    name: 'The Shield',
    subtitle: 'Official Map #41 · Living Wall at Latitude -32°',
    category: 'orbital',
    lat: -32,
    lon: -12,
    radiusWeight: 1.0,
    colorHex: '#b07b42',
    sourceReality: 'Earth-15513 (Planetary Barrier)',
    inspiredEvent: 'Secret Wars #1–#6 (2015)',
    baron: 'Ben Grimm',
    baronTitle: 'The Living Wall',
    summary:
      'Encircling the entire globe along latitude -32°, The Shield stands miles high as the sole defense between civilized Battleworld and the three extinction zones south of the border. Constructed by God Emperor Doom from the transmuted living body of Ben Grimm, it trembles the instant Thanos reveals Victor\'s betrayal.',
    keyCharacters: ['ben-grimm', 'thanos', 'old-man-logan'],
    factions: ['doom-court', 'extinction', 'rebels'],
    neighbors: ['the-wastelands', 'monarchy-of-m', 'sentinel-territories', 'the-deadlands', 'perfection', 'new-xandar'],
    phaseNotes: {
      incursion:
        'Doom enlarges Ben Grimm into a planet-spanning wall of orange stone and rewrites his memory so he thinks he volunteered.',
      reign:
        'Garrisoned by Thor Corps sentinels and nervous Baron troops, The Shield throws criminals off its sheer cliff into The Deadlands.',
      siege:
        'Thanos tells Ben Grimm the truth; Ben stands up, breaks latitude -32° wide open, and lets zombies, Ultrons, and bugs flood north.',
    },
    comicIssues: ['Secret Wars #1, #5–#6 (2015)', 'Siege #1–#4 (2015)'],
    mcuTieSummary:
      'Ebon Moss-Bachrach is confirmed as Ben Grimm / The Thing in Avengers: Doomsday (Dec 2026). His turn as The Shield is one of Secret Wars\' sharpest comic twists.',
    mcuConfidence: 'verified-mcu',
    funFact:
      'Kieron Gillen\'s Siege #1–#4 tells the desperate final days of Abigail Brand, Kang, and Leah trying to hold The Shield against impossible southern tides.',
  },
  {
    id: 'knowhere',
    mapNumber: 0,
    name: 'Knowhere',
    subtitle: 'Celestial-Skull Moon of Battleworld',
    category: 'orbital',
    lat: 12,
    lon: 58,
    radiusWeight: 0.9,
    colorHex: '#637a85',
    sourceReality: 'Earth-15513 (Orbital Satellite)',
    inspiredEvent: 'Guardians of Knowhere (2015)',
    baron: 'Unruled (Outpost)',
    baronTitle: 'Moon Colony of Scavengers',
    summary:
      'Instead of a rock moon, Battleworld\'s night sky holds the severed head of a dead Celestial. A lawless spaceport outside Doom\'s direct police reach, Knowhere hosts Gamora, Rocket, Drax, and Angela fighting over cosmic artifacts raining down on the crater floor.',
    keyCharacters: ['gamora'],
    factions: ['cosmic'],
    neighbors: ['doomstadt', 'manhattan', 'new-xandar'],
    phaseNotes: {
      incursion:
        'Torn from dying cosmic space and locked into equatorial orbit, Knowhere became the lone sanctuary floating above Battleworld\'s atmospheric shell.',
      reign:
        'Scavengers mine Celestial brain matter while Gamora and Mantis race to stop an ambitious bounty hunter seizing ancient weapon cores.',
      siege:
        'From orbit, Knowhere watches the entire patchwork sphere fracture along golden fault lines as Doomstadt burns.',
    },
    comicIssues: ['Guardians of Knowhere #1–#4 (2015)'],
    mcuTieSummary:
      'Comics-only expansion of the Celestial-head outpost already seen in MCU Guardians of the Galaxy films.',
    mcuConfidence: 'comic-canon',
    funFact:
      'Citizens on Battleworld literally look up at night and see the glowing eye-sockets of a dead space god orbiting overhead instead of a cratered moon.',
  },
  {
    id: 'the-sun',
    mapNumber: 0,
    name: 'The Sun',
    subtitle: 'Orbital Beacon · Johnny Storm (Human Torch)',
    category: 'orbital',
    lat: 28,
    lon: -68,
    radiusWeight: 1.0,
    colorHex: '#e6b85c',
    sourceReality: 'Earth-15513 (Solar Orbit)',
    inspiredEvent: 'Secret Wars #2–#8 (2015)',
    baron: 'Johnny Storm',
    baronTitle: 'Living Sun of Battleworld',
    summary:
      'Battleworld has no real star. Its daylight comes from Johnny Storm, punished by God Emperor Doom for speaking against the royal family and forced to orbit above the forty domains as a living furnace.',
    keyCharacters: ['johnny-storm', 'god-emperor-doom'],
    factions: ['doom-court'],
    neighbors: ['doomstadt', 'manhattan', 'the-shield'],
    phaseNotes: {
      incursion:
        'With no natural stars surviving the Multiverse\'s death, Doom condemns Johnny Storm to burn forever in orbit as Battleworld\'s lone sun.',
      reign:
        'Every sunrise over Manhattan and Doomstadt reminds people how cruel Victor can be, even toward those he calls family.',
      siege:
        'Battleworld\'s sunlight flickers as Doom loses focus during his final duel with Reed Richards beneath Castle Doom.',
    },
    comicIssues: ['Secret Wars #2, #8 (2015)'],
    mcuTieSummary:
      'Joseph Quinn is confirmed as Johnny Storm / Human Torch in Avengers: Doomsday (Dec 2026). His comic punishment as Doom\'s sun is bleak.',
    mcuConfidence: 'verified-mcu',
    funFact:
      'Even Valeria von Doom whispers carefully when mentioning "Uncle Johnny" hanging motionless across Battleworld\'s noon sky.',
  },
  {
    id: 'monster-metropolis',
    mapNumber: 0,
    name: 'Monster Metropolis',
    subtitle: 'Subterranean Sector #20D Beneath Manhattan',
    category: 'orbital',
    lat: 12,
    lon: -16,
    radiusWeight: 0.72,
    colorHex: '#63435e',
    sourceReality: 'Earth-15513 (Subterranean Sector)',
    inspiredEvent: 'Mrs. Deadpool & the Howling Commandos (2015)',
    baron: 'Shiklah',
    baronTitle: 'Queen of the Undead & Monsters',
    summary:
      'Buried deep beneath the stitched avenues of Kingdom of Manhattan (#20D), Monster Metropolis shelters vampires, werewolves, mummies, and Frankensteins outside surface scrutiny. Queen Shiklah commands the Howling Commandos while secretly hunting forbidden Scepter relics from beneath Doom\'s feet.',
    keyCharacters: ['shiklah'],
    factions: ['rebels'],
    neighbors: ['manhattan', 'limbo', 'the-wastelands'],
    phaseNotes: {
      incursion:
        'Sealed neatly beneath Manhattan\'s colliding 616 and 1610 subway tunnels, Monster Metropolis survived untouched by surface sky-fire.',
      reign:
        'Shiklah recruits a ghost-form Deadpool and the Howling Commandos to claim the Scepter of the Manticore right from Dracula\'s vault.',
      siege:
        'Subterranean monsters swarm outward as surface tremors shake Manhattan during the final rebel march north.',
    },
    comicIssues: ['Mrs. Deadpool and the Howling Commandos #1–#4 (2015)'],
    mcuTieSummary:
      'Comics-only subterranean pocket tucked inside Domain #20 on the official 2015 map.',
    mcuConfidence: 'comic-canon',
    funFact:
      'The ghost of Wade Wilson tags along exclusively as Shiklah\'s sarcastic spectral husband throughout this domain\'s miniseries.',
  },
];
