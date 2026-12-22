const STORAGE_KEY = 'bluey_schakel_v1';
const DEFAULT_START_DATE = '2026-12-22';

// Schattige mini Bluey & Bingo figuurtjes voor op het mini-schaakbord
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
    duration: '13 min totaal',
    gameName: 'Bluey-Mannetjes Vangen & Toren-Tikkertje',
    steps: [
      {
        title: '1. Schakelbord klaarleggen',
        minutes: 2,
        text: 'Leg het bord samen klaar. Controleer altijd de gouden Schakel-regel: <strong>wit veld rechtsonder!</strong> Laat zien dat het bord rechte straten heeft (van links naar rechts en van voor naar achter).'
      },
      {
        title: '2. Bluey-mannetjes vangen!',
        minutes: 6,
        text: 'Zet 1 witte Toren in het midden (d4). Zet 6 <strong>Bluey-mannetjes</strong> (speelgoedfiguurtjes of zwarte pionnen als Bluey, Bingo, Muffin & Socks) verspreid op het bord. De Toren rijdt alleen recht vooruit, achteruit of opzij (zoals een +). Hoe snel vangt hij alle Bluey-mannetjes?'
      },
      {
        title: '3. Toren-Tikkertje',
        minutes: 5,
        text: 'Jij speelt met 1 zwarte Toren, hij met 1 witte Toren. Wie tikt (slaat) de ander het eerst? Spreek af: kijk goed of je niet recht voor de Toren van papa gaat staan!'
      }
    ],
    tips: [
      'De Toren is net de gezinsauto van Bandit op rechte wegen: nooit schuin rijden!',
      'Kijk altijd eerst naar links, rechts, boven en onder voor je hem neerzet.'
    ],
    why: 'De Toren is het makkelijkste stuk om mee te starten. Hij leert vandaag het bord lezen (rijen en lijnen) en voelt meteen de spanning van in elkaars aanvalslijn staan.',
    bonus: 'Zet 8 Bluey-mannetjes op het bord en daag hem uit: kan hij alle 8 mannetjes vangen in precies 8 zetten (elke zet verplicht eentje vangen)?',
    board: {
      pieces: {
        d4: { s: '♜', c: 'w' },
        d7: { c: 'bluey' },
        g4: { c: 'bingo' },
        b4: { c: 'bluey' },
        d1: { c: 'bingo' }
      },
      hl: ['a4','b4','c4','e4','f4','g4','h4','d1','d2','d3','d5','d6','d7','d8'],
      danger: [],
      caption: 'De Toren op d4 rijdt over alle rechte lijnen. Vang Bluey en Bingo!'
    }
  },
  {
    id: 2,
    piece: '♝',
    title: 'Schuin door het Gras',
    subtitle: 'De Loper & Schuinse Paden',
    duration: '14 min totaal',
    gameName: 'Kleuren-Speurtocht met Bluey',
    steps: [
      {
        title: '1. De Kleur-truc ontdekken',
        minutes: 3,
        text: 'Zet 1 Loper op een blauw (donker) veld en 1 op een crème (licht) veld. Laat hem ontdekken: de donkere Loper blijft <em>voor altijd</em> op donkere velden, de lichte altijd op lichte!'
      },
      {
        title: '2. Schuinse Bluey-jacht',
        minutes: 6,
        text: 'Zet 1 Loper op d4 en verstop 5 <strong>Bluey-mannetjes</strong> op donkere velden — en zet 1 ondeugende Bingo stiekem op een licht veld! Kan hij alle Blueys vangen? Waarom kan deze Loper die ene Bingo niet pakken?'
      },
      {
        title: '3. Toren tegen 2 Lopers',
        minutes: 5,
        text: 'Hij krijgt allebei zijn Lopers (samen kunnen ze wél alle kleuren zien!), papa speelt met 1 Toren. Wie tikt de ander als eerste?'
      }
    ],
    tips: [
      'De Loper loopt altijd schuin, zoals een kruis (X).',
      'Kijk naar de kleur onder zijn voeten: van die kleur mag hij nooit afstappen!'
    ],
    why: 'Schuine lijnen (diagonalen) overzien is best pittig voor bijna 6-jarigen. Door de veldkleur als houvast te gebruiken, klikt dit patroon verrassend snel.',
    bonus: 'Zet 1 Loper in de hoek (a1) en plaats 4 Bluey-mannetjes op verschillende donkere velden. Kan hij de kortste route bedenken om ze allemaal te vangen?',
    board: {
      pieces: {
        d4: { s: '♝', c: 'w' },
        g7: { c: 'bluey' },
        b6: { c: 'bingo' },
        f2: { c: 'bluey' }
      },
      hl: ['a1','b2','c3','e5','f6','g7','h8','a7','b6','c5','e3','f2','g1'],
      danger: [],
      caption: 'De donkere Loper sluipt alleen schuin over de blauwe velden om de mannetjes te vangen.'
    }
  },
  {
    id: 3,
    piece: '♛',
    title: 'Koningin Chilli (Superkrachten!)',
    subtitle: 'De Dame — Toren + Loper Samen',
    duration: '15 min totaal',
    gameName: 'Sterrenslag & Eindbaas-Duel',
    steps: [
      {
        title: '1. Het geheim van de Dame',
        minutes: 2,
        text: 'Vertel het geheim (net zoals Chilli de slimste van het huis is!): de Dame heeft de krachten van de Toren én de Loper samen. Recht én schuin, zover ze wil!'
      },
      {
        title: '2. Alle Bluey-mannetjes verzamelen',
        minutes: 6,
        text: 'Zet 1 witte Dame op d4 en zet 8 <strong>Bluey-mannetjes</strong> verspreid op het bord. Laat hem proberen om elke beurt een mannetje te vangen tot het hele bord leeg is.'
      },
      {
        title: '3. Samenwerken tegen de Dame',
        minutes: 7,
        text: 'Hij speelt met 1 Dame, papa met 1 Toren + 1 Loper. Wie vangt de ander? Wissel na 1 potje van kant!'
      }
    ],
    tips: [
      'De Dame schiet als een ster in 8 richtingen tegelijk.',
      'Ze is supersterk, maar ze mag níet over andere stukken heen springen.'
    ],
    why: 'Omdat hij Toren en Loper al kent, voelt de Dame meteen logisch. In het duel tegen Toren + Loper ontdekt hij dat twee samenwerkende stukken heel gevaarlijk zijn.',
    bonus: 'Zet 2 eigen pionnen als "tuinhekjes" in de weg zodat hij met de Dame om de obstakels heen moet navigeren om de Bluey-mannetjes te pakken.',
    board: {
      pieces: {
        d4: { s: '♛', c: 'w' },
        d7: { c: 'bluey' },
        g7: { c: 'bingo' },
        g4: { c: 'bluey' },
        b2: { c: 'bingo' }
      },
      hl: ['a4','b4','c4','e4','f4','g4','h4','d1','d2','d3','d5','d6','d7','d8','a1','b2','c3','e5','f6','g7','h8','a7','b6','c5','e3','f2','g1'],
      danger: [],
      caption: 'De Dame kan recht én schuin vanuit d4 om alle Bluey-mannetjes te pakken.'
    }
  },
  {
    id: 4,
    piece: '♟',
    title: 'De Pionnen-Optocht',
    subtitle: 'Alle geheimen van de Pion',
    duration: '15 min totaal',
    gameName: 'Het Grote Pionnenspel',
    steps: [
      {
        title: '1. De 3 Pion-regels',
        minutes: 3,
        text: 'Pionnen zijn kleine dappere pups: ze stappen 1 vakje <em>recht vooruit</em> (de allereerste stap mag 2 vakjes!), maar ze vangen 1 vakje <em>schuin vooruit</em>! Ze lopen nooit achteruit.'
      },
      {
        title: '2. Het Grote Pionnenspel (Ronde 1)',
        minutes: 6,
        text: 'Zet enkel de 8 witte pionnen op rij 2 en de 8 zwarte pionnen op rij 7. Je wint zodra (a) één pion de overkant haalt, (b) je alle pionnen van de ander vangt, of (c) de ander vastzit.'
      },
      {
        title: '3. Revanche + Promotie!',
        minutes: 6,
        text: 'Wissel van kleur en speel nog een potje! Haalt een pion de overkant? Dan tover je hem meteen om in een sterke Dame!'
      }
    ],
    tips: [
      'Lopen = recht vooruit. Vangen = schuin naar voren!',
      'Twee pionnen neus-aan-neus zitten muurvast tegen elkaar aan.'
    ],
    why: 'Dit is hét beste beginnersspel in jeugdschaak. Hij leert vooruitdenken, doorbreken, pionnen beschermen en het verschil tussen lopen en slaan.',
    bonus: 'Speel door ná de overkant: zodra iemand promoveert tot Dame, moet die Dame eerst alle overgebleven pionnen opruimen om echt te winnen!',
    board: {
      pieces: {
        a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'},
        e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'},
        a7:{s:'♟',c:'b'}, b7:{s:'♟',c:'b'}, c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'},
        e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}, g7:{s:'♟',c:'b'}, h7:{s:'♟',c:'b'}
      },
      hl: ['a8','b8','c8','d8','e8','f8','g8','h8'],
      danger: [],
      caption: '8 witte pionnen vs. 8 zwarte pionnen. Wie bereikt als eerste de gele eindlijn?'
    }
  },
  {
    id: 5,
    piece: '♚',
    title: 'Koning Bandit op de Vlucht',
    subtitle: 'De Koning & Verboden Velden',
    duration: '15 min totaal',
    gameName: 'Magneet-Koning & Oversteek-Race',
    steps: [
      {
        title: '1. De Magneet-regel',
        minutes: 3,
        text: 'De Koning mag alle kanten op, maar slechts 1 stapje tegelijk. Belangrijkste regel: twee Koningen mogen <em>nooit</em> naast elkaar staan (alsof het magneten zijn die elkaar wegduwen!).'
      },
      {
        title: '2. Oversteek-Race',
        minutes: 5,
        text: 'Zet beide Koningen aan de overkant (e1 en e8). Wie bereikt als eerste de overkant zonder naast de andere Koning te stappen?'
      },
      {
        title: '3. Sluip langs de Toren',
        minutes: 7,
        text: 'Hij speelt met de witte Koning op e1 en moet een <strong>Bluey-mannetje</strong> op rij 8 redden. Papa heeft 1 zwarte Toren op a5. De Koning mag <em>nooit</em> op een veld stappen waar de Toren hem kan pakken!'
      }
    ],
    tips: [
      'De Koning stapt rustig (1 vakje), maar hij mag nooit in gevaar stappen.',
      'Hou altijd minstens 1 leeg veld tussen de twee Koningen.'
    ],
    why: 'Hier legt hij het directe fundament voor "schaak": leren kijken welke velden veilig zijn en welke velden verboden terrein zijn.',
    bonus: 'Zet een extra Loper van papa stil op het bord als bewaker zodat hij een echte geheime sluiproute naar rij 8 moet uitstippelen.',
    board: {
      pieces: {
        e4: { s: '♚', c: 'w' },
        e6: { s: '♚', c: 'b' },
        h8: { c: 'bluey' }
      },
      hl: ['d4','f4','d3','e3','f3'],
      danger: ['d5','e5','f5'],
      caption: 'De rode velden tussen de Koningen zijn verboden terrein: Koningen raken elkaar nooit!'
    }
  },
  {
    id: 6,
    piece: '♞',
    title: 'Het Springende Paard',
    subtitle: 'De L-Sprong & Over Hekjes Springen',
    duration: '18 min totaal',
    gameName: 'Paardensprong-Jacht op Bluey',
    steps: [
      {
        title: '1. De L-Sprong + Kleurwissel',
        minutes: 4,
        text: 'Het Paard is het énige stuk dat over anderen heen mag springen! Regel: <em>2 stappen recht, 1 stap opzij</em>. Supertruc: sta je op een blauw veld, dan land je ALTIJD op een licht veld (en omgekeerd)!'
      },
      {
        title: '2. Over de tuinhekjes springen',
        minutes: 6,
        text: 'Zet het witte Paard op d4 en zet 4 pionnen rondom hem (d5, c4, e4, d3). Zet 4 <strong>Bluey-mannetjes</strong> op de springvelden (c6, f5, e2, b3). Laat hem eroverheen springen om ze te vangen!'
      },
      {
        title: '3. Paard tegen de Pionnen',
        minutes: 8,
        text: 'Papa heeft 4 zwarte pionnen op rij 7 die naar de overkant willen. Hij heeft 1 Paard op b1 om ze allemaal tegen te houden voor ze de overkant halen!'
      }
    ],
    tips: [
      'Tel hardop mee: "1 - 2 - bochtje!"',
      'Kleurcheck: licht → donker, donker → licht. Land je op dezelfde kleur? Dan klopt je sprong niet!'
    ],
    why: 'Het Paard is de grootste hersenkraker in Schakel. Door het pas op dag 6 te doen met de kleurwissel-truc, kan hij zelf controleren of zijn sprong juist is.',
    bonus: 'Zet 1 Paard op a1 en een Bingo-mannetje vlak ernaast op a2. Hoeveel sprongen heeft hij nodig om Bingo op a2 te vangen? (Dat zijn er verrassend genoeg 3!)',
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
      hl: ['c6','e6','f5','f3','e2','c2','b3','b5'],
      danger: [],
      caption: 'Het Paard op d4 springt over de pionnen heen naar de 8 gele velden om Bluey & Bingo te vangen!'
    }
  },
  {
    id: 7,
    piece: '💎',
    title: 'Week 1 Finale: Punten-Schatjacht',
    subtitle: 'Alle Stukken Mixen & Stukwaarde',
    duration: '18 min totaal',
    gameName: 'Schakel-Punten Spel (Zonder Koningen)',
    steps: [
      {
        title: '1. Hoeveel is elk stuk waard?',
        minutes: 3,
        text: 'Leer de punten van elk stuk: Pion = <strong>1</strong>, Paard = <strong>3</strong>, Loper = <strong>3</strong>, Toren = <strong>5</strong>, Dame = <strong>9</strong>.'
      },
      {
        title: '2. Mini-Leger Duel (Ronde 1)',
        minutes: 8,
        text: 'Zet het mini-leger klaar (zonder Koningen): 4 pionnen (c–f), 1 Toren, 1 Paard en 1 Loper per speler. Speel 10 zetten om de beurt en tel daarna samen hoeveel punten je hebt veroverd!'
      },
      {
        title: '3. Revanche met de Dame erbij!',
        minutes: 7,
        text: 'Zet nu ook de sterke Dame (9 punten!) op d1 en d8 erbij en speel een tweede punten-ronde. Wie scoort de meeste punten?'
      }
    ],
    tips: [
      'Ruil geen Toren (5) voor een Pion (1) — dat is slechte ruilhandel!',
      'Een Paard + Loper samen (3 + 3 = 6) zijn meer waard dan 1 Toren (5).'
    ],
    why: 'Einde van Week 1! Hij gebruikt nu alle geleerde stukken door elkaar zonder de stress van schaakmat, én hij leert rekenen wat een slimme ruil is.',
    bonus: 'Laat hém zelf de punten van alle geslagen stukken aan het einde optellen (geweldige rekenoefening voor een bijna 6-jarige!).',
    board: {
      pieces: {
        a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'},
        c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'}, e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'},
        h8:{s:'♜',c:'b'}, g8:{s:'♞',c:'b'}, f8:{s:'♝',c:'b'},
        c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'}, e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}
      },
      hl: [],
      danger: [],
      caption: 'Mini-leger zonder Koningen. Elke gevangen vijand levert punten op!'
    }
  },
  {
    id: 8,
    piece: '🛡️',
    title: 'Valstrik of Gratis Buit?',
    subtitle: 'Aanvallen & Verdedigen',
    duration: '17 min totaal',
    gameName: 'De Bodyguard-Check',
    steps: [
      {
        title: '1. Gratis of Bewaakt?',
        minutes: 5,
        text: 'Zet het voorbeeld klaar: witte Dame op d2, zwarte Toren alleen op d6, zwart Paard op f4 bewaakt door pion g5. Vraag: <em>Welk stuk mag je veilig pakken?</em> (d6 is gratis! Pak je f4, dan slaat pion g5 jouw Dame terug!)'
      },
      {
        title: '2. 3 Bodyguard-Puzzels',
        minutes: 4,
        text: 'Verplaats de zwarte stukken 3 keer en laat hem telkens als een speurder scannen: "Staat er een bodyguard achter verstopt?"'
      },
      {
        title: '3. Veilig Schakel-Potje',
        minutes: 8,
        text: 'Speel het mini-leger spelletje van gisteren, maar voor élke zet stelt hij zichzelf hardop één vraag: <em>"Als ik hier ga staan, kan papa mij dan pakken?"</em>'
      }
    ],
    tips: [
      'Kijk niet alleen wat jíj kan pakken, maar ook wie erachter op wacht staat!',
      'Stukken die elkaar dekken zijn beste maatjes.'
    ],
    why: 'Dit is de grootste sprong in schaakinzicht voor jonge kinderen: stoppen met impulsief slaan en vooruitkijken naar de tegenzet van de ander.',
    bonus: 'Geef hem een extra punt telkens hij een eigen bedreigd stuk redt door er een eigen "bodyguard" achter te zetten in plaats van weg te lopen!',
    board: {
      pieces: {
        d2: { s: '♛', c: 'w' },
        d6: { s: '♜', c: 'b' },
        f4: { s: '♞', c: 'b' },
        g5: { s: '♟', c: 'b' }
      },
      hl: ['d6'],
      danger: ['f4'],
      caption: 'Toren op d6 staat onbewaakt (GRATIS!). Paard op f4 heeft een bodyguard op g5 (VALSTRIK!).'
    }
  },
  {
    id: 9,
    piece: '🚨',
    title: 'SCHAAK! Alarm in Huis!',
    subtitle: 'De 3 Reddingsmanieren (W-S-T)',
    duration: '18 min totaal',
    gameName: 'W-S-T Reddingsactie & Eerste-Schaak-Wint',
    steps: [
      {
        title: '1. De 3 Reddingen ontdekken',
        minutes: 6,
        text: 'Zet het bord klaar: witte Koning op e1 staat schaak door zwarte Toren op e8! Laat hem alle 3 de oplossingen vinden:<br>• <strong>W</strong>eglopen: Koning stapt opzij (d1, d2, f1, f2).<br>• <strong>S</strong>laan: witte Loper (b5) slaat de Toren op e8!<br>• <strong>T</strong>ussenplaatsen: wit Paard (c3) springt naar e4 als schild!'
      },
      {
        title: '2. Wat is het allerbeste?',
        minutes: 2,
        text: 'Bespreek samen: waarom is <em>Slaan</em> met de Loper hier nog slimmer dan weglopen? (Je wint een gratis Toren van 5 punten!)'
      },
      {
        title: '3. Eerste-Schaak-Wint!',
        minutes: 10,
        text: 'Speel met Koning, Toren, Loper, Paard en 4 pionnen. Wie de Koning van de ander als eerste veilig schaak zet, wint de ronde!'
      }
    ],
    tips: [
      'Onthoud W-S-T: Weglopen, Slaan of Tussenplaatsen.',
      'Als je Koning schaak staat, MOET je hem eerst redden. Niets anders mag!'
    ],
    why: 'Kinderen lopen bij schaak reflexmatig weg met hun Koning, terwijl de aanvaller slaan of blokkeren vaak veel sterker is.',
    bonus: 'Raadsel voor slimme pups: bij welk aanvallend stuk werkt "Tussenplaatsen" NOOIT? (Antwoord: het Paard, want dat springt over het schild heen!)',
    board: {
      pieces: {
        e1: { s: '♚', c: 'w' },
        e8: { s: '♜', c: 'b' },
        b5: { s: '♝', c: 'w' },
        c3: { s: '♞', c: 'w' }
      },
      hl: ['d1','f1','d2','f2','e4'],
      danger: ['e2','e3','e5','e6','e7','e8'],
      caption: 'Alarm! Koning op e1 staat schaak. Weglopen, schild op e4, of Toren slaan met b5!'
    }
  },
  {
    id: 10,
    piece: '🚜',
    title: 'SCHAAKMAT! De Grasmaaier',
    subtitle: 'Echt Winnen met 2 Torens',
    duration: '17 min totaal',
    gameName: 'De Toren-Trap',
    steps: [
      {
        title: '1. Wat is Schaakmat?',
        minutes: 2,
        text: 'Schaak waarbij géén enkele van de 3 reddingen (Weglopen, Slaan, Tussenplaatsen) nog werkt. Gewonnen — voor echt!'
      },
      {
        title: '2. De Grasmaaier-truc voordoen',
        minutes: 5,
        text: 'Zet zwarte Koning op e5, witte Koning op e1 en 2 witte Torens op a2 en b1. Toon het ritme: Toren 1 maakt een muur op een rij, Toren 2 geeft een duwtje ("schaak!") op de rij erboven. Stap voor stap naar de rand!'
      },
      {
        title: '3. Nu mag hij papa mat zetten!',
        minutes: 10,
        text: 'Hij speelt met 2 Torens + Koning, jij probeert met je eenzame zwarte Koning te ontsnappen (en soms richting zijn Toren te lopen zodat hij hem even naar de andere kant moet rijden!).'
      }
    ],
    tips: [
      'Toren 1 houdt de deur dicht, Toren 2 zegt "schaak!" op de volgende rij.',
      'Komt de vijandelijke Koning te dichtbij? Rijd je Toren helemaal naar de overkant van dezelfde rij!'
    ],
    why: 'Weten hoe je een gewonnen partij echt afmaakt geeft een gigantische boost in zelfvertrouwen. De 2-Torens-mat is het allermakkelijkste mat-patroon.',
    bonus: 'Zet de timer aan en tel de zetten: in hoeveel zetten kan hij papa schaakmat duwen vanaf het midden?',
    board: {
      pieces: {
        e8: { s: '♚', c: 'b' },
        a7: { s: '♜', c: 'w' },
        b8: { s: '♜', c: 'w' },
        e2: { s: '♚', c: 'w' }
      },
      hl: ['a7','b7','c7','d7','e7','f7','g7','h7'],
      danger: ['a8','c8','d8','e8','f8','g8','h8'],
      caption: 'De Grasmaaier-Mat: Toren a7 sluit rij 7 af, Toren b8 geeft schaakmat op rij 8!'
    }
  },
  {
    id: 11,
    piece: '💋',
    title: 'Koning-Kus & Pat-Gevaar',
    subtitle: 'Mat met Dame + Koning & Gelijkspel',
    duration: '18 min totaal',
    gameName: 'Kusje op de Neus (Zonder Pat!)',
    steps: [
      {
        title: '1. De Koning-Kus Mat',
        minutes: 5,
        text: 'Zet zwarte Koning op e8, witte Koning op e6 en witte Dame op d5. Vraag: waar zet de Dame schaakmat vlak voor de neus van de zwarte Koning? (Op <strong>e7</strong>! De witte Koning is haar bodyguard!)'
      },
      {
        title: '2. Pas op voor PAT!',
        minutes: 4,
        text: 'Toon wat er gebeurt als zwarte Koning op h8 staat en de witte Dame op g6 gaat staan (zonder schaak!). Zwart staat niet schaak, maar kan geen enkele kant op → <strong>PAT = Gelijkspel!</strong>'
      },
      {
        title: '3. Oefenpotje Koning-Kus',
        minutes: 9,
        text: 'Start met zwarte Koning op e8, witte Koning op e5 en witte Dame op a4. Kan hij eerst zijn Koning dichterbij brengen en dan de kus-mat geven zonder pat te zetten?'
      }
    ],
    tips: [
      'De Dame kan niet alléén mat zetten — ze heeft haar eigen Koning nodig als helper!',
      'Geef aan de rand altijd schaak óf laat minstens 2 velden vrij zodat het geen pat wordt.'
    ],
    why: 'Kinderen geven vaak een compleet gewonnen partij weg door per ongeluk pat te zetten. Door Koning-Kus én Pat samen te oefenen, ziet hij dat gevaar aankomen.',
    bonus: 'Begin met de zwarte Koning in het midden (e5) en leer de "Paardensprong-truc": de Dame blijft op paardensprong-afstand van de Koning tot die in de hoek zit.',
    board: {
      pieces: {
        e8: { s: '♚', c: 'b' },
        e7: { s: '♛', c: 'w' },
        e6: { s: '♚', c: 'w' }
      },
      hl: ['e6','e7'],
      danger: ['d8','f8','d7','f7'],
      caption: 'Koning-Kus Mat! Witte Koning op e6 beschermt de Dame op e7. Zwart kan nergens heen.'
    }
  },
  {
    id: 12,
    piece: '🏰',
    title: 'Kasteel Bouwen & Centrum-Baas',
    subtitle: 'Rokeren & De 3 Gouden Startregels',
    duration: '18 min totaal',
    gameName: 'De Perfecte Schakel-Start',
    steps: [
      {
        title: '1. De geheime superzet: Rokeren!',
        minutes: 4,
        text: 'Als de weg tussen je Koning en Toren leeg is (en ze hebben nog niet bewogen), stapt de Koning 2 vakjes opzij en springt de Toren over hem heen. Veilig in het kasteel!'
      },
      {
        title: '2. De 3 Gouden Openingsregels',
        minutes: 4,
        text: '1️⃣ Pak het <strong>Centrum</strong> (de 4 middelste velden) met pionnen.<br>2️⃣ Maak <strong>Paarden & Lopers</strong> wakker.<br>3️⃣ <strong>Rokeer</strong> je Koning veilig weg.'
      },
      {
        title: '3. Bouw-Wedstrijd (Eerste 6 zetten)',
        minutes: 10,
        text: 'Zet het hele bord op en speel alleen de eerste 6 à 7 zetten. Geef elkaar daarna een score op 10: wie heeft het beste centrum, de meeste wakkere stukken en een veilig kasteel?'
      }
    ],
    tips: [
      'Laat je Dame in het begin nog even veilig thuis, anders jagen kleine stukken haar weg!',
      'Laat heel je team meespelen — niet steeds hetzelfde stuk bewegen.'
    ],
    why: 'Zonder startregels schuiven jonge kinderen vaak alleen de randpionnen naar voren. Met deze 3 simpele vuistregels speelt hij meteen met een echt plan.',
    bonus: 'Speel na de 6 openingszetten gewoon nog 10 zetten door en voel hoe fijn een sterke beginopstelling speelt!',
    board: {
      pieces: {
        g1:{s:'♚',c:'w'}, f1:{s:'♜',c:'w'}, a1:{s:'♜',c:'w'}, d1:{s:'♛',c:'w'},
        c1:{s:'♝',c:'w'}, b1:{s:'♞',c:'w'}, f3:{s:'♞',c:'w'}, c4:{s:'♝',c:'w'},
        a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d4:{s:'♟',c:'w'},
        e4:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'}
      },
      hl: ['d4','e4','d5','e5','f1','g1'],
      danger: [],
      caption: 'Droomstart: pionnen in het centrum, Paard & Loper wakker en Koning veilig gerokeerd!'
    }
  },
  {
    id: 13,
    piece: '⚡',
    title: 'Twee in Eén Klap: De Vork!',
    subtitle: 'Eerste Echte Schakel-Tactiek',
    duration: '19 min totaal',
    gameName: 'Vork-Jacht & Halve-Armee Duel',
    steps: [
      {
        title: '1. De Koninklijke Paarden-Vork',
        minutes: 5,
        text: 'Zet klaar: wit Paard op b5, zwarte Koning op e8, zwarte Toren op a8. Vraag: <em>Waar kan het Paard heen springen om ZOWEL de Koning schaak te zetten ALS de Toren aan te vallen?</em> (Antwoord: <strong>c7</strong>! Zwart moet de Koning redden, dus de Toren is gratis!)'
      },
      {
        title: '2. Nog 2 Vork-Puzzels',
        minutes: 4,
        text: 'Maak ook een vork met een witte pion die 2 zwarte stukken tegelijk bedreigt, en met een Dame die tegelijk schaak geeft en een los stuk aanvalt.'
      },
      {
        title: '3. Halve-Armee Schakel-Duel',
        minutes: 10,
        text: 'Speel een echte partij tot schaakmat met: Koning, Dame, 1 Toren, 1 Loper, 1 Paard en 6 pionnen per speler. Elke dubbele aanval verdient een dikke High Five!'
      }
    ],
    tips: [
      'Het Paard is de slimste ninja voor dubbele aanvallen — bijna niemand ziet hem aankomen!',
      'Twee stukken tegelijk aanvallen = je tegenstander kan er maar één redden.'
    ],
    why: 'Voor een slimme bijna 6-jarige is de Vork een magisch moment: hij ontdekt dat je met slimme trucs een tegenstander te slim af kunt zijn.',
    bonus: 'Laat hém een eigen Vork-puzzel op het bord maken voor papa om op te lossen!',
    board: {
      pieces: {
        c7: { s: '♞', c: 'w' },
        e8: { s: '♚', c: 'b' },
        a8: { s: '♜', c: 'b' },
        e1: { s: '♚', c: 'w' }
      },
      hl: ['c7'],
      danger: ['e8','a8'],
      caption: 'BOEM! Paard op c7 valt tegelijk Koning (e8) en Toren (a8) aan. Een echte Vork!'
    }
  },
  {
    id: 14,
    piece: '👑',
    title: 'DE GROTE SCHAKEL-FINALE!',
    subtitle: 'Je Eerste Volledige Partij (32 Stukken)',
    duration: '24 min totaal',
    gameName: 'Echt Schakel Spelen van Begin tot Eind',
    steps: [
      {
        title: '1. Zelf het hele bord opzetten',
        minutes: 4,
        text: 'Laat hém vandaag alle 32 stukken opzetten! Check samen: <em>wit veld rechtsonder</em>, Torens in de hoeken, dan Paarden, dan Lopers, en de <strong>Dame op haar eigen kleur</strong> (witte Dame op licht d1, zwarte Dame op donker d8).'
      },
      {
        title: '2. De Grote Schakel-Partij!',
        minutes: 20,
        text: 'Jullie spelen een echte volledige partij! Geef hem vooraf <strong>3 Bluey-Tijdmachine Fiches</strong> (daarmee mag hij een foutje terugdraaien als hij hem ziet) of speel als papa zonder je eigen Dame om het lekker spannend te houden.'
      }
    ],
    tips: [
      'Check elke beurt rustig: 1) Wat wil papa pakken? 2) Staat mijn zet veilig? 3) Kan ik iets gratis slaan of schaak geven?',
      'Rustig denken is altijd slimmer dan supersnel schuiven!'
    ],
    why: 'Alles uit de afgelopen 2 weken komt nu samen: opstelling, opening, stukwaarde, veilig slaan, tactiek, schaak en schaakmat. Hij kan nu écht Schakel spelen!',
    bonus: 'Vanaf nu kunnen jullie wekelijks een "Revanch-Schakel" spelen: wint hij van papa (zonder papa\'s Dame), dan krijgt papa de volgende keer een stuk terug!',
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
      hl: ['d1','d8'],
      danger: [],
      caption: 'Alle 32 stukken klaar! Onthoud: witte Dame op licht (d1), zwarte Dame op donker (d8).'
    }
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
let currentMissionId = null;
let stepTimers = [];
let activeTimerIdx = null;
let activeTimerInterval = null;
let deferredPrompt = null;
let currentMathAnswer = 42;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        dateLock: typeof parsed.dateLock === 'boolean' ? parsed.dateLock : true,
        startDate: parsed.startDate || DEFAULT_START_DATE,
        iosHintDismissed: !!parsed.iosHintDismissed
      };
    }
  } catch (e) {
    console.warn('LocalStorage leesfout:', e);
  }
  return {
    completed: [],
    dateLock: true,
    startDate: DEFAULT_START_DATE,
    iosHintDismissed: false
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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
    return {
      status: 'locked',
      reason: `Speel eerst Dag ${mission.id - 1}`
    };
  }

  const mDate = getMissionDate(index);
  if (state.dateLock && getTodayYMD() < toYMD(mDate)) {
    return {
      status: 'locked',
      reason: `Opent op ${formatShortDate(mDate)}`
    };
  }

  return { status: 'active', reason: '' };
}

// RENDER UI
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

  document.getElementById('lockModePill').textContent = state.dateLock
    ? '🔒 Dag-slot AAN'
    : '🔓 Vrij tempo (Ouder)';
}

function renderGrid() {
  const grid = document.getElementById('missionsGrid');
  grid.innerHTML = '';

  MISSIONS.forEach((m, idx) => {
    const info = getMissionStatus(m, idx);
    const mDate = getMissionDate(idx);
    const card = document.createElement('article');
    card.className = `mission-card ${info.status}`;

    const statusHTML =
      info.status === 'completed'
        ? `<span class="status-tag done">✅ VOLTOOID</span>`
        : info.status === 'active'
        ? `<span class="status-tag play">▶ SPEEL VANDAAG</span>`
        : `<span class="status-tag lock">🔒 ${info.reason}</span>`;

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
      openMissionModal(m, idx);
    });

    grid.appendChild(card);
  });
}

// MINI CHESSBOARD WITH BLUEY & BINGO TOKENS
function renderMiniBoard(boardData) {
  const el = document.getElementById('miniBoard');
  el.innerHTML = '';
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  for (let row = 0; row < 8; row++) {
    const rank = 8 - row;
    for (let col = 0; col < 8; col++) {
      const coord = `${files[col]}${rank}`;
      const sq = document.createElement('div');
      const isLight = (row + col) % 2 === 0;
      sq.className = `sq ${isLight ? 'light' : 'dark'}`;

      if (boardData.hl && boardData.hl.includes(coord)) {
        sq.classList.add('hl-blue');
      }
      if (boardData.danger && boardData.danger.includes(coord)) {
        sq.classList.add('hl-danger');
      }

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

// FORMAT MM:SS
function formatClock(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// RENDER PER-GAME STEPS & INDIVIDUAL TIMERS
function renderGameSteps(steps) {
  stopActiveTimer();
  stepTimers = steps.map((st) => ({
    total: st.minutes * 60,
    left: st.minutes * 60,
    running: false,
    finished: false
  }));

  const container = document.getElementById('mGameSteps');
  container.innerHTML = '';

  steps.forEach((st, i) => {
    const card = document.createElement('div');
    card.className = 'game-step-card';
    card.id = `step-card-${i}`;

    card.innerHTML = `
      <div class="step-header">
        <div class="step-title">${st.title}</div>
        <div class="step-timer-box">
          <span class="step-clock" id="step-clock-${i}">${formatClock(stepTimers[i].left)}</span>
          <button class="btn-tiny start" id="step-toggle-${i}" type="button">▶ Start</button>
          <button class="btn-tiny reset" id="step-reset-${i}" type="button" title="Timer opnieuw zetten">↺</button>
        </div>
      </div>
      <div class="step-body">${st.text}</div>
    `;

    container.appendChild(card);

    document.getElementById(`step-toggle-${i}`).addEventListener('click', () => toggleStepTimer(i));
    document.getElementById(`step-reset-${i}`).addEventListener('click', () => resetStepTimer(i));
  });
}

function updateStepTimerUI(i) {
  const t = stepTimers[i];
  if (!t) return;

  const card = document.getElementById(`step-card-${i}`);
  const clock = document.getElementById(`step-clock-${i}`);
  const btn = document.getElementById(`step-toggle-${i}`);
  if (!card || !clock || !btn) return;

  clock.textContent = formatClock(t.left);
  card.classList.toggle('running', t.running);
  card.classList.toggle('finished', t.finished);

  if (t.running) {
    btn.textContent = '⏸ Pauze';
    btn.className = 'btn-tiny pause';
  } else if (t.finished) {
    btn.textContent = '▶ Opnieuw';
    btn.className = 'btn-tiny start';
  } else if (t.left < t.total) {
    btn.textContent = '▶ Verder';
    btn.className = 'btn-tiny start';
  } else {
    btn.textContent = '▶ Start';
    btn.className = 'btn-tiny start';
  }
}

function stopActiveTimer() {
  if (activeTimerInterval) {
    clearInterval(activeTimerInterval);
    activeTimerInterval = null;
  }
  if (activeTimerIdx !== null && stepTimers[activeTimerIdx]) {
    stepTimers[activeTimerIdx].running = false;
    updateStepTimerUI(activeTimerIdx);
  }
  activeTimerIdx = null;
}

function toggleStepTimer(i) {
  const t = stepTimers[i];
  if (!t) return;

  // Als deze timer al loopt: pauzeren
  if (t.running) {
    stopActiveTimer();
    return;
  }

  // Andere lopende timer eerst netjes pauzeren
  if (activeTimerIdx !== null && activeTimerIdx !== i) {
    stopActiveTimer();
  }

  // Als hij al op 00:00 stond, opnieuw vol zetten
  if (t.left <= 0) {
    t.left = t.total;
    t.finished = false;
  }

  t.running = true;
  activeTimerIdx = i;
  updateStepTimerUI(i);

  activeTimerInterval = setInterval(() => {
    t.left--;
    if (t.left <= 0) {
      t.left = 0;
      t.finished = true;
      stopActiveTimer();
      playXylophone(true);
      showToast(`⏱️ Spelletje ${i + 1} is klaar! Tijd voor de volgende!`);
    } else {
      updateStepTimerUI(i);
    }
  }, 1000);
}

function resetStepTimer(i) {
  const t = stepTimers[i];
  if (!t) return;
  if (activeTimerIdx === i) {
    stopActiveTimer();
  }
  t.left = t.total;
  t.running = false;
  t.finished = false;
  updateStepTimerUI(i);
}

// MISSION MODAL
function openMissionModal(m, idx) {
  currentMissionId = m.id;
  const mDate = getMissionDate(idx);
  const isDone = state.completed.includes(m.id);

  document.getElementById('mBadge').textContent = `DAG ${String(m.id).padStart(2, '0')}`;
  document.getElementById('mDate').textContent = formatShortDate(mDate);
  document.getElementById('mPieceIcon').textContent = m.piece;
  document.getElementById('mTitle').textContent = m.title;
  document.getElementById('mSubtitle').textContent = m.subtitle;
  document.getElementById('mDurationBadge').textContent = `⏱️ ${m.duration}`;
  document.getElementById('mGameName').textContent = m.gameName;
  document.getElementById('mBoardCaption').textContent = m.board.caption;
  document.getElementById('mWhy').textContent = m.why;
  document.getElementById('mBonus').textContent = m.bonus;

  document.getElementById('mTips').innerHTML = m.tips
    .map((t) => `<li>${t}</li>`)
    .join('');

  renderMiniBoard(m.board);
  renderGameSteps(m.steps);

  const btn = document.getElementById('completeMissionBtn');
  if (isDone) {
    btn.textContent = '⭐ AL VOLTOOID! (KLIK OM OPNIEUW TE VIEREN)';
    btn.classList.add('done-state');
  } else {
    btn.textContent = '🎉 HOERA! VANDAAG VOLTOOID!';
    btn.classList.remove('done-state');
  }

  document.getElementById('missionModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeMissionModal() {
  stopActiveTimer();
  document.getElementById('missionModal').classList.add('hidden');
  document.body.style.overflow = '';
}

// COMPLETE MISSION + BLUEY CELEBRATION
function completeCurrentMission() {
  if (!currentMissionId) return;
  if (!state.completed.includes(currentMissionId)) {
    state.completed.push(currentMissionId);
    saveState();
  }

  closeMissionModal();
  renderAll();
  triggerCelebration(currentMissionId);
}

function triggerCelebration(id) {
  const overlay = document.getElementById('passedOverlay');
  const sub = document.getElementById('passedSub');

  if (id === MISSIONS.length) {
    sub.textContent = '👑 ALLE 14 AFLEVERINGEN KLAAR! OPPER-SCHAKELBAAS!';
  } else if (state.dateLock) {
    const nextDate = getMissionDate(id);
    sub.textContent =
      getTodayYMD() >= toYMD(nextDate)
        ? `Dag ${id + 1} staat nu voor je open!`
        : `Dag ${id + 1} opent op ${formatShortDate(nextDate)}!`;
  } else {
    sub.textContent = `Dag ${id + 1} staat nu klaar om te spelen!`;
  }

  overlay.classList.remove('hidden');
  playXylophone(false);

  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 2700);
}

// VROLIJK BLUEY XYLOFOON DEUNTJE
function playXylophone(isTimerEnd) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = isTimerEnd
      ? [523.25, 659.25, 783.99, 1046.5]
      : [392.0, 523.25, 659.25, 783.99, 1046.5];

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
    // Geluid is optioneel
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
document.getElementById('closeModalBtn').addEventListener('click', closeMissionModal);
document.getElementById('modalBackdrop').addEventListener('click', closeMissionModal);
document.getElementById('completeMissionBtn').addEventListener('click', completeCurrentMission);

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

document.getElementById('startDateInput').addEventListener('change', (e) => {
  if (e.target.value) {
    state.startDate = e.target.value;
    saveState();
    renderAll();
    showToast('📅 Startdatum aangepast!');
  }
});

document.getElementById('resetProgressBtn').addEventListener('click', () => {
  if (confirm('Weet je zeker dat je alle voltooide Schakel-dagen wilt wissen?')) {
    state.completed = [];
    saveState();
    renderAll();
    closeParentModal();
    showToast('🗑️ Voortgang gereset naar Dag 1');
  }
});

document.getElementById('passedOverlay').addEventListener('click', () => {
  document.getElementById('passedOverlay').classList.add('hidden');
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

// iOS Safari Add-to-Home-Screen hint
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
