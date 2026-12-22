const STORAGE_KEY = 'vice_chess_vi_v1';
const DEFAULT_START_DATE = '2026-12-22';

const MISSIONS = [
  {
    id: 1,
    piece: '♜',
    title: 'Recht door Zee',
    subtitle: 'Het Schaakbord & De Toren',
    duration: '10–15 min',
    minutes: 12,
    gameName: 'Toren-Muntjesroof & Toren-Tikkertje',
    steps: [
      '<strong>1. Bord-check (2 min):</strong> Leg het bord samen neer. Controleer altijd de gouden regel: <em>wit veld rechtsonder!</em> Leg kort uit dat een bord rechte wegen (rijen & lijnen) heeft.',
      '<strong>2. Muntjesroof (6 min):</strong> Zet 1 witte Toren in het midden (d4). Leg 6 muntjes, LEGO-blokjes of zwarte pionnen verspreid op het bord. Hoe snel kan hij ze allemaal oprapen? De Toren mag alléén recht vooruit, achteruit of opzij (zoals een plus-teken +), zover hij wil.',
      '<strong>3. Toren-Tikkertje (5 min):</strong> Jij krijgt 1 zwarte Toren, hij 1 witte Toren. Wie tikt (slaat) als eerste de Toren van de ander? Spreek af: je mag niet in elkaars schietlijn gaan staan, tenzij je zelf slaat!'
    ],
    tips: [
      'De Toren is een snelle politieauto op rechte straten: nooit schuin rijden!',
      'Kijk altijd eerst naar links, rechts, boven en onder voor je stopt.'
    ],
    why: 'De Toren is het meest intuïtieve stuk. Hij leert vandaag het bord lezen (rijen en lijnen) en voelt meteen de spanning van in elkaars aanvalslijn staan.',
    bonus: 'Leg 8 muntjes op het bord en daag hem uit: kan hij alle 8 muntjes pakken in maximaal 8 zetten (elke zet verplicht een muntje slaan)?',
    board: {
      pieces: {
        d4: { s: '♜', c: 'w' },
        d7: { s: '🪙', c: 'coin' },
        g4: { s: '🪙', c: 'coin' },
        b4: { s: '🪙', c: 'coin' },
        d1: { s: '🪙', c: 'coin' }
      },
      cyan: ['a4','b4','c4','e4','f4','g4','h4','d1','d2','d3','d5','d6','d7','d8'],
      danger: [],
      caption: 'De Toren op d4 bestrijkt de hele rechte rij en lijn. Raap alle muntjes op!'
    }
  },
  {
    id: 2,
    piece: '♝',
    title: 'De Schuinse Sluipschutter',
    subtitle: 'De Loper & Diagonalen',
    duration: '10–15 min',
    minutes: 12,
    gameName: 'Kleurenblind-Race',
    steps: [
      '<strong>1. De Kleur-truc (3 min):</strong> Zet 1 Loper op een donker veld en 1 op een licht veld. Laat hem testen: de donkere Loper blijft <em>voor altijd</em> op donkere velden, de lichte altijd op lichte!',
      '<strong>2. Schuinse Muntjesroof (6 min):</strong> Zet 1 Loper op d4 en leg 5 muntjes op donkere velden (en 1 stiekem op een licht veld als grapje!). Kan hij ze pakken? Waarom lukt dat ene muntje niet?',
      '<strong>3. Toren tegen 2 Lopers (5 min):</strong> Hij speelt met zijn 2 Lopers (samen zien ze wél alle kleuren!), jij met 1 Toren. Wie slaat de ander het eerst?'
    ],
    tips: [
      'De Loper loopt altijd schuin (zoals een kruis X).',
      'Kijk naar de kleur onder zijn voeten: van die kleur mag hij nooit afstappen!'
    ],
    why: 'Schuine lijnen (diagonalen) over het hele bord zien is visueel lastig voor 5/6-jarigen. Door de veldkleur als anker te gebruiken, klikt dit patroon verrassend snel.',
    bonus: 'Zet 1 Loper op een hoekveld (a1) en leg 4 muntjes op verschillende donkere velden. Kan hij een route uitdenken zonder onnodige stappen?',
    board: {
      pieces: {
        d4: { s: '♝', c: 'w' },
        g7: { s: '🪙', c: 'coin' },
        b6: { s: '🪙', c: 'coin' },
        f2: { s: '🪙', c: 'coin' }
      },
      cyan: ['a1','b2','c3','e5','f6','g7','h8','a7','b6','c5','e3','f2','g1'],
      danger: [],
      caption: 'De donkere Loper beweegt alleen schuin over donkere velden.'
    }
  },
  {
    id: 3,
    piece: '♛',
    title: 'De Eindbaas van het Bord',
    subtitle: 'De Dame (Superkrachten)',
    duration: '15 min',
    minutes: 15,
    gameName: 'Dame-Sterrenslag',
    steps: [
      '<strong>1. De Fusie (2 min):</strong> Vertel het geheim: de Dame heeft de krachten van de Toren én de Loper samen! Recht én schuin, zover ze wil.',
      '<strong>2. Opruim-Missie (6 min):</strong> Zet 1 witte Dame op d4 en verspreid 8 zwarte pionnen als stilstaande doelwitten over het bord. Laat hem proberen elke beurt een pion te slaan tot het bord leeg is.',
      '<strong>3. Eindbaas-Duel (7 min):</strong> Hij heeft 1 Dame, jij hebt 1 Toren + 1 Loper. Wie schakelt de ander uit? Wissel daarna van rol!'
    ],
    tips: [
      'De Dame schiet als een ster in 8 richtingen tegelijk.',
      'Ze is het sterkste stuk, maar ze mag níet over andere stukken heen springen.'
    ],
    why: 'Omdat hij de Toren en Loper al kent, voelt de Dame direct logisch. In het duel tegen Toren + Loper ontdekt hij hoe gevaarlijk twee samenwerkende stukken zijn.',
    bonus: 'Zet 2 eigen pionnen als "muren" in de weg zodat hij om blokkades heen moet denken om de doelwitten te bereiken.',
    board: {
      pieces: {
        d4: { s: '♛', c: 'w' },
        d7: { s: '♟', c: 'b' },
        g7: { s: '♟', c: 'b' },
        g4: { s: '♟', c: 'b' },
        b2: { s: '♟', c: 'b' }
      },
      cyan: ['a4','b4','c4','e4','f4','g4','h4','d1','d2','d3','d5','d6','d7','d8','a1','b2','c3','e5','f6','g7','h8','a7','b6','c5','e3','f2','g1'],
      danger: [],
      caption: 'De Dame combineert alle rechte én schuine lijnen vanuit d4.'
    }
  },
  {
    id: 4,
    piece: '♟',
    title: 'De Voetsoldaten-Oorlog',
    subtitle: 'Alle geheimen van de Pion',
    duration: '15 min',
    minutes: 15,
    gameName: 'Het Grote Pionnenspel',
    steps: [
      '<strong>1. De 3 Pion-regels (3 min):</strong> Pionnen lopen 1 stapje <em>recht vooruit</em> (allereerste zet mag 2 stappen), maar ze slaan 1 stapje <em>schuin vooruit</em>! Ze mogen nooit achteruit.',
      '<strong>2. Opstelling:</strong> Zet enkel de 8 witte pionnen op rij 2 en de 8 zwarte pionnen op rij 7. Geen andere stukken!',
      '<strong>3. Wie wint? (12 min):</strong> Je wint zodra (a) één van jouw pionnen de overkant haalt (promotie tot Dame!), (b) je alle pionnen van de ander slaat, of (c) de ander geen enkele zet meer kan doen.'
    ],
    tips: [
      'Lopen = recht vooruit. Slaan = schuin naar voren (als een speer)!',
      'Twee pionnen recht tegenover elkaar zitten muurvast tegen elkaar aan.'
    ],
    why: 'Dit is hét beste beginnersspel ter wereld. Het leert vooruitdenken, doorbreken, pionnen beschermen en het verwarrende verschil tussen lopen en slaan.',
    bonus: 'Speel een tweede potje waarbij de eerste die de overkant haalt zijn pion écht omruilt voor een Dame en daarmee de resterende pionnen moet opruimen!',
    board: {
      pieces: {
        a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'},
        e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'},
        a7:{s:'♟',c:'b'}, b7:{s:'♟',c:'b'}, c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'},
        e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}, g7:{s:'♟',c:'b'}, h7:{s:'♟',c:'b'}
      },
      cyan: ['a8','b8','c8','d8','e8','f8','g8','h8'],
      danger: [],
      caption: '8 witte pionnen vs. 8 zwarte pionnen. Wie haalt als eerste de cyaan eindlijn?'
    }
  },
  {
    id: 5,
    piece: '♚',
    title: 'De VIP-Bodyguard',
    subtitle: 'De Koning & Verboden Velden',
    duration: '15 min',
    minutes: 15,
    gameName: 'Koning op de Vlucht',
    steps: [
      '<strong>1. De Magneet-regel (3 min):</strong> De Koning mag in elke richting bewegen, maar slechts 1 stapje tegelijk. Belangrijkste regel: twee Koningen mogen <em>nooit</em> naast elkaar staan (alsof het magneten zijn die elkaar afstoten!).',
      '<strong>2. Oversteek-Race (5 min):</strong> Zet beide Koningen aan de overkant (e1 en e8). Wie bereikt het snelst de overkant zonder naast de andere Koning te stappen?',
      '<strong>3. Ontsnap aan de Toren (7 min):</strong> Hij speelt met de witte Koning op e1 en moet naar rij 8 lopen. Jij hebt 1 zwarte Toren op a5. De Koning mag <em>nooit</em> op een veld stappen waar de Toren hem kan slaan!'
    ],
    tips: [
      'De Koning is traag (1 stapje), maar superbelangrijk: hij mag nooit in gevaar stappen.',
      'Blijf altijd minstens 1 leeg veld weg van de andere Koning.'
    ],
    why: 'Hier legt hij het directe fundament voor "schaak": leren kijken welke velden veilig zijn en welke velden verboden terrein zijn.',
    bonus: 'Voeg een tweede Toren of een Loper toe aan jouw kant (stilstaand of bewegend) zodat hij een echte sluiproute naar de overkant moet zoeken.',
    board: {
      pieces: {
        e4: { s: '♚', c: 'w' },
        e6: { s: '♚', c: 'b' }
      },
      cyan: ['d4','f4','d3','e3','f3'],
      danger: ['d5','e5','f5'],
      caption: 'De roze velden tussen de Koningen zijn verboden: Koningen raken elkaar nooit!'
    }
  },
  {
    id: 6,
    piece: '♞',
    title: 'De Dakenspringer',
    subtitle: 'Het Paard & De L-Sprong',
    duration: '15–20 min',
    minutes: 18,
    gameName: 'Paardensprong-Labyrint',
    steps: [
      '<strong>1. De L-Sprong + Kleurwissel (4 min):</strong> Het Paard is het énige stuk dat over anderen heen mag springen! Regel: <em>2 stappen recht, 1 stap opzij</em>. Supertruc: als je op een donker veld staat, land je ALTIJD op een licht veld (en omgekeerd)!',
      '<strong>2. Over de Muren (6 min):</strong> Zet het witte Paard op d4 en omring hem met 4 pionnen op d5, c4, e4, d3. Leg 4 muntjes op springvelden (bv. c6, f5, e2, b3). Laat hem eroverheen springen!',
      '<strong>3. Paard vs. Pionnen (8 min):</strong> Jij hebt 4 zwarte pionnen op rij 7 die naar de overkant willen. Hij heeft 1 Paard op b1 om ze allemaal tegen te houden voor ze promoveren.'
    ],
    tips: [
      'Tel hardop: "1 - 2 - bochtje!"',
      'Check de kleur: wit → zwart, zwart → wit. Land je op dezelfde kleur? Dan klopt je sprong niet!'
    ],
    why: 'Het Paard is de grootste breinbreker. Door hem pas op dag 6 te doen (als alle andere stukken zitten) en de kleurwissel-check mee te geven, voorkomt hij fouten zelf.',
    bonus: 'Zet 1 Paard op a1 en probeer in zo min mogelijk sprongen naar a2 te komen (dat duurt verrassend genoeg 3 sprongen!).',
    board: {
      pieces: {
        d4: { s: '♞', c: 'w' },
        d5: { s: '♟', c: 'w' },
        c4: { s: '♟', c: 'w' },
        e4: { s: '♟', c: 'w' },
        d3: { s: '♟', c: 'w' }
      },
      cyan: ['c6','e6','f5','f3','e2','c2','b3','b5'],
      danger: [],
      caption: 'Het Paard op d4 (donker) springt over de pionnen heen naar 8 lichte velden.'
    }
  },
  {
    id: 7,
    piece: '💎',
    title: 'Week 1 Finale: Punten-Roof',
    subtitle: 'Alle Stukken Mixen & Stukwaarde',
    duration: '15–20 min',
    minutes: 18,
    gameName: 'De Grote Buit (Zonder Koningen)',
    steps: [
      '<strong>1. Wat is een stuk waard? (3 min):</strong> Leg de prijskaartjes uit: Pion = <strong>1</strong>, Paard = <strong>3</strong>, Loper = <strong>3</strong>, Toren = <strong>5</strong>, Dame = <strong>9</strong>.',
      '<strong>2. Opstelling:</strong> Zet per speler dit mini-leger klaar (zonder Koningen!): 4 pionnen (c-f), 1 Toren, 1 Paard en 1 Loper (zie bord).',
      '<strong>3. Roof-Duel (15 min):</strong> Speel om de beurt. Alles draait om zoveel mogelijk punten veroveren! Na 10 zetten (of als er niets meer valt te pakken) tellen jullie samen de geslagen buit op.'
    ],
    tips: [
      'Ruil nooit zomaar een Toren (5) voor een Pion (1) — dat is slechte handel!',
      'Twee stukken van 3 (Paard + Loper = 6) zijn samen meer waard dan één Toren (5).'
    ],
    why: 'Einde van Week 1! Hij past nu alle geleerde bewegingen door elkaar toe zónder de druk van schaakmat, én hij leert rekenen wat een slimme ruil is.',
    bonus: 'Speel een tweede ronde met de Dame erbij (9 punten) op d1/d8. Wie scoort de meeste punten?',
    board: {
      pieces: {
        a1:{s:'♜',c:'w'}, b1:{s:'♞',c:'w'}, c1:{s:'♝',c:'w'},
        c2:{s:'♟',c:'w'}, d2:{s:'♟',c:'w'}, e2:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'},
        h8:{s:'♜',c:'b'}, g8:{s:'♞',c:'b'}, f8:{s:'♝',c:'b'},
        c7:{s:'♟',c:'b'}, d7:{s:'♟',c:'b'}, e7:{s:'♟',c:'b'}, f7:{s:'♟',c:'b'}
      },
      cyan: [],
      danger: [],
      caption: 'Mini-leger zonder Koningen. Elke geslagen vijand levert keiharde punten op!'
    }
  },
  {
    id: 8,
    piece: '🛡️',
    title: 'Valstrik of Gratis Buit?',
    subtitle: 'Aanvallen & Verdedigen',
    duration: '15–20 min',
    minutes: 16,
    gameName: 'De Politie-Test',
    steps: [
      '<strong>1. Gratis vs. Bewaakt (5 min):</strong> Zet de opstelling van het voorbeeld klaar (witte Dame op d2, zwarte Toren alleen op d6, zwart Paard op f4 bewaakt door zwarte pion op g5). Vraag: <em>Welk stuk mag je veilig stelen?</em> (d6 is gratis! Pak je f4, dan slaat de pion op g5 je Dame terug!).',
      '<strong>2. Maak nog 3 puzzels (4 min):</strong> Verplaats de zwarte stukken en laat hem telkens scannen: "Staat er een bodyguard achter?"',
      '<strong>3. Veilig Spelen (8 min):</strong> Speel nog een kort mini-potje (zoals Dag 7), maar voor élke zet stelt hij zichzelf één vraag: <em>"Als ik hier ga staan, kan papa mij slaan?"</em>'
    ],
    tips: [
      'Kijk niet alleen naar wat jíj kan pakken, maar ook naar wie erachter op wacht staat!',
      'Stukken die samenwerken beschermen elkaar.'
    ],
    why: 'Dit is de grootste sprong in schaakinzicht voor jonge kinderen: stoppen met impulsief slaan en leren kijken naar de tegenzet van de tegenstander.',
    bonus: 'Laat hem een "aanval + verdediging"-zet bedenken: een eigen stuk dat wordt aangevallen wegzetten óf er een eigen vriendje achter zetten als bodyguard.',
    board: {
      pieces: {
        d2: { s: '♛', c: 'w' },
        d6: { s: '♜', c: 'b' },
        f4: { s: '♞', c: 'b' },
        g5: { s: '♟', c: 'b' }
      },
      cyan: ['d6'],
      danger: ['f4'],
      caption: 'Toren op d6 staat onbewaakt (GRATIS!). Paard op f4 wordt bewaakt door pion g5 (VALSTRIK!).'
    }
  },
  {
    id: 9,
    piece: '🚨',
    title: 'SCHAAK! Alarm op het Bord',
    subtitle: 'De 3 Ontsnappingsroutes',
    duration: '15–20 min',
    minutes: 16,
    gameName: 'W-S-T Reddingsactie & Eerste-Schaak-Wint',
    steps: [
      '<strong>1. De 3 Reddingen (6 min):</strong> Zet het voorbeeld klaar: witte Koning op e1 staat schaak door de zwarte Toren op e8! Laat hem alle 3 de manieren vinden om het op te lossen:<br>• <strong>W</strong>eglopen: Koning stapt opzij (d1, d2, f1, f2).<br>• <strong>S</strong>laan: witte Loper op b5 slaat de Toren op e8!<br>• <strong>T</strong>ussenplaatsen: wit Paard op c3 springt naar e4 als schild!',
      '<strong>2. Welke is het slimst? (2 min):</strong> Bespreek samen: hier is <em>Slaan</em> met de Loper het allerbeste, want je wint een gratis Toren!',
      '<strong>3. Eerste-Schaak-Wint (10 min):</strong> Speel met Koning, Toren, Loper, Paard en 4 pionnen. Wie de Koning van de ander als eerste (veilig!) schaak zet, wint de ronde!'
    ],
    tips: [
      'Onthoud W-S-T: Weglopen, Slaan of Tussenplaatsen.',
      'Als je Koning schaak staat, MOET je dat eerst oplossen. Je mag niets anders doen!'
    ],
    why: 'Beginners rennen bij schaak reflexmatig met hun Koning weg, terwijl de aanvaller slaan of blokkeren vaak veel sterker is.',
    bonus: 'Vraag hem: bij welk aanvallend stuk werkt "Tussenplaatsen" NOOIT? (Antwoord: het Paard, want dat springt over een blokkade heen!)',
    board: {
      pieces: {
        e1: { s: '♚', c: 'w' },
        e8: { s: '♜', c: 'b' },
        b5: { s: '♝', c: 'w' },
        c3: { s: '♞', c: 'w' }
      },
      cyan: ['d1','f1','d2','f2','e4'],
      danger: ['e2','e3','e5','e6','e7','e8'],
      caption: 'Alarm! Koning op e1 staat schaak. Kan hij weglopen, blokkeren (e4) of de Toren slaan (b5×e8)?'
    }
  },
  {
    id: 10,
    piece: '🚜',
    title: 'SCHAAKMAT! De Grasmaaier',
    subtitle: 'Echt Winnen met 2 Torens',
    duration: '15–20 min',
    minutes: 18,
    gameName: 'De Toren-Trap',
    steps: [
      '<strong>1. Wat is Schaakmat? (2 min):</strong> Schaak waarbij géén enkele van de 3 reddingen (Weglopen, Slaan, Tussenplaatsen) nog werkt. Game Over!',
      '<strong>2. De Grasmaaier-truc (5 min):</strong> Zet de zwarte Koning in het midden (e5), jouw witte Koning veilig op e1 en twee witte Torens op a2 en b1. Toon het ritme: Toren 1 snijdt een rij af (muur), Toren 2 geeft schaak op de volgende rij. Om beurten duwen ze de Koning rij per rij naar de rand!',
      '<strong>3. Jij mag het proberen! (10 min):</strong> Hij bestuurt de 2 Torens + Koning, jij probeert met je eenzame zwarte Koning te ontsnappen (en soms zelfs zijn Toren aan te vallen zodat hij hem even naar de andere kant van het bord moet rijden!).'
    ],
    tips: [
      'Toren 1 houdt de deur dicht, Toren 2 geeft een duwtje ("schaak!").',
      'Komt de vijandelijke Koning te dicht bij jouw Toren? Rijd je Toren dan helemaal naar de andere zijkant van dezelfde rij!'
    ],
    why: 'Weten hoe je een gewonnen partij écht afmaakt geeft een gigantische boost in zelfvertrouwen. De 2-Torens-mat is het allermakkelijkste mat-patroon.',
    bonus: 'Laat hem een stopwatch-record neerzetten: in hoeveel zetten krijgt hij papa schaakmat vanaf het midden?',
    board: {
      pieces: {
        e8: { s: '♚', c: 'b' },
        a7: { s: '♜', c: 'w' },
        b8: { s: '♜', c: 'w' },
        e2: { s: '♚', c: 'w' }
      },
      cyan: ['a7','b7','c7','d7','e7','f7','g7','h7'],
      danger: ['a8','c8','d8','e8','f8','g8','h8'],
      caption: 'De Grasmaaier-Mat: Toren a7 sluit rij 7 af, Toren b8 geeft schaakmat op rij 8!'
    }
  },
  {
    id: 11,
    piece: '💋',
    title: 'Koning-Kus & Pat-Gevaar',
    subtitle: 'Mat met Dame + Koning & Gelijkspel',
    duration: '15–20 min',
    minutes: 18,
    gameName: 'Kusje op de Neus (zonder Pat!)',
    steps: [
      '<strong>1. De Koning-Kus (5 min):</strong> Zet zwarte Koning op e8, witte Koning op e6 en witte Dame op d5. Vraag: waar zet de Dame schaakmat vlak voor de neus van de zwarte Koning? (Op <strong>e7</strong>! Zwarte Koning mag de Dame niet slaan omdat de witte Koning haar beschermt!).',
      '<strong>2. Pas op voor PAT! (4 min):</strong> Laat zien wat er gebeurt als de zwarte Koning op h8 staat en de witte Dame op g6 gaat staan (zonder schaak!). Zwart staat <em>niet</em> schaak, maar kan nergens heen → <strong>PAT = Gelijkspel!</strong>',
      '<strong>3. Oefenpotje (10 min):</strong> Zwarte Koning op e8, witte Koning op e5, witte Dame op a4. Kan hij eerst zijn Koning dichtbij brengen en dan de kus-mat geven zonder pat te zetten?'
    ],
    tips: [
      'De Dame kan niet alléén mat zetten — ze heeft haar eigen Koning nodig als bodyguard!',
      'Geef aan de rand altijd schaak óf laat de tegenstander minstens 2 velden ruimte zodat het geen pat wordt.'
    ],
    why: 'Kinderen verliezen vaak een compleet gewonnen partij door per ongeluk pat te zetten. Door de Koning-Kus én Pat samen te leren, is hij daarop voorbereid.',
    bonus: 'Start met de zwarte Koning in het midden (e5) en leer hem de "Paardensprong-schaduw": de Dame volgt de Koning op paardensprong-afstand tot hij in een hoek zit.',
    board: {
      pieces: {
        e8: { s: '♚', c: 'b' },
        e7: { s: '♛', c: 'w' },
        e6: { s: '♚', c: 'w' }
      },
      cyan: ['e6','e7'],
      danger: ['d8','f8','d7','f7'],
      caption: 'Koning-Kus Mat! Witte Koning op e6 beschermt de Dame op e7. Zwart kan nergens heen.'
    }
  },
  {
    id: 12,
    piece: '🏰',
    title: 'Kasteel Bouwen & Centrum-Baas',
    subtitle: 'Rokeren & De 3 Openingsregels',
    duration: '15–20 min',
    minutes: 16,
    gameName: 'De Perfecte Start (Eerste 6 Zetten)',
    steps: [
      '<strong>1. De geheime superzet: Rokeren! (4 min):</strong> Als de weg tussen je Koning en Toren leeg is (en geen van beiden heeft al bewogen), doet de Koning 2 stappen richting Toren en springt de Toren eroverheen. Veilig in het kasteel!',
      '<strong>2. De 3 Gouden Openingsregels (4 min):</strong><br>1️⃣ Pak het <strong>Centrum</strong> (de 4 middelste velden) met pionnen.<br>2️⃣ Maak <strong>Paarden & Lopers</strong> wakker (naar buiten brengen!).<br>3️⃣ <strong>Rokeer</strong> je Koning veilig weg.',
      '<strong>3. Bouw-Wedstrijd (10 min):</strong> Zet het hele bord op en speel enkel de eerste 6 à 7 zetten. Daarna geven jullie elkaar een score op 10: wie heeft het beste centrum, de meeste wakkere stukken en een veilig kasteel?'
    ],
    tips: [
      'Laat je Dame in het begin rustig thuis: anders wordt ze opgejaagd door kleine stukken!',
      'Breng niet één stuk 4 keer naar voren, maar laat heel je team meedoen.'
    ],
    why: 'Zonder openingsregels schuiven jonge kinderen vaak alleen de buitenste pionnen vooruit. Met deze 3 simpele regels speelt hij meteen met structuur.',
    bonus: 'Speel het opgezette spel na de 6 openingszetten gewoon nog 10 zetten door en kijk hoe sterk een goed opgebouwde stelling voelt!',
    board: {
      pieces: {
        g1:{s:'♚',c:'w'}, f1:{s:'♜',c:'w'}, a1:{s:'♜',c:'w'}, d1:{s:'♛',c:'w'},
        c1:{s:'♝',c:'w'}, b1:{s:'♞',c:'w'}, f3:{s:'♞',c:'w'}, c4:{s:'♝',c:'w'},
        a2:{s:'♟',c:'w'}, b2:{s:'♟',c:'w'}, c2:{s:'♟',c:'w'}, d4:{s:'♟',c:'w'},
        e4:{s:'♟',c:'w'}, f2:{s:'♟',c:'w'}, g2:{s:'♟',c:'w'}, h2:{s:'♟',c:'w'}
      },
      cyan: ['d4','e4','d5','e5','f1','g1'],
      danger: [],
      caption: 'Droomstart: pionnen in het centrum, Paard & Loper actief en Koning veilig gerokeerd!'
    }
  },
  {
    id: 13,
    piece: '⚡',
    title: 'Twee Vliegen in Eén Klap',
    subtitle: 'De Slimme Truc: De Vork',
    duration: '15–20 min',
    minutes: 18,
    gameName: 'Vork-Jacht & Halve-Armee Duel',
    steps: [
      '<strong>1. De Koninklijke Vork (5 min):</strong> Zet het voorbeeld op het bord: wit Paard op b5, zwarte Koning op e8, zwarte Toren op a8. Vraag: <em>Naar welk veld kan het Paard springen om ZOWEL de Koning schaak te zetten ALS de Toren aan te vallen?</em> (Antwoord: <strong>c7</strong>! Zwart móét de Koning redden, dus de Toren is gratis buit!).',
      '<strong>2. Nog 2 Vorken (4 min):</strong> Doe hetzelfde met een witte pion die tegelijk twee zwarte stukken aanvalt, en met een witte Dame die tegelijk Koning en een losse Toren aanvalt.',
      '<strong>3. Halve-Armee Duel (10 min):</strong> Speel een echte partij tot schaakmat met: Koning, Dame, 1 Toren, 1 Loper, 1 Paard en 6 pionnen per kant. Elke geslaagde dubbele aanval geeft een extra "High Five Bonus"!'
    ],
    tips: [
      'Het Paard is de ultieme ninja voor dubbele aanvallen — bijna niemand ziet hem aankomen!',
      'Twee dingen tegelijk aanvallen = je tegenstander kan er maar één redden.'
    ],
    why: 'Omdat je zoon snel weg is met dingen, is de Vork de eerste échte schaaktactiek. Dit is het moment waarop kinderen voelen dat ze hun tegenstander te slim af kunnen zijn.',
    bonus: 'Laat hém zelf een vork-puzzeltje op het bord verzinnen dat papa moet oplossen!',
    board: {
      pieces: {
        c7: { s: '♞', c: 'w' },
        e8: { s: '♚', c: 'b' },
        a8: { s: '♜', c: 'b' },
        e1: { s: '♚', c: 'w' }
      },
      cyan: ['c7'],
      danger: ['e8','a8'],
      caption: 'BOOM! Paard op c7 valt tegelijk Koning (e8) en Toren (a8) aan. Een echte Vork!'
    }
  },
  {
    id: 14,
    piece: '👑',
    title: 'THE BIG HEIST: De Grote Finale',
    subtitle: 'Je Eerste Volledige Schaakpartij!',
    duration: '20–25 min',
    minutes: 25,
    gameName: 'Volledige Partij (32 Stukken)',
    steps: [
      '<strong>1. Zelf het bord opzetten (4 min):</strong> Laat hém vandaag alle 32 stukken opzetten! Controleer samen: <em>wit veld rechtsonder</em>, Torens in de hoeken, dan Paarden, dan Lopers, en de <strong>Dame op haar eigen kleur</strong> (witte Dame op licht veld d1, zwarte Dame op donker veld d8).',
      '<strong>2. De Grote Partij (20 min):</strong> Jullie spelen een echte schaakpartij van begin tot eind! Geef hem vooraf <strong>3 Tijdmachine-Fiches</strong> (daarmee mag hij een blunder terugdraaien als hij hem ziet) of speel als papa zonder je eigen Dame om het spannend te houden.',
      '<strong>3. Huldiging:</strong> Na de partij klikken jullie samen op <em>Missie Voltooid</em> en mag hij zich officieel <strong>LEONIDA GRANDMASTER</strong> noemen!'
    ],
    tips: [
      'Check elke beurt: 1) Wat bedreigt papa? 2) Staat mijn zet veilig? 3) Kan ik iets gratis slaan of schaak geven?',
      'Rustig denken is slimmer dan supersnel schuiven!'
    ],
    why: 'Alles uit de afgelopen 2 weken komt nu samen: opstelling, opening, stukwaarde, veilig slaan, tactiek, schaak en schaakmat. Hij kan nu écht schaken!',
    bonus: 'Vanaf nu kunnen jullie wekelijks een "Revanch-match" spelen: elke keer als hij van papa wint (met handicap), krijgt papa er volgend potje weer een stuk bij!',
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
      cyan: ['d1','d8'],
      danger: [],
      caption: 'Alle 32 stukken klaar! Onthoud: witte Dame op licht (d1), zwarte Dame op donker (d8).'
    }
  }
];

const RANKS = [
  { min: 0,  title: 'STREET ROOKIE',       stars: 0 },
  { min: 2,  title: 'BOARD SCOUT',         stars: 1 },
  { min: 5,  title: 'PAWN HUSTLER',        stars: 2 },
  { min: 8,  title: 'VICE TACTICIAN',      stars: 3 },
  { min: 11, title: 'CHECKMATE BOSS',      stars: 4 },
  { min: 14, title: 'LEONIDA GRANDMASTER', stars: 5 }
];

// STATE
let state = loadState();
let currentMissionId = null;
let timerInterval = null;
let timerSecondsLeft = 0;
let timerRunning = false;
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

// DATE HELPERS (Local Timezone safe)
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
  const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
  return d;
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
  const isCompleted = state.completed.includes(mission.id);
  if (isCompleted) return { status: 'completed', reason: '' };

  // Must finish previous mission first
  if (index > 0 && !state.completed.includes(mission.id - 1)) {
    return {
      status: 'locked',
      reason: `Voltooi eerst Missie ${mission.id - 1}`
    };
  }

  // Date lock check (if enabled)
  const mDate = getMissionDate(index);
  const mYMD = toYMD(mDate);
  const todayYMD = getTodayYMD();

  if (state.dateLock && todayYMD < mYMD) {
    return {
      status: 'locked',
      reason: `Ontgrendelt op ${formatShortDate(mDate)}`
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
  document.getElementById('progressText').textContent = `${count} / ${MISSIONS.length} Missies voltooid`;
  document.getElementById('todayBadge').textContent = `Vandaag: ${formatShortDate(new Date())}`;

  // Rank & stars
  let currentRank = RANKS[0];
  for (const r of RANKS) {
    if (count >= r.min) currentRank = r;
  }
  document.getElementById('rankTitle').textContent = currentRank.title;

  const stars = document.querySelectorAll('#starsBox span');
  stars.forEach((s, i) => {
    s.classList.toggle('lit', i < currentRank.stars);
  });

  const pill = document.getElementById('lockModePill');
  pill.textContent = state.dateLock ? '🔒 Dag-slot AAN' : '🔓 Vrij tempo (Ouder)';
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
        <span class="day-pill">MISSIE ${String(m.id).padStart(2, '0')}</span>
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

// RENDER MINI CHESSBOARD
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

      if (boardData.cyan && boardData.cyan.includes(coord)) {
        sq.classList.add('hl-cyan');
      }
      if (boardData.danger && boardData.danger.includes(coord)) {
        sq.classList.add('hl-danger');
      }

      const piece = boardData.pieces && boardData.pieces[coord];
      if (piece) {
        const span = document.createElement('span');
        span.textContent = piece.s;
        span.className =
          piece.c === 'w' ? 'piece-w' : piece.c === 'b' ? 'piece-b' : 'piece-coin';
        sq.appendChild(span);
      }

      el.appendChild(sq);
    }
  }
}

// MISSION MODAL
function openMissionModal(m, idx) {
  currentMissionId = m.id;
  const mDate = getMissionDate(idx);
  const isDone = state.completed.includes(m.id);

  document.getElementById('mBadge').textContent = `MISSIE ${String(m.id).padStart(2, '0')}`;
  document.getElementById('mDate').textContent = formatShortDate(mDate);
  document.getElementById('mPieceIcon').textContent = m.piece;
  document.getElementById('mTitle').textContent = m.title;
  document.getElementById('mSubtitle').textContent = m.subtitle;
  document.getElementById('mDuration').textContent = m.duration;
  document.getElementById('mGameName').textContent = m.gameName;
  document.getElementById('mBoardCaption').textContent = m.board.caption;
  document.getElementById('mWhy').textContent = m.why;
  document.getElementById('mBonus').textContent = m.bonus;

  document.getElementById('mGameSteps').innerHTML = m.steps
    .map((s) => `<p>${s}</p>`)
    .join('');

  document.getElementById('mTips').innerHTML = m.tips
    .map((t) => `<li>${t}</li>`)
    .join('');

  renderMiniBoard(m.board);
  setupTimer(m.minutes);

  const btn = document.getElementById('completeMissionBtn');
  if (isDone) {
    btn.textContent = '✅ MISSIE AL VOLTOOID (KLIK OM OPNIEUW TE VIEREN)';
    btn.classList.add('done-state');
  } else {
    btn.textContent = '✅ MISSIE VOLTOOID!';
    btn.classList.remove('done-state');
  }

  document.getElementById('missionModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeMissionModal() {
  stopTimer();
  document.getElementById('missionModal').classList.add('hidden');
  document.body.style.overflow = '';
}

// TIMER
function setupTimer(minutes) {
  stopTimer();
  timerSecondsLeft = minutes * 60;
  updateTimerDisplay();
  document.getElementById('timerToggleBtn').textContent = 'Start';
}

function updateTimerDisplay() {
  const m = String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0');
  const s = String(timerSecondsLeft % 60).padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;
}

function toggleTimer() {
  if (timerRunning) {
    stopTimer();
    document.getElementById('timerToggleBtn').textContent = 'Hervat';
  } else {
    if (timerSecondsLeft <= 0) {
      const m = MISSIONS.find((x) => x.id === currentMissionId);
      timerSecondsLeft = (m ? m.minutes : 15) * 60;
    }
    timerRunning = true;
    document.getElementById('timerToggleBtn').textContent = 'Pauze';
    timerInterval = setInterval(() => {
      timerSecondsLeft--;
      updateTimerDisplay();
      if (timerSecondsLeft <= 0) {
        stopTimer();
        playChime(true);
        showToast('⏱️ Tijd is om! Super goed gespeeld!');
        document.getElementById('timerToggleBtn').textContent = 'Start';
      }
    }, 1000);
  }
}

function stopTimer() {
  timerRunning = false;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

// COMPLETE MISSION + GTA ANIMATION
function completeCurrentMission() {
  if (!currentMissionId) return;
  const alreadyDone = state.completed.includes(currentMissionId);
  if (!alreadyDone) {
    state.completed.push(currentMissionId);
    saveState();
  }

  closeMissionModal();
  renderAll();
  triggerMissionPassed(currentMissionId);
}

function triggerMissionPassed(id) {
  const overlay = document.getElementById('passedOverlay');
  const sub = document.getElementById('passedSub');

  if (id === MISSIONS.length) {
    sub.textContent = '👑 ALLE 14 MISSIES VOLTOOID! JE BENT EEN SCHAAKBAAS!';
  } else if (state.dateLock) {
    const nextDate = getMissionDate(id);
    const nextYMD = toYMD(nextDate);
    sub.textContent =
      getTodayYMD() >= nextYMD
        ? `Missie ${id + 1} is nu ontgrendeld!`
        : `Missie ${id + 1} ontgrendelt op ${formatShortDate(nextDate)}!`;
  } else {
    sub.textContent = `Missie ${id + 1} staat nu voor je klaar!`;
  }

  overlay.classList.remove('hidden');
  playChime(false);

  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 2700);
}

// WEB AUDIO RETRO GTA CHIME
function playChime(isTimerEnd) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = isTimerEnd
      ? [523.25, 659.25, 783.99]
      : [261.63, 329.63, 392.0, 523.25, 659.25];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isTimerEnd ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.46);
    });
  } catch (e) {
    // Audio optional
  }
}

// PARENT PANEL
function openParentModal() {
  const a = Math.floor(Math.random() * 5) + 6; // 6..10
  const b = Math.floor(Math.random() * 5) + 4; // 4..8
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
  toastTimeout = setTimeout(() => t.classList.add('hidden'), 2800);
}

// EVENT LISTENERS
document.getElementById('closeModalBtn').addEventListener('click', closeMissionModal);
document.getElementById('modalBackdrop').addEventListener('click', closeMissionModal);
document.getElementById('timerToggleBtn').addEventListener('click', toggleTimer);
document.getElementById('timerResetBtn').addEventListener('click', () => {
  const m = MISSIONS.find((x) => x.id === currentMissionId);
  setupTimer(m ? m.minutes : 15);
});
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
  if (confirm('Weet je zeker dat je alle voltooide missies wilt wissen?')) {
    state.completed = [];
    saveState();
    renderAll();
    closeParentModal();
    showToast('🗑️ Voortgang gereset naar Missie 1');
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
