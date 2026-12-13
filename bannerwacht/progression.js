// Persistent legacy is separate from a single campaign and from tutorial state.
const PROFILE_KEY = 'bannerwacht-profile-v1';
function emptyProfile() {
  return { version: 1, wins: {}, campaigns: {}, completed: [], skin: 'classic' };
}
function loadProfile() {
  try {
    let p = JSON.parse(localStorage.getItem(PROFILE_KEY));
    if (!p || p.version !== 1) return emptyProfile();
    let out = emptyProfile();
    for (const race of ['humans', 'elves', 'orcs', 'undead']) {
      out.wins[race] = Math.max(0, Math.floor(Number(p.wins?.[race]) || 0));
      for (const camp of ALL_CAMPAIGN_IDS)
        out.campaigns[race + ':' + camp] = Math.max(
          0,
          Math.floor(Number(p.campaigns?.[race + ':' + camp]) || 0)
        );
    }
    out.completed = Array.isArray(p.completed) ? p.completed.filter(x => typeof x === 'string') : [];
    out.skin = typeof p.skin === 'string' ? p.skin : 'classic';
    return out;
  } catch {
    return emptyProfile();
  }
}
let profile = loadProfile();
function newRunId() {
  return typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
}
function saveProfile() {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}
const DUAL_BANNERS = {
  bannermaid: ['Eisen'],
  battle_mage: ['Krone'],
  moonstag: ['Wald'],
  starweaver: ['Mond'],
  drummer: ['Sturm'],
  earthspeaker: ['Sturm'],
  necromancer: ['Grab'],
  death_knight: ['Seele'],
  dawnmarshal: ['Eisen'],
  ancientheart: ['Quelle'],
  rootweaver: ['Wald'],
  stormbanner: ['Horde'],
  stormmatriarch: ['Blut'],
  namekeeper: ['Seele']
};
const LEGACY_HEROES = [
  {
    id: 'diplomat',
    race: 'humans',
    name: 'Elin Morgenbund',
    icon: '🕊️',
    title: 'Gesandte der freien Städte',
    power: 'Friedenslicht',
    powerType: 'heal',
    passive: 'Hintere Reihe: +1 Angriff',
    backAtk: 1,
    legacy: true
  },
  {
    id: 'dreamkeeper',
    race: 'elves',
    name: 'Ilyan Traumweber',
    icon: '🪷',
    title: 'Hüter der letzten Quelle',
    power: 'Traumschleier',
    powerType: 'shield',
    passive: 'Erste Heilung im Kampf: +4',
    healBoost: 4,
    legacy: true
  },
  {
    id: 'oathkeeper',
    race: 'orcs',
    name: 'Rusha Glutschwur',
    icon: '🐉',
    title: 'Hüterin der Clanfeuer',
    power: 'Ahnenfeuer',
    powerType: 'damage',
    passive: 'Alle Einheiten: +2 Leben',
    allHp: 2,
    legacy: true
  },
  {
    id: 'memorykeeper',
    race: 'undead',
    name: 'Sereia Nachtlicht',
    icon: '🕯️',
    title: 'Bewahrerin der Namen',
    power: 'Erinnerungsschimmer',
    powerType: 'heal',
    passive: 'Hintere Reihe: +1 Angriff',
    backAtk: 1,
    legacy: true
  }
];
Object.assign(CARD_FX, {
  diplomat: ['Friedenslicht', '🕊', '#ffeab0', 'ray', 6],
  dreamkeeper: ['Traumschleier', '🪷', '#92f5ce', 'spiral', 7],
  oathkeeper: ['Ahnenfeuer', '🐉', '#ff9c54', 'arc', 6],
  memorykeeper: ['Erinnerungsschimmer', '🕯', '#bfacf8', 'orbit', 6]
});
function heroUnlocked(h) {
  return !h.legacy || (profile.wins[h.race] || 0) >= 1;
}
function heroPowerDescription(h, m = 0) {
  return h.powerType === 'shield'
    ? `Alle lebenden Verbündeten erhalten ${5 + 2 * m} Schild.`
    : h.powerType === 'heal'
      ? `Alle lebenden Verbündeten heilen bis zu ${heroValue('heal', m)} Leben.`
      : h.powerType === 'damage'
        ? `${heroValue('damage', m)} direkter Schaden gemäß Fähigkeitseinstellung. Standard: hintere Reihe zuerst, dort Elite vor niedrigen Lebenspunkten; sonst Gegner mit den wenigsten Leben. Eine lebende Bossleibwache schützt den Boss.`
        : `${modernJourney() ? `Bis zu ${heroValue('skip', m)} Gegner setzen die nächste Angriffsphase aus. Standard: höchster Angriff; Zielpriorität im Lager änderbar.` : 'Alle Gegner setzen die nächste Angriffsphase aus.'} ${m ? `Alle lebenden Verbündeten erhalten zusätzlich ${m} Schild.` : 'Kein zusätzlicher Schild.'}`;
}
function heroPowerSummary(h, m) {
  return h.powerType === 'shield'
    ? `${5 + 2 * m} Schild`
    : h.powerType === 'heal'
      ? `${heroValue('heal', m)} Heilung`
      : h.powerType === 'damage'
        ? `${heroValue('damage', m)} Schaden`
        : `${modernJourney() ? heroValue('skip', m) + ' Gegner' : 'Alle Gegner'} aussetzen${m ? ' + ' + m + ' Schild' : ''}`;
}
function heroRewardDescription() {
  let h = hero(),
    m = S.heroMastery,
    effect =
      h.powerType === 'shield'
        ? `Schild für alle: ${5 + 2 * m} → ${7 + 2 * m}.`
        : h.powerType === 'heal'
          ? `Heilung für alle: ${heroValue('heal', m)} → ${heroValue('heal', m + 1)} Leben.`
          : h.powerType === 'damage'
            ? `Direkter Schaden: ${heroValue('damage', m)} → ${heroValue('damage', m + 1)}; Zielauswahl bleibt gleich.`
            : `${modernJourney() ? `${heroValue('skip', m)} → ${heroValue('skip', m + 1)} stärkste Gegner setzen aus` : 'Alle Gegner setzen 1 Angriffsphase aus'}; zusätzlicher Schild für alle: ${m} → ${m + 1}.`;
  return `${h.power} · Ruhm ${m} → ${m + 1}/2. ${effect} Verstärkt deine einmalige Heldenfähigkeit pro Kampf, bis zum Ende dieser Reise.`;
}
function raceMasteryDescription(r, m) {
  return {
    humans: `Alle Kämpfer starten mit ${raceShield(m)} zusätzlichem Schild.`,
    elves: `Hintere Reihe +${m} Angriff; Einheiten heilen +${m} Leben mit Heilfähigkeiten.`,
    orcs: `${currentCardBalance() ? 'Erster nicht ausgewichener Angriff' : 'Erster Angriff'} jedes Kämpfers: +${2 * m} Schaden.${currentCardBalance() ? ` Vordere Reihe +${m} Angriff.` : ''}`,
    undead: `Nach einem nicht ausgewichenen Angriff heilt sich der Angreifer bis zu ${m} Leben.`
  }[r];
}
function raceRewardDescription() {
  let m = S.raceMastery;
  return (
    `Völkerbund ${m} → ${m + 1}/2: ` +
    {
      humans: `Startschild für alle ${raceShield(m)} → ${raceShield(m + 1)}.`,
      elves: `Angriff hinten und Heilbonus jeweils +${m} → +${m + 1}.`,
      orcs: `${currentCardBalance() ? 'Erster nicht ausgewichener Angriff' : 'Erster Angriff'}: Zusatzschaden ${2 * m} → ${2 * (m + 1)}.${currentCardBalance() ? ` Angriff vorne +${m} → +${m + 1}.` : ''}`,
      undead: `Selbstheilung nach nicht ausgewichenem Angriff ${m} → ${m + 1} Leben.`
    }[S.race] +
    ' Für diese Reise.'
  );
}
function upgradeEffectAt(t, rank) {
  let special = {
    shield: currentCardBalance() ? `Beginnt mit ${4 * rank} Schild.` : `Beginnt mit ${2 * rank} Schild.`,
    thorns: currentCardBalance()
      ? `Wirft bei Treffern ${3 * rank} Schaden zurück.`
      : `Wirft bei Treffern ${2 * rank} Schaden zurück.`,
    snipe:
      rank === 1
        ? 'Umgeht Wache beim ersten Angriff.'
        : 'Umgeht Wache beim 1., 4., 7. Angriff und danach alle drei Angriffe.',
    haste: rank === 1 ? 'Greift in Runde 1 zweimal an.' : 'Greift in Runde 1 und jeder 3. Runde zweimal an.',
    dodge:
      rank === 1
        ? 'Weicht dem ersten Treffer aus.'
        : currentCardBalance()
          ? 'Weicht dem ersten Treffer aus und erhält dabei einmal 4 Schild.'
          : 'Weicht den ersten zwei Treffern aus.'
  };
  if (t.upgradeType === 'haste' && currentCardBalance())
    return (
      special.haste +
      ' Der Zusatzangriff nutzt zwei Drittel des Angriffswerts (gerundet); Trefferfähigkeiten bleiben wirksam.'
    );
  return (
    special[t.upgradeType] ||
    t.upgrade.replace(/([+−-]?\d+)\/([+−-]?\d+)/g, (_, a, b) => (rank === 1 ? a : b))
  );
}
function unitUpgradeDescription(u) {
  let t = type(u),
    a = Math.round(t.atk * (1 + (u.lv - 1) * 0.8)),
    b = Math.round(t.atk * (1 + u.lv * 0.8)),
    hp = Math.round(t.hp * (1 + (u.lv - 1) * 0.85)),
    next = Math.round(t.hp * (1 + u.lv * 0.85));
  return `Stufe ${u.lv} → ${u.lv + 1}: +${b - a + eliteAttack({ ...u, lv: u.lv + 1 }) - eliteAttack(u)} Angriff, +${next - hp + eliteHp({ ...u, lv: u.lv + 1 }) - eliteHp(u)} Leben. Initiative ${initiative(u)} → ${initiative({ ...u, lv: u.lv + 1 })}. Ab jetzt: ${upgradeEffectAt(t, u.lv)}`;
}
function cardRewardDescription(t, space) {
  t = type({ id: t.id, lv: 1 });
  return `<span class="reward-card-info"><strong>${t.name} · ${t.role}</strong><span>Stufe 1: ⌛ ${initiative({ id: t.id, lv: 1 })} Initiative · ⚔ ${t.atk + (isElite(t) ? 2 : 0)} Angriff · ♥ ${t.hp + (isElite(t) ? 4 : 0)} Leben${isElite(t) ? ' (Elitebonus enthalten)' : ''}</span><span>Banner: ${unitBanners(t).join(' + ')} · ${hasRange({ id: t.id }) ? '🏹 Fernreichweite' : '⚔ Nahreichweite'}</span><span>${t.cardText}</span><span><strong>Entwicklung ab Stufe 2</strong>${upgradeOverview(t)}</span><span class="reward-delivery">${isElite(t) ? `Künftig im Shop für ${recruitCost(t)} Gold erhältlich (diese Reise). ` : ''}${space ? 'Du erhältst ein Exemplar auf Stufe 1. Es kommt in die Reserve oder auf einen freien Truppenplatz.' : 'Kein Platz: Du erhältst stattdessen 5 Gold; eine Elite-Freischaltung bleibt erhalten.'}</span></span>`;
}

function recoverDefeat() {
  S.gold += 6;
  S.pathChoice = null;
  refreshOffers();
  S.freeReroll = true;
  // Recovery is limited by hearts and upgrades the weakest active card.
  let u = S.team.filter(x => x && x.lv < 3).sort((a, b) => a.lv - b.lv || type(a).atk - type(b).atk)[0];
  if (u) u.lv++;
  S.recovery = { chapter: S.round, unit: u ? type(u).name : null, level: u?.lv };
}
function recoveryDescription() {
  return `Rückzug: Kapitel ${S.round} erneut versuchen. +6 Gold, neue Angebote und 1 kostenloser Neuwurf. ${S.recovery?.unit ? S.recovery.unit + ' wurde auf Stufe ' + S.recovery.level + ' aufgewertet. ' : ''}Alle Kämpfer starten wieder mit vollem Leben. Ein Herz wurde verbraucht.`;
}
function recordCampaignVictory(state) {
  if (state?.tutorial) return false;
  if (state.phase !== 'end' || state.round !== journeyLength(state) || state.life <= 0 || state.defeated)
    return false;
  state.runId ??= newRunId();
  if (profile.completed.includes(state.runId)) return false;
  profile.completed.push(state.runId);
  profile.wins[state.race] = (profile.wins[state.race] || 0) + 1;
  let key = state.race + ':' + state.campaign;
  profile.campaigns[key] = (profile.campaigns[key] || 0) + 1;
  saveProfile();
  return true;
}
const SKINS = [
  { id: 'classic', name: 'Klassisch', text: 'Von Beginn an verfügbar.' },
  { id: 'humans', name: 'Goldene Stadt', text: '3 Kampagnensiege mit den Königreichen.' },
  { id: 'elves', name: 'Silberlaub', text: '3 Kampagnensiege mit dem Waldvolk.' },
  { id: 'orcs', name: 'Glutstahl', text: '3 Kampagnensiege mit den Orkstämmen.' },
  { id: 'undead', name: 'Seelenschimmer', text: '3 Kampagnensiege mit der Nekropole.' },
  {
    id: 'concord',
    name: 'Vier Welten',
    text: 'Splitterkrone und Weltenrisse mit allen vier Völkern gewinnen.'
  }
];
function allCampaignsWon() {
  return ['humans', 'elves', 'orcs', 'undead'].every(r =>
    ['crown', 'rift'].every(c => profile.campaigns[r + ':' + c] > 0)
  );
}
function skinUnlocked(id) {
  return id === 'classic' || (id === 'concord' ? allCampaignsWon() : (profile.wins[id] || 0) >= 3);
}
function applyCosmetic() {
  document.body.dataset.cardSkin = skinUnlocked(profile.skin) ? profile.skin : 'classic';
}
function showTrophies() {
  let d = $('learningDialog')?.open ? learningDialog() : openLearning();
  d.innerHTML = `<header><h2>🏆 Deine Bannerchronik</h2><button class="btn secondary" id="legacyClose">Schließen</button></header><p>Bleibt bei einer neuen Reise erhalten – gespeichert in diesem Browser. Ruhm, Gold und gekaufte Karten gelten dagegen nur für die laufende Reise.</p><div class="legacy-grid">${RACES.map(
    r => {
      let wins = profile.wins[r.id] || 0,
        h = LEGACY_HEROES.find(x => x.race === r.id);
      return `<article class="legacy-card">${factionArt(r)}<h3>${r.name}</h3><b>${wins} Kampagnensiege</b><p>${wins ? '🏆' : '🔒'} Erstes Banner · 1 Sieg: ${heroArt(h, 'inline')} ${h.name} wird dem zufälligen Heldenangebot hinzugefügt.</p><small>${h.power}: ${heroPowerDescription(h, 0)} ${h.passive}.</small><p>${wins >= 3 ? '🏆' : '🔒'} Bewährtes Banner · ${Math.min(wins, 3)}/3 Siege: Kartenstil „${SKINS.find(s => s.id === r.id).name}“.</p><p>${(profile.campaigns[r.id + ':embers'] || 0) > 0 ? '🏆' : '🔒'} Legendäres Banner: Gewinne „Die Asche der Eidbrecher“ mit diesem Volk. Belohnung: ${TYPES.find(t => t.race === r.id && t.rarity === 'Legendär').name}, dauerhaft im Shop späterer Reisen.</p>${CAMPAIGNS.map(c => `<small>${profile.campaigns[r.id + ':' + c.id] ? '✓' : '○'} ${c.name}: ${profile.campaigns[r.id + ':' + c.id] || 0} Siege</small>`).join('')}</article>`;
    }
  ).join(
    ''
  )}</div><p>${RACES.every(r => profile.wins[r.id] > 0) ? '🏆' : '🔒'} Vier Banner: Gewinne mit jedem Volk eine Kampagne.</p><p>${allCampaignsWon() ? '🏆' : '🔒'} Weltenhüter: Gewinne Splitterkrone und Weltenrisse mit jedem Volk. Belohnung: Kartenstil „Vier Welten“.</p><h3>Fortsetzungen</h3>${EXTRA_CAMPAIGNS.map(c => `<p>${hasCampaignVictory(c.id) ? '🏆' : campaignUnlocked(c.id) ? '✓' : '🔒'} ${c.name}: ${hasCampaignVictory(c.id) ? 'Abgeschlossen' : campaignUnlocked(c.id) ? 'Freigeschaltet' : 'Noch abschließen: ' + campaignRequirement(c)}</p>`).join('')}<h3>Kartenstil wählen</h3><p>Rein optisch. Stufenmarkierungen und Werte bleiben erkennbar.</p><div class="skin-grid">${SKINS.map(s => `<button class="btn secondary skin-preview" data-skin="${s.id}" ${skinUnlocked(s.id) ? '' : 'disabled'} aria-pressed="${profile.skin === s.id}"><b>${profile.skin === s.id ? '✓ ' : skinUnlocked(s.id) ? '' : '🔒 '}${s.name}</b><small>${s.text}</small></button>`).join('')}</div>`;
  $('legacyClose').onclick = closeLearning;
  d.querySelectorAll('[data-skin]').forEach(
    b =>
      (b.onclick = () => {
        if (!skinUnlocked(b.dataset.skin)) return;
        profile.skin = b.dataset.skin;
        saveProfile();
        applyCosmetic();
        showTrophies();
      })
  );
}
// Four acts per people and campaign: discovery, cost, revelation, resolution.
const STORY_ARCS = {
  crown: {
    humans: [
      'Eine Botin aus Rotfurt trägt das Siegel deiner eigenen Stadt. Ihr Auftrag lautet, die Grenzfeuer zu löschen – doch das Siegel wurde vor dreißig Jahren abgeschafft.',
      'Im Dornenhof erkennst du denselben Abdruck an einer versiegelten Krone. Der Rat hat den Krieg bestellt, um die Städte wieder unter einen Thron zu zwingen.',
      'Ein gefangener Bannerträger gesteht: Unter dem Hochsitz werden Erinnerungen zu Fesseln geschmiedet. Die Truppe beschließt, die Werkstatt zu zerstören, auch wenn damit die alte Ordnung fällt.',
      'Vor der letzten Tür legen die Städte ihre Siegel zusammen. Niemand wird diese Krone tragen. Ihr kämpft darum, dass künftig ein Versprechen mehr zählt als ein Titel.'
    ],
    elves: [
      'Eine Wurzel bringt dir einen warmen Metallsplitter. Seit jener Nacht vergessen die Tiere ihre Wanderwege. Der Wald will, dass man sich erinnert.',
      'Der Dornenhof bietet Schutz, wenn ihr den Splitter begrabt. Doch die Quellen zeigen: Jeder verborgene Splitter vergiftet einen anderen Hain. Ihr nehmt die Last mit.',
      'Unter dem falschen Banner marschieren Hüter, die ihre eigenen Namen vergessen haben. Eine Melodie aus deiner Heimat hält sie einen Augenblick auf. Die Krone nährt sich von geraubter Erinnerung.',
      'Am Hochsitz wartet der älteste Baum als versteinertes Herz. Deine Hüter versprechen ihm Erde, Wasser und Freiheit.'
    ],
    orcs: [
      'Am Grenzfeuer liegt ein zerbrochener Clanhornring. Jemand sammelt die Zeichen der Stämme und führt unter ihren Namen Krieg. Du schwörst, das gestohlene Banner zurückzuholen.',
      'Rotfurt bittet die Clans um Hilfe, obwohl seine Tore ihnen stets verschlossen waren. Ihr haltet die Brücke. Zum ersten Mal antworten Menschen auf euren Schlachtruf.',
      'Der Rat bietet dir die Krone als Lohn. Im selben Atemzug nennt er deine Gefährten Untertanen. Du verlässt den Saal mit leeren Händen, aber mit vier Bannern an deiner Seite.',
      'Vor dem Thron steht kein einzelner Häuptling. Jeder Clan entsendet einen Zeugen. Was heute zerbrochen wird, soll niemals wieder einem Einzelnen gehören.'
    ],
    undead: [
      'Ein Kind bittet die Ahnen nach dem Namen seiner Großmutter. Niemand erinnert sich. In der Grabkammer liegt stattdessen ein Kronensplitter, der mit ihrer Stimme spricht.',
      'Die wandernde Gruft folgt eurer Truppe. Ihre stummen Toten bewahren Namen, die die Krone bereits gestohlen hat. Ihr nehmt sie in eure Chronik auf.',
      'Im Rat erkennst du das Gesicht eines längst bestatteten Königs. Es ist nur eine Maske. Die Krone lässt Erinnerungen kämpfen, deren Menschen längst Frieden gefunden haben.',
      'Vor der Halle ohne Echo lest ihr die geretteten Namen laut. Mit jedem Namen wird das steinerne Herz schwächer. Der letzte Kampf gehört den Lebenden und den Toten gemeinsam.'
    ]
  },
  rift: {
    humans: [
      'Eine Patrouille kehrt aus dem Riss zurück und behauptet, die Städte seien längst gefallen. Auf ihren Schilden stehen Namen von Kindern, die noch nicht geboren sind.',
      'Im Archiv findet ihr Karten möglicher Morgen. Keine zeigt einen Sieg der Städte allein. Du schickst Boten zu jenen Völkern, die euer Rat früher Feinde nannte.',
      'Vier Banner stehen im Aschenregen. Als der gesichtslose Heerführer Frieden gegen einen einzigen verratenen Verbündeten anbietet, zerreißt du seinen Vertrag.',
      'Die Schwelle kann nur von beiden Seiten gehalten werden. Die Städte öffnen ihre Tore für die Flüchtenden; deine Truppe hält den Weg, bis der letzte Namenlose eine Heimat hat.'
    ],
    elves: [
      'Zwei Monde spiegeln sich in der Quelle, doch nur einer steht am Himmel. Unter den Wurzeln hörst du einen Wald, der nie wachsen durfte.',
      'An der Knochenbrücke findet ihr Samen aus jener anderen Welt. Sie keimen nur dort, wo jemand freiwillig Schutz gewährt. Ihr tragt sie zwischen euren Schilden weiter.',
      'Im Auge des Sturms erkennst du die Ursache: Ein gefällter Weltenbaum hält die Risse offen. Seine Wurzeln suchen nach einem lebenden Wald.',
      'Ihr pflanzt die geretteten Samen an der Schwelle. Während die neue Wurzelbrücke wächst, muss deine Truppe den letzten Angriff aushalten. Heilung beginnt mit etwas sehr Kleinem.'
    ],
    orcs: [
      'Der Donner spricht die Namen verschwundener Clans. Ein junger Trommler antwortet und hört seinen eigenen Namen zurück. Ihr folgt dem Ruf, bevor er die Feuer erreicht.',
      'Am Donnerpakt fordert der Sturm einen Sieger ohne Verbündete. Du weigerst dich. Die Clans teilen ihren Schwur, und erstmals verstummt das drohende Echo.',
      'Der Heerführer trägt die Stärke jeder Armee, die allein gegen ihn fiel. Ihr ändert den Rhythmus: Kein Banner greift ohne das nächste an. Stärke wird zur gemeinsamen Antwort.',
      'Vor der Schwelle legen die Clans ihre Trophäen ab. Heute zählt, wie viele Gefährten den Morgen erleben.'
    ],
    undead: [
      'Hinter dem Riss erlöschen Seelen ein zweites Mal. Eine Ahnenhüterin bringt eine einzige noch brennende Kerze zurück. Ihr Licht zeigt einen Weg durch die Asche.',
      'In den belagerten Archiven werden Namen aus den Büchern gelöscht. Ihr sprecht sie laut und teilt ihre Geschichten mit den Lebenden. Was geteilt wird, kann der Riss nicht ganz verschlingen.',
      'Der gesichtslose Heerführer besteht aus vergessenen Toten. Deine Chronik gibt einigen ihre Namen zurück. Für einen Augenblick senkt seine Armee die Waffen.',
      'An der Schwelle können die Ahnen den Riss von innen halten. Du versprichst ihnen, dass ihr Opfer keine stille Fußnote bleibt. Jede gerettete Stimme wird Teil des neuen Morgens.'
    ]
  }
};
for (const c of EXTRA_CAMPAIGNS) STORY_ARCS[c.id] = c.arcs;
function storyText() {
  return STORY_ARCS[S.campaign][S.race][Math.min(3, Math.floor((S.round - 1) / actLength()))];
}
function showStory() {
  let d = openLearning();
  d.innerHTML = `<header><h2>${campaign().name}</h2><button class="btn secondary" id="storyClose">Schließen</button></header><p>${RACES.find(r => r.id === S.race).name} · ${hero().name}</p>${STORY_ARCS[
    S.campaign
  ][S.race]
    .slice(0, Math.floor((S.round - 1) / actLength()) + 1)
    .map(
      (text, i) =>
        `<article class="legacy-card"><h3>Akt ${i + 1} · Kapitel ${i * actLength() + 1}–${(i + 1) * actLength()}</h3><p>${text}</p>${chapterAtmosphereMarkup(i, true)}</article>`
    )
    .join('')}${campaignArt(campaign())}<p>„${chapterQuote()}“</p>${narrativeChoices()
    .map(
      ({ choice: c, text }) =>
        `<article class="legacy-card"><b>${narrativeEscape(c.name)}</b><p>${narrativeEscape(c.effect)}</p><small>${narrativeEscape(text)}</small></article>`
    )
    .join(
      ''
    )}${S.phase === 'shop' ? narrativeMissionMarkup() : ''}${narrativeResultMarkup()}${S.phase === 'end' && !S.defeated && S.life > 0 ? `<p>${epilogue()}</p>` : ''}`;
  $('storyClose').onclick = closeLearning;
}
function renderProgression() {
  applyCosmetic();
  if (!S) return;
  $('heroBadge').insertAdjacentHTML(
    'beforeend',
    `<small class="mastery-readout"><b>Heldenruhm ${S.heroMastery}/2 · diese Reise</b>${hero().power}: ${heroPowerDescription(hero(), S.heroMastery)} Einmal pro Kampf.</small><small>Völkerbund ${S.raceMastery}/2: ${raceMasteryDescription(S.race, S.raceMastery)}</small>`
  );
  if (S.phase === 'shop') {
    $('journeyChoice').insertAdjacentHTML(
      'afterbegin',
      `<button class="story-teaser" id="storyOpen">📖 Akt ${Math.floor((S.round - 1) / actLength()) + 1} <span class="story-teaser-title">· ${chapterStory()}</span> <span>Geschichte lesen ›</span></button>${S.recovery ? `<p class="recovery-note">${recoveryDescription()}</p>` : ''}`
    );
    $('storyOpen').onclick = showStory;
  }
  renderCampaignAtmosphere();
  renderNarrativeResult();
  if (S.phase === 'end' && !S.defeated && S.life > 0)
    $('message').insertAdjacentHTML(
      'beforeend',
      `<p class="legacy-result">🏆 ${profile.wins[S.race] || 0} Siege mit ${RACES.find(r => r.id === S.race).name}. ${heroUnlocked(LEGACY_HEROES.find(h => h.race === S.race)) ? 'Zusätzlicher Held freigeschaltet.' : ''}</p>${EXTRA_CAMPAIGNS.filter(
        c => c.requires.includes(S.campaign) && campaignUnlocked(c.id)
      )
        .map(c => `<p class="legacy-result">🔓 Jetzt spielbar: ${c.name} · ${campaignDifficulty(c)}</p>`)
        .join(
          ''
        )}<button class="btn secondary" id="victoryTrophies">Erfolge & Freischaltungen ansehen</button>`
    );
  if ($('victoryTrophies')) $('victoryTrophies').onclick = showTrophies;
  if (S.phase === 'shop') {
    $('reroll').disabled =
      (!S.freeReroll && S.gold < 2) || S.offers.every((id, i) => id && S.offerLocks?.[i]);
    $('reroll').textContent = S.freeReroll
      ? 'Rekrutierung neu würfeln · kostenlos (1×)'
      : 'Rekrutierung neu würfeln · 2 ◈';
  }
}
