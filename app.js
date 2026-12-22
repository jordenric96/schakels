const STORAGE_KEY = 'bluey_schakel_v2';
const DEFAULT_START_DATE = '2026-12-22';

// Schattige mini Bluey & Bingo figuurtjes voor op het bord en bij de finish
function pupSVG(type) {
  const isBluey = type === 'bluey';
  const main = isBluey ? '#4b86c9' : '#f49342';
  const dark = isBluey ? '#223866' : '#c9621a';
  const snout = isBluey ? '#f2cf9b' : '#ffe3b3';
  return `
    <svg viewBox="0 0 64 64" aria-label="${isBluey ? 'Bluey-mannetje' : 'Bingo-mannetje'}">
      <polygon points="10,28 16,6 28,20" fill="${dark}" stroke="#223866" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="54,28 48,6 36,20" fill="${dark}" stroke="#223866" stroke-width="3" stroke-linejoin="round"/>
      <rect x="12" y="18" width="40" height="38" rx="14" fill="${main}" stroke="#223866" stroke-width="3"/>
      <rect x="17" y="34" width="30" height="18" rx="9" fill="${snout}"/>
      <circle cx="24" cy="30" r="4.2" fill="#fff"/>
      <circle cx="40" cy="30" r="4.2" fill="#fff"/>
      <circle cx="24.5" cy="30" r="2.2" fill="#223866"/>
      <circle cx="39.5" cy="30" r="2.2" fill="#223866"/>
      <ellipse cx="32" cy="40" rx="5" ry="3.5" fill="#223866"/>
    </svg>
  `;
}

const MISSIONS = [
  {
    id: 1,
    piece: '♜',
    title: 'Recht door de Tuin!',
    subtitle: 'Het Schakelbord & De Toren',
    duration: '13 min (3 spellen)',
    steps: [
      {
        title: 'Schakelbord & Rechte Straten',
        minutes: 2,
        piece: '♜',
        goal: 'flag',
        how: 'Leg samen het bord klaar. Check de gouden Schakel-regel: <strong>wit veld rechtsonder (h1)!</strong> Zet 1 witte Toren in het midden (d4) en laat hem met zijn vinger alle rechte straten aanwijzen: omhoog, omlaag, links en rechts.',
        why: 'Door eerst het bord goed neer te leggen en de rechte lijnen (rijen en lijnen) te zien, leert hij het speelveld lezen als een echte kaart.',
        tip: 'De Toren is net de gezinsauto van Bandit: hij rijdt alleen over rechte wegen, nooit schuin!',
        board: {
          pieces: { d4: { s: '♜', c: 'w' } },
          hl: ['h1','a4','b4','c4','e4','f4','g4','h4','d1','d2','d3','d5','d6','d7','d8'],
          danger: [],
          caption: 'Check: licht veld rechtsonder (h1)! De Toren ziet alle rechte wegen vanuit d4.'
        }
      },
      {
        title: 'Bluey-mannetjes vangen!',
        minutes: 6,
        piece: '♜',
        goal: 'bluey',
        how: 'Zet 1 witte Toren op d4 en zet 6 <strong>Bluey-mannetjes</strong> (poppetjes of zwarte pionnen als Bluey & Bingo) verspreid op het bord. Laat hem één voor één alle Bluey-mannetjes vangen met rechte Toren-stappen. Zijn ze op? Zet ze opnieuw op nieuwe plekken tot de Toren bij de finish is!',
        why: 'Zo oefent hij spelenderwijs hoe ver een Toren mag rijden én hoe je een stuk van een veld afpakt (slaat).',
        tip: 'Slimme-pup uitdaging: kan hij alle 6 Bluey-mannetjes vangen in precies 6 zetten (elke zet raak)?',
        board: {
          pieces: {
            d4: { s: '♜', c: 'w' },
            d7: { c: 'bluey' },
            g4: { c: 'bingo' },
            b4: { c: 'bluey' },
            d1: { c: 'bingo' },
            g7: { c: 'bluey' },
            b1: { c: 'bingo' }
          },
          hl: ['d7','g4','b4','d1'],
          danger: [],
          caption: 'Rijd met de Toren recht naar Bluey & Bingo om ze te vangen!'
        }
      },
      {
        title: 'Toren-Tikkertje',
        minutes: 5,
        piece: '♜',
        goal: 'bingo',
        how: 'Jij krijgt 1 zwarte Toren op h8, hij 1 witte Toren op a1. Om de beurt rijden jullie één rechte zet. Wie tikt (slaat) als eerste de Toren van de ander? Speel potjes door tot de timer op de finish staat!',
        why: 'Dit is zijn allereerste 1-tegen-1 duel: hij voelt meteen dat je moet opletten niet zomaar in de schietlijn van papa te parkeren.',
        tip: 'Kijk voor je loslaat naar links, rechts, boven en onder: staat papa daar al te loeren?',
        board: {
          pieces: {
            a1: { s: '♜', c: 'w' },
            h8: { s: '♜', c: 'b' }
          },
          hl: ['a2','a3','a4','a5','a6','a7','b1','c1','d1','e1','f1','g1'],
          danger: ['a8','h1'],
          caption: 'Opgelet voor de rode hoekvelden a8 en h1 — daar staat de andere Toren al klaar!'
        }
      }
    ]
  },
  {
    id: 2,
    piece: '♝',
    title: 'Schuin door het Gras',
    subtitle: 'De Loper & Schuinse Paden',
    duration: '14 min (3 spellen)',
    steps: [
      {
        title: 'De Kleur-truc ontdekken',
        minutes: 3,
        piece: '♝',
        goal: 'flag',
        how: 'Zet 1 Loper op een blauw (donker) veld (c1) en 1 Loper op een licht veld (f1). Laat hem over het bord schuiven en zelf ontdekken: de donkere Loper blijft <em>voor altijd</em> op donkere velden, de lichte altijd op lichte!',
        why: 'Schuine lijnen (diagonalen) overzien is visueel pittig voor bijna 6-jarigen. De kleur onder de voeten geeft een supersterk anker.',
        tip: 'De Loper loopt schuin zoals een kruis (X) en is een beetje "kleurenblind": hij blijft trouw aan zijn eigen kleur!',
        board: {
          pieces: {
            c1: { s: '♝', c: 'w' },
            f1: { s: '♝', c: 'w' }
          },
          hl: ['b2','a3','d2','e3','f4','g5','h6','g2','h3','e2','d3','c4','b5','a6'],
          danger: [],
          caption: 'Elke Loper heeft zijn eigen kleur schuine paden over het hele bord.'
        }
      },
      {
        title: 'Schuinse Bluey-jacht',
        minutes: 6,
        piece: '♝',
        goal: 'bluey',
        how: 'Zet 1 donkere Loper op d4. Verstop 5 <strong>Bluey-mannetjes</strong> op donkere velden — en zet 1 ondeugende Bingo op een <em>licht</em> veld (e4)! Laat hem alle bereikbare mannetjes vangen. Waarom lukt die ene Bingo op e4 niet?',
        why: 'Door dat ene "onmogelijke" mannetje op de verkeerde kleur erbij te zetten, begrijpt hij de beperking van de Loper voorgoed.',
        tip: 'Slimme-pup uitdaging: zet de Loper op a1 en zoek de kortste schuine route langs 4 Blueys!',
        board: {
          pieces: {
            d4: { s: '♝', c: 'w' },
            g7: { c: 'bluey' },
            b6: { c: 'bluey' },
            f2: { c: 'bluey' },
            a1: { c: 'bluey' },
            e4: { c: 'bingo' }
          },
          hl: ['a1','b2','c3','e5','f6','g7','h8','a7','b6','c5','e3','f2','g1'],
          danger: ['e4'],
          caption: 'De donkere Loper vangt alle Blueys, maar Bingo op het lichte veld e4 is onbereikbaar!'
        }
      },
      {
        title: '2 Lopers tegen 1 Toren',
        minutes: 5,
        piece: '♝',
        goal: 'bingo',
        how: 'Hij krijgt allebei zijn Lopers (c1 en f1 — samen zien ze wél alle kleuren!), papa speelt met 1 zwarte Toren op e8. Wie vangt de stukken van de ander? Wissel na elk potje van kant!',
        why: 'Hij merkt meteen hoe sterk het is als een witte-veld Loper en donkere-veld Loper als team samenwerken.',
        tip: 'Verstop je Loper niet op een rechte lijn tegenover papa\'s Toren — val hem stiekem schuin aan!',
        board: {
          pieces: {
            c1: { s: '♝', c: 'w' },
            f1: { s: '♝', c: 'w' },
            e8: { s: '♜', c: 'b' }
          },
          hl: ['c1','f1'],
          danger: ['e1','e2','e3','e4','e5','e6','e7'],
          caption: 'Samen dekken jouw 2 Lopers het hele bord tegen papa\'s Toren!'
        }
      }
    ]
  },
  {
    id: 3,
    piece: '♛',
    title: 'Koningin Chilli!',
    subtitle: 'De Dame (Toren + Loper Samen)',
    duration: '15 min (3 spellen)',
    steps: [
      {
        title: 'Het geheim van de Dame',
        minutes: 2,
        piece: '♛',
        goal: 'flag',
        how: 'Zet de witte Dame op d4. Vertel haar superkracht (net zoals Chilli de baas in huis is!): ze kan alles wat de Toren én de Loper kunnen! Laat hem alle 8 richtingen als een ster aanwijzen.',
        why: 'Omdat hij Toren en Loper al beheerst, klikt de beweging van de Dame direct zonder verwarring.',
        tip: 'De Dame is supersterk, maar ze kan níet over andere stukken heen springen!',
        board: {
          pieces: { d4: { s: '♛', c: 'w' } },
          hl: ['a4','b4','c4','e4','f4','g4','h4','d1','d2','d3','d5','d6','d7','d8','a1','b2','c3','e5','f6','g7','h8','a7','b6','c5','e3','f2','g1'],
          danger: [],
          caption: 'Als een ster in 8 richtingen tegelijk: recht én schuin!'
        }
      },
      {
        title: 'Alle Bluey-mannetjes verzamelen',
        minutes: 6,
        piece: '♛',
        goal: 'bluey',
        how: 'Zet de witte Dame op d4, 2 witte pionnen als "tuinhekjes" op d6 en f4, en 6 <strong>Bluey-mannetjes</strong> verspreid over het bord. Laat hem om de hekjes heen sturen om alle mannetjes te vangen!',
        why: 'Door twee eigen pionnen als blokkade neer te zetten, leert hij meteen dat een Dame stopt bij een obstakel en slim moet omrijden.',
        tip: 'Zit een tuinhekje in de weg? Kies dan een schuine omweg om er langs te zoeven!',
        board: {
          pieces: {
            d4: { s: '♛', c: 'w' },
            d6: { s: '♟', c: 'w' },
            f4: { s: '♟', c: 'w' },
            d8: { c: 'bluey' },
            h4: { c: 'bingo' },
            a7: { c: 'bluey' },
            g7: { c: 'bingo' },
            b2: { c: 'bluey' }
          },
          hl: ['a7','g7','b2'],
          danger: ['d6','f4'],
          caption: 'De witte pionnen op d6 en f4 zijn tuinhekjes: daar mag de Dame niet overheen!'
        }
      },
      {
        title: 'Eindbaas-Duel: Dame vs. Toren + Loper',
        minutes: 7,
        piece: '♛',
        goal: 'crown',
        how: 'Hij speelt met 1 witte Dame op d1, papa met 1 zwarte Toren (a8) + 1 zwarte Loper (f8). Wie schakelt de ander uit? Wissel na een potje van kant zodat hij ook leert samenwerken tegen een Dame!',
        why: 'Hij ervaart hoe machtig de Dame is, maar ook hoe snel je haar verliest als je niet oppast voor twee samenwerkende tegenstanders.',
        tip: 'Val eerst één stuk van papa aan dat alleen staat zonder hulp van zijn vriendje!',
        board: {
          pieces: {
            d1: { s: '♛', c: 'w' },
            a8: { s: '♜', c: 'b' },
            f8: { s: '♝', c: 'b' }
          },
          hl: ['d1'],
          danger: ['a8','f8'],
          caption: 'De sterke Dame tegen het slimme duo Toren + Loper!'
        }
      }
    ]
  },
  {
    id: 4,
    piece: '♟',
    title: 'De Pionnen-Optocht',
    subtitle: 'Alle geheimen van de Pion',
    duration: '15 min (3 spellen)',
    steps: [
      {
        title: 'Lopen vs. Schuin Vangen',
        minutes: 3,
        piece: '♟',
        goal: 'flag',
        how: 'Oefen eerst de 3 pion-regels op het bord:<br>1) Op startrij 2 mag een pion <strong>1 of 2 stapjes recht vooruit</strong> (e2).<br>2) Recht vooruit tegen een ander stuk zit hij <strong>vast</strong> (d4 tegen d5).<br>3) Vangen doet hij <strong>1 stapje schuin vooruit</strong> (d4 vangt Bluey op c5 of Bingo op e5)!',
        why: 'De pion is het enige stuk dat anders loopt dan hij slaat. Door dit eerst 3 minuten visueel te oefenen, voorkomt hij verwarring in echte potjes.',
        tip: 'Onthoud: Lopen = recht vooruit. Vangen = schuin naar voren (als een speer)! Nooit achteruit!',
        board: {
          pieces: {
            e2: { s: '♟', c: 'w' },
            d4: { s: '♟', c: 'w' },
            d5: { s: '♟', c: 'b' },
            c5: { c: 'bluey' },
            e5: { c: 'bingo' }
          },
          hl: ['e3','e4','c5','e5'],
          danger: ['d5'],
          caption: 'Pion d4 zit vast tegen d5, maar mag schuin vooruit Bluey (c5) of Bingo (e5) vangen!'
        }
      },
      {
        title: 'Het Grote Pionnenspel',
        minutes: 6,
        piece: '♟',
        goal: 'bluey',
        how: 'Zet enkel de 8 witte pionnen op rij 2 en de 8 zwarte pionnen op rij 7. Je wint zodra (a) één van jouw pionnen de overkant haalt, (b) je alle pionnen van de ander vangt, of (c) de ander geen zet meer kan doen.',
        why: 'Dit is hét beste beginnersspel in jeugdschaak: hij leert pionnen verdedigen, doorbreken en 1 à 2 zetten vooruitkijken.',
        tip: 'Zet een maatje schuin achter je pion — als papa je pion pakt, pak jij hem meteen terug!',
        board: {
          pieces: {
            a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'},
            e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'},
            a7:{s:'♟',c:'b'}, b7:{s:'♟',c:'b'}, c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'},
            e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}, g7:{s:'♟',c:'b'}, h7:{s:'♟',c:'b'}
          },
          hl: ['a8','b8','c8','d8','e8','f8','g8','h8'],
          danger: [],
          caption: '8 witte pionnen tegen 8 zwarte pionnen: wie bereikt als eerste de gele eindlijn?'
        }
      },
      {
        title: 'Revanche + Super-Promotie!',
        minutes: 6,
        piece: '♛',
        goal: 'crown',
        how: 'Wissel van kleur en speel nog een Pionnenspel — maar nu stopt het niet aan de overkant! Wie een pion naar de overkant brengt, <strong>tovert hem om in een Dame</strong> en moet alle overgebleven pionnen opruimen!',
        why: 'Zo ervaart hij direct waarom promotie het grootste geheimwapen van kleine pionnen is.',
        tip: 'Kijk uit voor een "vrije pion" die geen zwarte pionnen meer voor of schuin voor zich heeft!',
        board: {
          pieces: {
            e7: { s: '♟', c: 'w' },
            b6: { s: '♟', c: 'b' },
            g5: { s: '♟', c: 'b' },
            a3: { s: '♟', c: 'w' }
          },
          hl: ['e8'],
          danger: [],
          caption: 'Nog één stapje naar e8 en deze kleine pion verandert in een supersterke Dame!'
        }
      }
    ]
  },
  {
    id: 5,
    piece: '♚',
    title: 'Koning Bandit op de Vlucht',
    subtitle: 'De Koning & Verboden Velden',
    duration: '15 min (3 spellen)',
    steps: [
      {
        title: 'De Magneet-regel',
        minutes: 3,
        piece: '♚',
        goal: 'flag',
        how: 'De Koning mag alle 8 kanten op, maar slechts <strong>1 stapje tegelijk</strong>. Zet beide Koningen op e4 en e6. Laat hem voelen: de 3 velden ertussen zijn verboden, want Koningen zijn als magneten die elkaar nooit mogen raken!',
        why: 'Dit is de allereerste kennismaking met "verboden velden" — de kern van wat straks Schaak wordt.',
        tip: 'Hou altijd minstens één leeg vakje tussen de twee Koningen!',
        board: {
          pieces: {
            e4: { s: '♚', c: 'w' },
            e6: { s: '♚', c: 'b' }
          },
          hl: ['d4','f4','d3','e3','f3'],
          danger: ['d5','e5','f5'],
          caption: 'De rode velden tussen beide Koningen zijn verboden terrein!'
        }
      },
      {
        title: 'Oversteek-Race',
        minutes: 5,
        piece: '♚',
        goal: 'crown',
        how: 'Zet de witte Koning op e1 en de zwarte Koning op e8. Wie bereikt als eerste de overkant van het bord? Gebruik je Koning slim om de ander de pas af te snijden zonder elkaar te raken!',
        why: 'Hij ontdekt spelenderwijs "oppositie": met je Koning kan je de weg blokkeren voor de andere Koning.',
        tip: 'Schuin stappen is stiekem net zo snel naar voren als recht stappen, én je glipt er makkelijker langs!',
        board: {
          pieces: {
            e1: { s: '♚', c: 'w' },
            e8: { s: '♚', c: 'b' }
          },
          hl: ['a8','b8','c8','d8','f8','g8','h8'],
          danger: [],
          caption: 'Wie steekt het hele bord over naar de overkant?'
        }
      },
      {
        title: 'Sluip langs de Toren!',
        minutes: 7,
        piece: '♚',
        goal: 'bluey',
        how: 'Hij speelt met de witte Koning op e1 en moet een <strong>Bluey-mannetje</strong> op e8 redden. Papa heeft 1 zwarte Toren op a5. De Koning mag <em>nooit</em> op een veld stappen waar de Toren hem kan pakken! (Tip: als de Koning naast de Toren komt, mag hij de Toren slaan!)',
        why: 'De directe brug naar Schaak: elke zet eerst scannen welke velden veilig zijn en welke onder vuur liggen.',
        tip: 'Slimme-pup uitdaging: zet een extra stilstaande Loper van papa op het bord als tweede bewaker!',
        board: {
          pieces: {
            e1: { s: '♚', c: 'w' },
            a5: { s: '♜', c: 'b' },
            e8: { c: 'bluey' }
          },
          hl: ['d1','f1','d2','e2','f2'],
          danger: ['b5','c5','d5','e5','f5','g5','h5','a1','a2','a3','a4','a6','a7','a8'],
          caption: 'De hele rij 5 is gevaarlijk door de Toren — hoe komt de Koning veilig bij Bluey?'
        }
      }
    ]
  },
  {
    id: 6,
    piece: '♞',
    title: 'Het Springende Paard',
    subtitle: 'De L-Sprong & Over Hekjes Springen',
    duration: '18 min (3 spellen)',
    steps: [
      {
        title: 'De L-Sprong + Kleurwissel',
        minutes: 4,
        piece: '♞',
        goal: 'flag',
        how: 'Zet het witte Paard op d4 (donker veld). Leer het ritme: <strong>"1 - 2 - bochtje!"</strong> (2 stappen recht, 1 opzij). Leer meteen de geheime kleurcheck: vertrek je van een donker veld, dan land je ALTIJD op een licht veld!',
        why: 'Het Paard is het lastigste stuk voor jonge spelers. De kleurwissel-check laat hem zijn eigen sprongen direct controleren.',
        tip: 'Land je op dezelfde kleur als waar je begon? Oeps — dan klopt je sprong niet!',
        board: {
          pieces: { d4: { s: '♞', c: 'w' } },
          hl: ['c6','e6','f5','f3','e2','c2','b3','b5'],
          danger: [],
          caption: 'Vanaf donker veld d4 landt het Paard op 8 lichte velden in een L-vorm!'
        }
      },
      {
        title: 'Over de tuinhekjes springen!',
        minutes: 6,
        piece: '♞',
        goal: 'bluey',
        how: 'Zet het witte Paard op d4, omringd door 4 witte pionnen als tuinhekjes (d5, c4, e4, d3). Zet 4 <strong>Bluey-mannetjes</strong> op de springvelden (c6, f5, e2, b3). Het Paard is het énige stuk dat over hekjes heen mag springen — vang ze allemaal!',
        why: 'Door hem letterlijk over een gesloten muurtje te laten springen, vergeet hij nooit meer de unieke superkracht van het Paard.',
        tip: 'Slimme-pup raadsel: zet het Paard op a1 en Bingo vlak ernaast op a2. Hoeveel sprongen kost het om op a2 te landen? (Antwoord: 3!)',
        board: {
          pieces: {
            d4: { s: '♞', c: 'w' },
            d5: { s: '♟', c: 'w' },
            c4: { s: '♟', c: 'w' },
            e4: { s: '♟', c: 'w' },
            d3: { s: '♟', c: 'w' },
            c6: { c: 'bluey' },
            f5: { c: 'bingo' },
            e2: { c: 'bluey' },
            b3: { c: 'bingo' }
          },
          hl: ['c6','f5','e2','b3'],
          danger: [],
          caption: 'Hup over de pionnen heen om Bluey & Bingo te vangen!'
        }
      },
      {
        title: 'Paard tegen de Pionnen',
        minutes: 8,
        piece: '♞',
        goal: 'bingo',
        how: 'Papa heeft 4 zwarte pionnen op a7, b7, c7, d7 die naar de overkant willen lopen. Hij heeft 1 wit Paard op b1 om ze allemaal tegen te houden voor één pion rij 1 haalt! Speel om de beurt.',
        why: 'Hij leert nu vooruitplannen met het Paard: waar moet ik nú heen springen om over 2 zetten die snelle pion te vangen?',
        tip: 'Een Paard in het midden van het bord ziet 8 velden, maar aan de rand maar 2 of 4 — blijf dus lekker centraal!',
        board: {
          pieces: {
            b1: { s: '♞', c: 'w' },
            a7: { s: '♟', c: 'b' },
            b7: { s: '♟', c: 'b' },
            c7: { s: '♟', c: 'b' },
            d7: { s: '♟', c: 'b' }
          },
          hl: ['a3','c3','d2'],
          danger: ['a1','c1','d1'],
          caption: 'Kan het Paard alle 4 de zwarte pionnen stoppen voor ze rij 1 bereiken?'
        }
      }
    ]
  },
  {
    id: 7,
    piece: '💎',
    title: 'Week 1 Finale: Punten-Schatjacht',
    subtitle: 'Alle Stukken Mixen & Stukwaarde',
    duration: '18 min (3 spellen)',
    steps: [
      {
        title: 'Hoeveel is elk stuk waard?',
        minutes: 3,
        piece: '♛',
        goal: 'crown',
        how: 'Zet de 5 stukken netjes op een rij in het midden van het bord en leer hun punten:<br>♟ Pion = <strong>1</strong> • ♞ Paard = <strong>3</strong> • ♝ Loper = <strong>3</strong> • ♜ Toren = <strong>5</strong> • ♛ Dame = <strong>9</strong>. Doe een korte quiz: "Wat is meer waard: een Toren of 2 Paarden?"',
        why: 'Als hij de waarde van stukken kent, snapt hij meteen waarom een Toren ruilen voor een Pion een slechte deal is.',
        tip: 'Paard (3) + Loper (3) = 6 punten — samen dus sterker dan één Toren (5)!',
        board: {
          pieces: {
            b4: { s: '♟', c: 'w' },
            c4: { s: '♞', c: 'w' },
            d4: { s: '♝', c: 'w' },
            e4: { s: '♜', c: 'w' },
            f4: { s: '♛', c: 'w' }
          },
          hl: ['b4','c4','d4','e4','f4'],
          danger: [],
          caption: 'Van links naar rechts steeds sterker: 1 • 3 • 3 • 5 • 9 punten!'
        }
      },
      {
        title: 'Mini-Leger Puntenjacht',
        minutes: 8,
        piece: '♜',
        goal: 'bluey',
        how: 'Zet het mini-leger klaar <em>zonder Koningen</em>: per speler 4 pionnen (c–f), 1 Toren, 1 Paard en 1 Loper. Speel om de beurt en vang zoveel mogelijk punten! Als de timer afloopt, tellen jullie samen de geslagen buit op.',
        why: 'Einde van Week 1! Hij gebruikt nu alle bewegingen door elkaar in een echt gevecht, nog zonder de drukte van schaakmat.',
        tip: 'Laat hém op het einde zelf de punten optellen — top-rekenoefening!',
        board: {
          pieces: {
            a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'},
            c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'}, e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'},
            h8:{s:'♜',c:'b'}, g8:{s:'♞',c:'b'}, f8:{s:'♝',c:'b'},
            c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'}, e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}
          },
          hl: [],
          danger: [],
          caption: 'Mini-leger zonder Koningen: wie scoort de meeste punten?'
        }
      },
      {
        title: 'Revanche met de Dame (9 punten!)',
        minutes: 7,
        piece: '♛',
        goal: 'crown',
        how: 'Zet hetzelfde mini-leger opnieuw op, maar voeg nu allebei jullie <strong>Dame (9 punten)</strong> toe op d1 en d8! Pas goed op je Dame — verlies je haar, dan is papa meteen 9 punten rijker!',
        why: 'Hij leert direct dat het sterkste stuk ook het kostbaarste doelwit is om goed te beschermen.',
        tip: 'Val eerst kleine onbewaakte stukken aan en houd je Dame uit valstrikken!',
        board: {
          pieces: {
            a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'}, d1:{s:'♛',c:'w'},
            c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'}, e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'},
            h8:{s:'♜',c:'b'}, g8:{s:'♞',c:'b'}, f8:{s:'♝',c:'b'}, d8:{s:'♛',c:'b'},
            c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'}, e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}
          },
          hl: ['d1','d8'],
          danger: [],
          caption: 'Nu met de Dame (9 punten!) op d1 en d8 erbij!'
        }
      }
    ]
  },
  {
    id: 8,
    piece: '🛡️',
    title: 'Valstrik of Gratis Buit?',
    subtitle: 'Aanvallen & Verdedigen',
    duration: '17 min (3 spellen)',
    steps: [
      {
        title: 'De Bodyguard-Test',
        minutes: 5,
        piece: '♛',
        goal: 'flag',
        how: 'Zet klaar: witte Dame op d2, zwarte Toren alleen op d6, zwart Paard op f4 met een zwarte pion op g5 erachter. Vraag: <em>Welk stuk mag je veilig pakken?</em> (d6 is gratis! Pak je f4, dan slaat pion g5 jouw Dame van 9 punten terug!)',
        why: 'Dit is de allergrootste sprong in schaakinzicht: stoppen met impulsief slaan en eerst scannen of er een verdediger achter staat.',
        tip: 'Kijk niet alleen wat jíj kan pakken, maar vraag altijd: "Wie staat er op de wacht?"',
        board: {
          pieces: {
            d2: { s: '♛', c: 'w' },
            d6: { s: '♜', c: 'b' },
            f4: { s: '♞', c: 'b' },
            g5: { s: '♟', c: 'b' }
          },
          hl: ['d6'],
          danger: ['f4'],
          caption: 'Toren d6 is GRATIS! Paard f4 heeft een bodyguard op g5 — dat is een valstrik!'
        }
      },
      {
        title: 'Speurder-Puzzels',
        minutes: 4,
        piece: '♜',
        goal: 'bluey',
        how: 'Zet dit raadsel klaar: witte Toren op a1 kan zowel zwarte Loper op a6 als zwarte Toren op e1 pakken — maar let op de zwarte Loper op h4! Welke is veilig? Verplaats daarna zelf nog 2 keer de stukken voor nieuwe speurder-puzzels.',
        why: 'Verdedigers staan soms helemaal aan de andere kant van het bord (zoals een Loper op h4!). Zo traint hij zijn lange-afstandsblik.',
        tip: 'Scan altijd helemaal tot het einde van elke rij én elke schuine lijn!',
        board: {
          pieces: {
            a1: { s: '♜', c: 'w' },
            a6: { s: '♝', c: 'b' },
            e1: { s: '♜', c: 'b' },
            h4: { s: '♝', c: 'b' }
          },
          hl: ['a6'],
          danger: ['e1','f2','g3','h4'],
          caption: 'Loper a6 is gratis, maar Toren e1 wordt stiekem gedekt vanaf h4!'
        }
      },
      {
        title: 'Veilig Schakel-Potje',
        minutes: 8,
        piece: '♞',
        goal: 'bingo',
        how: 'Speel opnieuw het mini-leger spelletje (4 pionnen, Toren, Paard, Loper — zonder Koningen). Regel vandaag: voor élke zet stelt hij zichzelf hardop één vraag: <em>"Als ik hier ga staan, kan papa mij veilig pakken?"</em>',
        why: 'Door die check hardop te oefenen in een echt spelletje, wordt veilig spelen langzaam een automatische gewoonte.',
        tip: 'Extra bonus-compliment telkens hij een bedreigd stuk redt door er een eigen bodyguard achter te zetten!',
        board: {
          pieces: {
            a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'},
            c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'}, e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'},
            h8:{s:'♜',c:'b'}, g8:{s:'♞',c:'b'}, f8:{s:'♝',c:'b'},
            c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'}, e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}
          },
          hl: ['d2','e2'],
          danger: [],
          caption: 'Speel slim: bescherm je eigen stukken en zoek de onbewaakte stukken van papa!'
        }
      }
    ]
  },
  {
    id: 9,
    piece: '🚨',
    title: 'SCHAAK! Alarm in Huis!',
    subtitle: 'De 3 Reddingsmanieren (W-S-T)',
    duration: '18 min (3 spellen)',
    steps: [
      {
        title: 'De 3 Reddingen: W - S - T',
        minutes: 6,
        piece: '♚',
        goal: 'flag',
        how: 'Zet klaar: witte Koning (e1) staat SCHAAK door zwarte Toren (e8)! Vind samen alle 3 reddingen:<br>• <strong>W</strong>eglopen: Koning stapt opzij (d1, f1, d2, f2).<br>• <strong>S</strong>laan: witte Loper (b5) slaat de Toren op e8!<br>• <strong>T</strong>ussenplaatsen: wit Paard (c3) springt naar e4 als schild! Bespreek: welke is hier de slimste?',
        why: 'Beginners rennen bij schaak reflexmatig weg met de Koning, terwijl slaan (hier een gratis Toren!) of blokkeren vaak veel beter is.',
        tip: 'Onthoud W-S-T: Weglopen, Slaan of Tussenplaatsen. Als je Koning schaak staat, MOET je dat eerst oplossen!',
        board: {
          pieces: {
            e1: { s: '♚', c: 'w' },
            e8: { s: '♜', c: 'b' },
            b5: { s: '♝', c: 'w' },
            c3: { s: '♞', c: 'w' }
          },
          hl: ['d1','f1','d2','f2','e4'],
          danger: ['e2','e3','e5','e6','e7','e8'],
          caption: 'Alarm! Koning e1 staat schaak. Weglopen, schild op e4, of Toren slaan met Loper b5?'
        }
      },
      {
        title: 'Het Paarden-Alarm Raadsel',
        minutes: 3,
        piece: '♞',
        goal: 'bluey',
        how: 'Zet de witte Koning op e1 en een zwart Paard op f3 (SCHAAK!). Zet ook een witte pion op g2. Vraag hem: <em>Kan je hier iets tussenplaatsen?</em> Nee — een Paard springt over een schild heen! Je mag dus alleen Weglopen of het Paard Slaan (met pion g2)!',
        why: 'Een klassieke instinker in jeugdschaak — zo snapt hij meteen waarom Paarden-schaak extra sneaky is.',
        tip: 'Tegen een Paard werken alleen Weglopen of Slaan — nooit Tussenplaatsen!',
        board: {
          pieces: {
            e1: { s: '♚', c: 'w' },
            f3: { s: '♞', c: 'b' },
            g2: { s: '♟', c: 'w' }
          },
          hl: ['d1','f1','d2','e2'],
          danger: ['f3'],
          caption: 'Paard op f3 geeft schaak! Tussenplaatsen kan niet, maar pion g2 kan hem wél slaan!'
        }
      },
      {
        title: 'Eerste-Schaak-Wint!',
        minutes: 9,
        piece: '♜',
        goal: 'crown',
        how: 'Zet klaar per speler: Koning, 1 Toren, 1 Loper, 1 Paard en 4 pionnen (c–f). Speel om de beurt. Wie de Koning van de ander als eerste <strong>veilig</strong> schaak zet (zonder dat de aanvaller meteen gratis geslagen wordt), wint het punt! Speel meerdere rondes.',
        why: 'Hij oefent nu actief om zelf schaak te geven én om op tijd schaak van de tegenstander te zien aankomen.',
        tip: 'Kijk voor je "SCHAAK!" roept nog 1 seconde of de Koning of een ander stuk jou niet direct terugslaat!',
        board: {
          pieces: {
            a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'}, e1:{s:'♚',c:'w'},
            c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'}, e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'},
            h8:{s:'♜',c:'b'}, g8:{s:'♞',c:'b'}, f8:{s:'♝',c:'b'}, e8:{s:'♚',c:'b'},
            c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'}, e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}
          },
          hl: ['e1','e8'],
          danger: [],
          caption: 'Wie zet als eerste de andere Koning veilig schaak?'
        }
      }
    ]
  },
  {
    id: 10,
    piece: '🚜',
    title: 'SCHAAKMAT! De Grasmaaier',
    subtitle: 'Echt Winnen met 2 Torens',
    duration: '17 min (3 spellen)',
    steps: [
      {
        title: 'Wat is Schaakmat?',
        minutes: 2,
        piece: '♜',
        goal: 'crown',
        how: 'Zet de eindstand van het bord klaar: zwarte Koning op e8, witte Toren a7 (muur op rij 7) en witte Toren b8 (schaak op rij 8). Check samen W-S-T: kan zwart Weglopen? Nee! Slaan? Nee! Tussenplaatsen? Nee! Dat is <strong>SCHAAKMAT</strong> — gewonnen voor echt!',
        why: 'Door eerst het eindbeeld van schaakmat te zien, weet hij straks exact waar hij naartoe werkt.',
        tip: 'Toren 1 houdt de deur op rij 7 dicht, Toren 2 maakt het af op rij 8!',
        board: {
          pieces: {
            e8: { s: '♚', c: 'b' },
            a7: { s: '♜', c: 'w' },
            b8: { s: '♜', c: 'w' },
            e2: { s: '♚', c: 'w' }
          },
          hl: ['a7','b7','c7','d7','e7','f7','g7','h7'],
          danger: ['a8','c8','d8','e8','f8','g8','h8'],
          caption: 'SCHAAKMAT! Rij 7 is dicht en op rij 8 staat zwart schaak!'
        }
      },
      {
        title: 'De Grasmaaier-truc voordoen',
        minutes: 5,
        piece: '♜',
        goal: 'flag',
        how: 'Zet zwarte Koning in het midden (e5), witte Koning veilig op e1 en twee witte Torens op a2 en b1. Doe samen de trapjes-beweging voor: de ene Toren snijdt een rij af, de andere springt eroverheen voor schaak, rij voor rij omhoog!',
        why: 'De 2-Torens-mat (Grasmaaier) is het makkelijkste én leukste mat-patroon om het gevoel van winnen te leren.',
        tip: 'Zorg dat je twee Torens niet op dezelfde kolom staan, anders blokkeren ze elkaar!',
        board: {
          pieces: {
            e5: { s: '♚', c: 'b' },
            a2: { s: '♜', c: 'w' },
            b1: { s: '♜', c: 'w' },
            e1: { s: '♚', c: 'w' }
          },
          hl: ['a4','b5'],
          danger: [],
          caption: 'Start op a2 en b1: om de beurt een rijtje hoger tot de zwarte Koning tegen de rand zit!'
        }
      },
      {
        title: 'Nu mag hij papa mat zetten!',
        minutes: 10,
        piece: '♜',
        goal: 'crown',
        how: 'Hij bestuurt de 2 witte Torens + Koning, jij probeert met je eenzame zwarte Koning te ontsnappen (en soms naar zijn Toren toe te lopen!). Als hij het haalt, begin opnieuw en probeer het in nog minder zetten!',
        why: 'Als papa richting een Toren loopt, leert hij het slimme trucje: rijd die Toren helemaal naar de overkant van dezelfde rij (bv. van a6 naar h6)!',
        tip: 'Komt papa\'s Koning te dicht bij jouw Toren? Rijd hem snel helemaal naar de andere zijkant!',
        board: {
          pieces: {
            d6: { s: '♚', c: 'b' },
            a5: { s: '♜', c: 'w' },
            b6: { s: '♜', c: 'w' },
            e1: { s: '♚', c: 'w' }
          },
          hl: ['a5','b5','c5','d5','e5','f5','g5','h5'],
          danger: ['a6','c6','e6','f6','g6','h6'],
          caption: 'Halverwege de trap: Toren b6 duwt de zwarte Koning verder naar rij 7!'
        }
      }
    ]
  },
  {
    id: 11,
    piece: '💋',
    title: 'Koning-Kus & Pat-Gevaar',
    subtitle: 'Mat met Dame + Koning & Gelijkspel',
    duration: '18 min (3 spellen)',
    steps: [
      {
        title: 'De Koning-Kus Mat',
        minutes: 5,
        piece: '♛',
        goal: 'crown',
        how: 'Zet zwarte Koning op e8, witte Koning op e6 en witte Dame op d5. Vraag: <em>Waar geeft de Dame een kusje vlak voor de neus van de zwarte Koning voor SCHAAKMAT?</em> (Op <strong>e7</strong>! Zwart mag haar niet slaan omdat de witte Koning haar bodyguard is!)',
        why: 'De Koning-Kus is de meest voorkomende schaakmat in kinderpartijen — met dit plaatje in zijn hoofd herkent hij hem altijd.',
        tip: 'De Dame kan niet in haar eentje mat zetten — ze heeft altijd een bodyguard nodig!',
        board: {
          pieces: {
            e8: { s: '♚', c: 'b' },
            e7: { s: '♛', c: 'w' },
            e6: { s: '♚', c: 'w' }
          },
          hl: ['e6','e7'],
          danger: ['d8','f8','d7','f7'],
          caption: 'Koning-Kus Mat! Witte Koning e6 beschermt Dame e7 — zwart kan geen kant op!'
        }
      },
      {
        title: 'Pas op voor PAT!',
        minutes: 4,
        piece: '♚',
        goal: 'flag',
        how: 'Zet het bord op de valstrik: zwarte Koning in hoek h8, witte Dame op g6 (géén schaak!), witte Koning op e5. Laat hem checken: zwart staat <em>niet</em> schaak, maar elk buurveld (g8, g7, h7) is verboden! Dat heet <strong>PAT = Gelijkspel</strong>!',
        why: 'Kinderen verliezen vaak een compleet gewonnen partij door per ongeluk pat te zetten. Door dit nu te zien, herkent hij het gevaar.',
        tip: 'Zit de tegenstander aan de rand? Geef altijd schaak óf laat hem minstens 2 velden ruimte om heen en weer te lopen!',
        board: {
          pieces: {
            h8: { s: '♚', c: 'b' },
            g6: { s: '♛', c: 'w' },
            e5: { s: '♚', c: 'w' }
          },
          hl: ['g6'],
          danger: ['g8','g7','h7'],
          caption: 'Oeps, PAT! Zwart staat niet schaak maar kan nergens heen — dat is gelijkspel!'
        }
      },
      {
        title: 'Oefenpotje Koning-Kus',
        minutes: 9,
        piece: '♛',
        goal: 'bluey',
        how: 'Start met zwarte Koning op e8, witte Koning op e5 en witte Dame op a4. Kan hij eerst rustig zijn Koning dichterbij brengen en dan de Koning-Kus mat geven zónder pat te zetten?',
        why: 'Hij oefent samenwerken tussen Koning en Dame en ervaart hoe je geduldig een schaakmat voorbereidt.',
        tip: 'Slimme-pup bonus: begin met zwarte Koning in het midden (e5) en duw hem eerst naar de rand!',
        board: {
          pieces: {
            e8: { s: '♚', c: 'b' },
            e5: { s: '♚', c: 'w' },
            a4: { s: '♛', c: 'w' }
          },
          hl: ['e6','e7'],
          danger: [],
          caption: 'Breng je witte Koning naar voren en geef daarna de Koning-Kus op rij 7 of 8!'
        }
      }
    ]
  },
  {
    id: 12,
    piece: '🏰',
    title: 'Kasteel Bouwen & Centrum-Baas',
    subtitle: 'Rokeren & De 3 Gouden Startregels',
    duration: '18 min (3 spellen)',
    steps: [
      {
        title: 'De geheime superzet: Rokeren!',
        minutes: 4,
        piece: '♚',
        goal: 'flag',
        how: 'Zet de witte Koning op e1 en de witte Toren op h1 (met lege velden f1 en g1 ertussen). Oefen de enige dubbele zet in Schakel: de Koning stapt <strong>2 vakjes opzij naar g1</strong>, en de Toren springt over hem heen naar <strong>f1</strong>! (Mag enkel als beiden nog niet bewogen hebben.)',
        why: 'Rokeren zet de Koning meteen veilig in een kasteel achter zijn pionnen én brengt de Toren in het spel.',
        tip: 'Pak bij rokeren altijd eerst de Koning vast (2 stappen), en daarna pas de Toren!',
        board: {
          pieces: {
            e1: { s: '♚', c: 'w' },
            h1: { s: '♜', c: 'w' },
            f2: { s: '♟', c: 'w' },
            g2: { s: '♟', c: 'w' },
            h2: { s: '♟', c: 'w' }
          },
          hl: ['f1','g1'],
          danger: [],
          caption: 'Koning e1 stapt naar g1 en Toren h1 springt eroverheen naar f1: veilig in het kasteel!'
        }
      },
      {
        title: 'De 3 Gouden Startregels',
        minutes: 4,
        piece: '♞',
        goal: 'bluey',
        how: 'Bekijk samen deze droomopstelling op het bord en leer de 3 regels voor het begin van elke partij:<br>1️⃣ Pak het <strong>Centrum</strong> (de 4 middelste velden) met pionnen.<br>2️⃣ Maak <strong>Paarden &amp; Lopers</strong> wakker.<br>3️⃣ <strong>Rokeer</strong> je Koning veilig weg.',
        why: 'Zonder startplan schuiven beginners vaak de randpionnen naar voren. Met deze 3 regels speelt hij meteen als een echte schaker.',
        tip: 'Laat je Dame in het begin nog rustig thuis — anders jagen kleine stukken haar weg!',
        board: {
          pieces: {
            g1:{s:'♚',c:'w'}, f1:{s:'♜',c:'w'}, a1:{s:'♜',c:'w'}, d1:{s:'♛',c:'w'},
            c1:{s:'♝',c:'w'}, b1:{s:'♞',c:'w'}, f3:{s:'♞',c:'w'}, c4:{s:'♝',c:'w'},
            a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d4:{s:'♟',c:'w'},
            e4:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'}
          },
          hl: ['d4','e4','d5','e5','f1','g1'],
          danger: [],
          caption: 'Droomstart: pionnen in het centrum, Paard & Loper wakker en Koning gerokeerd!'
        }
      },
      {
        title: 'Bouw-Wedstrijd: Eerste 6 Zetten',
        minutes: 10,
        piece: '♝',
        goal: 'crown',
        how: 'Zet het hele bord met alle 32 stukken op! Speel samen een paar keer enkel de eerste <strong>6 à 7 zetten</strong>. Stop even en geef elkaar een score op 10: wie heeft het beste centrum, de meeste wakkere stukken en een veilig kasteel?',
        why: 'Door de opening kort en speels los te oefenen, voelt het volle bord morgen niet meer overweldigend aan.',
        tip: 'Beweeg in het begin steeds een nieuw stuk in plaats van 3 keer hetzelfde stuk!',
        board: {
          pieces: {
            a8:{s:'♜',c:'b'}, b8:{s:'♞',c:'b'}, c8:{s:'♝',c:'b'}, d8:{s:'♛',c:'b'},
            e8:{s:'♚',c:'b'}, f8:{s:'♝',c:'b'}, g8:{s:'♞',c:'b'}, h8:{s:'♜',c:'b'},
            a7:{s:'♟',c:'b'}, b7:{s:'♟',c:'b'}, c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'},
            e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}, g7:{s:'♟',c:'b'}, h7:{s:'♟',c:'b'},
            a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'},
            e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'},
            a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'}, d1:{s:'♛',c:'w'},
            e1:{s:'♚',c:'w'}, f1:{s:'♝',c:'w'}, g1:{s:'♞',c:'w'}, h1:{s:'♜',c:'w'}
          },
          hl: ['d4','e4','d5','e5'],
          danger: [],
          caption: 'Strijd om de 4 gele centrumvelden, maak je team wakker en bouw je kasteel!'
        }
      }
    ]
  },
  {
    id: 13,
    piece: '⚡',
    title: 'Twee in Eén Klap: De Vork!',
    subtitle: 'Eerste Echte Schakel-Tactiek',
    duration: '19 min (3 spellen)',
    steps: [
      {
        title: 'De Koninklijke Paarden-Vork',
        minutes: 5,
        piece: '♞',
        goal: 'crown',
        how: 'Zet klaar: wit Paard op b5, zwarte Koning op e8, zwarte Toren op a8 (en witte Koning op e1). Vraag: <em>Waar kan het Paard heen springen om ZOWEL de Koning schaak te zetten ALS de Toren aan te vallen?</em> (Op <strong>c7</strong>! Zwart moet zijn Koning redden, dus Toren a8 is gratis buit!)',
        why: 'Voor een slimme bijna 6-jarige is de Vork pure magie: hij ontdekt hoe je met één slimme zet twee dingen tegelijk bedreigt.',
        tip: 'Het Paard is de ultieme ninja voor dubbele aanvallen — bijna niemand ziet hem aankomen!',
        board: {
          pieces: {
            b5: { s: '♞', c: 'w' },
            e8: { s: '♚', c: 'b' },
            a8: { s: '♜', c: 'b' },
            e1: { s: '♚', c: 'w' }
          },
          hl: ['c7'],
          danger: ['e8','a8'],
          caption: 'Spring naar c7: schaak tegen de Koning én aanval op de Toren tegelijk!'
        }
      },
      {
        title: 'De Pion-Vork!',
        minutes: 4,
        piece: '♟',
        goal: 'bluey',
        how: 'Ook een kleine pion van 1 punt kan een super-vork maken! Zet wit pion op d4, zwart Paard op c6 en zwarte Loper op e6. Laat hem met de pion 1 stapje naar <strong>d5</strong> lopen: nu bedreigt deze kleine pion TWEE sterke stukken tegelijk!',
        why: 'Hij ziet dat niet alleen grote stukken, maar ook kleine pionnen hele sterke tactische wapens zijn.',
        tip: 'Slimme-pup bonus: laat hém nu zelf een vork-puzzel bedenken voor papa!',
        board: {
          pieces: {
            d4: { s: '♟', c: 'w' },
            c6: { s: '♞', c: 'b' },
            e6: { s: '♝', c: 'b' }
          },
          hl: ['d5'],
          danger: ['c6','e6'],
          caption: 'Pion naar d5 = een echte Pion-Vork tegen Paard c6 én Loper e6!'
        }
      },
      {
        title: 'Halve-Armee Schakel-Duel',
        minutes: 10,
        piece: '♛',
        goal: 'bingo',
        how: 'Generale repetitie voor morgen! Zet per kant klaar: Koning, Dame, 1 Toren, 1 Loper, 1 Paard en 6 pionnen (b–g). Speel een echte partij richting schaakmat. Elke geslaagde vork levert een dubbele High Five op!',
        why: 'Een bijna-volledige partij met net iets minder drukte op het bord zodat hij al zijn geleerde skills vol vertrouwen combineert.',
        tip: 'Check elke beurt even: staat er ergens een gratis stuk of een sneaky vork?',
        board: {
          pieces: {
            b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'}, d1:{s:'♛',c:'w'}, e1:{s:'♚',c:'w'}, h1:{s:'♜',c:'w'},
            b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'}, e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'},
            b8:{s:'♞',c:'b'}, c8:{s:'♝',c:'b'}, d8:{s:'♛',c:'b'}, e8:{s:'♚',c:'b'}, h8:{s:'♜',c:'b'},
            b7:{s:'♟',c:'b'}, c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'}, e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}, g7:{s:'♟',c:'b'}
          },
          hl: ['d4','e4','d5','e5'],
          danger: [],
          caption: 'Generale repetitie! Alles erin: rokeren, bodyguards, vorken, schaak en mat!'
        }
      }
    ]
  },
  {
    id: 14,
    piece: '👑',
    title: 'DE GROTE SCHAKEL-FINALE!',
    subtitle: 'Je Eerste Volledige Partij (32 Stukken)',
    duration: '24 min (2 spellen)',
    steps: [
      {
        title: 'Zelf alle 32 Stukken Opzetten',
        minutes: 4,
        piece: '♛',
        goal: 'flag',
        how: 'Vandaag zet <strong>híj</strong> helemaal zelf het bord op! Check samen het rijtje:<br>1) <strong>Wit veld rechtsonder (h1)</strong><br>2) Torens in de hoeken, dan Paarden, dan Lopers<br>3) <strong>Dame op haar eigen kleur</strong> (witte Dame op licht d1, zwarte Dame op donker d8)!',
        why: 'Zelfstandig het bord kunnen opzetten geeft enorme trots: nu kan hij met iedereen (opa, vriendjes, school) direct een potje beginnen!',
        tip: 'Ezelsbruggetje: "De Dame houdt van schoenen in haar eigen kleur!" (Wit op wit, zwart op zwart).',
        board: {
          pieces: {
            a8:{s:'♜',c:'b'}, b8:{s:'♞',c:'b'}, c8:{s:'♝',c:'b'}, d8:{s:'♛',c:'b'},
            e8:{s:'♚',c:'b'}, f8:{s:'♝',c:'b'}, g8:{s:'♞',c:'b'}, h8:{s:'♜',c:'b'},
            a7:{s:'♟',c:'b'}, b7:{s:'♟',c:'b'}, c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'},
            e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}, g7:{s:'♟',c:'b'}, h7:{s:'♟',c:'b'},
            a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'},
            e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'},
            a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'}, d1:{s:'♛',c:'w'},
            e1:{s:'♚',c:'w'}, f1:{s:'♝',c:'w'}, g1:{s:'♞',c:'w'}, h1:{s:'♜',c:'w'}
          },
          hl: ['d1','d8','h1'],
          danger: [],
          caption: 'Check de gele velden: wit veld rechtsonder (h1) en elke Dame op haar eigen kleur (d1 & d8)!'
        }
      },
      {
        title: 'De Grote Schakel-Partij!',
        minutes: 20,
        piece: '♚',
        goal: 'crown',
        how: 'Tijd voor de grote finale: een échte volledige schaakpartij van 20 minuten! Geef hem <strong>3 Bluey-Tijdmachine Fiches</strong> (daarmee mag hij een blunder terugdraaien als hij hem opmerkt) of speel als papa zonder je eigen Dame om het lekker spannend te houden.',
        why: 'Alles uit de afgelopen 2 weken komt nu samen: opening, rokeren, stukwaarde, veilig slaan, vorken, schaak en schaakmat. Hij kan nu écht Schakel spelen!',
        tip: 'Rustig denken is altijd slimmer dan supersnel schuiven. Veel plezier, Opper-Schakelbaas!',
        board: {
          pieces: {
            a8:{s:'♜',c:'b'}, b8:{s:'♞',c:'b'}, c8:{s:'♝',c:'b'}, d8:{s:'♛',c:'b'},
            e8:{s:'♚',c:'b'}, f8:{s:'♝',c:'b'}, g8:{s:'♞',c:'b'}, h8:{s:'♜',c:'b'},
            a7:{s:'♟',c:'b'}, b7:{s:'♟',c:'b'}, c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'},
            e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}, g7:{s:'♟',c:'b'}, h7:{s:'♟',c:'b'},
            a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'},
            e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'},
            a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'}, d1:{s:'♛',c:'w'},
            e1:{s:'♚',c:'w'}, f1:{s:'♝',c:'w'}, g1:{s:'♞',c:'w'}, h1:{s:'♜',c:'w'}
          },
          hl: [],
          danger: [],
          caption: 'Alle 32 stukken staan klaar voor jullie eerste echte Schakel-partij!'
        }
      }
    ]
  }
];

const RANKS = [
  { min: 0,  title: 'KLEINE PUP',        stars: 0 },
  { min: 2,  title: 'TUIN-SPEURDER',     stars: 1 },
  { min: 5,  title: 'SCHAKEL-MAATJE',    stars: 2 },
  { min: 8,  title: 'SLIMME HEELER',     stars: 3 },
  { min: 11, title: 'SCHAAKMAT-HELD',    stars: 4 },
  { min: 14, title: 'OPPER-SCHAKELBAAS', stars: 5 }
];

// STATE
let state = loadState();
let activeMissionIdx = null;
let activeStepIdx = 0;

// FULL-SCREEN TIMER RUNTIME
let timerTotalMs = 0;
let timerRemainingMs = 0;
let timerRunning = false;
let timerFinished = false;
let timerLastTick = 0;
let timerLoopId = null;
let wakeLock = null;

let deferredPrompt = null;
let currentMathAnswer = 42;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        stepProgress: parsed.stepProgress && typeof parsed.stepProgress === 'object' ? parsed.stepProgress : {},
        dateLock: typeof parsed.dateLock === 'boolean' ? parsed.dateLock : true,
        fastTestMode: !!parsed.fastTestMode,
        startDate: parsed.startDate || DEFAULT_START_DATE,
        iosHintDismissed: !!parsed.iosHintDismissed
      };
    }
  } catch (e) {
    console.warn('LocalStorage leesfout:', e);
  }
  return {
    completed: [],
    stepProgress: {},
    dateLock: true,
    fastTestMode: false,
    startDate: DEFAULT_START_DATE,
    iosHintDismissed: false
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getCompletedSteps(missionId) {
  return Array.isArray(state.stepProgress[missionId]) ? state.stepProgress[missionId] : [];
}

function markStepCompleted(mission, stepIdx) {
  const doneSteps = getCompletedSteps(mission.id);
  if (!doneSteps.includes(stepIdx)) {
    doneSteps.push(stepIdx);
    state.stepProgress[mission.id] = doneSteps;
  }

  // Controleer of ALLE spelletjes van deze dag nu afgelopen zijn
  const allStepsDone = mission.steps.every((_, i) => doneSteps.includes(i));
  let dayJustCompleted = false;
  if (allStepsDone && !state.completed.includes(mission.id)) {
    state.completed.push(mission.id);
    dayJustCompleted = true;
  }
  saveState();
  return { allStepsDone, dayJustCompleted };
}

// DATE HELPERS
function parseYMD(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getMissionDate(index) {
  const start = parseYMD(state.startDate);
  return new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
}

function formatShortDate(date) {
  return date.toLocaleDateString('nl-BE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
}

function getTodayYMD() {
  return toYMD(new Date());
}

// UNLOCK LOGIC
function getMissionStatus(mission, index) {
  if (state.completed.includes(mission.id)) {
    return { status: 'completed', reason: '' };
  }
  if (index > 0 && !state.completed.includes(mission.id - 1)) {
    return { status: 'locked', reason: `Speel eerst Dag ${mission.id - 1}` };
  }
  const mDate = getMissionDate(index);
  if (state.dateLock && getTodayYMD() < toYMD(mDate)) {
    return { status: 'locked', reason: `Opent op ${formatShortDate(mDate)}` };
  }
  return { status: 'active', reason: '' };
}

// RENDER HOME
function renderAll() {
  renderHUD();
  renderGrid();
}

function renderHUD() {
  const count = state.completed.length;
  const pct = Math.round((count / MISSIONS.length) * 100);

  document.getElementById('progressFill').style.width = `${pct}%`;
  document.getElementById('progressText').textContent = `${count} / ${MISSIONS.length} Afleveringen voltooid`;
  document.getElementById('todayBadge').textContent = `Vandaag: ${formatShortDate(new Date())}`;

  let currentRank = RANKS[0];
  for (const r of RANKS) {
    if (count >= r.min) currentRank = r;
  }
  document.getElementById('rankTitle').textContent = currentRank.title;

  document.querySelectorAll('#starsBox span').forEach((s, i) => {
    s.classList.toggle('lit', i < currentRank.stars);
  });

  const lockLabel = state.dateLock ? '🔒 Dag-slot AAN' : '🔓 Vrij tempo';
  const testLabel = state.fastTestMode ? ' • ⚡ 5s Test' : '';
  document.getElementById('lockModePill').textContent = lockLabel + testLabel;
}

function renderGrid() {
  const grid = document.getElementById('missionsGrid');
  grid.innerHTML = '';

  MISSIONS.forEach((m, idx) => {
    const info = getMissionStatus(m, idx);
    const mDate = getMissionDate(idx);
    const doneStepsCount = getCompletedSteps(m.id).length;

    const card = document.createElement('article');
    card.className = `mission-card ${info.status}`;

    let statusHTML = '';
    if (info.status === 'completed') {
      statusHTML = `<span class="status-tag done">✅ VOLTOOID</span>`;
    } else if (info.status === 'active') {
      statusHTML = doneStepsCount > 0
        ? `<span class="status-tag play">▶ VERDER (${doneStepsCount}/${m.steps.length})</span>`
        : `<span class="status-tag play">▶ SPEEL VANDAAG</span>`;
    } else {
      statusHTML = `<span class="status-tag lock">🔒 ${info.reason}</span>`;
    }

    card.innerHTML = `
      <div class="card-top">
        <span class="day-pill">DAG ${String(m.id).padStart(2, '0')}</span>
        <span class="card-date">${formatShortDate(mDate)}</span>
      </div>
      <div class="card-mid">
        <div class="card-piece">${info.status === 'locked' ? '🔒' : m.piece}</div>
        <div>
          <div class="card-title">${m.title}</div>
          <div class="card-game">${m.subtitle}</div>
        </div>
      </div>
      <div class="card-bottom">
        <span>⏱️ ${m.duration}</span>
        ${statusHTML}
      </div>
    `;

    card.addEventListener('click', () => {
      if (info.status === 'locked') {
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        showToast(`🔒 Nog op slot! ${info.reason}.`);
        return;
      }
      openDayBriefing(idx);
    });

    grid.appendChild(card);
  });
}

// RENDER MINI CHESSBOARD INTO ANY ELEMENT
function renderMiniBoard(targetId, boardData) {
  const el = document.getElementById(targetId);
  el.innerHTML = '';
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  for (let row = 0; row < 8; row++) {
    const rank = 8 - row;
    for (let col = 0; col < 8; col++) {
      const coord = `${files[col]}${rank}`;
      const sq = document.createElement('div');
      const isLight = (row + col) % 2 === 0;
      sq.className = `sq ${isLight ? 'light' : 'dark'}`;

      if (boardData.hl && boardData.hl.includes(coord)) sq.classList.add('hl-blue');
      if (boardData.danger && boardData.danger.includes(coord)) sq.classList.add('hl-danger');

      const piece = boardData.pieces && boardData.pieces[coord];
      if (piece) {
        if (piece.c === 'bluey' || piece.c === 'bingo') {
          const wrap = document.createElement('span');
          wrap.className = 'pup-token';
          wrap.innerHTML = pupSVG(piece.c);
          sq.appendChild(wrap);
        } else {
          const span = document.createElement('span');
          span.textContent = piece.s;
          span.className = piece.c === 'w' ? 'piece-w' : 'piece-b';
          sq.appendChild(span);
        }
      }
      el.appendChild(sq);
    }
  }
}

// ==========================================
// SCREEN 1: GAME-BY-GAME BRIEFING
// ==========================================
function openDayBriefing(missionIdx, forcedStepIdx = null) {
  activeMissionIdx = missionIdx;
  const m = MISSIONS[missionIdx];
  const doneSteps = getCompletedSteps(m.id);

  if (forcedStepIdx !== null) {
    activeStepIdx = forcedStepIdx;
  } else if (state.completed.includes(m.id)) {
    activeStepIdx = 0;
  } else {
    // Open automatisch het eerste nog niet voltooide spelletje van deze dag
    const firstTodo = m.steps.findIndex((_, i) => !doneSteps.includes(i));
    activeStepIdx = firstTodo >= 0 ? firstTodo : 0;
  }

  renderBriefingStep();
  document.getElementById('briefingScreen').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function renderBriefingStep() {
  const m = MISSIONS[activeMissionIdx];
  const step = m.steps[activeStepIdx];
  const mDate = getMissionDate(activeMissionIdx);
  const doneSteps = getCompletedSteps(m.id);
  const dayAlreadyDone = state.completed.includes(m.id);

  document.getElementById('bDayBadge').textContent = `DAG ${String(m.id).padStart(2, '0')}`;
  document.getElementById('bDayDate').textContent = formatShortDate(mDate);

  // Stepper pills
  const stepper = document.getElementById('stepperBar');
  stepper.innerHTML = '';
  m.steps.forEach((_, i) => {
    const isDone = doneSteps.includes(i);
    const isCurrent = i === activeStepIdx;
    const isUnlocked = dayAlreadyDone || isDone || i === 0 || doneSteps.includes(i - 1);

    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'step-pill';
    if (isCurrent) pill.classList.add('current');
    else if (isDone) pill.classList.add('done');
    if (isUnlocked) pill.classList.add('clickable');

    pill.textContent = isDone ? `✓ Spel ${i + 1}` : isUnlocked ? `Spel ${i + 1}` : `🔒 Spel ${i + 1}`;
    pill.addEventListener('click', () => {
      if (!isUnlocked) {
        showToast(`🔒 Speel eerst Spel ${i} helemaal uit!`);
        return;
      }
      activeStepIdx = i;
      renderBriefingStep();
    });
    stepper.appendChild(pill);
  });

  // Content for this specific game
  document.getElementById('bPieceIcon').textContent = step.piece || m.piece;
  document.getElementById('bStepCounter').textContent = `SPEL ${activeStepIdx + 1} VAN ${m.steps.length} • ${m.title.toUpperCase()}`;
  document.getElementById('bGameTitle').textContent = step.title;
  document.getElementById('bDurationPill').textContent = state.fastTestMode
    ? `⚡ Test-modus: 5 seconden (normaal ${step.minutes} min)`
    : `⏱️ Speeltijd: ${step.minutes} minuten`;

  renderMiniBoard('bMiniBoard', step.board);
  document.getElementById('bBoardCaption').textContent = step.board.caption;

  document.getElementById('bHow').innerHTML = step.how;
  document.getElementById('bWhy').innerHTML = step.why;
  document.getElementById('bTip').innerHTML = step.tip;

  const scrollBox = document.querySelector('.briefing-scroll');
  if (scrollBox) scrollBox.scrollTop = 0;
}

function closeBriefing() {
  document.getElementById('briefingScreen').classList.add('hidden');
  document.body.style.overflow = '';
  renderAll();
}

// ==========================================
// SCREEN 2: FULL-SCREEN VISUAL TIMER
// ==========================================
function startFullScreenGame() {
  const m = MISSIONS[activeMissionIdx];
  const step = m.steps[activeStepIdx];

  document.getElementById('briefingScreen').classList.add('hidden');
  document.getElementById('playScreen').classList.remove('hidden');

  document.getElementById('pHeaderPill').textContent = `DAG ${String(m.id).padStart(2, '0')} • SPEL ${activeStepIdx + 1} VAN ${m.steps.length}`;
  document.getElementById('pGameTitle').textContent = step.title;
  document.getElementById('runnerPiece').textContent = step.piece || m.piece;

  // Finish goal icon
  const goalEl = document.getElementById('trackGoal');
  goalEl.classList.remove('pulse');
  if (step.goal === 'bluey' || step.goal === 'bingo') {
    goalEl.innerHTML = pupSVG(step.goal);
  } else if (step.goal === 'crown') {
    goalEl.textContent = '👑';
  } else {
    goalEl.textContent = '🏁';
  }

  // Clear confetti & reset milestones
  document.getElementById('confettiLayer').innerHTML = '';
  document.querySelectorAll('.milestone').forEach((el) => el.classList.remove('reached'));

  // Setup buttons
  const pauseBtn = document.getElementById('playPauseBtn');
  const nextBtn = document.getElementById('nextAfterTimerBtn');
  pauseBtn.classList.remove('hidden', 'paused');
  pauseBtn.textContent = '⏸ Pauze';
  nextBtn.classList.add('hidden');

  // Initialize timer duration
  timerTotalMs = state.fastTestMode ? 5000 : step.minutes * 60 * 1000;
  timerRemainingMs = timerTotalMs;
  timerFinished = false;
  timerRunning = true;
  timerLastTick = Date.now();

  document.getElementById('movingRunner').classList.add('hopping');
  updateVisualTrackUI();
  requestWakeLock();

  clearInterval(timerLoopId);
  timerLoopId = setInterval(tickVisualTimer, 100);
}

function tickVisualTimer() {
  if (!timerRunning || timerFinished) return;

  const now = Date.now();
  const delta = now - timerLastTick;
  timerLastTick = now;

  timerRemainingMs = Math.max(0, timerRemainingMs - delta);
  updateVisualTrackUI();

  if (timerRemainingMs <= 0) {
    finishCurrentGameTimer();
  }
}

function updateVisualTrackUI() {
  const progress = timerTotalMs > 0
    ? Math.min(1, Math.max(0, (timerTotalMs - timerRemainingMs) / timerTotalMs))
    : 1;
  const pct = progress * 100;

  document.getElementById('trackFill').style.width = `${pct}%`;
  document.getElementById('movingRunner').style.left = `${pct}%`;

  // Light up milestone stars
  document.querySelectorAll('.milestone').forEach((el) => {
    const threshold = Number(el.dataset.ms);
    el.classList.toggle('reached', pct >= threshold);
  });

  // Pulse finish icon when close
  const goalEl = document.getElementById('trackGoal');
  goalEl.classList.toggle('pulse', pct >= 80 && !timerFinished);

  // Kid-friendly mood text
  const moodEl = document.getElementById('pMoodText');
  if (timerFinished) {
    moodEl.textContent = '🎉 HOERA! De finish is gehaald!';
  } else if (!timerRunning) {
    moodEl.textContent = '⏸ Even pauze! Tik op Verder als je klaar bent.';
  } else if (pct < 33) {
    moodEl.textContent = '🐾 Daar gaan we! Lekker Schakel spelen!';
  } else if (pct < 70) {
    moodEl.textContent = '⭐ Al halverwege het pad! Super bezig!';
  } else {
    moodEl.textContent = '🔥 Bijna bij de finish! Nog heel even volhouden!';
  }

  // Subtle clock for parents
  const totalSec = Math.ceil(timerRemainingMs / 1000);
  const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  document.getElementById('pSubtleClock').textContent = `${mm}:${ss}`;
}

function togglePlayPause() {
  if (timerFinished) return;
  const pauseBtn = document.getElementById('playPauseBtn');
  const runner = document.getElementById('movingRunner');

  if (timerRunning) {
    timerRunning = false;
    pauseBtn.textContent = '▶ Verder spelen';
    pauseBtn.classList.add('paused');
    runner.classList.remove('hopping');
  } else {
    timerRunning = true;
    timerLastTick = Date.now();
    pauseBtn.textContent = '⏸ Pauze';
    pauseBtn.classList.remove('paused');
    runner.classList.add('hopping');
  }
  updateVisualTrackUI();
}

function finishCurrentGameTimer() {
  timerFinished = true;
  timerRunning = false;
  clearInterval(timerLoopId);
  timerLoopId = null;
  releaseWakeLock();

  document.getElementById('movingRunner').classList.remove('hopping');
  document.getElementById('playPauseBtn').classList.add('hidden');
  updateVisualTrackUI();
  launchConfetti();

  const m = MISSIONS[activeMissionIdx];
  const { allStepsDone } = markStepCompleted(m, activeStepIdx);
  renderAll();

  const nextBtn = document.getElementById('nextAfterTimerBtn');
  const hasNextStep = activeStepIdx + 1 < m.steps.length;

  if (hasNextStep && !allStepsDone) {
    playXylophone(true);
    nextBtn.textContent = `👉 NAAR SPEL ${activeStepIdx + 2} VAN ${m.steps.length}!`;
    nextBtn.onclick = () => {
      document.getElementById('playScreen').classList.add('hidden');
      openDayBriefing(activeMissionIdx, activeStepIdx + 1);
    };
    nextBtn.classList.remove('hidden');
  } else if (hasNextStep && allStepsDone) {
    // Dag was al eerder voltooid (herhaling)
    playXylophone(true);
    nextBtn.textContent = `👉 VOLGENDE SPEL (${activeStepIdx + 2}/${m.steps.length})`;
    nextBtn.onclick = () => {
      document.getElementById('playScreen').classList.add('hidden');
      openDayBriefing(activeMissionIdx, activeStepIdx + 1);
    };
    nextBtn.classList.remove('hidden');
  } else {
    // Laatste spelletje van deze dag is klaar!
    playXylophone(false);
    nextBtn.textContent = '🏆 HOERA! AFLEVERING KLAAR!';
    nextBtn.onclick = () => {
      document.getElementById('playScreen').classList.add('hidden');
      document.body.style.overflow = '';
      showCelebration(m.id);
    };
    nextBtn.classList.remove('hidden');
  }
}

function exitPlayScreen() {
  if (!timerFinished && timerRemainingMs < timerTotalMs) {
    const ok = confirm('Wil je dit spelletje stoppen? Het spelletje wordt pas voltooid als het schaakstuk de finish bereikt.');
    if (!ok) return;
  }
  clearInterval(timerLoopId);
  timerLoopId = null;
  timerRunning = false;
  releaseWakeLock();
  document.getElementById('playScreen').classList.add('hidden');
  openDayBriefing(activeMissionIdx, activeStepIdx);
}

// PEEK RULES DURING PLAY
function openPeekModal() {
  const m = MISSIONS[activeMissionIdx];
  const step = m.steps[activeStepIdx];
  renderMiniBoard('peekMiniBoard', step.board);
  document.getElementById('peekBoardCaption').textContent = step.board.caption;
  document.getElementById('peekHow').innerHTML = step.how;
  document.getElementById('peekTip').innerHTML = step.tip;
  document.getElementById('peekModal').classList.remove('hidden');
}

function closePeekModal() {
  document.getElementById('peekModal').classList.add('hidden');
}

// SCREEN WAKE LOCK (HOUDT SCHERM WAKKER TIJDENS SPELEN)
async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
    }
  } catch (e) {
    // Optioneel
  }
}

function releaseWakeLock() {
  if (wakeLock) {
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }
}

// CONFETTI
function launchConfetti() {
  const layer = document.getElementById('confettiLayer');
  layer.innerHTML = '';
  const colors = ['#56a8e8', '#f49342', '#ffd24c', '#69be64', '#ff6b9d', '#ffffff'];
  for (let i = 0; i < 42; i++) {
    const dot = document.createElement('div');
    dot.className = 'confetti-dot';
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.background = colors[i % colors.length];
    dot.style.animationDelay = `${Math.random() * 0.5}s`;
    dot.style.animationDuration = `${1.6 + Math.random() * 1.1}s`;
    layer.appendChild(dot);
  }
}

// CELEBRATION OVERLAY
function showCelebration(missionId) {
  const overlay = document.getElementById('passedOverlay');
  const sub = document.getElementById('passedSub');

  if (missionId === MISSIONS.length) {
    sub.textContent = '👑 ALLE 14 AFLEVERINGEN KLAAR! OPPER-SCHAKELBAAS!';
  } else if (state.dateLock) {
    const nextDate = getMissionDate(missionId);
    sub.textContent =
      getTodayYMD() >= toYMD(nextDate)
        ? `Dag ${missionId + 1} staat nu voor je open!`
        : `Dag ${missionId + 1} opent op ${formatShortDate(nextDate)}!`;
  } else {
    sub.textContent = `Dag ${missionId + 1} staat nu klaar om te spelen!`;
  }

  overlay.classList.remove('hidden');
  playXylophone(false);
}

// VROLIJK BLUEY XYLOFOON DEUNTJE
function playXylophone(isStepEnd) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = isStepEnd
      ? [523.25, 659.25, 783.99, 1046.5]
      : [392.0, 523.25, 659.25, 783.99, 1046.5, 1318.5];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.085;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.22, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.4);
    });
  } catch (e) {
    // Optioneel
  }
}

// PARENT PANEL
function openParentModal() {
  const a = Math.floor(Math.random() * 5) + 6;
  const b = Math.floor(Math.random() * 5) + 4;
  currentMathAnswer = a * b;

  document.getElementById('mathQuestion').textContent = `${a} × ${b} = ?`;
  document.getElementById('mathAnswer').value = '';
  document.getElementById('mathError').classList.add('hidden');
  document.getElementById('parentGate').classList.remove('hidden');
  document.getElementById('parentControls').classList.add('hidden');

  document.getElementById('dateLockToggle').checked = state.dateLock;
  document.getElementById('fastTestToggle').checked = state.fastTestMode;
  document.getElementById('startDateInput').value = state.startDate;

  document.getElementById('parentModal').classList.remove('hidden');
}

function closeParentModal() {
  document.getElementById('parentModal').classList.add('hidden');
}

// TOAST
let toastTimeout = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => t.classList.add('hidden'), 3000);
}

// EVENT LISTENERS
document.getElementById('closeBriefingBtn').addEventListener('click', closeBriefing);
document.getElementById('startGameBtn').addEventListener('click', startFullScreenGame);

document.getElementById('exitPlayBtn').addEventListener('click', exitPlayScreen);
document.getElementById('playPauseBtn').addEventListener('click', togglePlayPause);
document.getElementById('peekRulesBtn').addEventListener('click', openPeekModal);
document.getElementById('closePeekBtn').addEventListener('click', closePeekModal);
document.getElementById('peekBackdrop').addEventListener('click', closePeekModal);

document.getElementById('closePassedBtn').addEventListener('click', () => {
  document.getElementById('passedOverlay').classList.add('hidden');
  renderAll();
});

document.getElementById('parentBtn').addEventListener('click', openParentModal);
document.getElementById('closeParentBtn').addEventListener('click', closeParentModal);
document.getElementById('parentBackdrop').addEventListener('click', closeParentModal);

document.getElementById('unlockParentBtn').addEventListener('click', () => {
  const val = Number(document.getElementById('mathAnswer').value);
  if (val === currentMathAnswer) {
    document.getElementById('parentGate').classList.add('hidden');
    document.getElementById('parentControls').classList.remove('hidden');
  } else {
    document.getElementById('mathError').classList.remove('hidden');
  }
});

document.getElementById('dateLockToggle').addEventListener('change', (e) => {
  state.dateLock = e.target.checked;
  saveState();
  renderAll();
  showToast(state.dateLock ? '🔒 Dag-slot staat AAN' : '🔓 Dag-slot staat UIT');
});

document.getElementById('fastTestToggle').addEventListener('change', (e) => {
  state.fastTestMode = e.target.checked;
  saveState();
  renderAll();
  showToast(state.fastTestMode ? '⚡ Test-timers (5 sec) AAN' : '⏱️ Normale speeltijden AAN');
});

document.getElementById('startDateInput').addEventListener('change', (e) => {
  if (e.target.value) {
    state.startDate = e.target.value;
    saveState();
    renderAll();
    showToast('📅 Startdatum aangepast!');
  }
});

document.getElementById('resetProgressBtn').addEventListener('click', () => {
  if (confirm('Weet je zeker dat je alle voortgang wilt wissen?')) {
    state.completed = [];
    state.stepProgress = {};
    saveState();
    renderAll();
    closeParentModal();
    showToast('🗑️ Voortgang gereset naar Dag 1');
  }
});

// PWA INSTALL HANDLING
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('installBtn').classList.remove('hidden');
});

document.getElementById('installBtn').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.getElementById('installBtn').classList.add('hidden');
});

const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
if (isIos && !isStandalone && !state.iosHintDismissed) {
  document.getElementById('iosHint').classList.remove('hidden');
}

document.getElementById('closeIosHint').addEventListener('click', () => {
  state.iosHintDismissed = true;
  saveState();
  document.getElementById('iosHint').classList.add('hidden');
});

// SERVICE WORKER REGISTRATION
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('SW registratie mislukt:', err);
    });
  });
}

// INIT
renderAll();
