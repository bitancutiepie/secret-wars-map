import type { TimelinePhaseRecord } from '../types/atlas';

export const TIMELINE_PHASES: TimelinePhaseRecord[] = [
  {
    id: 'incursion',
    order: 1,
    title: 'Final Incursion',
    subtitle: 'Earth-616 collides with Earth-1610 as the Multiverse dies',
    summary:
      'After the Beyonders collapse thousands of realities in cascading Incursions, only two Earths are left. As the Cabal plants anti-matter bombs across Manhattan, Reed Richards launches the 616 Life Raft and The Maker launches his own vessel. From the wreckage, Victor von Doom uses Owen Reece\'s stolen Beyonder power to stitch salvaged pieces into a single planet: Battleworld.',
    keyEvents: [
      'Earth-616 and Earth-1610 enter the Final Incursion over New York City',
      'Earth-616 heroes clash with Ultimate S.H.I.E.L.D. while the Cabal breaches both worlds',
      'The 616 Life Raft and The Maker\'s Ark survive inside the void outside reality',
      'Doom kills the Beyonders using Molecule Man bombs and forges Battleworld (Earth-15513)',
      'Johnny Storm becomes Battleworld\'s Sun; Ben Grimm is anchored as The Shield',
    ],
    accentHex: '#d99a45',
  },
  {
    id: 'reign',
    order: 2,
    title: 'God Emperor\'s Reign',
    subtitle: 'Eight years of absolute peace under Victor von Doom\'s iron law',
    summary:
      'For eight strictly policed years, forty domains and the living southern wall called The Shield are all that remains of creation. Memories of the old Multiverse are gone. Sheriff Stephen Strange keeps the Barons in line, the Thor Corps drops out of Doomgard to crush border heresies, and Victor rules beside his consort Susan, Franklin, and Valeria, hiding Owen Reece beneath Castle Doom.',
    keyEvents: [
      'God Emperor Doom establishes the Barons\' Covenant and the sacred border laws',
      'Sheriff Strange finds the 616 Life Raft hidden in Utopolis and keeps it secret',
      'The Thor Corps enforces edict compliance across Manhattan, Arcadia, and Bar Sinister',
      'Thanos and the Cabal wake in the southern marshes and plot to undermine Doom\'s peace',
      'Old Man Logan, Captain Britain, and rogue Barons spot cracks in the official history',
    ],
    accentHex: '#28c488',
  },
  {
    id: 'siege',
    order: 3,
    title: 'Siege of Doomstadt',
    subtitle: 'The Shield fractures and survivors storm Castle Doom',
    summary:
      'Once Sheriff Strange scatters the Cabal and dies saving the 616 survivors, the truth about Battleworld gets out. Three weeks later, Black Panther wakes the Deadlands zombies with a Siege Courageous and marches with Namor, while Thanos breaks Ben Grimm\'s Shield wall. Barons defect, the Thor Corps turns on Doom, and Reed Richards faces Victor before Molecule Man.',
    keyEvents: [
      'Doom executes Sheriff Strange after Strange teleports the Life Raft heroes to safety',
      'The Prophet (Maximus) incites mass rebellion while Bar Sinister & Dystopia mobilize',
      'Black Panther claims the hidden 616 Infinity Gauntlet in Strange\'s island vault',
      'Thanos breaks open The Shield; Zombies, Ultrons, and the Annihilation Wave pour north',
      'Reed Richards and Doom duel inside Molecule Man\'s chamber; the Multiverse is reborn',
    ],
    accentHex: '#d45147',
  },
];
