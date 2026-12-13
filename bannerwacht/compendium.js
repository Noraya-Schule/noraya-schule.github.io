// Codex built from the game's own card definitions.
const CODEX_ROLE_RULES = {
  Schutz:
    'Nahreichweite. Eine lebende Schutzfigur in der gegnerischen Front fängt Angriffe aus ihrer eigenen und den direkt benachbarten Bahnen ab. Scharfschuss kann diese Wache umgehen.',
  Nahkampf:
    'Nahreichweite. Greift zuerst die gegnerische Front an. Erst wenn keine Frontfigur mehr lebt, ist die hintere Reihe erreichbar.',
  Fernkampf:
    'Fernreichweite. Ohne Wache und ohne Frontfigur in der eigenen Bahn kann die hinteren Figuren offener Bahnen angegriffen werden.',
  Magie:
    'Fernreichweite. Ein normaler Zauberstoß trifft zunächst ein Ziel. Zusätzliche Ziele oder Schutz entstehen erst durch die jeweilige Entwicklung oder einen Bannerbonus.',
  Heilung:
    'Fernreichweite. In geraden Kampfrunden wird statt des Angriffs ein verletzter lebender Verbündeter mit dem niedrigsten Lebensanteil geheilt. Sind alle gesund oder ist die Runde ungerade, greift die Einheit an.',
  Unterstützung:
    'Nahreichweite. Greift regulär an und zählt auf dem Feld für Banner- und Aufstellungsboni. Stufe 1: noch keine Entwicklungsfähigkeit. Ab Stufe 2 wählst du je nach Karte eine Entwicklung: Feldzeichen (+1/+2 Angriff für andere Verbündete in derselben oder benachbarten Bahn, beide Reihen), Schutzsegen (+1/+2 Startschild für die gesamte hintere Reihe) oder Zauberschutz (eigener Schild nach einem Treffer). Die zwei verfügbaren Richtungen stehen bei der jeweiligen Karte. In der Reserve gibt sie keine Boni.'
};
const CODEX_EFFECT_NOTES = {
  snipe:
    'Umgeht nur das Abfangen durch Wachen. Eine Frontfigur in der eigenen Bahn bleibt trotzdem das erste Ziel. Auf Stufe 3 gilt dies beim 1., 4., 7. Angriff und so weiter.',
  thorns:
    'Rückschaden nach einem nicht ausgewichenen direkten Einheitenangriff; ignoriert Schild. Keine Reaktion auf Zauberkarten oder Flächenschaden.',
  mark: 'Die höchste Markierung zählt, nicht die Summe. Sie bleibt für diesen Kampf bestehen und erhöht folgende direkte Einheitenangriffe.',
  curse: 'Angriffssenkung endet nach der Angriffsphase. Mehrere Entwicklungs-Treffer können sich addieren.',
  bind: 'Angriffssenkung endet nach der Angriffsphase. Mehrere Entwicklungs-Treffer können sich addieren.',
  rally:
    'Erfasst andere Verbündete in derselben oder einer unmittelbar benachbarten Bahn, unabhängig von der Reihe. Der Bonus wird zu Kampfbeginn vergeben.',
  cleave:
    'Trifft höchstens ein weiteres lebendes Ziel in einer benachbarten Bahn, unabhängig von seiner Reihe. Schild schützt. Ein Flächenbonus des Banners wird nicht addiert; der höhere Wert zählt.',
  blast:
    'Trifft höchstens ein weiteres lebendes Ziel in einer benachbarten Bahn. Schild schützt. Ein Flächenbonus des Banners wird nicht addiert; der höhere Wert zählt.',
  chain:
    'Trifft höchstens ein weiteres lebendes Ziel in einer benachbarten Bahn. Schild schützt. Ein Flächenbonus des Banners wird nicht addiert; der höhere Wert zählt.',
  revive:
    'Einmal pro Kampf, wenn ein direkter Einheitenangriff tödlich trifft. Kein Wiederaufstehen nach tödlichen Zauberkarten, Wetter, Dornenschaden oder zusätzlichen Flächentreffern.',
  lifesteal:
    'Selbstheilung nach einem nicht ausgewichenen Einheitenangriff, auch wenn Schild den Schaden vollständig abgefangen hat.',
  ward: 'Schild nach dem eigenen nicht ausgewichenen Einheitenangriff; eine Heilaktion löst diesen Effekt nicht aus.',
  dodge:
    'Verbraucht sich bei direkten Einheitenangriffen, auch bei Scharfschuss. Schützt nicht vor Zauberkarten, Wetter oder zusätzlichen Flächentreffern.',
  execute: '„Verwundet“ bedeutet für diese Fähigkeit: weniger als die Hälfte der maximalen Lebenspunkte.',
  healing:
    'Verstärkt die Heilaktion der Einheit in geraden Kampfrunden; nicht die Zauberkarten oder die Heldenfähigkeit.'
};
function codexArticle(id, category, title, body, race = '') {
  return { id, category, title, body, race };
}
function codexRules() {
  return [
    [
      'target-priorities',
      'Zielprioritäten & Erreichbarkeit',
      `<p>${Object.values(TARGET_PRIORITIES).join(' · ')}</p><p>Erst werden lebende, erreichbare Ziele bestimmt: Bossdeckung, Wache, Front der eigenen Bahn und Reichweite bleiben wirksam. Nahkämpfer erreichen hinten erst ohne Front, Fernkämpfer offene hintere Bahnen. Dann: eigene Auswahl → Reihenbefehl → Kartenstandard. Ohne eigene/Reihenwahl gilt im Finale der Angriffsplan. Kein Wunschziel verfügbar? Ein legales Ersatzziel wird angegriffen. Jede Aktion entscheidet neu.</p><p>Gefahr = 3 × aktueller Angriff + Initiative + 2 × Basisheilung + Fähigkeitsrang × Gewicht + Statusbonus (Boss 12, Elite 4). Gewichte: Wirbel 4; Vorstoß, Vollstrecken, Explosion, Heilung und Feldzeichen 3; Kette, Spalten, Aura, Fluch, Fessel und Jagdzeichen 2; sonst 1. Gleichstände: Entfernung → LP → fester Platz; Bossfokus bevorzugt als Ersatz höhere LP.</p><p>Flächenangriffe maximieren erwarteten Haupt- plus Nebenschaden, berücksichtigen Schild und Ausweichen und treffen weiterhin höchstens zwei Ziele. Bei gleichem Nutzen entscheidet die Priorität. Heilung trifft nur verletzte Verbündete: relative oder absolute LP, Front, Held oder Selbstschutz. Der Held steht außerhalb des Feldes, deshalb nutzt Heldenbevorzugung relative LP als Ersatz. Passive Flächenbuffs bleiben unverändert.</p><p>Initiative bestimmt allein die Aktionsreihenfolge. Befehle sind im Kampf gesperrt und mit der Karte gespeichert. Bei Fusion bleibt der Befehl der verbleibenden Zielkarte erhalten. Alte Spielstände verwenden Standard.</p>`
    ],
    [
      'start',
      'Spielablauf & Ziel',
      '<p>Wähle Volk, einen angebotenen Helden und eine Kampagne. Eine normale Reise beginnt mit 9 Gold, 3 Herzen und zwei Einheiten. Bereite im Lager deine Aufstellung vor, kaufe Karten, wähle einen Pfad und prüfe die Gegnerkundung. Danach beginnt der Kampf.</p><p>Nach einem Sieg wählst du genau eine Belohnung und ziehst ins nächste Kapitel. Die ersten beiden Kampagnen haben 12 Kapitel, die dritte 16 und die weiteren 24 Kapitel mit einem allmählichen Anstieg von Gegnerzahl, Stufen und Werten. Bereits begonnene Reisen behalten ihre gespeicherte Länge. Kapitel bezeichnet eine Begegnung der Reise; eine Kampfrunde ist ein Zug innerhalb dieser Begegnung.</p><p>Ein Sieg erfordert, dass keine gegnerische Einheit mehr lebt. Sind nach 40 Kampfrunden noch Gegner übrig, gilt der Kampf als verloren. Die Tutorial-Kampagne hat drei geführte Kapitel und einen getrennten Spielstand.</p>'
    ],
    [
      'formation',
      'Aufstellung, Reserve & Truppenlimit',
      `<p>Das Feld hat zwei Reihen mit je drei Bahnen: vorne V1–V3, hinten H1–H3. Eine Karte antippen, dann einen Zielplatz antippen: Die Karte wird verschoben oder mit der dortigen Karte getauscht. Während des Kampfes bleibt die Aufstellung fest; Bewegungen zeigen die Aktionen.</p><p>Truppenlimit: <strong>${troopLimitText()}</strong> Es steigt automatisch beim Erreichen des Kapitels, nicht durch einen Kauf. Die neun Reserveplätze zählen nicht zum Limit. Reservekarten kämpfen nicht und aktivieren keine Banner- oder Rollenboni.</p><p>Neue Karten kommen zuerst in die Reserve, bei voller Reserve auf einen erlaubten freien Feldplatz. Sind beide voll, ist Kaufen gesperrt. Verschmelzen oder Verkaufen schafft Platz.</p>`
    ],
    [
      'economy',
      'Gold, Einkaufen & Verkaufen',
      '<p>Gewöhnliche und seltene Einheiten kosten 3 Gold, epische Einheiten 5 Gold, legendäre Einheiten 6 Gold. Der Rekrutierungsneuwurf kostet 2 Gold und erneuert alle ungesperrten Angebote. Mit dem Schloss unter einer Karte reservierst du genau dieses Angebot kostenlos für Neuwürfe und das nächste Kapitel. Erneutes Antippen löst die Reservierung; beim Kauf wird sie ebenfalls aufgehoben. Sind alle drei Angebote gesperrt, ist kein Neuwurf möglich. Epische Karten müssen zuvor als Belohnung für diese Reise freigeschaltet werden.</p><p>Verkaufen bringt auf Stufe 1/2/3 jeweils 2/4/8 Gold. Der Verkauf entfernt die Karte aus der Truppe, aber nicht aus den bereits entdeckten Kartenarten der Reise. In neuen Reisen gibt ein normaler Sieg bei 12/16/24 Kapiteln jeweils 4/3/2 Gold, ein Boss-Sieg immer 4 Gold (in alten Reisen immer 4 Gold), der riskante Pfad weitere 4 Gold; bestimmte Helden geben zusätzlich 2 Gold. Belohnungen kommen hinzu.</p>'
    ],
    [
      'initiative',
      'Initiative & Aktionsfolge',
      '<p>⌛ Initiative bestimmt die Aktionsfolge beider Armeen: höhere Werte zuerst. Bei Gleichstand entscheidet der Platz V1, V2, V3, H1, H2, H3. Bei gleichem Platz hat in ungeraden Kampfrunden deine Truppe Vorrang, in geraden der Gegner. Es wird nicht gewürfelt.</p><p>Zusatzangriffe durch Wirbelangriff folgen nach allen regulären Aktionen, dann wieder nach derselben Sortierung. Tote und für diese Runde gelähmte Gegner handeln nicht. Zauber und Heldenaktionen bleiben davor in deiner Befehlsphase. Eine Fusion erhöht Initiative nicht automatisch: die Werte beider Entwicklungsrichtungen stehen bei jeder Einheit.</p>'
    ],
    [
      'fusion',
      'Verschmelzen & Spezialisierungen',
      '<p>Zwei Karten derselben Art und derselben Stufe verschmelzen zu einer Karte der nächsten Stufe. Zwei Stufe-1-Karten ergeben Stufe 2, zwei Stufe-2-Karten Stufe 3. Stufe 3 ist das Maximum. „Alle verschmelzen“ führt alle möglichen Fusionen aus, auch aufeinanderfolgende.</p><p>Die Suche beginnt auf dem Feld und geht dann durch die Reserve. Die erste Karte bleibt an ihrem Platz; ihre gewählte Spezialisierung bleibt erhalten, andernfalls wird die der zweiten übernommen. Ab Stufe 2 stehen zwei Entwicklungsrichtungen zur Wahl. „Später“ lässt vorerst die ursprüngliche Fähigkeit aktiv.</p><p>Grundangriff: gerundet Basis × (1 + 0,8 × zusätzliche Stufen). Grundleben: gerundet Basis × (1 + 0,85 × zusätzliche Stufen). Epische und legendäre Einheiten erhalten in neuen Reisen auf Stufe I/II/III zusätzlich 2/3/4 Angriff und 4/6/8 Leben. Bereits begonnene ältere Reisen behalten +2 Angriff und +4 Leben. Weitere Boni kommen hinzu. Die Karte zählt für Banner weiterhin als eine Einheit.</p>'
    ],
    [
      'targeting',
      'Nahkampf, Fernkampf & Zielwahl',
      `<p>Die Rolle bestimmt die Reichweite, nicht die Aufstellungsreihe. Schutz, Nahkampf und Unterstützung sind kurz; Fernkampf, Magie und Heilung sind weit.</p><ol><li>Eine Frontwache in derselben oder einer Nachbarbahn fängt ab, sofern der Angriff keinen Scharfschuss hat.</li><li>Sonst wird die Frontfigur in der eigenen Bahn angegriffen.</li><li>Fernreichweite erreicht bei freier eigener Bahn die dortige hintere Figur.</li><li>Sonst wird die nächstgelegene Front gewählt, erst ohne Front die hintere Reihe. Bei gleicher Entfernung entscheidet das niedrigere Leben.</li></ol><p>Gegner nutzen zusätzliche Taktik: ab Kapitel ${journeyChapters().findIndex(c => c.story >= 3) + 1} bevorzugen sie erreichbare Ziele unter 55 % Leben; ab Kapitel ${journeyChapters().findIndex(c => c.story >= 6) + 1} suchen Fernkämpfer zuerst Heiler hinten. Wachen fangen weiterhin ab. Zauberkarten und Heldenfähigkeiten haben eigene Zielregeln.</p>`
    ],
    [
      'round',
      'Kampfrunden, Mana & Zugfolge',
      '<p>Zu Rundenbeginn wirken Regeneration und Wetter. Du erhältst in Runde 1 genau 1 Mana, dann 2, 3, 4 und ab Runde 5 jeweils 5 Mana. Unverbrauchtes Mana wird nicht angespart. Bis zu drei verschiedene aktive Zauberkarten werden neu auf die Hand gezogen; wenn möglich ist mindestens eine bezahlbar.</p><p>Zauber antippen spielt sie sofort. Jede gezogene Karte ist einmal in dieser Runde nutzbar; nächste Runde kann sie erneut erscheinen. Die Heldenfähigkeit hat eine Vorschau und eine Bestätigung, kostet kein Mana und ist einmal pro Kampf nutzbar. „Zug beenden“ startet die Angriffsphase. Ohne verfügbare Aktion geht es automatisch weiter.</p><p>Beide Armeen handeln gemeinsam nach Initiative, höhere Werte zuerst. Bei Gleichstand gilt V1–V3 vor H1–H3; bei gleichem Platz wechselt der Seitenvorrang pro Runde. Gefallene Figuren werden übersprungen. Wirbelangriff fügt nach allen regulären Aktionen eine zweite Aktion hinzu. Temporäre Angriffseffekte enden nach der Phase.</p>'
    ],
    [
      'damage',
      'Schaden, Schild, Heilung & Niederlage',
      '<p>Schild wird vor Lebenspunkten abgezogen und verbraucht sich entsprechend. Er bleibt innerhalb des Kampfes erhalten, solange er nicht verbraucht wird. Ausweichen verhindert einen direkten Einheitenangriff einschließlich seiner Folgeeffekte.</p><p>Fokusfeuer, Durchbruch, direkte Heldenangriffe und Dornenschaden ignorieren Schild. Zusätzliche Flächentreffer und Glutregen werden von Schild abgefangen. Heilung ist auf das maximale Leben begrenzt und holt gefallene Einheiten nicht zurück; „Wiederkehr“ ist eine eigene Entwicklungsfähigkeit.</p><p>Nach dem Kampf bleiben deine Karten erhalten und starten beim nächsten Kampf mit vollem Leben. Niederlage kostet ein Kampagnenherz. Solange eines bleibt, wiederholst du das Kapitel mit +6 Gold, neuen Angeboten und einem kostenlosen Rekrutierungsneuwurf. Eine der schwächsten noch aufwertbaren Feldkarten steigt eine Stufe auf. Bei null Herzen endet die Reise.</p>'
    ],
    ...(testedBalanceActive()
      ? [
          [
            'balance-patch',
            'Aktuelles Balancing',
            '<p>Neue Reisen verwenden das bestätigte Balancing. Bereits laufende Reisen behalten ihre bisherigen Regeln.</p>' +
              (nextBalanceActive()
                ? '<p><strong>Eisenbanner:</strong> Ab zwei Eisenkarten erhalten passende Kämpfer nach einem nicht ausgewichenen direkten Angriff 2 Schild. Startschild und Dornen bleiben erhalten. Dieser Bonus gilt auch für Gegner mit Eisenbanner.</p>'
                : '') +
              '<p><strong>Sturmstaffel:</strong> Zwei Nahkampf-/Schutzkarten vorne, mindestens eine Unterstützung und keine Heilung: Die hintere Reihe erhält +2 Angriff. Dieser Bonus ersetzt hier Schutzstaffel/Feuerlinie.</p><p><strong>Bollwerk:</strong> Mindestens zwei Schutzkarten und zwei Heilungen: Schutzkarten erhalten +2 Angriff bei Menschen/Untoten und +1 bei Elfen/Orks. Dieser Bonus ergänzt andere passende Boni.</p><p><strong>Helden:</strong> Schaden 26 + 10 je Heldenruhmstufe; Lähmung trifft bis zu zwei lebende Gegner für eine Runde. Der zusätzliche Ruhmschild bleibt erhalten.</p><p><strong>Lange Reisen:</strong> In den drei Kapiteln direkt vor dem Finale wird das Basisleben normaler Gegner um rund 2,7 / 5,3 / 8 Prozent gesenkt. Bosse behalten ihre Werte; die Kampagnensteigerung wirkt danach.</p>'
          ]
        ]
      : []),
    [
      'synergies',
      'Banner, Rollenbonus & Sammlung',
      '<p>Nur aufgestellte Einheiten zählen. Zwei, drei oder vier Einheiten mit demselben Banner aktivieren die entsprechende Stufe. Es gilt jeweils die höchste Stufe, nicht die Summe aller Stufen. Der Bannerbonus wirkt auf die Träger dieses Banners. Karten mit zwei Bannern zählen für beide und können beide Boni erhalten.</p><p>Zusätzlich hat jedes Volk einen Rollenbonus, der in seinem Eintrag erklärt wird. Gleiche Karten dürfen mehrfach zählen. Eine höhere Kartenstufe erhöht die Anzahl nicht.</p><p>Sammlungsbonus dieser Reise: Ab sechs verschiedenen erhaltenen Einheitenarten erhält deine gesamte Armee +1 Angriff; ab acht zusätzlich +2 Leben. Verkaufen nimmt diesen Entdeckungsfortschritt nicht zurück.</p>' +
        (currentCardBalance()
          ? '<p><strong>Schutzstaffel / Feuerlinie:</strong> ' +
            (formationBalanceActive()
              ? 'Mit einer Schutzkarte, mindestens zwei vorderen Karten aus Schutz, Nahkampf oder Unterstützung und einer Heilung'
              : 'Mit einer Schutzkarte, einer weiteren Schutz-/Unterstützungskarte und einer Heilung auf dem Feld') +
            ' oder drei Fernkampf-/Magiekarten hinten erhält die hintere Reihe +3 Angriff für den gesamten Kampf. Beide Aufstellungen zusammen geben den Bonus nur einmal. Der Bonus steht schon im Lager in den Kartenwerten.</p>'
          : '')
    ],
    [
      'spells',
      'Zauber kaufen & Deck zusammenstellen',
      '<p>Jede Zauberkarte kostet einmalig 3 Gold. Zwei Aufwertungen für je 5 Gold erhöhen sie bis Stufe 3; die Manakosten bleiben gleich. Weitere Angebote kosten 2 Gold. Im Lager kannst du gekaufte Zauber aktivieren oder deaktivieren; höchstens fünf sind aktiv.</p><p>Nur aktive gekaufte Zauber können gezogen werden. Gold wird im Lager ausgegeben, Mana im Kampf. Zauberbesitz und Aufwertungen gelten für die laufende Reise.</p>'
    ],
    [
      'paths',
      'Pfade, Bosse & Entscheidungen',
      `<p>Der sichere Pfad hat normale Gegner. Der riskante Pfad gibt Gegnern +${modernJourney() ? 10 : 12} % Leben und +1 Angriff; bei Sieg erhältst du +4 zusätzliches Gold. Die Wahl gilt nur für die nächste Begegnung.</p><p>Kapitel ${bossChapters().join(', ')} sind Bosskämpfe ohne Pfadwahl: der erste Boss gibt der gegnerischen Front 3 Startschild; der zweite Boss gibt Gegnern jede dritte Kampfrunde +2 Angriff für diese Phase; im Finale wartet ein eigener, nicht rekrutierbarer Endboss mit zwei Leibwachen und einer kampagnenspezifischen Fähigkeit vor seinem Angriff in jeder dritten Runde. Vorher wählst du einen Angriffsplan. Leibwachen verhindern normale Angriffe, Fokusfeuer und direkte Heldenangriffe auf den Boss; Durchbruch umgeht sie. Fähigkeiten und Werte stehen beim jeweiligen Kampagneneintrag.</p><p>Vor Kapitel ${[1, 2, 3, 4].map(n => n * actLength()).join(', ')} triffst du eine Geschichtsentscheidung: Verstärkung gegen Gold oder Vorräte; Frontschild oder Angriff hinten; Herz und Schild gegen Gold oder weitere Vorräte; zuletzt Schild oder Angriff für den Endkampf. Kosten und Effekte stehen vor der Wahl. Erst danach kann der Kampf starten.</p>`
    ],
    [
      'rewards',
      'Siegbeute, Reiseboni & Bosstrophäen',
      `<p>Nach Siegen vor dem letzten Kapitel wählst du eine von drei Belohnungen. Möglich sind Kartenaufwertung, neue Einheit oder Elite-Freischaltung, Heldenruhm, Völkerbund, Zauberaufwertung, Gold, Heilrast, Zauberwissen und Drilllager.</p><ul><li>Heldenruhm: höchstens 2 Aufwertungen der aktiven Heldenfähigkeit.</li><li>Völkerbund: höchstens Stufe 2 des Volksbonus.</li><li>Drilllager: +1 Angriff für alle eigenen Kämpfer, höchstens dreimal.</li><li>Kriegskasse: +7 Gold. Rast: +1 Herz (bis 5) und +3 Gold; bei vollen Herzen +8 Gold.</li><li>Eine Kartenbelohnung liefert ein Exemplar auf Stufe 1. Ist kein Platz frei, gibt es stattdessen +5 Gold; eine Elite-Freischaltung gilt trotzdem.</li><li>Zauberwissen gibt einen fehlenden Zauber; sind alle bekannt, +6 Gold.</li></ul><p>Nach Bossen in Kapitel ${bossChapters().slice(0, 2).join(' und ')}: bis zu zwei zufällige aufwertbare Karten aus Feld und Reserve verbessern (sonst +12 Gold), +10 Gold mit der angezeigten nicht gewöhnlichen Karte (ohne Platz zusätzlich +5 Gold), oder Heldenruhm und Völkerbund je um eine Stufe bis zum Maximum (bei beiden bereits maximal +12 Gold). Du wählst genau eine Trophäe. Alle diese Verstärkungen gelten für diese Reise. „Legendärer Schwur“ schaltet keine legendäre Karte frei.</p>`
    ],
    [
      'progress',
      'Heldenruhm, Völkerbund & Erfolge',
      '<p><strong>Für diese Reise:</strong> Heldenruhm verstärkt die aktive Heldenfähigkeit; sie bleibt einmal pro Kampf nutzbar. Völkerbund verstärkt den Bonus des gewählten Volkes. Beide steigen höchstens auf Stufe 2. Ihre genauen Werte stehen bei Held und Volk sowie im Bereich Boni. Die Verstärkungen enden mit der Reise.</p><p><strong>Dauerhaft auf diesem Gerät:</strong> Erfolge, zusätzliche Helden, Kartenstile und freigeschaltete Kampagnen. Jedes Volk schaltet Kampagnen einzeln durch seine eigenen Siege frei. Der Sieg in der vierten Kampagne mit einem Volk schaltet dessen legendäre Karte für spätere Reisen frei. Die Karte wird dann im Shop angeboten; die Freischaltung schenkt nicht automatisch ein Exemplar.</p>'
    ],
    [
      'saves',
      'Speichern, Erfolge, Einstellungen & Tutorial',
      '<p>Das Spiel speichert auf diesem Gerät bzw. in diesem Browser. App und Browser teilen ihren Speicher nicht automatisch. Beim Neuladen während eines Kampfes kehrst du zur Vorbereitung zurück. Eine neue Reise setzt Gold, Karten, Zauber und Reiseboni zurück; Erfolge und freigeschaltete Helden bleiben.</p><p>Ein Kampagnensieg mit einem Volk schaltet dessen zusätzlichen Helden für zukünftige zufällige Heldenangebote frei. Drei Siege schalten seinen Kartenstil frei. Splitterkrone und Weltenrisse mit allen vier Völkern schalten „Vier Welten“ frei. Kartenstile sind rein optisch. Jedes Volk schaltet weitere Kampagnen durch seine eigenen Siege frei. Ein Sieg in der vierten Kampagne mit einem Volk schaltet dessen legendäre Karte dauerhaft für neue Reisen frei.</p><p>Im Menü findest du Lautstärken für Musik und Effekte, Kampfgeschwindigkeit, reduzierte Bewegung, Spielhilfe, Tutorial und Erfolge. Musik unterscheidet sich nach Volk und zwischen Lager und Kampf. Lautstärkeregler zeigen Prozentwerte; über „Musik anhören“ und „Effekte anhören“ hörst du eine kurze Vorschau. Musiknachweise stehen unter „Musikquellen und Lizenzen“.</p><p>Die Tutorial-Kampagne erklärt Aufstellen und Rekrutieren, Verschmelzen und Zaubern sowie Heilung und Rollenboni in drei echten Begegnungen. Die normale Reise wird separat aufbewahrt. In der Android-App stehen zusätzlich Spielstand-Export und -Import zur Verfügung; sichere deinen Stand vor einer Deinstallation.</p>'
    ]
  ].map(([id, title, body]) => codexArticle(id, 'Regeln', title, body));
}
function codexEntries() {
  const entries = codexRules();
  for (const race of RACES) {
    const roles = {
      humans: 'Schutz + Heilung auf dem Feld: alle starten mit 1 Schild.',
      elves: 'Fernkampf + Magie auf dem Feld: hintere Reihe +1 Angriff.',
      orcs: 'Zwei Nahkämpfer auf dem Feld: alle +1 Angriff.',
      undead: 'Schutz + Magie auf dem Feld: alle +2 Leben.'
    };
    entries.push(
      codexArticle(
        'race-' + race.id,
        'Völker',
        race.icon + ' ' + race.name,
        `${factionArt(race, 'portrait')}<p>${race.text}</p><p>${race.lore}</p><p><strong>Startkarten:</strong> ${race.starters.map(id => TYPES.find(t => t.id === id).name).join(' und ')}.</p><p><strong>Rollenbonus:</strong> ${roles[race.id]}</p>${[1, 2].map(m => `<p><strong>Völkerbund ${m}:</strong> ${raceMasteryDescription(race.id, m)}</p>`).join('')}`,
        race.id
      )
    );
  }
  for (const raw of TYPES) {
    const t = type({ id: raw.id, lv: 1 }),
      elite = isElite(t);
    entries.push(
      codexArticle(
        'unit-' + t.id,
        'Einheiten',
        t.icon + ' ' + t.name,
        `${unitArt(t, true)}<p>${RACES.find(r => r.id === t.race).name} · ${t.rarity} · ${t.role} · ${hasRange({ id: t.id }) ? '🏹 Fernreichweite' : '⚔ Nahreichweite'}</p><p><strong>Banner:</strong> ${unitBanners(t).join(' + ')} · <strong>Shop:</strong> ${recruitCost(t)} Gold${t.rarity === 'Legendär' ? ' nach dem Erfolg: vierte Kampagne mit diesem Volk gewinnen' : elite ? ' nach Freischaltung als Siegbeute' : ' von Beginn an verfügbar'}.</p><p>${t.role === 'Heilung' ? t.cardText + ' Heilungsziele folgen dem gewählten Verbündetenbefehl.' : CODEX_ROLE_RULES[t.role]}</p><p><strong>Standardziele:</strong> ${targetProfileText({ id: t.id })}. Im Lager an der Karte oder für die Reihe ändern.</p>${t.heal ? `<p><strong>Basisheilung:</strong> ${[1, 2, 3].map(l => unitHealing({ id: t.id, lv: l })).join(' / ')} Leben auf Stufe I / II / III pro Heilaktion, vor Fähigkeits-, Banner-, Helden- und Wetterboni.</p>` : ''}<div class="codex-table"><table><caption>Ursprüngliche Richtung; Werte ohne Aufstellungs- und Reiseboni${elite ? ', inklusive Elitebonus' : ''}</caption><thead><tr><th>Stufe</th><th>Angriff</th><th>Leben</th><th>⌛ Init.</th><th>Verkauf</th></tr></thead><tbody>${[1, 2, 3].map(l => `<tr><th>${l}</th><td>${Math.round(type({ id: t.id, lv: l }).atk * (1 + (l - 1) * 0.8)) + eliteAttack({ id: t.id, lv: l })}</td><td>${Math.round(t.hp * (1 + (l - 1) * 0.85)) + eliteHp({ id: t.id, lv: l })}</td><td>${initiative({ id: t.id, lv: l })}</td><td>${sellValue({ lv: l })} Gold</td></tr>`).join('')}</tbody></table></div><p>Stufe 1: Keine Entwicklungsfähigkeit. Ab Stufe 2 wählst du eine der folgenden Richtungen:</p>${specializationChoices(
          { id: t.id }
        )
          .map(id => {
            const st = { ...t, upgradeType: id, upgrade: SPECIALIZATION_EFFECTS[id] || t.upgrade };
            return `<section class="codex-ability"><h4>${SPECIALIZATION_NAMES[id]}${id === t.upgradeType ? ' · ursprüngliche Richtung' : ''}</h4><p><strong>Stufe 2:</strong> ${upgradeEffectAt(st, 1)} · ⌛ Initiative ${initiative({ id: t.id, lv: 2, spec: id })}</p><p><strong>Stufe 3:</strong> ${upgradeEffectAt(st, 2)} · ⌛ Initiative ${initiative({ id: t.id, lv: 3, spec: id })}</p>${CODEX_EFFECT_NOTES[id] ? `<p>${CODEX_EFFECT_NOTES[id]}</p>` : ''}</section>`;
          })
          .join('')}`,
        t.race
      )
    );
  }
  for (const t of Object.values(CAMPAIGN_ENEMIES)) {
    const c = CAMPAIGNS.find(c => c.id === t.campaign);
    entries.push(
      codexArticle(
        'enemy-' + t.id,
        'Gegner',
        t.icon + ' ' + t.name,
        `${unitArt(t, true)}<p><strong>${c.name}</strong> · ${t.role} · ${['Fernkampf', 'Magie', 'Heilung'].includes(t.role) ? '🏹 Fernreichweite' : '⚔ Nahreichweite'}.</p><p>${CAMPAIGN_ENEMY_LORE[t.campaign]}</p><p>${t.cardText}</p><div class="codex-table"><table><caption>Grundwerte ohne Kapitel-, Pfad-, Wetter- oder Formationsboni</caption><thead><tr><th>Stufe</th><th>Angriff</th><th>Leben</th><th>⌛ Init.</th></tr></thead><tbody>${[1, 2, 3].map(l => `<tr><th>${l}</th><td>${Math.round(t.atk * (1 + (l - 1) * 0.8))}</td><td>${Math.round(t.hp * (1 + (l - 1) * 0.85))}</td><td>${t.initiative}</td></tr>`).join('')}</tbody></table></div>${t.heal ? `<p>Basisheilung auf Stufe I / II / III: ${[1, 2, 3].map(l => Math.round(t.heal * (1 + (l - 1) * 0.5))).join(' / ')}.</p>` : ''}<p>Kapitel und Pfad verändern Leben und Angriff; Wetter und Begleiter können weitere Effekte geben. Die Gegnerkundung zeigt die tatsächlichen Startwerte deiner nächsten Begegnung. Gegner erhalten keine kaufbaren Kartenentwicklungen oder Spielerbanner.</p>`
      )
    );
  }
  for (const h of HEROES)
    entries.push(
      codexArticle(
        'hero-' + h.id,
        'Helden',
        h.icon + ' ' + h.name,
        `${heroArt(h, 'portrait')}<p>${RACES.find(r => r.id === h.race).name} · ${h.title}</p><p><strong>Verfügbarkeit:</strong> ${h.legacy ? 'Nach einem Kampagnensieg mit diesem Volk im zufälligen Heldenangebot.' : 'Von Beginn an im zufälligen Heldenangebot.'}</p><p><strong>Passiv:</strong> ${h.passive}.</p><h4>${h.power}</h4><p>Einmal pro Kampf, ohne Mana, mit Vorschau und Bestätigung.</p>${[0, 1, 2].map(m => `<p><strong>Heldenruhm ${m}:</strong> ${heroPowerDescription(h, m)}</p>`).join('')}`,
        h.race
      )
    );
  const spellNotes = {
    shield: 'Schild bleibt bis zum Verbrauch oder Kampfende bestehen.',
    shot: 'Ziel: lebender Gegner mit den wenigsten absoluten Lebenspunkten. Ignoriert Schild, Wache und Ausweichen.',
    rally: 'Gilt für die folgende Angriffsphase und endet danach.',
    mend: 'Ziel: lebender Verbündeter mit dem niedrigsten Anteil seines maximalen Lebens. Keine Wiederbelebung. Wetter kann die Heilung verändern.',
    pierce:
      'Ziel: hinten der lebende Gegner mit den wenigsten Lebenspunkten; ohne hintere Gegner der mit den wenigsten Leben insgesamt. Ignoriert Schild, Wache und Ausweichen.'
  };
  for (const c of TACTICS)
    entries.push(
      codexArticle(
        'spell-' + c.id,
        'Zauber',
        c.icon + ' ' + c.name,
        `${spellArt(c, 'portrait')}<p><strong>${c.cost} Mana</strong> pro Einsatz · Kauf 3 Gold · jede Aufwertung 5 Gold.</p>${[0, 1, 2].map(l => `<p><strong>Stufe ${l + 1}:</strong> ${tacticDescription(c, l)}</p>`).join('')}<p>${spellNotes[c.id]}</p>`
      )
    );
  for (const [banner, rule] of Object.entries(BANNER_RULES))
    entries.push(
      codexArticle(
        'banner-' + banner,
        'Banner',
        banner + ' · ' + rule.title,
        `<p>Wirkt auf aufgestellte Träger dieses Banners. Nur die höchste erreichte Stufe zählt.</p>${[2, 3, 4].map(n => `<p><strong>${n} Einheiten:</strong> ${bannerDescription(banner, n)}</p>`).join('')}<p><strong>Karten:</strong> ${TYPES.filter(
          t => unitBanners(t).includes(banner)
        )
          .map(t => t.name)
          .join(', ')}.</p>`
      )
    );
  for (const c of CAMPAIGNS)
    entries.push(
      codexArticle(
        'campaign-' + c.id,
        'Kampagnen',
        c.icon + ' ' + c.name,
        `${campaignArt(c)}${unitArt(campaignBossType(CAMPAIGN_BOSSES[c.id]), true)}<h4>Endboss: ${campaignBossType(CAMPAIGN_BOSSES[c.id]).name}</h4><p>${campaignBossType(CAMPAIGN_BOSSES[c.id]).lore}</p><p>Finale der ${campaignLength(c.id)}-Kapitel-Reise, ohne Begleiter- und Wettereffekte: ♥ ${Math.round(campaignBossType(CAMPAIGN_BOSSES[c.id]).hp * (1 + campaignHealthGrowth(c.id)) ** (campaignLength(c.id) - 1))} · ⚔ ${campaignBossType(CAMPAIGN_BOSSES[c.id]).atk} · ⌛ ${campaignBossType(CAMPAIGN_BOSSES[c.id]).initiative} · Startschild ${campaignBossType(CAMPAIGN_BOSSES[c.id]).shield}</p><p>In der ${campaignLength(c.id)}-Kapitel-Reise wächst das Gegnerleben zusätzlich um ${(campaignHealthGrowth(c.id) * 100).toLocaleString('de-DE', { maximumFractionDigits: 2 })} % je Kapitel gegenüber dem vorherigen Kapitel. Der Bonus beginnt bei 0 % und erreicht im Finale rund ${Math.round(((1 + campaignHealthGrowth(c.id)) ** (campaignLength(c.id) - 1) - 1) * 100)} %. Angriff und Fähigkeiten erhalten dadurch keinen Zusatzbonus. Tutorial und alte Spielstände behalten ihre bisherigen Werte.</p><p>${bossRuleText(campaignBossType(CAMPAIGN_BOSSES[c.id]))}</p><p>Leibwache: Zwei markierte Frontbegleiter schützen den Boss vor normalen Angriffen, Fokusfeuer und direkten Heldenangriffen. Durchbruch umgeht die Deckung. Vor dem Finale wählst du Linke Flanke, Rechte Flanke oder Unterstützer ausschalten; Wache und Reichweite bleiben gültig.</p><p>${c.text}</p><p>${campaignDifficulty(c)}</p><p><strong>Voraussetzung:</strong> ${ALL_CAMPAIGN_IDS.indexOf(c.id) > 0 ? CAMPAIGNS.find(x => x.id === ALL_CAMPAIGN_IDS[ALL_CAMPAIGN_IDS.indexOf(c.id) - 1]).name + ' mit demselben Volk abschließen.' : 'Von Beginn an verfügbar.'}</p><h4>${CAMPAIGN_RULES[c.id].name}</h4><p>${CAMPAIGN_RULES[c.id].text}</p><details><summary>Alle ${campaignLength(c.id)} Kapitelnamen anzeigen (Geschichtsvorschau)</summary><ol>${journeyChapters(
          campaignLength(c.id)
        )
          .map(x => c.chapters[x.story - 1] + (x.approach ? ' · Anmarsch' : ''))
          .map(name => `<li>${name}</li>`)
          .join('')}</ol></details>`
      )
    );
  return entries;
}
let codexReturnFocus = null,
  codexWasPaused = false;
function closeCompendium() {
  const d = $('compendium');
  if (!d?.open) return;
  d.close();
  paused = codexWasPaused;
  if (!paused && pendingStep) schedule(pendingStep, 120);
  codexReturnFocus?.focus();
}
function openCompendium() {
  codexReturnFocus = document.activeElement;
  if ($('menu').open) {
    codexReturnFocus = $('menuOpen');
    closeMenu();
  }
  codexWasPaused = paused;
  paused = true;
  clearTimeout(timer);
  timer = null;
  let d = $('compendium');
  if (!d) {
    d = document.createElement('dialog');
    d.id = 'compendium';
    d.setAttribute('aria-labelledby', 'codexTitle');
    document.body.append(d);
    d.addEventListener('cancel', e => {
      e.preventDefault();
      closeCompendium();
    });
  }
  d.innerHTML = `<header class="codex-header"><div><span class="codex-eyebrow">Bannerwacht · Nachschlagewerk</span><h2 id="codexTitle">Das Kompendium</h2></div><button class="btn secondary" id="codexClose">Schließen</button></header><div class="codex-tools"><label for="codexSearch">Karte, Fähigkeit oder Regel suchen</label><input id="codexSearch" type="search" placeholder="z. B. Schildwache, Mana, Truppenlimit …" autocomplete="off"><div class="codex-filters"><label>Bereich<select id="codexCategory"><option value="">Alle Bereiche</option>${['Regeln', 'Völker', 'Einheiten', 'Helden', 'Zauber', 'Banner', 'Kampagnen', 'Gegner'].map(c => `<option>${c}</option>`).join('')}</select></label><label>Volk<select id="codexRace"><option value="">Alle Völker</option>${RACES.map(r => `<option value="${r.id}">${r.name}</option>`).join('')}</select></label></div><p id="codexCount" role="status" aria-live="polite"></p></div><div id="codexResults"></div><footer>Alle Karten sind hier lesbar, auch vor ihrer Freischaltung. Das Nachschlagen verändert deinen Spielstand nicht.</footer>`;
  const entries = codexEntries().map(e => {
    const text = document.createElement('div');
    text.innerHTML = e.body;
    return { ...e, search: (e.title + ' ' + text.textContent).toLocaleLowerCase('de') };
  });
  const renderResults = () => {
    const query = $('codexSearch').value.trim().toLocaleLowerCase('de').split(/\s+/).filter(Boolean),
      cat = $('codexCategory').value,
      race = $('codexRace').value;
    const matches = entries.filter(
      e =>
        (!cat || cat === e.category) &&
        (!race || !e.race || race === e.race) &&
        query.every(q => e.search.includes(q))
    );
    $('codexCount').textContent = `${matches.length} von ${entries.length} Einträgen`;
    $('codexResults').innerHTML = matches.length
      ? matches
          .map(
            e =>
              `<details class="codex-entry" data-codex-id="${e.id}" ${matches.length === 1 ? 'open' : ''}><summary><span class="codex-tag">${e.category}</span><strong>${e.title}</strong><span class="codex-chevron" aria-hidden="true">＋</span></summary><div class="codex-body">${e.body}</div></details>`
          )
          .join('')
      : '<p class="codex-empty">Keine passenden Einträge. Versuche einen kürzeren Suchbegriff oder wähle „Alle Bereiche“ und „Alle Völker“.</p>';
  };
  $('codexClose').onclick = closeCompendium;
  for (const id of ['codexSearch', 'codexCategory', 'codexRace'])
    $(id).addEventListener(id === 'codexSearch' ? 'input' : 'change', renderResults);
  renderResults();
  d.showModal();
  $('codexClose').focus();
}
$('menuResume').insertAdjacentHTML(
  'beforebegin',
  '<button class="btn secondary full" id="compendiumOpen">📖 Kompendium · Karten & Regeln</button>'
);
$('compendiumOpen').onclick = openCompendium;
const codexShortcut = document.createElement('button');
codexShortcut.className = 'btn secondary codex-shortcut';
codexShortcut.innerHTML = gameArt('rewards', 'book', '', 'inline') + ' Kompendium';
codexShortcut.onclick = openCompendium;
document.querySelector('.foot').prepend(codexShortcut);
