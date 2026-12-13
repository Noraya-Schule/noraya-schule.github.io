// Campaign-only enemy catalogues, separate from the player cards.
const CAMPAIGN_ENEMIES = {
  foe_crown_shield: {
    id: 'foe_crown_shield',
    name: 'Siegelwache',
    campaign: 'crown',
    archetype: 'shield',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'guard',
    role: 'Schutz',
    hp: 19,
    atk: 4,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'shield',
    upgrade: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    rule: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_raider: {
    id: 'foe_crown_raider',
    name: 'Kronenbrecher',
    campaign: 'crown',
    archetype: 'raider',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'brute',
    role: 'Nahkampf',
    hp: 17,
    atk: 5,
    heal: 0,
    initiative: 5,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'charge',
    upgrade: 'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft.',
    rule: 'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_archer: {
    id: 'foe_crown_archer',
    name: 'Zinnenarmbrust',
    campaign: 'crown',
    archetype: 'archer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'archer',
    role: 'Fernkampf',
    hp: 10,
    atk: 5,
    heal: 0,
    initiative: 7,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'snipe',
    upgrade:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    rule: 'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    mechanic: '',
    targetProfile: ['ranged', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_mage: {
    id: 'foe_crown_mage',
    name: 'Maskenbinder',
    campaign: 'crown',
    archetype: 'mage',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'rootmage',
    role: 'Magie',
    hp: 11,
    atk: 6,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'bind',
    upgrade:
      'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer.',
    rule: 'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer.',
    mechanic: '',
    targetProfile: ['danger', 'ranged'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_healer: {
    id: 'foe_crown_healer',
    name: 'Hofsalber',
    campaign: 'crown',
    archetype: 'healer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'cleric',
    role: 'Heilung',
    hp: 12,
    atk: 2,
    heal: 4,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'healing',
    upgrade:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    rule: 'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    mechanic: '',
    targetProfile: ['nearest', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✚',
    cardText:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_marshal: {
    id: 'foe_crown_marshal',
    name: 'Falscher Herold',
    campaign: 'crown',
    archetype: 'marshal',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'drummer',
    role: 'Unterstützung',
    hp: 14,
    atk: 3,
    heal: 0,
    initiative: 6,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'rally',
    upgrade:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    rule: 'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚑',
    cardText:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_assassin: {
    id: 'foe_crown_assassin',
    name: 'Maskenjäger',
    campaign: 'crown',
    archetype: 'assassin',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'shadowcat',
    role: 'Nahkampf',
    hp: 11,
    atk: 6,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'execute',
    upgrade:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    rule: 'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    mechanic: '',
    targetProfile: ['weakest', 'support'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_breaker: {
    id: 'foe_crown_breaker',
    name: 'Torhammer',
    campaign: 'crown',
    archetype: 'breaker',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'halberd',
    role: 'Nahkampf',
    hp: 16,
    atk: 6,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'cleave',
    upgrade:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    rule: 'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_ritual: {
    id: 'foe_crown_ritual',
    name: 'Siegelrufer',
    campaign: 'crown',
    archetype: 'ritual',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'undead',
    artRace: 'undead',
    artId: 'necromancer',
    role: 'Magie',
    hp: 12,
    atk: 0,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    rule: 'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    mechanic: 'ritual',
    targetProfile: ['danger', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_beast: {
    id: 'foe_crown_beast',
    name: 'Steinlöwe',
    campaign: 'crown',
    archetype: 'beast',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'troll',
    role: 'Schutz',
    hp: 23,
    atk: 4,
    heal: 0,
    initiative: 2,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    rule: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    mechanic: '',
    targetProfile: ['nearest', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_scout: {
    id: 'foe_crown_scout',
    name: 'Bannerfälscher',
    campaign: 'crown',
    archetype: 'scout',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'briar_scout',
    role: 'Fernkampf',
    hp: 12,
    atk: 4,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'mark',
    upgrade:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    rule: 'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    mechanic: '',
    targetProfile: ['support', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_crown_warden: {
    id: 'foe_crown_warden',
    name: 'Splitterhüter',
    campaign: 'crown',
    archetype: 'warden',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'thorn',
    role: 'Schutz',
    hp: 17,
    atk: 4,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'thorns',
    upgrade:
      'Direkte Treffer werfen auf Rang II/III 1/2 Schaden zurück. Nutze starke Einzelangriffe und Magie.',
    rule: 'Direkte Treffer werfen auf Rang II/III 3/6 Schaden zurück. Nutze starke Einzelangriffe und Magie.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Direkte Treffer werfen auf Rang II/III 1/2 Schaden zurück. Nutze starke Einzelangriffe und Magie. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.',
    thornsPerRank: 1
  },
  foe_rift_shield: {
    id: 'foe_rift_shield',
    name: 'Schwellenwache',
    campaign: 'rift',
    archetype: 'shield',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'guard',
    role: 'Schutz',
    hp: 20,
    atk: 4,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'shield',
    upgrade: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    rule: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_raider: {
    id: 'foe_rift_raider',
    name: 'Rissstürmer',
    campaign: 'rift',
    archetype: 'raider',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'brute',
    role: 'Nahkampf',
    hp: 18,
    atk: 5,
    heal: 0,
    initiative: 5,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'charge',
    upgrade: 'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft.',
    rule: 'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_archer: {
    id: 'foe_rift_archer',
    name: 'Spaltenschützin',
    campaign: 'rift',
    archetype: 'archer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'archer',
    role: 'Fernkampf',
    hp: 10,
    atk: 5,
    heal: 0,
    initiative: 7,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'snipe',
    upgrade:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    rule: 'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    mechanic: '',
    targetProfile: ['ranged', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_mage: {
    id: 'foe_rift_mage',
    name: 'Resonanzrufer',
    campaign: 'rift',
    archetype: 'mage',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'rootmage',
    role: 'Magie',
    hp: 11,
    atk: 6,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'chain',
    upgrade:
      'Jeder Treffer auf Rang II/III trifft ein weiteres erreichbares Ziel für 2/4 Schaden. Verteilt fragile Kämpfer.',
    rule: 'Jeder Treffer auf Rang II/III trifft ein weiteres erreichbares Ziel für 2/4 Schaden. Verteilt fragile Kämpfer.',
    mechanic: '',
    targetProfile: ['danger', 'ranged'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Jeder Treffer auf Rang II/III trifft ein weiteres erreichbares Ziel für 2/4 Schaden. Verteilt fragile Kämpfer. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_healer: {
    id: 'foe_rift_healer',
    name: 'Sturmweberin',
    campaign: 'rift',
    archetype: 'healer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'cleric',
    role: 'Heilung',
    hp: 12,
    atk: 2,
    heal: 4,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'healing',
    upgrade:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    rule: 'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    mechanic: '',
    targetProfile: ['nearest', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✚',
    cardText:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_marshal: {
    id: 'foe_rift_marshal',
    name: 'Donnerherold',
    campaign: 'rift',
    archetype: 'marshal',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'drummer',
    role: 'Unterstützung',
    hp: 14,
    atk: 3,
    heal: 0,
    initiative: 6,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'rally',
    upgrade:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    rule: 'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚑',
    cardText:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_assassin: {
    id: 'foe_rift_assassin',
    name: 'Phasenjäger',
    campaign: 'rift',
    archetype: 'assassin',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'shadowcat',
    role: 'Nahkampf',
    hp: 11,
    atk: 6,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'execute',
    upgrade:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    rule: 'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    mechanic: '',
    targetProfile: ['weakest', 'support'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_breaker: {
    id: 'foe_rift_breaker',
    name: 'Brückenbrecher',
    campaign: 'rift',
    archetype: 'breaker',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'halberd',
    role: 'Nahkampf',
    hp: 16,
    atk: 6,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'cleave',
    upgrade:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    rule: 'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_ritual: {
    id: 'foe_rift_ritual',
    name: 'Risskanalisierer',
    campaign: 'rift',
    archetype: 'ritual',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'undead',
    artRace: 'undead',
    artId: 'necromancer',
    role: 'Magie',
    hp: 12,
    atk: 0,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    rule: 'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    mechanic: 'ritual',
    targetProfile: ['danger', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_beast: {
    id: 'foe_rift_beast',
    name: 'Sturmgolem',
    campaign: 'rift',
    archetype: 'beast',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'troll',
    role: 'Schutz',
    hp: 24,
    atk: 4,
    heal: 0,
    initiative: 2,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    rule: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    mechanic: '',
    targetProfile: ['nearest', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_scout: {
    id: 'foe_rift_scout',
    name: 'Spiegelspäher',
    campaign: 'rift',
    archetype: 'scout',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'briar_scout',
    role: 'Fernkampf',
    hp: 12,
    atk: 4,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'mark',
    upgrade:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    rule: 'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    mechanic: '',
    targetProfile: ['support', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_rift_warden: {
    id: 'foe_rift_warden',
    name: 'Ankerwächter',
    campaign: 'rift',
    archetype: 'warden',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'thorn',
    role: 'Schutz',
    hp: 18,
    atk: 4,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'thorns',
    upgrade:
      'Direkte Treffer werfen auf Rang II/III 1/2 Schaden zurück. Nutze starke Einzelangriffe und Magie.',
    rule: 'Direkte Treffer werfen auf Rang II/III 3/6 Schaden zurück. Nutze starke Einzelangriffe und Magie.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Direkte Treffer werfen auf Rang II/III 1/2 Schaden zurück. Nutze starke Einzelangriffe und Magie. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.',
    thornsPerRank: 1
  },
  foe_frost_shield: {
    id: 'foe_frost_shield',
    name: 'Laternenwächter',
    campaign: 'frost',
    archetype: 'shield',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'guard',
    role: 'Schutz',
    hp: 19,
    atk: 3,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'shield',
    upgrade: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    rule: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_raider: {
    id: 'foe_frost_raider',
    name: 'Ermüdete Eisklinge',
    campaign: 'frost',
    archetype: 'raider',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'brute',
    role: 'Nahkampf',
    hp: 17,
    atk: 4,
    heal: 0,
    initiative: 5,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Erster Angriff voll, danach dauerhaft 65 % Angriff. Überstehe den Erstschlag mit Schild oder Heilung.',
    rule: 'Erster Angriff voll, danach dauerhaft 65 % Angriff. Überstehe den Erstschlag mit Schild oder Heilung.',
    mechanic: 'fatigue',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Erster Angriff voll, danach dauerhaft 65 % Angriff. Überstehe den Erstschlag mit Schild oder Heilung. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_archer: {
    id: 'foe_frost_archer',
    name: 'Reifschützin',
    campaign: 'frost',
    archetype: 'archer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'archer',
    role: 'Fernkampf',
    hp: 10,
    atk: 4,
    heal: 0,
    initiative: 7,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'snipe',
    upgrade:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    rule: 'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    mechanic: '',
    targetProfile: ['ranged', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_mage: {
    id: 'foe_frost_mage',
    name: 'Frostbinder',
    campaign: 'frost',
    archetype: 'mage',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'rootmage',
    role: 'Magie',
    hp: 11,
    atk: 5,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'bind',
    upgrade:
      'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer.',
    rule: 'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer.',
    mechanic: '',
    targetProfile: ['danger', 'ranged'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_healer: {
    id: 'foe_frost_healer',
    name: 'Tauwasserhüterin',
    campaign: 'frost',
    archetype: 'healer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'cleric',
    role: 'Heilung',
    hp: 12,
    atk: 2,
    heal: 4,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'healing',
    upgrade:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    rule: 'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    mechanic: '',
    targetProfile: ['nearest', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✚',
    cardText:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_marshal: {
    id: 'foe_frost_marshal',
    name: 'Winterhorn',
    campaign: 'frost',
    archetype: 'marshal',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'drummer',
    role: 'Unterstützung',
    hp: 14,
    atk: 3,
    heal: 0,
    initiative: 6,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'rally',
    upgrade:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    rule: 'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚑',
    cardText:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_assassin: {
    id: 'foe_frost_assassin',
    name: 'Spiegeljäger',
    campaign: 'frost',
    archetype: 'assassin',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'shadowcat',
    role: 'Nahkampf',
    hp: 11,
    atk: 5,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'execute',
    upgrade:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    rule: 'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    mechanic: '',
    targetProfile: ['weakest', 'support'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_breaker: {
    id: 'foe_frost_breaker',
    name: 'Gletscherbrecher',
    campaign: 'frost',
    archetype: 'breaker',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'halberd',
    role: 'Nahkampf',
    hp: 16,
    atk: 5,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'cleave',
    upgrade:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    rule: 'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_ritual: {
    id: 'foe_frost_ritual',
    name: 'Uhrenrufer',
    campaign: 'frost',
    archetype: 'ritual',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'undead',
    artRace: 'undead',
    artId: 'necromancer',
    role: 'Magie',
    hp: 12,
    atk: 0,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    rule: 'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    mechanic: 'ritual',
    targetProfile: ['danger', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_beast: {
    id: 'foe_frost_beast',
    name: 'Rissiger Frosttroll',
    campaign: 'frost',
    archetype: 'beast',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'troll',
    role: 'Schutz',
    hp: 23,
    atk: 3,
    heal: 0,
    initiative: 2,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    rule: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    mechanic: '',
    targetProfile: ['nearest', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_scout: {
    id: 'foe_frost_scout',
    name: 'Schneespäher',
    campaign: 'frost',
    archetype: 'scout',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'briar_scout',
    role: 'Fernkampf',
    hp: 12,
    atk: 3,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'mark',
    upgrade:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    rule: 'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    mechanic: '',
    targetProfile: ['support', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_frost_warden: {
    id: 'foe_frost_warden',
    name: 'Tauender Eiswächter',
    campaign: 'frost',
    archetype: 'warden',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'thorn',
    role: 'Schutz',
    hp: 17,
    atk: 3,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Beginnt mit 8 Schild. In Runde 2 und 3 schmelzen jeweils bis zu 4 Schild. Nutze das spätere Angriffsfenster.',
    rule: 'Beginnt mit 8 Schild. In Runde 2 und 3 schmelzen jeweils bis zu 4 Schild. Nutze das spätere Angriffsfenster.',
    mechanic: 'thaw',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Beginnt mit 8 Schild. In Runde 2 und 3 schmelzen jeweils bis zu 4 Schild. Nutze das spätere Angriffsfenster. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_shield: {
    id: 'foe_embers_shield',
    name: 'Kettenwache',
    campaign: 'embers',
    archetype: 'shield',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'guard',
    role: 'Schutz',
    hp: 19,
    atk: 3,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'shield',
    upgrade: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    rule: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_raider: {
    id: 'foe_embers_raider',
    name: 'Erschöpfter Eidbrecher',
    campaign: 'embers',
    archetype: 'raider',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'brute',
    role: 'Nahkampf',
    hp: 17,
    atk: 4,
    heal: 0,
    initiative: 5,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Erster Angriff voll, danach dauerhaft 65 % Angriff. Überstehe den Erstschlag mit Schild oder Heilung.',
    rule: 'Erster Angriff voll, danach dauerhaft 65 % Angriff. Überstehe den Erstschlag mit Schild oder Heilung.',
    mechanic: 'fatigue',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Erster Angriff voll, danach dauerhaft 65 % Angriff. Überstehe den Erstschlag mit Schild oder Heilung. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_archer: {
    id: 'foe_embers_archer',
    name: 'Glutwerfer',
    campaign: 'embers',
    archetype: 'archer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'archer',
    role: 'Fernkampf',
    hp: 10,
    atk: 4,
    heal: 0,
    initiative: 7,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'blast',
    upgrade:
      'Jeder dritte Angriff auf Rang II/III trifft ein weiteres Ziel für 3/6 Schaden. Schalte den Werfer früh aus.',
    rule: 'Jeder dritte Angriff auf Rang II/III trifft ein weiteres Ziel für 3/6 Schaden. Schalte den Werfer früh aus.',
    mechanic: '',
    targetProfile: ['ranged', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Jeder dritte Angriff auf Rang II/III trifft ein weiteres Ziel für 3/6 Schaden. Schalte den Werfer früh aus. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_mage: {
    id: 'foe_embers_mage',
    name: 'Aschebinder',
    campaign: 'embers',
    archetype: 'mage',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'rootmage',
    role: 'Magie',
    hp: 11,
    atk: 5,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'bind',
    upgrade:
      'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer.',
    rule: 'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer.',
    mechanic: '',
    targetProfile: ['danger', 'ranged'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_healer: {
    id: 'foe_embers_healer',
    name: 'Essensalber',
    campaign: 'embers',
    archetype: 'healer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'cleric',
    role: 'Heilung',
    hp: 12,
    atk: 2,
    heal: 4,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'healing',
    upgrade:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    rule: 'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    mechanic: '',
    targetProfile: ['nearest', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✚',
    cardText:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_marshal: {
    id: 'foe_embers_marshal',
    name: 'Zwangsherold',
    campaign: 'embers',
    archetype: 'marshal',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'drummer',
    role: 'Unterstützung',
    hp: 14,
    atk: 3,
    heal: 0,
    initiative: 6,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'rally',
    upgrade:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    rule: 'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚑',
    cardText:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_assassin: {
    id: 'foe_embers_assassin',
    name: 'Schuldeneintreiber',
    campaign: 'embers',
    archetype: 'assassin',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'shadowcat',
    role: 'Nahkampf',
    hp: 11,
    atk: 5,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'execute',
    upgrade:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    rule: 'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    mechanic: '',
    targetProfile: ['weakest', 'support'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_breaker: {
    id: 'foe_embers_breaker',
    name: 'Ambossbrecher',
    campaign: 'embers',
    archetype: 'breaker',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'halberd',
    role: 'Nahkampf',
    hp: 16,
    atk: 5,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'cleave',
    upgrade:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    rule: 'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_ritual: {
    id: 'foe_embers_ritual',
    name: 'Ascheritualist',
    campaign: 'embers',
    archetype: 'ritual',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'undead',
    artRace: 'undead',
    artId: 'necromancer',
    role: 'Magie',
    hp: 12,
    atk: 0,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    rule: 'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    mechanic: 'ritual',
    targetProfile: ['danger', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_beast: {
    id: 'foe_embers_beast',
    name: 'Schlackenkoloss',
    campaign: 'embers',
    archetype: 'beast',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'troll',
    role: 'Schutz',
    hp: 23,
    atk: 3,
    heal: 0,
    initiative: 2,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    rule: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    mechanic: '',
    targetProfile: ['nearest', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_scout: {
    id: 'foe_embers_scout',
    name: 'Funkenkundschafter',
    campaign: 'embers',
    archetype: 'scout',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'briar_scout',
    role: 'Fernkampf',
    hp: 12,
    atk: 3,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'mark',
    upgrade:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    rule: 'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    mechanic: '',
    targetProfile: ['support', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_embers_warden: {
    id: 'foe_embers_warden',
    name: 'Eidanker',
    campaign: 'embers',
    archetype: 'warden',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'thorn',
    role: 'Schutz',
    hp: 17,
    atk: 3,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'thorns',
    upgrade:
      'Direkte Treffer werfen auf Rang II/III 2/4 Schaden zurück. Nutze starke Einzelangriffe und Magie.',
    rule: 'Direkte Treffer werfen auf Rang II/III 3/6 Schaden zurück. Nutze starke Einzelangriffe und Magie.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Direkte Treffer werfen auf Rang II/III 2/4 Schaden zurück. Nutze starke Einzelangriffe und Magie. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.',
    thornsPerRank: 2
  },
  foe_depths_shield: {
    id: 'foe_depths_shield',
    name: 'Ankerwache',
    campaign: 'depths',
    archetype: 'shield',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'guard',
    role: 'Schutz',
    hp: 20,
    atk: 3,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'shield',
    upgrade: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    rule: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_raider: {
    id: 'foe_depths_raider',
    name: 'Ertrunkener Enterer',
    campaign: 'depths',
    archetype: 'raider',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'brute',
    role: 'Nahkampf',
    hp: 18,
    atk: 4,
    heal: 0,
    initiative: 5,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'charge',
    upgrade: 'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft.',
    rule: 'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_archer: {
    id: 'foe_depths_archer',
    name: 'Wrackschützin',
    campaign: 'depths',
    archetype: 'archer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'archer',
    role: 'Fernkampf',
    hp: 10,
    atk: 4,
    heal: 0,
    initiative: 7,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'snipe',
    upgrade:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    rule: 'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    mechanic: '',
    targetProfile: ['ranged', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_mage: {
    id: 'foe_depths_mage',
    name: 'Nebelrufer',
    campaign: 'depths',
    archetype: 'mage',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'rootmage',
    role: 'Magie',
    hp: 12,
    atk: 5,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'bind',
    upgrade:
      'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer.',
    rule: 'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer.',
    mechanic: '',
    targetProfile: ['danger', 'ranged'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Treffer senken den Angriff des Ziels für diese Runde um 1/2 auf Rang II/III. Verteilt eure Angreifer. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_healer: {
    id: 'foe_depths_healer',
    name: 'Erinnerungsweberin',
    campaign: 'depths',
    archetype: 'healer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'cleric',
    role: 'Heilung',
    hp: 13,
    atk: 2,
    heal: 4,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'healing',
    upgrade:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    rule: 'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    mechanic: '',
    targetProfile: ['nearest', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✚',
    cardText:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_marshal: {
    id: 'foe_depths_marshal',
    name: 'Muschelhorn',
    campaign: 'depths',
    archetype: 'marshal',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'drummer',
    role: 'Unterstützung',
    hp: 15,
    atk: 3,
    heal: 0,
    initiative: 6,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'rally',
    upgrade:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    rule: 'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚑',
    cardText:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_assassin: {
    id: 'foe_depths_assassin',
    name: 'Namenjäger',
    campaign: 'depths',
    archetype: 'assassin',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'shadowcat',
    role: 'Nahkampf',
    hp: 12,
    atk: 5,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'execute',
    upgrade:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    rule: 'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig.',
    mechanic: '',
    targetProfile: ['weakest', 'support'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Gegen Ziele unter halbem Leben auf Rang II/III +3/+6 Schaden. Heilt bedrohte Frontkämpfer rechtzeitig. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_breaker: {
    id: 'foe_depths_breaker',
    name: 'Riffbrecher',
    campaign: 'depths',
    archetype: 'breaker',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'halberd',
    role: 'Nahkampf',
    hp: 17,
    atk: 5,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'cleave',
    upgrade:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    rule: 'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_ritual: {
    id: 'foe_depths_ritual',
    name: 'Flutritualist',
    campaign: 'depths',
    archetype: 'ritual',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'undead',
    artRace: 'undead',
    artId: 'necromancer',
    role: 'Magie',
    hp: 13,
    atk: 0,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    rule: 'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    mechanic: 'ritual',
    targetProfile: ['danger', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_beast: {
    id: 'foe_depths_beast',
    name: 'Rissiger Flutkoloss',
    campaign: 'depths',
    archetype: 'beast',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'troll',
    role: 'Schutz',
    hp: 24,
    atk: 3,
    heal: 0,
    initiative: 2,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    rule: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    mechanic: '',
    targetProfile: ['nearest', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_scout: {
    id: 'foe_depths_scout',
    name: 'Nebelspäher',
    campaign: 'depths',
    archetype: 'scout',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'briar_scout',
    role: 'Fernkampf',
    hp: 13,
    atk: 3,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'mark',
    upgrade:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    rule: 'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    mechanic: '',
    targetProfile: ['support', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_depths_warden: {
    id: 'foe_depths_warden',
    name: 'Gezeitenhüter',
    campaign: 'depths',
    archetype: 'warden',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'thorn',
    role: 'Schutz',
    hp: 18,
    atk: 3,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Ungerade Runden: +6 Schild ohne Angriff. Gerade Runden: bis zu 6 Schild verfällt, Angriff mit 65 % Stärke.',
    rule: 'Ungerade Runden: +6 Schild ohne Angriff. Gerade Runden: bis zu 6 Schild verfällt, Angriff mit 65 % Stärke.',
    mechanic: 'tide',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Ungerade Runden: +6 Schild ohne Angriff. Gerade Runden: bis zu 6 Schild verfällt, Angriff mit 65 % Stärke. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_shield: {
    id: 'foe_eclipse_shield',
    name: 'Nachtwache',
    campaign: 'eclipse',
    archetype: 'shield',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'guard',
    role: 'Schutz',
    hp: 28,
    atk: 4,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'shield',
    upgrade: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    rule: 'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Startet mit 4/8 Schild auf Rang II/III. Schutzwache: öffne eine Bahn oder brich den Schild. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_raider: {
    id: 'foe_eclipse_raider',
    name: 'Echozwinger',
    campaign: 'eclipse',
    archetype: 'raider',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'brute',
    role: 'Nahkampf',
    hp: 25,
    atk: 6,
    heal: 0,
    initiative: 5,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'charge',
    upgrade: 'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft.',
    rule: 'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Erster Treffer auf Rang II/III mit +3/+6 Schaden. Schild vor dem Erstschlag hilft. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_archer: {
    id: 'foe_eclipse_archer',
    name: 'Dämmerungsschützin',
    campaign: 'eclipse',
    archetype: 'archer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'archer',
    role: 'Fernkampf',
    hp: 15,
    atk: 6,
    heal: 0,
    initiative: 7,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'snipe',
    upgrade:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    rule: 'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe.',
    mechanic: '',
    targetProfile: ['ranged', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Umgeht auf Rang II die Wache beim ersten, auf Rang III bei jedem dritten Angriff. Schütze auch deine hintere Reihe. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_mage: {
    id: 'foe_eclipse_mage',
    name: 'Morgenlose Seherin',
    campaign: 'eclipse',
    archetype: 'mage',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'rootmage',
    role: 'Magie',
    hp: 16,
    atk: 7,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Ungerade Runden: 70 % Angriff. Gerade Runden: voller Angriff; die Morgenmagie verstärkt Magier zusätzlich. Nutze die Nacht zur Vorbereitung.',
    rule: 'Ungerade Runden: 70 % Angriff. Gerade Runden: voller Angriff; die Morgenmagie verstärkt Magier zusätzlich. Nutze die Nacht zur Vorbereitung.',
    mechanic: 'dawn',
    targetProfile: ['danger', 'ranged'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Ungerade Runden: 70 % Angriff. Gerade Runden: voller Angriff; die Morgenmagie verstärkt Magier zusätzlich. Nutze die Nacht zur Vorbereitung. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_healer: {
    id: 'foe_eclipse_healer',
    name: 'Schattenweberin',
    campaign: 'eclipse',
    archetype: 'healer',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'cleric',
    role: 'Heilung',
    hp: 17,
    atk: 2,
    heal: 4,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'healing',
    upgrade:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    rule: 'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin.',
    mechanic: '',
    targetProfile: ['nearest', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✚',
    cardText:
      'Heilt in geraden Runden eine verletzte verbündete Figur und greift danach an. Durchbruch erreicht die Heilerin. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_marshal: {
    id: 'foe_eclipse_marshal',
    name: 'Nachtherold',
    campaign: 'eclipse',
    archetype: 'marshal',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'drummer',
    role: 'Unterstützung',
    hp: 20,
    atk: 3,
    heal: 0,
    initiative: 6,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'rally',
    upgrade:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    rule: 'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚑',
    cardText:
      'Gibt anderen Verbündeten in derselben oder benachbarten Bahn zu Kampfbeginn +1/+2 Angriff auf Rang II/III. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_assassin: {
    id: 'foe_eclipse_assassin',
    name: 'Spiegelmörder',
    campaign: 'eclipse',
    archetype: 'assassin',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'shadowcat',
    role: 'Nahkampf',
    hp: 16,
    atk: 7,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'lifesteal',
    upgrade:
      'Heilt sich nach Treffern auf Rang II/III um 2/4 Leben. Bündelt Schaden, statt die Front langsam auszubluten.',
    rule: 'Heilt sich nach Treffern auf Rang II/III um 2/4 Leben. Bündelt Schaden, statt die Front langsam auszubluten.',
    mechanic: '',
    targetProfile: ['weakest', 'support'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Heilt sich nach Treffern auf Rang II/III um 2/4 Leben. Bündelt Schaden, statt die Front langsam auszubluten. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_breaker: {
    id: 'foe_eclipse_breaker',
    name: 'Schwellenbrecher',
    campaign: 'eclipse',
    archetype: 'breaker',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'humans',
    artRace: 'humans',
    artId: 'halberd',
    role: 'Nahkampf',
    hp: 24,
    atk: 7,
    heal: 0,
    initiative: 4,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'cleave',
    upgrade:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    rule: 'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen.',
    mechanic: '',
    targetProfile: ['front', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '⚔',
    cardText:
      'Trifft auf Rang II/III ein weiteres erreichbares Ziel für 2/4 Schaden. Verteile verletzte Truppen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_ritual: {
    id: 'foe_eclipse_ritual',
    name: 'Nachtkanalisierer',
    campaign: 'eclipse',
    archetype: 'ritual',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'undead',
    artRace: 'undead',
    artId: 'necromancer',
    role: 'Magie',
    hp: 17,
    atk: 0,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    rule: 'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual.',
    mechanic: 'ritual',
    targetProfile: ['danger', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '✦',
    cardText:
      'Greift nicht normal an. In Runde 3, 6, 9 …: 2/4/6 Schild-abfangbarer Schaden gegen alle lebenden Truppen. Töten oder Lähmen in der Auslöserrunde verhindert das Ritual. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_beast: {
    id: 'foe_eclipse_beast',
    name: 'Hohlkoloss',
    campaign: 'eclipse',
    archetype: 'beast',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'orcs',
    artRace: 'orcs',
    artId: 'troll',
    role: 'Schutz',
    hp: 33,
    atk: 4,
    heal: 0,
    initiative: 2,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'none',
    upgrade: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    rule: 'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen.',
    mechanic: '',
    targetProfile: ['nearest', 'strongest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Hohe Ausdauer, ohne eigene Heilung oder Schadenssteigerung. Fremde Heiler können unterstützen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_scout: {
    id: 'foe_eclipse_scout',
    name: 'Echospäher',
    campaign: 'eclipse',
    archetype: 'scout',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'briar_scout',
    role: 'Fernkampf',
    hp: 17,
    atk: 4,
    heal: 0,
    initiative: 8,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'mark',
    upgrade:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    rule: 'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen.',
    mechanic: '',
    targetProfile: ['support', 'weakest'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🏹',
    cardText:
      'Markiert getroffene Ziele auf Rang II/III: folgende Treffer +1/+2 Schaden. Schild und wechselnde Deckung helfen. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  },
  foe_eclipse_warden: {
    id: 'foe_eclipse_warden',
    name: 'Morgenriegel',
    campaign: 'eclipse',
    archetype: 'warden',
    enemyOnly: true,
    campaignEnemy: true,
    race: 'elves',
    artRace: 'elves',
    artId: 'thorn',
    role: 'Schutz',
    hp: 25,
    atk: 4,
    heal: 0,
    initiative: 3,
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    upgradeType: 'thorns',
    upgrade:
      'Direkte Treffer werfen auf Rang II/III 3/6 Schaden zurück. Nutze starke Einzelangriffe und Magie.',
    rule: 'Direkte Treffer werfen auf Rang II/III 3/6 Schaden zurück. Nutze starke Einzelangriffe und Magie.',
    mechanic: '',
    targetProfile: ['nearest', 'front'],
    banner: '',
    rarity: 'Gewöhnlich',
    cost: 0,
    icon: '🛡',
    cardText:
      'Direkte Treffer werfen auf Rang II/III 3/6 Schaden zurück. Nutze starke Einzelangriffe und Magie. Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.'
  }
};
const CAMPAIGN_ENEMY_LORE = {
  crown:
    'Das falsche Kronensiegel bindet diese Gefolgsleute an den Hochsitz. Sie versperren den Weg zu den Splittern; ihr Widerstand muss gebrochen werden, damit die Städte frei werden.',
  rift: 'Der namenlose Heerführer schickt sturmgebundene Gestalten durch die Risse. Sie halten die Übergänge besetzt und verhindern die Rettung der Flüchtenden.',
  frost:
    'Der Frostwächter hält diese Gestalten in einer gefrorenen Stunde fest. Ihr Bann versperrt den Weg zum Sonnenfunken; brecht die Stellung, um die Zeit wieder zu lösen.',
  embers:
    'Der eiserne Richter zwingt diese Wachen durch erpresste Eide zum Dienst. Sie bewachen Ketten, Essen und Vertragsarchive; ihr Widerstand hält die Gefangenen fest.',
  depths:
    'Die Flut des Vergessens formt diese Wächter aus geraubten Namen und Wracks. Sie sperren die Durchgänge zu den Erinnerungen und ziehen weitere Geschichten in die Tiefe.',
  eclipse:
    'Der Ursprung der Nacht schickt gebundene Echos früherer Kämpfe. Sie bewachen die Schwellen und versuchen, den freien Morgen wieder in die alte Wiederholung zu zwingen.'
};
// Formations alternate threats rather than adapting to the player's army.
const CAMPAIGN_ENCOUNTER_PATTERNS = [
  {
    name: 'Vorhut am Durchgang',
    plan: ['raider', 'shield', null, 'scout', 'archer', 'marshal'],
    hint: 'Schnelle Vorhut und Fernkampf. Schild vor dem ersten Treffer hilft.'
  },
  {
    name: 'Schildstellung',
    plan: ['shield', 'breaker', 'warden', 'scout', 'marshal', 'archer'],
    hint: 'Schutz deckt die hintere Reihe. Schild brechen oder eine offene Bahn nutzen.'
  },
  {
    name: 'Hinterhalt',
    plan: ['assassin', 'raider', 'breaker', 'archer', 'scout', 'mage'],
    hint: 'Schnelle Jäger suchen verletzte Ziele. Sichere deine fragilen Truppen.'
  },
  {
    name: 'Ritualkreis',
    plan: ['shield', 'raider', 'beast', 'mage', 'ritual', 'scout'],
    hint: 'Das Ritual kommt in Runde 3. Lähme oder besiege den Kanalisierer rechtzeitig.'
  },
  {
    name: 'Versorgungseskorte',
    plan: ['warden', 'raider', 'breaker', 'archer', 'healer', 'scout'],
    hint: 'Die Heilerin verlängert den Kampf. Durchbruch erreicht sie hinter der Front.'
  },
  {
    name: 'Brechertrupp',
    plan: ['breaker', 'beast', 'raider', 'mage', 'archer', 'marshal'],
    hint: 'Hoher Frontdruck und Flächentreffer. Verteile verletzte Truppen und schütze die erste Reihe.'
  },
  {
    name: 'Offene Flanke',
    plan: ['assassin', null, 'shield', 'scout', 'mage', 'archer'],
    hint: 'Eine Frontbahn bleibt offen. Fernkämpfer können dort gefährliche Hinterleute erreichen.'
  },
  {
    name: 'Markierte Beute',
    plan: ['raider', 'warden', 'assassin', 'scout', 'archer', 'marshal'],
    hint: 'Markierungen verstärken Folgetreffer. Schild, Heilung und Deckung helfen gegen gebündelten Schaden.'
  },
  {
    name: 'Gebundene Front',
    plan: ['warden', 'shield', 'breaker', 'mage', 'scout', 'archer'],
    hint: 'Magier schwächen oder treffen mehrere Ziele. Nicht alle Angreifer in dieselbe Bahn stellen.'
  },
  {
    name: 'Horn und Klingen',
    plan: ['raider', 'assassin', 'breaker', 'archer', 'marshal', 'mage'],
    hint: 'Der Herold verstärkt benachbarte Bahnen. Seine Unterstützerstellung ist ein lohnendes Ziel.'
  },
  {
    name: 'Die schwere Wache',
    plan: ['beast', 'raider', 'warden', 'mage', 'archer', 'scout'],
    hint: 'Ein schwerer Wächter bindet die Front. Bündele Schaden oder öffne eine andere Bahn.'
  },
  {
    name: 'Geteilte Stellung',
    plan: ['shield', null, 'breaker', 'ritual', 'archer', 'healer'],
    hint: 'Ritual und Heilung stehen getrennt. Entscheide, welche Gefahr du zuerst erreichst.'
  }
];
function campaignCatalogueActive(state = S) {
  return (
    [3, 4, 5, 6].includes(state?.enemyRosterVersion) &&
    !state.tutorial &&
    modernJourney(state) &&
    journeyLength(state) === campaignLength(state.campaign)
  );
}
function campaignEncounterPlan(chapter = S.round, path = S.pathChoice) {
  const ci = ['crown', 'rift', 'frost', 'embers', 'depths', 'eclipse'].indexOf(S.campaign),
    boss = bossNumber(chapter);
  if (campaignSmoothingActive() && S.campaign === 'eclipse' && chapter === 23)
    return {
      name: path === 'risk' ? 'Nachtwache am letzten Tor' : 'Wächter vor dem Morgengrauen',
      plan:
        path === 'risk'
          ? ['shield', 'raider', 'warden', 'mage', 'ritual', 'archer']
          : ['shield', 'breaker', 'warden', 'mage', 'scout', 'archer'],
      hint:
        path === 'risk'
          ? 'Drei Frontwachen decken den Kanalisierer. Sein Ritual kommt in Runde 3; Durchbruch und Lähmung helfen.'
          : 'Drei Frontwachen decken die Nachtmagie. Brich eine Bahn auf und erreiche die Hinterreihe.'
    };
  if (boss) {
    const plans = [
      ['shield', 'raider', 'warden', 'archer', 'marshal', 'scout'],
      ['beast', 'breaker', 'shield', 'mage', 'healer', 'archer'],
      ['shield', 'breaker', 'warden', 'mage', 'healer', 'archer']
    ];
    return {
      name: boss === 3 ? 'Die letzte Leibwache' : boss === 2 ? 'Belagerungsstellung' : 'Torwache',
      plan: plans[boss - 1],
      hint:
        boss === 3
          ? 'Besiege die Leibwachen, bevor du den Endgegner direkt angreifen kannst.'
          : 'Zwischenboss und Begleiter halten den Durchgang. Prüfe ihre angekündigte Bossregel.'
    };
  }
  const sharedRift = campaignSmoothingActive() && S.campaign === 'rift',
    n = chapter - 1 - bossChapters().filter(ch => ch < chapter).length,
    index = (n + ci * 2 + (path === 'risk' && !sharedRift ? 5 : 0)) % CAMPAIGN_ENCOUNTER_PATTERNS.length;
  const pattern = CAMPAIGN_ENCOUNTER_PATTERNS[index],
    shift = (Math.floor(n / 12) + ci + (path === 'risk' && !sharedRift ? 1 : 0)) % 3,
    plan = Array(6).fill(null);
  pattern.plan.forEach((role, i) => {
    plan[Math.floor(i / 3) * 3 + (((i % 3) + shift) % 3)] = role;
  });
  return {
    ...pattern,
    name: sharedRift && path === 'risk' ? pattern.name + ' · versetzte Hinterreihe' : pattern.name,
    hint:
      sharedRift && path === 'risk'
        ? pattern.hint +
          ' Die verstärkte Hinterreihe wechselt ihre Bahnen.' +
          (chapter === 9 ? ' Ein Kanalisierer löst in Runde 3 sein Ritual aus.' : '')
        : pattern.hint,
    index,
    shift,
    plan
  };
}
function campaignCatalogueEnemies(chapter) {
  const pattern = campaignEncounterPlan(chapter),
    scaled = encounterScale(chapter),
    cap = scaled < 3 ? 2 : scaled < 5 ? 3 : Math.min(6, fieldLimit(chapter) + (bossNumber(chapter) ? 1 : 0));
  const order = [0, 4, 1, 3, 2, 5],
    slots = order.filter(i => pattern.plan[i]).slice(0, cap),
    risky = S.pathChoice === 'risk';
  const units = pattern.plan.map((role, i) => {
    if (!role || !slots.includes(i)) return null;
    const rank = slots.indexOf(i),
      upgrades = Math.max(0, Math.floor((scaled - 5) / 2)),
      thirds = Math.max(0, Math.floor((scaled - 16) / 2));
    return {
      id: `foe_${S.campaign}_${role}`,
      lv: thirds > rank ? 3 : upgrades > rank ? 2 : 1,
      elite: !!bossNumber(chapter) && rank === 0,
      pathElite: risky
    };
  });
  // Only new catalogue-v4 journeys: ease one late front obstacle, retain the formation's other threats.
  const relief = { crown: [11], embers: [23], depths: [23], eclipse: [20, 21, 22, 23] };
  if (
    [4, 5, 6].includes(S.enemyRosterVersion) &&
    relief[S.campaign]?.includes(chapter) &&
    !bossNumber(chapter)
  ) {
    const first = units.findIndex((u, i) => u && i < 3);
    if (first >= 0) units[first].lv = Math.min(2, units[first].lv);
  }
  if (campaignSmoothingActive()) smoothCampaignFormation(units, chapter);
  return finalBossFormation(units, chapter);
}

// NPC difficulty adjustments, versioned so older journeys keep their values.
function campaignSmoothingActive(state = S) {
  return (
    [5, 6].includes(state?.enemyRosterVersion) &&
    !state.tutorial &&
    modernJourney(state) &&
    journeyLength(state) === campaignLength(state.campaign)
  );
}
function campaignBossType(b, state = S) {
  if (state && !campaignSmoothingActive(state)) return b;
  const changes = {
    frost: { hp: 127, atk: 17 },
    embers: { hp: 150, atk: 18 },
    depths: { hp: 151, atk: 19 },
    eclipse: { hp: 162, atk: 26 }
  };
  return changes[b.campaign] ? { ...b, ...changes[b.campaign] } : b;
}
function smoothCampaignFormation(units, chapter) {
  const camp = S.campaign,
    risk = S.pathChoice === 'risk',
    boss = bossNumber(chapter),
    cap = (slots, level) =>
      slots.forEach(i => {
        if (units[i]) units[i].lv = Math.min(level, units[i].lv);
      });
  if (!boss) {
    if (camp === 'crown' && chapter === 11) cap([4], 2);
    if (camp === 'rift' && [10, 11].includes(chapter)) cap([0, 4], 2);
    if (camp === 'rift' && risk) {
      const rear = units.slice(3);
      [units[3], units[4], units[5]] = [rear[2], rear[0], rear[1]];
      if (chapter === 9) {
        const at = units.findIndex(u => u?.id === 'foe_rift_mage');
        if (at >= 0) units[at].id = 'foe_rift_ritual';
      }
    }
    if (camp === 'frost' && risk && chapter === 15) cap([0, 1], 2);
    if (camp === 'embers' && chapter === 22) cap([0, 1, 3, 4], 2);
    if (camp === 'depths' && ((risk && chapter >= 19) || chapter >= 22)) cap([0, 1, 2], 2);
    if (camp === 'eclipse' && chapter === 22) cap([1], 2);
    if (camp === 'eclipse' && chapter === 23) {
      cap([0, 2, 4], 2);
      if (units[3]) units[3].lv = 3;
    }
  }
  if (camp === 'frost' && boss === 2 && units[5]) units[5].lv = 2;
  let hp = 1;
  if (!boss && camp === 'crown' && chapter === 11) hp = 0.92;
  if (!boss && camp === 'rift' && [10, 11].includes(chapter)) hp = 0.95;
  if (camp === 'frost' && chapter >= 8 && chapter <= 13) hp = 1.22;
  if (!boss && camp === 'frost' && chapter === 14) hp = 0.95;
  if (!boss && camp === 'embers' && chapter >= 12 && chapter <= 20) hp = 1.15;
  if (!boss && camp === 'depths' && chapter >= 14 && chapter <= 18) hp = 1.08;
  if (S.enemyRosterVersion === 6 && !boss) {
    if (camp === 'embers' && chapter === 22) {
      if (units[1]) units[1].lv = 3;
      if (units[4]) units[4].lv = 3;
    }
    if (camp === 'embers' && risk && chapter === 23) cap([4], 2);
  }
  if (hp !== 1)
    units.forEach(u => {
      if (u) u.campaignHealthFactor = hp;
    });
}

function campaignEnemyRule(u) {
  return CAMPAIGN_ENEMIES[u.id].cardText;
}
function campaignEnemyAttackFactor(u) {
  const mechanic = CAMPAIGN_ENEMIES[u.id]?.mechanic;
  if (mechanic === 'ritual') return 0;
  if (mechanic === 'fatigue') return u.attackCount ? 0.65 : 1;
  if (mechanic === 'tide') return (u.enemyRound || 1) % 2 ? 0 : 0.65;
  if (mechanic === 'dawn') return (u.enemyRound || 1) % 2 ? 0.7 : 1;
  return 1;
}
function campaignEnemyStatus(u, round) {
  const t = CAMPAIGN_ENEMIES[u.id];
  if (!t) return '';
  if (t.mechanic === 'ritual')
    return round % 3 === 0
      ? 'Ritual jetzt: lähmen oder töten!'
      : `Ritual in Runde ${round + 3 - (round % 3)}`;
  if (t.mechanic === 'fatigue')
    return u.attackCount ? 'Erschöpft · 65 % Angriff' : 'Erstschlag · volle Stärke';
  if (t.mechanic === 'tide')
    return round % 2 ? 'Schutzphase · kein Angriff' : 'Deckung offen · schwacher Angriff';
  if (t.mechanic === 'thaw') return `Tauender Schild · 🛡${u.shield || 0}`;
  if (t.mechanic === 'dawn') return round % 2 ? 'Nacht · schwächerer Angriff' : 'Morgen · voller Angriff';
  return t.role === 'Heilung' ? (round % 2 ? 'Heilung in gerader Runde' : 'Heilung und Angriff') : '';
}
function campaignEnemyRound(units, round, logs) {
  for (const u of units.filter(u => u && u.hp > 0 && CAMPAIGN_ENEMIES[u.id])) {
    u.enemyRound = round;
    const mechanic = CAMPAIGN_ENEMIES[u.id].mechanic;
    if (mechanic === 'thaw' && round >= 2 && round <= 3) {
      const melt = Math.min(4, u.shield || 0);
      u.shield -= melt;
      logs.push(`${type(u).name}: ${melt} Schild schmilzt.`);
    }
    if (mechanic === 'tide') {
      u.shield = round % 2 ? (u.shield || 0) + 6 : Math.max(0, (u.shield || 0) - 6);
      logs.push(`${type(u).name}: ${campaignEnemyStatus(u, round)}.`);
    }
    if (mechanic === 'ritual') logs.push(`${type(u).name}: ${campaignEnemyStatus(u, round)}.`);
  }
}
function campaignEnemyAction(actor, other, round, logs) {
  const t = CAMPAIGN_ENEMIES[actor.id];
  if (!t || actor.hp <= 0) return false;
  if (t.mechanic === 'tide' && round % 2) {
    logs.push(`${t.name} hält seine Deckung.`);
    return true;
  }
  if (t.mechanic !== 'ritual') return false;
  if (round % 3 === 0 && actor.ritualRound !== round) {
    actor.ritualRound = round;
    const damage = 2 + 2 * upgradeRank(actor);
    other.filter(u => u && u.hp > 0).forEach(u => damageUnit(u, damage, actor));
    logs.push(`${t.name}: Ritual trifft alle lebenden Truppen für ${damage} Schaden.`);
  }
  return true;
}
function campaignEnemyBriefing(path = S.pathChoice) {
  if (!campaignCatalogueActive()) return '';
  const p = campaignEncounterPlan(S.round, path);
  return `${p.name}: ${p.hint}`;
}

// Enemy-only variants are outside TYPES: never offered, rewarded or fused.
const EXCLUSIVE_ENEMIES = {
  enemy_frost_blade: {
    name: 'Ermüdete Eisklinge',
    campaign: 'frost',
    chapters: [13],
    since: 2,
    front: true,
    artId: 'bladedancer',
    artRace: 'elves',
    role: 'Nahkampf',
    hpScale: 1,
    attackFactor: 0.6,
    exhaustAfterFirst: true,
    rule: 'Der erste Angriff hat volle Stärke. Danach bleiben 60 % Angriff. Keine zusätzlichen Wirbelangriffe. Schütze deine Front vor dem ersten Schlag.'
  },
  enemy_frost_troll: {
    name: 'Rissiger Frosttroll',
    campaign: 'frost',
    chapters: [15],
    since: 2,
    front: true,
    artId: 'troll',
    artRace: 'orcs',
    role: 'Nahkampf',
    hpScale: 1.05,
    attackFactor: 0.65,
    rule: 'Hohe Ausdauer, aber geringer Angriff. Keine eigene Regeneration oder Kartenentwicklung. Fremde Heiler können ihn weiterhin unterstützen; schalte sie gezielt aus.'
  },
  enemy_thaw_guard: {
    name: 'Tauender Eiswächter',
    campaign: 'frost',
    chapters: [14],
    front: true,
    artId: 'thorn',
    artRace: 'elves',
    role: 'Schutz',
    hpScale: 1,
    attackFactor: 0.7,
    rule: 'Beginnt mit 8 Schild. Ab Runde 2 schmelzen je Runde bis zu 4 Schild, insgesamt höchstens 8. Durchhalten oder den Schild rasch brechen.'
  },
  enemy_oathbreaker: {
    name: 'Erschöpfter Eidbrecher',
    campaign: 'embers',
    chapters: [21, 22],
    front: true,
    artId: 'funeral_knight',
    artRace: 'undead',
    hpScale: 1,
    attackFactor: 0.5,
    rule: 'Der erste Angriff hat volle Stärke. Danach verursacht er dauerhaft nur 50 % Angriff. Schild und Heilung helfen, den ersten Schlag zu überstehen.'
  },
  enemy_ash_ritualist: {
    name: 'Ascheritualist',
    campaign: 'embers',
    chapters: [23],
    front: false,
    artId: 'necromancer',
    artRace: 'undead',
    role: 'Magie',
    hpScale: 0.9,
    attackFactor: 0,
    rule: 'Greift nicht normal an. Kündigt ein Ritual an: in Runde 3, 6, 9 … verursacht er 2/4/6 Schaden auf Stufe I/II/III gegen alle deine lebenden Truppen; Schild fängt Schaden ab. Töten oder in der Auslöserrunde lähmen verhindert dieses Ritual.'
  },
  enemy_tide_keeper: {
    name: 'Gezeitenhüter',
    campaign: 'depths',
    chapters: [22],
    front: true,
    artId: 'troll',
    artRace: 'orcs',
    role: 'Schutz',
    hpScale: 0.9,
    legacyHpScale: 1,
    attackFactor: 0.65,
    rule: 'Ungerade Runden: +6 Schild und kein Angriff. Gerade Runden: bis zu 6 verbliebener Schild verfällt; ein schwacher Angriff. Nutze die Angriffsfenster.'
  },
  enemy_cracked_colossus: {
    name: 'Rissiger Flutkoloss',
    campaign: 'depths',
    chapters: [23],
    front: true,
    artId: 'bone_giant',
    artRace: 'undead',
    role: 'Nahkampf',
    hpScale: 1.15,
    attackFactor: 0.45,
    rule: 'Hohe Ausdauer, aber geringer Angriff. Keine eigene Heilung, Bannerboni oder Entwicklungsfähigkeit; kein wachsender Angriff. Ein langsamer Abnutzungskampf.'
  }
};
function exclusiveEnemyRule(t) {
  if (CAMPAIGN_ENEMIES[t.id]) return campaignEnemyRule(t);
  return `${EXCLUSIVE_ENEMIES[t.id].rule} Nur Kampagnengegner: nicht anwerbbar oder verschmelzbar.`;
}
function exclusiveEnemyType(u) {
  const rule = EXCLUSIVE_ENEMIES[u.id],
    base = type({ ...u, id: u.enemyBaseId, enemyBaseId: undefined, spec: undefined });
  return {
    ...base,
    id: u.id,
    enemyBaseId: base.id,
    name: rule.name,
    enemyOnly: true,
    artId: rule.artId || base.id,
    artRace: rule.artRace || base.race,
    role: rule.role || base.role,
    hp: Math.round(
      base.hp * (S?.enemyRosterVersion === 1 ? (rule.legacyHpScale ?? rule.hpScale) : rule.hpScale)
    ),
    heal: 0,
    banner: '',
    upgradeType: 'none',
    initiativeGrowth: [
      [0, 0],
      [0, 0]
    ],
    cardText: exclusiveEnemyRule(u),
    upgrade: rule.rule
  };
}
function exclusiveEnemyFormation(units, round) {
  if (
    ![1, 2].includes(S?.enemyRosterVersion) ||
    S.tutorial ||
    !modernJourney() ||
    journeyLength() !== campaignLength(S.campaign) ||
    bossNumber(round)
  )
    return units;
  const entry = Object.entries(EXCLUSIVE_ENEMIES).find(
    ([, r]) =>
      r.campaign === S.campaign && r.chapters.includes(round) && (r.since || 1) <= S.enemyRosterVersion
  );
  if (!entry) return units;
  const [id, r] = entry,
    slots = units.map((u, i) => (u && i < 3 === r.front ? i : -1)).filter(i => i >= 0);
  slots.sort((a, b) => type(units[b]).atk - type(units[a]).atk || a - b);
  if (!slots.length) return units;
  const slot = slots[0];
  return units.map((u, i) => (i === slot ? { ...u, id, enemyBaseId: u.id, spec: undefined } : u));
}
function exclusiveEnemyAttackFactor(u) {
  if (CAMPAIGN_ENEMIES[u.id]) return campaignEnemyAttackFactor(u);
  const r = EXCLUSIVE_ENEMIES[u.id];
  if (!r) return 1;
  if (u.id === 'enemy_oathbreaker' || r.exhaustAfterFirst) return u.attackCount ? r.attackFactor : 1;
  if (u.id === 'enemy_tide_keeper' && (u.enemyRound || 1) % 2) return 0;
  return r.attackFactor;
}
function exclusiveEnemyStatus(u, round) {
  if (CAMPAIGN_ENEMIES[u.id]) return campaignEnemyStatus(u, round);
  if (u.id === 'enemy_ash_ritualist')
    return round % 3 === 0
      ? 'Ritual jetzt: lähmen oder töten!'
      : `Ritual in Runde ${round + 3 - (round % 3)}: lähmen oder töten.`;
  if (u.id === 'enemy_tide_keeper')
    return round % 2 ? 'Schutzphase · kein Angriff' : 'Angriffsfenster · schwacher Angriff';
  if (u.id === 'enemy_oathbreaker' || EXCLUSIVE_ENEMIES[u.id]?.exhaustAfterFirst)
    return u.attackCount
      ? u.id === 'enemy_oathbreaker'
        ? 'Erschöpft · halber Angriff'
        : 'Erschöpft · 60 % Angriff'
      : 'Erster Schlag · volle Stärke';
  if (u.id === 'enemy_frost_troll') return 'Rissige Haut · keine eigene Regeneration';
  if (u.id === 'enemy_thaw_guard') return `Schmelzender Schild · 🛡${u.shield || 0}`;
  if (u.id === 'enemy_cracked_colossus') return 'Hohe Ausdauer · geringer Angriff';
  return EXCLUSIVE_ENEMIES[u.id]?.rule || '';
}
function applyExclusiveEnemyRound(units, round, logs) {
  campaignEnemyRound(units, round, logs);
  for (const u of units.filter(u => u && u.hp > 0 && EXCLUSIVE_ENEMIES[u.id])) {
    u.enemyRound = round;
    if (u.id === 'enemy_thaw_guard' && round >= 2 && round <= 3) {
      const melt = Math.min(4, u.shield);
      u.shield -= melt;
      logs.push(`${type(u).name}: ${melt} Schild schmilzt.`);
    }
    if (u.id === 'enemy_tide_keeper') {
      if (round % 2) {
        u.shield += 6;
        logs.push(`${type(u).name} hebt den Schild und setzt seinen Angriff aus.`);
      } else {
        u.shield = Math.max(0, u.shield - 6);
        logs.push(`${type(u).name} öffnet seine Deckung.`);
      }
    }
    if (u.id === 'enemy_ash_ritualist') logs.push(`${type(u).name}: ${exclusiveEnemyStatus(u, round)}`);
  }
}
// Called only by an actual action: dead/skipped actors cannot trigger a ritual.
function exclusiveEnemyAction(actor, other, round, logs) {
  if (CAMPAIGN_ENEMIES[actor.id]) return campaignEnemyAction(actor, other, round, logs);
  if (actor.hp <= 0) return false;
  if (actor.id === 'enemy_tide_keeper' && round % 2) {
    logs.push(`${type(actor).name} hält seine Deckung.`);
    return true;
  }
  if (actor.id !== 'enemy_ash_ritualist') return false;
  if (round % 3 === 0 && actor.ritualRound !== round) {
    actor.ritualRound = round;
    const amount = 2 + 2 * upgradeRank(actor);
    for (const target of other.filter(u => u && u.hp > 0)) damageUnit(target, amount, actor);
    logs.push(
      `${type(actor).name} löst das angekündigte Ascheritual aus: ${amount} Schaden gegen alle lebenden Gegner.`
    );
  }
  return true;
}

// Specializations keep the existing card identity and the one-click bulk merge.
const SPECIALIZATION_NAMES = {
  shield: 'Bastion',
  thorns: 'Vergeltung',
  charge: 'Vorstoß',
  lifesteal: 'Blutklinge',
  snipe: 'Scharfschuss',
  mark: 'Jagdzeichen',
  chain: 'Kettenkunst',
  bind: 'Bannkunst',
  healing: 'Lebensquelle',
  aura: 'Schutzsegen',
  rally: 'Feldzeichen',
  regen: 'Erneuerung',
  blast: 'Flächenbrand',
  dodge: 'Schattenschritt',
  haste: 'Wirbelangriff',
  execute: 'Vollstreckung',
  ward: 'Zauberschutz',
  curse: 'Schwächung',
  revive: 'Wiederkehr',
  cleave: 'Spaltschlag'
};
const SPECIALIZATION_EFFECTS = {
  shield: 'Beginnt mit 2/4 Schild.',
  thorns: 'Wirft bei Treffern 2/4 Schaden zurück.',
  charge: 'Der erste Angriff verursacht +3/+6 Schaden.',
  lifesteal: 'Heilt sich nach Treffern um 2/4.',
  snipe: 'Umgeht Wache beim ersten/bei jedem 3. Angriff.',
  mark: 'Getroffene Ziele erleiden danach +1/+2 Schaden.',
  chain: 'Zauberstoß trifft ein weiteres Ziel für 2/4.',
  bind: 'Senkt den Angriff des Ziels für eine Runde um 1/2.',
  healing: 'Heilungen wirken zusätzlich um +2/+4.',
  aura: 'Hintere Reihe erhält zu Beginn 1/2 Schild.',
  rally: 'Benachbarte Verbündete beginnen mit +1/+2 Angriff.'
};
function specializationChoices(u) {
  if (CAMPAIGN_ENEMIES[u.id] || EXCLUSIVE_ENEMIES[u.id]) return [];
  if (Object.values(CAMPAIGN_BOSSES).some(t => t.id === u.id)) return [];
  const t = TYPES.find(t => t.id === u.id),
    pair = {
      Schutz: ['shield', 'thorns'],
      Nahkampf: ['charge', 'lifesteal'],
      Fernkampf: ['snipe', 'mark'],
      Magie: ['chain', 'bind'],
      Heilung: ['healing', 'aura'],
      Unterstützung: ['rally', 'aura']
    }[t.role];
  return [t.upgradeType, pair.find(id => id !== t.upgradeType)];
}
function specializedType(u, t) {
  if (!u.spec || !specializationChoices(u).includes(u.spec)) return t;
  return { ...t, upgradeType: u.spec, upgrade: SPECIALIZATION_EFFECTS[u.spec] || t.upgrade };
}
function upgradeOverview(t) {
  return `Stufe 2: ${upgradeEffectAt(t, 1)} Stufe 3: ${upgradeEffectAt(t, 2)}`;
}
function needsSpecialization() {
  return [...S.team, ...S.bench].filter(u => u && u.lv >= 2 && !u.spec);
}
function showSpecializations() {
  const pending = needsSpecialization();
  if (!pending.length) return;
  const u = pending[0],
    base = TYPES.find(t => t.id === u.id),
    d = openLearning();
  d.innerHTML = `<header><h2>${base.icon} ${base.name} entwickelt sich</h2><button class="btn secondary" id="specLater">Später</button></header><p>Wähle die Fähigkeit dieser Karte. Die Richtung bleibt beim nächsten Aufstieg erhalten. ${pending.length > 1 ? `${pending.length} Karten warten auf eine Wahl.` : ''}</p><div class="specialization-options">${specializationChoices(
    u
  )
    .map(id => {
      let t = { ...base, upgradeType: id, upgrade: SPECIALIZATION_EFFECTS[id] || base.upgrade };
      return `<button class="choice" data-specialization="${id}"><b>${SPECIALIZATION_NAMES[id]}</b><p>Jetzt, Stufe ${u.lv}: ${upgradeEffectAt(t, Math.min(2, u.lv - 1))}</p><p>${initiativeDescription({ ...u, spec: id })} Stufe 3: ⌛${initiative({ ...u, lv: 3, spec: id })}.</p></button>`;
    })
    .join(
      ''
    )}</div><p class="muted">Leben, Schaden, Angriffstyp und Banner bleiben erhalten. Initiative kann sich je Richtung ändern. Bei späteren Fusionen bleibt die Richtung der zuerst aufgestellten Karte bestehen.</p>`;
  d.querySelector('#specLater').onclick = closeLearning;
  d.querySelectorAll('[data-specialization]').forEach(
    b =>
      (b.onclick = () => {
        if (![...S.team, ...S.bench].includes(u)) return;
        u.spec = b.dataset.specialization;
        save();
        closeLearning();
        render();
        if (needsSpecialization().length) showSpecializations();
      })
  );
}
function renderDevelopment() {
  let box = $('development');
  if (!box) {
    box = document.createElement('div');
    box.id = 'development';
    $('actions').insertAdjacentElement('beforebegin', box);
  }
  const pending = S.phase === 'shop' ? needsSpecialization() : [];
  box.hidden = !pending.length;
  box.innerHTML = pending.length
    ? `<button class="btn secondary full" id="developCards">✦ ${pending.length} Karte${pending.length > 1 ? 'n' : ''} spezialisieren</button>`
    : '';
  if (pending.length) $('developCards').onclick = showSpecializations;
}

const CAMPAIGN_RULES = {
  crown: {
    name: 'Die Wächter der Krone',
    text: 'Die drei Bosse haben eigene Regeln: Schildfront, Belagerungsruf und im Finale der Splittersouverän mit Leibwachen und Kroneneid. Die Kundung erklärt sie vor dem Kampf.'
  },
  rift: {
    name: 'Rissresonanz',
    text: 'Beide Armeen: In ungeraden Kampfrunden vorne +1 Angriff, in geraden hinten +1. Plane deine stärksten Angriffe für die passende Reihe.'
  },
  frost: {
    name: 'Wandernder Frost',
    text: 'Beide Armeen: In der markierten Bahn −2 Angriff, mindestens 0. Der Frost wandert nach jeder Kampfrunde eine Bahn weiter. Verteile deine Angreifer.'
  },
  embers: {
    name: 'Glutregen',
    text: 'Nach jeder Angriffsphase erleidet die angekündigte Reihe beider Armeen 2 Schaden. Schild fängt ihn ab. Vorne und hinten wechseln sich ab.'
  },
  depths: {
    name: 'Gezeitenpanzer',
    text: 'Zu Rundenbeginn erhält eine Reihe beider Armeen 2 Schild: ungerade vorne, gerade hinten. Schildbrechende Zauber helfen gegen die Flut.'
  },
  eclipse: {
    name: 'Nacht und Morgen',
    text: 'Ungerade Kampfrunden: jede Heilung wird halbiert, aufgerundet. Gerade Runden: Magier beider Armeen haben +2 Angriff. Nutze Heilung im Morgenlicht.'
  }
};
function campaignRule() {
  return CAMPAIGN_RULES[S.campaign] || CAMPAIGN_RULES.crown;
}
function battleWeather(round) {
  const lane = (S.round + round - 2) % 3,
    front = round % 2 === 1;
  return S.campaign === 'frost'
    ? `❄ Frost: Bahn ${lane + 1} · −2 Angriff`
    : S.campaign === 'embers'
      ? `🔥 Nach dieser Phase: ${front ? 'vorne' : 'hinten'} −2 Leben (Schild schützt)`
      : S.campaign === 'depths'
        ? `🌊 Flut: ${front ? 'vorne' : 'hinten'} +2 Schild`
        : S.campaign === 'rift'
          ? `⚡ Resonanz: ${front ? 'vorne' : 'hinten'} +1 Angriff`
          : S.campaign === 'eclipse'
            ? front
              ? '🌑 Nacht: Heilung halbiert'
              : '🌅 Morgen: Magie +2 Angriff'
            : '';
}
function weatherLane(round) {
  return S.campaign === 'frost' ? (S.round + round - 2) % 3 : null;
}
function applyRoundWeather(units, round) {
  for (const u of units.filter(u => u && u.hp > 0)) {
    u.weatherAtk = 0;
    const front = u.slot < 3,
      active = front === (round % 2 === 1);
    if (S.campaign === 'rift' && active) u.weatherAtk = 1;
    if (S.campaign === 'frost' && u.slot % 3 === weatherLane(round)) u.weatherAtk = -2;
    if (S.campaign === 'depths' && active) u.shield += 2;
    if (S.campaign === 'eclipse' && round % 2 === 0 && type(u).role === 'Magie') u.weatherAtk = 2;
  }
}
function healAmount(amount, round) {
  return S.campaign === 'eclipse' && round % 2 === 1 ? Math.ceil(amount / 2) : amount;
}
function healUnit(u, amount, round, source = u) {
  const gain = Math.min(u.max - u.hp, healAmount(amount, round));
  u.hp += gain;
  if (source.metrics) source.metrics.heal += gain;
  return gain;
}
function damageUnit(u, amount, source = null, ignoreShield = false) {
  const absorbed = ignoreShield ? 0 : Math.min(u.shield || 0, amount);
  u.shield = (u.shield || 0) - absorbed;
  const damage = Math.min(u.hp, Math.max(0, amount - absorbed));
  u.hp -= damage;
  if (u.metrics) {
    u.metrics.blocked += absorbed;
    u.metrics.taken += damage;
  }
  if (source?.metrics) source.metrics.damage += damage;
  return { damage, absorbed };
}
function applyEndWeather(units, round, logs) {
  if (S.campaign !== 'embers') return;
  for (const u of units.filter(u => u && u.hp > 0 && u.slot < 3 === (round % 2 === 1))) {
    const hit = damageUnit(u, 2);
    logs.push(
      `Glutregen: ${type(u).name} verliert ${hit.damage} Leben${hit.absorbed ? ` (${hit.absorbed} abgewehrt)` : ''}.`
    );
  }
}
// Selected late Dusk encounters use existing counters and visible chapter-scaled values.
function duskEncounter(units, chapter) {
  if (S.campaign !== 'eclipse' || !modernJourney() || journeyLength() !== 24) return units;
  const plans = {
    18: ['boar_guard', 'bloodaxe', 'brute', 'earthspeaker', 'drummer', 'hunter'],
    21: ['bone_giant', 'death_knight', 'boneguard', 'grave_priest', 'banshee', 'necromancer'],
    24: ['bone_giant', null, 'boar_guard', 'rootmage', 'boss_eclipse', 'druid']
  };
  const plan = plans[chapter];
  if (plan)
    return units.map((u, i) =>
      u
        ? {
            ...u,
            id: plan[i],
            lv: !u.boss && (i >= 3 || (chapter === 24 && i === 2)) ? Math.min(3, u.lv + 1) : u.lv
          }
        : null
    );
  const slots = {
    17: { hp: [1, 2, 4], atk: [0, 3, 5], rank: [0, 3, 5] },
    22: { hp: [0, 1, 2, 3], atk: [4, 5], rank: [] }
  }[chapter];
  if (!slots) return units;
  const p = (chapter - 1) / 23,
    out = units.map((u, i) => (u ? { ...u, lv: slots.rank.includes(i) ? 3 : u.lv } : null));
  return out.map((u, i) =>
    !u
      ? null
      : {
          ...u,
          ...(slots.hp.includes(i)
            ? { duskHealthScale: 1 + 0.2 * p, duskBannerHp: bannerBonus(u, out).hp }
            : {}),
          ...(slots.atk.includes(i) ? { duskAttackScale: 1 + 0.15 * p } : {})
        }
  );
}
function campaignEnemyPlan(plan, chapter) {
  const shifts = { rift: 1, frost: 2, embers: 1, depths: 2, eclipse: chapter % 3 },
    shift = shifts[S.campaign] || 0;
  const replacements =
    {
      frost: { brute: 'moonstag', hunter: 'archer', shaman: 'rootmage', vampire: 'bladedancer' },
      embers: { hunter: 'fire_spitter', archer: 'cannoneer', druid: 'earthspeaker' },
      depths: { brute: 'boneguard', hunter: 'necromancer', shaman: 'banshee' },
      eclipse: { guard: 'moonstag', crossbow: 'starweaver', cleric: 'grave_priest' }
    }[S.campaign] || {};
  const out = Array(6).fill(null);
  plan.forEach((id, i) => {
    out[Math.floor(i / 3) * 3 + (((i % 3) + shift) % 3)] = replacements[id] || id;
  });
  return out;
}

// Four decisions per chronicle; the choice is saved before its reward is applied.
const STORY_DECISIONS = {
  crown: [
    [
      'Die Gefangenen von Asterhall',
      'Hinter einem Kronensiegel warten Gefangene auf Hilfe.',
      'Die befreiten Gefangenen tragen eure Botschaft bis vor den Hochsitz.'
    ],
    [
      'Ein Bund ohne Krone',
      'Rotfurt bietet euch einen Eid an. Worauf soll euer Bund bauen?',
      'Euer Eid wird an den Toren Rotfurts weitergegeben.'
    ],
    [
      'Die gestohlenen Namen',
      'Ein Schreiber kann die Erinnerungen aus dem falschen Banner lösen.',
      'Die geretteten Namen nehmen der Krone einen Teil ihrer Macht.'
    ],
    [
      'Die letzte Schwelle',
      'Vor dem Thron fragt die Truppe, wie ihr den letzten Widerstand brechen wollt.',
      'Die freien Banner halten an eurer letzten Entscheidung fest.'
    ]
  ],
  rift: [
    [
      'Stimmen im Aschenregen',
      'Eine Reisende aus der anderen Welt bittet um einen Platz an eurem Feuer.',
      'Die Reisende zeigt anderen Flüchtenden euer Banner.'
    ],
    [
      'Das Archiv brennt',
      'Ihr könnt nicht jede Schrift retten. Welches Wissen tragt ihr weiter?',
      'Das gerettete Wissen verbindet die vier Banner.'
    ],
    [
      'Vier Banner, ein Versprechen',
      'Die Verbündeten wollen wissen, wofür ihr nach dem Sturm kämpfen werdet.',
      'Euer Versprechen wird auf beiden Seiten des Risses gehört.'
    ],
    [
      'Der Weg nach Hause',
      'Der Riss bleibt nur noch für einen letzten Angriff offen.',
      'Euer Zeichen weist den Verlorenen den Weg nach Hause.'
    ]
  ],
  frost: [
    [
      'Das Dorf ohne Stimmen',
      'Eine Laterne taut die Tür auf. Dahinter lebt noch jemand.',
      'An der nächsten Laterne wartet bereits ein Dankeszeichen.'
    ],
    [
      'Die gestohlene Sonne',
      'Ein Sonnenfunke kann Schutz geben oder euren Angriff führen.',
      'Der Sonnenfunke begleitet die Truppe durch das Eis.'
    ],
    [
      'Der letzte Becher',
      'An der letzten Quelle verspricht eine Hüterin, eure Verwundeten zu versorgen.',
      'Die Hüterin hält einen Platz am warmen Wasser für euch frei.'
    ],
    [
      'Ein Morgen für alle',
      'Die Winterkönigin öffnet den Hof. Wählt euer Zeichen für den letzten Vorstoß.',
      'Die Geretteten tragen euer Zeichen in den ersten Morgen.'
    ]
  ],
  embers: [
    [
      'Unter Rotfurt',
      'Ein gefangener Schmied hat eine Lücke in seinen Ketten gefunden.',
      'Freie Schmiede sprechen euren Namen an den kalten Essen.'
    ],
    [
      'Ein freiwilliger Eid',
      'Die Befreiten wollen sich euch anschließen. Welchen Eid bietet ihr ihnen an?',
      'Niemand muss den neuen Eid unter Zwang sprechen.'
    ],
    [
      'Die letzte Schuld',
      'Die Hüterin des Vertragsarchivs bietet Hilfe gegen euren letzten Vorrat an.',
      'Das Archiv bewahrt nun auch freiwillig gelöste Versprechen.'
    ],
    [
      'Vor dem Amboss',
      'Der Richter fordert Gehorsam. Eure Antwort wird den letzten Kampf prägen.',
      'Die Gefangenen wiederholen eure Antwort mit eigener Stimme.'
    ]
  ],
  depths: [
    [
      'Boote ohne Schatten',
      'Auf einem Boot sitzt eine Person, die ihren Namen vergessen hat.',
      'Ein neuer Name steht auf dem geretteten Boot.'
    ],
    [
      'Der sichere Anker',
      'Die Flut steigt. Woran soll sich eure Truppe festhalten?',
      'Euer Ankerzeichen führt die verlorenen Schiffe zusammen.'
    ],
    [
      'Ein Name im Wasser',
      'Eine Chronistin kann eine verlorene Erinnerung aus der Tiefe holen.',
      'Die Chronistin trägt eure Entscheidung in ihr trockenes Buch ein.'
    ],
    [
      'Die letzte Flut',
      'Das Meer verlangt eine Antwort, bevor es die Schwelle freigibt.',
      'Die Wellen bewahren eure Antwort, ohne einen Namen zu verschlingen.'
    ]
  ],
  eclipse: [
    [
      'Das erste Echo',
      'Ein Echo aus einer früheren Reise bittet darum, diesmal mitzukommen.',
      'Das Echo erzählt von einer Zukunft, die es zum ersten Mal selbst wählen darf.'
    ],
    [
      'Vier Rhythmen',
      'Die Banner müssen einen gemeinsamen Takt finden. Was soll er ihnen geben?',
      'Vier verschiedene Stimmen halten euren gemeinsamen Takt.'
    ],
    [
      'Die ungeschriebene Seite',
      'Eine Hüterin bietet euch eine letzte Möglichkeit, die Chronik zu verändern.',
      'Die neue Seite bleibt frei von den Befehlen früherer Herrscher.'
    ],
    [
      'Der freie Morgen',
      'Jenseits der Sonne wartet der letzte Widerstand. Wofür erhebt ihr das Banner?',
      'Der erste freie Morgen trägt die Erinnerung an eure Wahl.'
    ]
  ]
};
function currentStoryDecision() {
  if (S?.tutorial) return null;
  if (S.phase !== 'shop' || S.round % actLength() !== 0 || S.storyChoices?.[S.round]) return null;
  const act = S.round / actLength() - 1,
    [title, text, echo] = STORY_DECISIONS[S.campaign][act];
  return { act, title, text, echo };
}
function storyChoiceOptions(event) {
  const ally =
    raceTypes().find(t => t.rarity === 'Selten' && t.role === 'Heilung') ||
    raceTypes().find(t => t.rarity === 'Selten');
  return event.act === 0
    ? [
        {
          id: 'rescue',
          name: `${ally.name} befreien`,
          text: `−3 Gold · ${ally.name}, Stufe 1, in die Reserve.`,
          cost: 3,
          unit: ally.id
        },
        { id: 'guide', name: 'Den sicheren Weg zeigen', text: '+2 Gold als Dank der Reisenden.', gold: 2 }
      ]
    : event.act === 1
      ? [
          {
            id: 'protect',
            name: 'Einander schützen',
            text: 'Deine vordere Reihe startet fortan mit +2 Schild.',
            bonus: 'frontShield',
            amount: 2
          },
          {
            id: 'resolve',
            name: 'Gemeinsam vorstoßen',
            text: 'Deine hintere Reihe hat fortan +1 Angriff.',
            bonus: 'backAttack',
            amount: 1
          }
        ]
      : event.act === 2
        ? [
            {
              id: 'restore',
              name: 'Die Hilfe annehmen',
              text: '−4 Gold · +1 Herz (höchstens 5) und fortan +1 Startschild für alle.',
              cost: 4,
              bonus: 'allShield',
              amount: 1,
              heart: 1
            },
            {
              id: 'supplies',
              name: 'Vorräte für die Weiterreise',
              text: '+4 Gold für deine Vorbereitung.',
              gold: 4
            }
          ]
        : [
            {
              id: 'lastshield',
              name: 'Niemand bleibt zurück',
              text: 'Im letzten Kampf: alle beginnen mit +3 Schild.',
              bonus: 'allShield',
              amount: 3
            },
            {
              id: 'lastattack',
              name: 'Den Weg freikämpfen',
              text: 'Im letzten Kampf: alle haben +1 Angriff.',
              bonus: 'allAttack',
              amount: 1
            }
          ];
}
function decideStory(id) {
  const event = currentStoryDecision();
  if (!event) return;
  const option = storyChoiceOptions(event).find(o => o.id === id);
  if (!option || S.gold < (option.cost || 0) || (option.unit && !canStoreCard())) return;
  S.storyChoices ??= {};
  S.storyBonuses ??= {};
  S.storyChoices[S.round] = {
    id,
    name: option.name,
    echo: event.echo + ' Unsere Wahl: „' + option.name + '“.',
    effect: option.text
  };
  S.gold += (option.gold || 0) - (option.cost || 0);
  if (option.bonus) S.storyBonuses[option.bonus] = (S.storyBonuses[option.bonus] || 0) + option.amount;
  if (option.heart) S.life = Math.min(5, S.life + option.heart);
  if (option.unit) {
    let where = 'bench',
      i = S.bench.indexOf(null);
    if (i < 0) {
      where = 'team';
      i = S.team.indexOf(null);
    }
    S[where][i] = { id: option.unit, lv: 1 };
    S.collection[option.unit] = (S.collection[option.unit] || 0) + 1;
  }
  save();
  render();
}
function renderStoryDecision() {
  const event = currentStoryDecision();
  if (!event) return;
  const race = RACES.find(r => r.id === S.race);
  $('journeyChoice').insertAdjacentHTML(
    'afterbegin',
    `<section class="story-decision"><small>${race.icon} ${race.name} · Entscheidung ${event.act + 1}/4</small><h3>${event.title}</h3><p>${event.text}</p><div>${storyChoiceOptions(
      event
    )
      .map(
        o =>
          `<button class="choice" data-story-choice="${o.id}" ${S.gold < (o.cost || 0) || (o.unit && !canStoreCard()) ? 'disabled' : ''}><b>${o.name}</b><small>${o.text}${o.unit && !canStoreCard() ? ' Erst einen Kartenplatz freimachen.' : ''}${S.gold < (o.cost || 0) ? ' Nicht genug Gold.' : ''}</small></button>`
      )
      .join('')}</div></section>`
  );
  document
    .querySelectorAll('[data-story-choice]')
    .forEach(b => (b.onclick = () => decideStory(b.dataset.storyChoice)));
  $('mainAction').disabled = true;
  $('mainAction').textContent = 'Zuerst Geschichte entscheiden';
  focusNext($('journeyChoice'), 'story-choice-' + S.round);
}
function storyEcho() {
  return narrativeChoices().at(-1)?.text || '';
}
function storyBonus(u, kind) {
  const b = S.storyBonuses || {};
  return kind === 'attack'
    ? (b.allAttack || 0) + (u.slot >= 3 ? b.backAttack || 0 : 0)
    : (b.allShield || 0) + (u.slot < 3 ? b.frontShield || 0 : 0);
}
function battleFindings(allies, foes, won, round, unusedHero) {
  const units = allies.filter(Boolean),
    top = key => units.slice().sort((a, b) => b.metrics[key] - a.metrics[key])[0];
  const attacker = top('damage'),
    healer = top('heal'),
    guard = top('blocked'),
    findings = [];
  if (attacker) findings.push(`${type(attacker).name}: ${attacker.metrics.damage} tatsächlicher Schaden.`);
  if (healer?.metrics.heal)
    findings.push(`${type(healer).name}: ${healer.metrics.heal} Leben wiederhergestellt.`);
  else if (guard?.metrics.blocked)
    findings.push(`${type(guard).name}: ${guard.metrics.blocked} Schaden mit Schild abgefangen.`);
  const fallenFront = units.filter(u => u.slot < 3 && u.hp <= 0);
  const healerFoe = foes.find(u => u && u.hp > 0 && type(u).heal);
  findings.push(
    unusedHero
      ? 'Deine Heldenfähigkeit blieb ungenutzt. Sie steht in jedem Kampf einmal bereit.'
      : fallenFront.length
        ? `${fallenFront.length} Frontkämpfer gefallen. Prüfe Schild, Heilung oder eine zweite Schutzposition.`
        : healerFoe && !won
          ? 'Ein gegnerischer Heiler hat überlebt. Durchbruch erreicht die hintere Reihe.'
          : won
            ? 'Deine Formation hat gehalten. Vergleiche vor dem nächsten Kampf die Gegnerwerte.'
            : 'Prüfe die Gegnerkundung und verteile deine stärksten Einheiten auf die bedrohten Bahnen.'
  );
  return { findings, units: units.map(u => ({ name: type(u).name, slot: u.slot, ...u.metrics })), round };
}
// Target preview using the start-of-combat formation rules.
function supportMarkup(u) {
  const t = type(u);
  if (t.role !== 'Unterstützung') return '';
  const rank = upgradeRank(u),
    slot = S.team.indexOf(u),
    deployed = slot >= 0;
  let text =
    rank === 0
      ? 'Stufe 1: Greift normal an; noch kein eigener Angriffs- oder Schildbonus durch Entwicklung.'
      : t.upgradeType === 'rally'
        ? `Feldzeichen: Andere Verbündete in derselben oder direkt benachbarten Bahn erhalten zu Kampfbeginn +${rank} Angriff für den gesamten Kampf. Beide Reihen zählen; die Karte selbst erhält ihren eigenen Bonus nicht.`
        : t.upgradeType === 'aura'
          ? `Schutzsegen: Alle Verbündeten in der hinteren Reihe starten mit +${rank} Schild. Eine hinten aufgestellte Unterstützerkarte erhält diesen Schild ebenfalls.`
          : upgradeLabel(t, u.lv);
  if (!deployed) text += ' In der Reserve gibt diese Karte keine Boni.';
  else {
    text += ' Auf dem Feld zählt sie für ihr Banner und passende Aufstellungsboni.';
    if (rank > 0 && ['rally', 'aura'].includes(t.upgradeType)) {
      const targets = S.team.flatMap((v, i) =>
        v && (t.upgradeType === 'rally' ? i !== slot && Math.abs((i % 3) - (slot % 3)) <= 1 : i >= 3)
          ? [`${type(v).name} (${i < 3 ? 'V' : 'H'}${(i % 3) + 1})`]
          : []
      );
      text += targets.length
        ? ' Aktuell gestärkt: ' + targets.join(', ') + '.'
        : ' Aktuell steht kein passender Verbündeter auf dem Feld.';
    }
    if (
      testedBalanceActive() &&
      !S.team.some(v => v && type(v).role === 'Heilung') &&
      S.team.slice(0, 3).filter(v => v && ['Nahkampf', 'Schutz'].includes(type(v).role)).length >= 2
    )
      text += ' Sturmstaffel aktiv: Die hintere Reihe erhält zusätzlich +2 Angriff.';
  }
  return `<p class="support-explanation">${narrativeEscape(text)}</p>`;
}
function renderSelectedCard() {
  let box = $('selectedCardInfo');
  if (!box) {
    box = document.createElement('div');
    box.id = 'selectedCardInfo';
    $('mobileArmy').prepend(box);
  }
  const u = selected && slotUnit(selected.where, selected.i);
  box.hidden = !u;
  if (!u) {
    box.replaceChildren();
    return;
  }
  const t = type(u);
  box.innerHTML = `<b>${t.icon} ${t.name} · Stufe ${u.lv}</b><small>${t.role} · ${unitBanners(t).join(' + ')}${u.spec ? ' · ' + SPECIALIZATION_NAMES[u.spec] : ''}</small>${supportMarkup(u)}<p class="selected-priority" id="selectedPriority">Angriffsziel: ${narrativeEscape(priorityDescription({ ...u, slot: selected.where === 'team' ? selected.i : -1 }))}</p><details class="selected-card-extra"><summary>Fähigkeiten und Zielbefehle</summary><p>${upgradeLabel(t, u.lv)}</p><small>${initiativeDescription(u)}</small>${unitPriorityMarkup(u)}</details><div><button class="btn secondary" id="selectedInfo">Alle Kartendetails</button><button class="btn secondary" id="clearSelected">Auswahl aufheben</button></div><small>Tippe einen zweiten Platz an, um die Karte zu verschieben.</small>`;
  bindUnitPriorities(u);
  $('selectedInfo').onclick = showCardDetails;
  $('clearSelected').onclick = () => {
    selected = null;
    render();
  };
}

// Legality and intent are separate; no targeting function changes initiative.
const TARGET_PRIORITIES = {
  standard: 'Standard',
  nearest: 'Nächster Gegner',
  weakest: 'Schwächster Gegner',
  strongest: 'Stärkster Gegner',
  boss: 'Boss fokussieren',
  ranged: 'Fernkämpfer jagen',
  support: 'Support ausschalten',
  front: 'Frontlinie brechen',
  danger: 'Gefährlichstes Ziel'
};
const ALLY_PRIORITIES = {
  percent: 'Niedrigste LP in %',
  absolute: 'Niedrigste LP',
  front: 'Frontlinie',
  hero: 'Held bevorzugen',
  self: 'Selbstschutz'
};
const CARD_TARGET_PROFILES = {
  guard: ['nearest', 'front', 'strongest'],
  crossbow: ['ranged', 'support', 'weakest'],
  knight: ['boss', 'strongest'],
  cleric: ['nearest', 'weakest'],
  halberd: ['front', 'strongest'],
  bannermaid: ['nearest', 'front'],
  alchemist: ['weakest', 'nearest'],
  cannoneer: ['strongest', 'front'],
  duelist: ['weakest', 'nearest'],
  battle_mage: ['danger', 'strongest'],
  thorn: ['nearest', 'front'],
  archer: ['ranged', 'support', 'weakest'],
  druid: ['nearest', 'weakest'],
  bladedancer: ['weakest', 'support'],
  owl_scout: ['strongest', 'danger'],
  dryad: ['nearest', 'weakest'],
  moonstag: ['nearest', 'strongest'],
  rootmage: ['danger', 'ranged'],
  shadowcat: ['support', 'weakest'],
  starweaver: ['support', 'ranged'],
  brute: ['front', 'strongest'],
  hunter: ['strongest', 'ranged'],
  shaman: ['danger', 'support'],
  troll: ['nearest', 'strongest'],
  wolf_rider: ['weakest', 'ranged'],
  drummer: ['nearest', 'front'],
  boar_guard: ['nearest', 'front'],
  fire_spitter: ['front', 'strongest'],
  bloodaxe: ['strongest', 'front'],
  earthspeaker: ['nearest', 'weakest'],
  boneguard: ['nearest', 'front'],
  wraith: ['support', 'weakest'],
  necromancer: ['danger', 'strongest'],
  vampire: ['weakest', 'front'],
  skeleton_archer: ['ranged', 'weakest'],
  banshee: ['danger', 'support'],
  grave_priest: ['nearest', 'weakest'],
  bone_giant: ['front', 'strongest'],
  plague_rat: ['strongest', 'nearest'],
  death_knight: ['boss', 'front']
};
function targetCategory(u) {
  return type(u).boss || u.category === 'boss'
    ? 'boss'
    : u.elite || u.pathElite || u.category === 'elite'
      ? 'elite'
      : 'normal';
}
function validTargetPriority(p) {
  return Object.hasOwn(TARGET_PRIORITIES, p) ? p : 'standard';
}
function normalizeTargeting(s) {
  for (const u of [...s.team, ...s.bench].filter(Boolean)) {
    u.targetPriority = validTargetPriority(u.targetPriority);
    u.allyPriority = Object.hasOwn(ALLY_PRIORITIES, u.allyPriority) ? u.allyPriority : 'percent';
  }
  s.rowPriorities = Array.from({ length: 2 }, (_, i) => validTargetPriority(s.rowPriorities?.[i]));
  s.heroAbilityPriority = validTargetPriority(s.heroAbilityPriority);
  return s;
}
function targetIntent(actor, isEnemy = false) {
  const own = validTargetPriority(actor.targetPriority);
  if (own !== 'standard') return [own];
  const row =
    !isEnemy && actor.slot >= 0 && actor.slot < 6
      ? validTargetPriority(S?.rowPriorities?.[Math.floor(actor.slot / 3)])
      : 'standard';
  return row !== 'standard' ? [row] : type(actor).targetProfile || ['nearest', 'weakest'];
}
function targetDistance(actor, u) {
  return Math.abs((actor.slot % 3) - (u.slot % 3)) + (actor.slot >= 3 ? 1 : 0) + (u.slot >= 3 ? 2 : 1);
}
const TARGET_ABILITY_WEIGHTS = {
  charge: 3,
  execute: 3,
  haste: 4,
  blast: 3,
  chain: 2,
  cleave: 2,
  healing: 3,
  rally: 3,
  aura: 2,
  curse: 2,
  bind: 2,
  mark: 2
};
function targetDanger(u, isEnemy = false) {
  const t = type(u),
    r = u.upgrade ?? upgradeRank(u);
  return (
    3 * combatAttack(u, isEnemy ? 'a' : 'e') +
    initiative(u) +
    2 * (t.heal || 0) +
    r * (TARGET_ABILITY_WEIGHTS[t.upgradeType] || 1) +
    (targetCategory(u) === 'boss' ? 12 : targetCategory(u) === 'elite' ? 4 : 0)
  );
}
const TARGET_SCORERS = {
  nearest: (u, a) => targetDistance(a, u),
  weakest: u => u.hp,
  strongest: u => -u.hp,
  boss: u => ({ boss: 0, elite: 1, normal: 2 })[targetCategory(u)],
  ranged: u =>
    ['Fernkampf', 'Magie'].includes(type(u).role)
      ? 0
      : ['Heilung', 'Unterstützung'].includes(type(u).role)
        ? 1
        : 2,
  support: u =>
    type(u).heal
      ? 0
      : type(u).role === 'Unterstützung'
        ? 1
        : ['Fernkampf', 'Magie'].includes(type(u).role)
          ? 2
          : 3,
  front: u => (type(u).role === 'Schutz' ? 0 : type(u).role === 'Nahkampf' ? 1 : 2),
  danger: (u, a, e) => -targetDanger(u, e)
};
function targetComparator(actor, intent, isEnemy = false) {
  return (a, b) => {
    for (const p of intent) {
      const d = TARGET_SCORERS[p]?.(a, actor, isEnemy) - TARGET_SCORERS[p]?.(b, actor, isEnemy);
      if (d) return d;
    }
    if (intent[0] === 'boss') return b.hp - a.hp || a.slot - b.slot;
    return targetDistance(actor, a) - targetDistance(actor, b) || a.hp - b.hp || a.slot - b.slot;
  };
}
function legalTargets(actor, enemy) {
  const live = bossTargetPool(enemy);
  if (!live.length) return [];
  const lane = actor.slot % 3,
    front = live.filter(u => u.slot < 3),
    rank = actor.upgrade ?? upgradeRank(actor),
    count = actor.attackCount || 0,
    snipe = type(actor).upgradeType === 'snipe' && rank && (count === 0 || (rank > 1 && count % 3 === 0));
  const guards = front.filter(u => type(u).role === 'Schutz' && Math.abs((u.slot % 3) - lane) <= 1);
  if (guards.length && !snipe) return guards;
  const same = front.find(u => u.slot % 3 === lane);
  if (same) return [same];
  if (!hasRange(actor)) return front.length ? front : live;
  return live.filter(u => u.slot < 3 || !front.some(f => f.slot % 3 === u.slot % 3));
}
function nextSplash(actor) {
  const r = actor.upgrade ?? upgradeRank(actor),
    up = type(actor).upgradeType;
  return Math.max(
    up === 'cleave' || up === 'chain'
      ? 2 * r
      : up === 'blast' && ((actor.attackCount || 0) + 1) % 3 === 0
        ? 3 * r
        : 0,
    actor.bannerBonus?.splash || 0
  );
}
function splashTarget(actor, target, enemy, isEnemy = false) {
  const amount = nextSplash(actor),
    cmp = targetComparator(actor, targetIntent(actor, isEnemy), isEnemy);
  return (
    enemy
      .filter(u => u && u.hp > 0 && u !== target && Math.abs((u.slot % 3) - (target.slot % 3)) === 1)
      .sort(
        (a, b) =>
          Math.min(b.hp, Math.max(0, amount - (b.shield || 0))) -
            Math.min(a.hp, Math.max(0, amount - (a.shield || 0))) || cmp(a, b)
      )[0] || null
  );
}
function resolveUnitTarget(actor, enemy, isEnemy = false) {
  let pool = legalTargets(actor, enemy);
  if (!pool.length) return null;
  const custom =
    validTargetPriority(actor.targetPriority) !== 'standard' ||
    (!isEnemy && validTargetPriority(S?.rowPriorities?.[Math.floor(actor.slot / 3)]) !== 'standard');
  let cmp = targetComparator(actor, targetIntent(actor, isEnemy), isEnemy);
  if (!custom && !isEnemy && enemy.some(u => u && u.hp > 0 && type(u).boss)) {
    cmp = bossPlanOrder;
    const front = pool.filter(u => u.slot < 3),
      back = pool.filter(u => u.slot >= 3);
    pool = bossPlan() === 'support' && back.length ? back : front.length ? front : pool;
  }
  const splash = nextSplash(actor);
  if (splash) {
    const benefit = u => {
      if (u.dodges > 0) return 0;
      const extra = splashTarget(actor, u, enemy, isEnemy);
      return (
        Math.min(u.hp, Math.max(0, combatAttack(actor, isEnemy ? 'e' : 'a') - (u.shield || 0))) +
        (extra ? Math.min(extra.hp, Math.max(0, splash - (extra.shield || 0))) : 0)
      );
    };
    const groupBoss = u =>
      Math.min(...[u, splashTarget(actor, u, enemy, isEnemy)].filter(Boolean).map(TARGET_SCORERS.boss));
    pool.sort(
      (a, b) =>
        benefit(b) - benefit(a) ||
        (targetIntent(actor, isEnemy)[0] === 'boss' ? groupBoss(a) - groupBoss(b) : 0) ||
        cmp(a, b)
    );
  } else pool.sort(cmp);
  return pool[0];
}
function chooseAllyTarget(actor, own) {
  const wounded = own.filter(u => u && u.hp > 0 && u.hp < u.max),
    score =
      {
        percent: u => u.hp / u.max,
        absolute: u => u.hp,
        front: u => (u.slot < 3 ? 0 : 1),
        hero: u => (u.isHero ? 0 : 1),
        self: u => (u === actor ? 0 : 1)
      }[actor.allyPriority] || (u => u.hp / u.max);
  return (
    wounded.sort((a, b) => score(a) - score(b) || a.hp / a.max - b.hp / b.max || a.slot - b.slot)[0] || null
  );
}
function heroTargetOrder(foes, kind) {
  const pool = kind === 'skip' ? foes.filter(u => u && u.hp > 0) : bossTargetPool(foes),
    p = validTargetPriority(S.heroAbilityPriority);
  if (p === 'standard')
    return pool.sort(
      kind === 'skip'
        ? (a, b) => combatAttack(b, 'e') - combatAttack(a, 'e') || a.slot - b.slot
        : (a, b) =>
            (b.slot >= 3) - (a.slot >= 3) ||
            (b.elite ? 1 : 0) - (a.elite ? 1 : 0) ||
            a.hp - b.hp ||
            a.slot - b.slot
    );
  return pool.sort(targetComparator({ slot: 1 }, [p]));
}
function targetProfileText(u) {
  return (type(u).targetProfile || ['nearest', 'weakest']).map(p => TARGET_PRIORITIES[p]).join(' → ');
}
function prioritySelect(id, value, labels = TARGET_PRIORITIES) {
  return `<select id="${id}">${Object.entries(labels)
    .map(([key, name]) => `<option value="${key}" ${key === value ? 'selected' : ''}>${name}</option>`)
    .join('')}</select>`;
}
function unitPriorityMarkup(u, prefix = 'unit') {
  return `<section class="target-settings"><label for="${prefix}TargetPriority">Angriffsziel ${prioritySelect(prefix + 'TargetPriority', validTargetPriority(u.targetPriority))}</label><small>Standard: ${targetProfileText(u)}. Reihenbefehl ersetzt Standard; eine eigene Auswahl hat Vorrang.</small>${type(u).heal ? `<label for="${prefix}AllyPriority">Heilungsziel ${prioritySelect(prefix + 'AllyPriority', u.allyPriority || 'percent', ALLY_PRIORITIES)}</label><small>Der Held steht außerhalb des Feldes. Heldenbevorzugung verwendet deshalb den niedrigsten LP-Anteil als Ersatz.</small>` : ''}<small>Nur erreichbare Ziele. Wache und Leibwache bleiben wirksam.</small></section>`;
}
function bindUnitPriorities(u, prefix = 'unit') {
  for (const [id, key] of [
    [prefix + 'TargetPriority', 'targetPriority'],
    [prefix + 'AllyPriority', 'allyPriority']
  ]) {
    const el = $(id);
    if (el) {
      el.disabled = S.phase !== 'shop';
      el.onchange = () => {
        if (S.phase !== 'shop') return;
        u[key] = el.value;
        save();
        for (const other of ['unit', 'detail']) {
          const control = $(other + (key === 'targetPriority' ? 'TargetPriority' : 'AllyPriority'));
          if (control) control.value = u[key];
        }
        updatePriorityBadges();
      };
    }
  }
}
function priorityDescription(u) {
  const own = validTargetPriority(u.targetPriority),
    row = validTargetPriority(S?.rowPriorities?.[Math.floor(u.slot / 3)]);
  return own !== 'standard'
    ? TARGET_PRIORITIES[own]
    : row !== 'standard'
      ? 'Reihe: ' + TARGET_PRIORITIES[row]
      : 'Standard: ' + targetProfileText(u);
}
function updatePriorityBadges() {
  document.querySelectorAll('[data-area="team"]').forEach(el => {
    const u = S.team[+el.dataset.index];
    if (!u) return;
    el.querySelector('.priority-mark')?.remove();
    const text = priorityDescription({ ...u, slot: +el.dataset.index });
    el.removeAttribute('title');
    el.insertAdjacentHTML(
      'beforeend',
      `<span class="priority-mark" aria-label="Zielpriorität: ${text}">⌖</span>`
    );
  });
  const summary = $('selectedPriority'),
    u = selected && slotUnit(selected.where, selected.i);
  if (summary && u)
    summary.textContent =
      'Angriffsziel: ' + priorityDescription({ ...u, slot: selected.where === 'team' ? selected.i : -1 });
}
function renderTargetOrders() {
  let box = $('targetOrders');
  if (!box) {
    box = document.createElement('details');
    box.id = 'targetOrders';
    box.className = 'target-settings';
    $('mobileArmy').append(box);
  }
  box.hidden = S.phase !== 'shop';
  box.innerHTML = `<summary>Zielprioritäten & Reihenbefehle</summary><p>Karte antippen → Zielpriorität. Eigene Auswahl vor Reihenbefehl vor Kartenstandard. Initiative bleibt unverändert.</p>${[0, 1].map(i => `<label for="rowTarget${i}">${i ? 'Hintere' : 'Vordere'} Reihe ${prioritySelect('rowTarget' + i, validTargetPriority(S.rowPriorities?.[i]))}</label>`).join('')}${['damage', 'skip'].includes(hero().powerType) ? `<label for="heroAbilityTarget">Heldenfähigkeit ${prioritySelect('heroAbilityTarget', validTargetPriority(S.heroAbilityPriority))}</label>` : ''}<small>Helden haben keine normale Feldaktion. Gruppenheilung und Schild wirken auf die ganze Truppe.</small>`;
  for (const i of [0, 1])
    $('rowTarget' + i).onchange = e => {
      if (S.phase !== 'shop') return;
      S.rowPriorities ??= ['standard', 'standard'];
      S.rowPriorities[i] = e.target.value;
      save();
      updatePriorityBadges();
    };
  if ($('heroAbilityTarget'))
    $('heroAbilityTarget').onchange = e => {
      if (S.phase === 'shop') {
        S.heroAbilityPriority = e.target.value;
        save();
      }
    };
  updatePriorityBadges();
}

// Explicit profiles for every new card, including both developments.
Object.assign(CARD_TARGET_PROFILES, {
  pikewarden: ['weakest', 'nearest'],
  lanternhealer: ['support', 'weakest'],
  gryphon_archer: ['ranged', 'weakest'],
  oathbearer: ['nearest', 'weakest'],
  dawnmarshal: ['strongest', 'weakest'],
  briar_scout: ['ranged', 'weakest'],
  moonblade: ['weakest', 'nearest'],
  streamkeeper: ['support', 'weakest'],
  rootweaver: ['danger', 'weakest'],
  ancientheart: ['nearest', 'weakest'],
  axe_scout: ['weakest', 'nearest'],
  emberhealer: ['support', 'weakest'],
  stormbanner: ['strongest', 'weakest'],
  boar_berserker: ['weakest', 'nearest'],
  stormmatriarch: ['danger', 'weakest'],
  lanternshade: ['danger', 'weakest'],
  grave_sentinel: ['nearest', 'weakest'],
  chainspirit: ['danger', 'weakest'],
  funeral_knight: ['weakest', 'nearest'],
  namekeeper: ['support', 'weakest']
});
