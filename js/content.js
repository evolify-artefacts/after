/* AFTER. — registre de contenu : modes, variables typées, cartes normalisées, validateur */
(function () {
  'use strict';
  const AXES = ['h', 's', 'p', 'g', 'd', 'a', 'c'];
  const THEMES = ['ex', 'am', 'se', 'ar', 'fa', 'tr', 'ph', 're', 'sc', 'em'];

  /* cast : solo = une personne répond · pair = deux joueurs · self = {A} est la personne visée · group = toute la table */
  const MODES = {
    tod: { col: '#FF91B6', min: 2, cast: 'solo', decks: ['truth', 'action'], w: 1.3, name: ['Action ou Vérité', 'Truth or Dare'], desc: ['Choisis ton camp. Ou laisse faire le hasard.', 'Pick a side. Or let fate do it.'] },
    coin: { col: '#FFD568', min: 3, cast: 'solo', all: 1, decks: ['coin'], w: 1.1, name: ['Le jeu de la pièce', 'The coin game'], desc: ['Question secrète, réponse à voix haute, pile ou face.', 'Secret question, spoken answer, heads or tails.'] },
    bottle: { col: '#8BE1C5', min: 2, cast: 'pair', decks: ['bottle', 'truth', 'action', 'story', 'duel'], w: .8, name: ['La bouteille', 'Spin the bottle'], desc: ['Elle tourne, elle choisit. Sans contact.', 'It spins, it picks. No contact.'] },
    wyr: { col: '#758BFF', min: 2, cast: 'group', decks: ['wyr'], w: 1, name: ['Tu préfères ?', 'Would you rather'], desc: ['Deux options. Aucune bonne.', 'Two options. Neither is good.'] },
    who: { col: '#D5F875', min: 3, cast: 'group', decks: ['who'], w: 1.2, name: ['Qui pourrait ?', 'Who could?'], desc: ['Tout le monde pointe quelqu’un à 3.', 'Everyone points at someone on 3.'] },
    price: { col: '#8BE1C5', min: 2, cast: 'group', decks: ['price'], w: .9, name: ['Pour combien ?', 'How much?'], desc: ['Chacun son prix, révélé ensemble.', 'Everyone has a price. Reveal together.'] },
    never: { col: '#FF926B', min: 2, cast: 'group', decks: ['never'], w: 1, name: ['Je n’ai jamais', 'Never have I ever'], desc: ['Doigt levé si tu l’as fait.', 'Hand up if you have.'] },
    lie: { col: '#BEA1FF', min: 2, cast: 'solo', decks: ['lie'], w: .5, name: ['Trois vérités, un mensonge', 'Three truths, one lie'], desc: ['Qui ment le mieux ici ?', 'Who’s the best liar here?'] },
    duel: { col: '#FF926B', min: 2, cast: 'pair', decks: ['duel'], w: 1, name: ['Duel', 'Duel'], desc: ['Deux joueurs, un seul gagnant.', 'Two players, one winner.'] },
    flag: { col: '#FF91B6', min: 2, cast: 'group', decks: ['flag'], w: 1, name: ['Red flag / Green flag', 'Red flag / Green flag'], desc: ['Vert, beige, rouge. Défends-toi.', 'Green, beige, red. Defend yourself.'] },
    rank: { col: '#758BFF', min: 2, cast: 'solo', decks: ['rank'], w: .8, name: ['Classements', 'Rankings'], desc: ['Tout se classe, parfois à l’aveugle.', 'Everything gets ranked, sometimes blind.'] },
    story: { col: '#FFD568', min: 2, cast: 'solo', decks: ['story'], w: 1, name: ['Les dossiers', 'The files'], desc: ['Des histoires vraies, malheureusement.', 'True stories, unfortunately.'] },
    dark: { col: '#FF91B6', min: 2, cast: 'solo', decks: ['dark'], w: 1, name: ['Sous la couette', 'Under the covers'], desc: ['Désir, fantasmes, aveux. Passer est gratuit.', 'Desire, fantasies, confessions. Skipping is free.'] },
    five: { col: '#D5F875', min: 2, cast: 'solo', decks: ['five'], w: .9, name: ['5 secondes', '5 seconds'], desc: ['Trois réponses. Cinq secondes. Panique.', 'Three answers. Five seconds. Panic.'] },
    impostor: { col: '#BEA1FF', min: 3, cast: 'group', decks: [], w: .45, name: ['L’imposteur', 'The impostor'], desc: ['Une personne n’a pas le même mot.', 'One of you has a different word.'] },
    court: { col: '#FFD568', min: 3, cast: 'self', decks: ['court'], w: .5, name: ['Le tribunal', 'The court'], desc: ['Accusation absurde, verdict du groupe.', 'Absurd charges, the group decides.'] },
    deep: { col: '#758BFF', min: 2, cast: 'solo', decks: ['deep'], w: .8, name: ['Deep Talk', 'Deep Talk'], desc: ['Pour apprendre quelque chose de vrai.', 'To learn something true.'] },
    chaos: { col: '#D5F875', min: 2, cast: 'group', decks: [], w: 0, name: ['Chaos Mix', 'Chaos Mix'], desc: ['Tous les modes, et plus d’événements.', 'Every mode, plus more events.'] },
    hot: { col: '#FF926B', min: 2, cast: 'group', decks: ['hot'], w: .8, bonus: 1, name: ['Hot Takes', 'Hot Takes'], desc: ['D’accord ? De 1 à 10.', 'Agree? From 1 to 10.'] },
    yesno: { col: '#8BE1C5', min: 2, cast: 'group', decks: ['yesno'], w: .8, bonus: 1, name: ['Sans débattre', 'No debate'], desc: ['Oui ou non. Aucun contexte autorisé.', 'Yes or no. No context allowed.'] },
    clash: { col: '#FF926B', min: 3, cast: 'pair', decks: ['clash'], w: 1.1, bonus: 1, name: ['Le clash', 'The clash'], desc: ['20 secondes chacun, la table tranche.', '20 seconds each, the table decides.'] },
    point: { col: '#FF926B', min: 3, cast: 'group', decks: ['point'], w: 1.8, bonus: 1, name: ['À 3, on pointe !', 'Point on three!'], desc: ['« La personne qui a déjà… » 3, 2, 1 : tout le monde pointe.', '“Who has already…” 3, 2, 1: everyone points.'] },
    move: { col: '#8BE1C5', min: 3, cast: 'group', decks: ['move'], w: 1.4, bonus: 1, name: ['Bouge !', 'Move!'], desc: ['Lève-toi si… Change de place si… Tout se voit.', 'Stand up if… Swap seats if… Everyone sees.'] },
    anon: { col: '#BEA1FF', min: 3, cast: 'group', decks: ['anon'], w: 1.2, bonus: 1, name: ['Qui a écrit ça ?', 'Who wrote that?'], desc: ['Confessions anonymes. Trouvez l’auteur.', 'Anonymous confessions. Find the author.'] },
    fill: { col: '#D5F875', min: 3, cast: 'group', decks: ['fill'], w: 1.6, bonus: 1, name: ['La phrase à trou', 'Fill in the blank'], desc: ['Chacun écrit la fin, la table élit la meilleure.', 'Everyone writes the ending, the table picks the best.'] },
    judge: { col: '#FFD568', min: 3, cast: 'self', all: 1, decks: ['judge'], w: 1.3, bonus: 1, name: ['Le chouchou', 'The favourite'], desc: ['On écrit tous sur toi. Tu choisis la meilleure.', 'We all write about you. You pick the best.'] },
    bazar: { col: '#FF926B', min: 3, cast: 'group', decks: ['bazar'], w: 1.3, bonus: 1, name: ['Le grand bazar', 'Total mayhem'], desc: ['Cartes express. Ça tombe, et ça fait des gages.', 'Quick-fire cards. Someone’s taking a forfeit.'] },
    guess: { col: '#BEA1FF', min: 3, cast: 'self', decks: ['guess'], w: .5, bonus: 1, name: ['Devine ma réponse', 'Guess my answer'], desc: ['Qui te connaît vraiment ?', 'Who really knows you?'] }
  };
  const DECK_MODE = { truth: 'tod', action: 'tod' };
  const QUOTAS = { truth: 60, action: 50, coin: 40, wyr: 45, who: 60, price: 30, never: 60, lie: 20, duel: 20, flag: 40, rank: 15, story: 30, dark: 80, five: 25, court: 12, deep: 18 };

  /* consignes par paquet : [fr, en] ; durée indicative en secondes ; interaction attendue */
  /* ——— les familles : une famille = un seul jeu, un nom, une couleur, un paquet. « x » : la variante, une carte sur cinq au plus ——— */
  const GROUPS = [
    { k: 'pointe', mk: 'point', x: 'coin', col: '#FF926B', m: ['point', 'who', 'coin'], name: ['On se désigne', 'Point the finger'], desc: ['3, 2, 1, tout le monde pointe quelqu’un.', '3, 2, 1, everyone points at someone.'] },
    { k: 'verite', mk: 'tod', x: 'bottle', col: '#FF91B6', m: ['tod', 'bottle'], name: ['Action ou Vérité', 'Truth or Dare'], desc: ['Chacun son tour, ou à la bouteille.', 'Take turns, or let the bottle pick.'] },
    { k: 'jamais', mk: 'never', x: 'move', col: '#8BE1C5', m: ['never', 'move'], name: ['Je n’ai jamais', 'Never have I ever'], desc: ['Un doigt levé, une chaise qui bouge : tout se voit.', 'A raised finger, a chair that moves: it all shows.'] },
    { k: 'camp', mk: 'wyr', x: 'price', col: '#758BFF', m: ['wyr', 'yesno', 'flag', 'hot', 'price'], name: ['Choisis ton camp', 'Pick a side'], desc: ['Dilemmes, oui ou non, red flags, pour combien.', 'Dilemmas, yes or no, red flags, how much.'] },
    { k: 'couette', mk: 'dark', col: '#FF91B6', m: ['dark'], name: ['Sous la couette', 'Under the covers'], desc: ['Désir, fantasmes, aveux. Passer est gratuit.', 'Desire, fantasies, confessions. Skipping is free.'] },
    { k: 'ring', mk: 'clash', x: 'court', col: '#FFD568', m: ['clash', 'duel', 'court'], name: ['Le ring', 'The ring'], desc: ['Deux joueurs s’affrontent, la table tranche.', 'Two players face off, the table decides.'] },
    { k: 'plume', mk: 'anon', x: 'guess', col: '#BEA1FF', m: ['anon', 'fill', 'judge', 'guess'], name: ['Écrit en secret', 'Written in secret'], desc: ['Chacun écrit, on lit tout, on démasque.', 'Everyone writes, we read it all, then unmask.'] },
    { k: 'bazar', mk: 'bazar', x: 'rank', col: '#D5F875', m: ['bazar', 'five', 'rank'], name: ['Le grand bazar', 'Total mayhem'], desc: ['Vite, on répond, on classe, on prend un gage.', 'Quick answers, rankings and forfeits.'] },
    { k: 'dossiers', mk: 'story', col: '#FF926B', m: ['story', 'deep'], name: ['Les dossiers', 'The files'], desc: ['Histoires vraies et questions qui comptent.', 'True stories and questions that matter.'] },
    { k: 'bluff', mk: 'impostor', col: '#8BE1C5', m: ['impostor', 'lie'], name: ['Les menteurs', 'The liars'], desc: ['Un imposteur, un mensonge : à vous de trouver.', 'An impostor, a lie: find them.'] }
  ];
  /* chaque mécanique porte le nom et la couleur de son jeu ; « one » garde le nom de la mécanique pour les cartes perso */
  GROUPS.forEach(g => g.m.forEach(m => { const o = MODES[m]; o.fam = g.k; o.one = o.name; o.name = g.name; o.desc = g.desc; o.col = g.col; }));
  MODES.chaos.fam = 'chaos';

  const DECKS = {
    truth: { inst: ['Réponds à voix haute.', 'Answer out loud.'], dur: 60, act: 'answer' },
    action: { inst: ['Le groupe juge la performance.', 'The group judges the performance.'], dur: 60, act: 'perform' },
    coin: { inst: ['Réponds par le prénom de quelqu’un, à voix haute.', 'Answer with someone’s name, out loud.'], dur: 75, act: 'coin' },
    wyr: { inst: ['Un vote chacun. Touchez votre camp.', 'One vote each. Tap your side.'], dur: 60, act: 'ab' },
    point: { inst: ['3, 2, 1 : pointez tous quelqu’un en même temps.', '3, 2, 1: everyone points at the same time.'], dur: 40, act: 'player' },
    move: { inst: ['Tout le monde bouge en même temps. On ne ment pas, on regarde autour de soi.', 'Everybody moves at once. No lying. Have a good look around.'], dur: 45, act: 'talk' },
    who: { inst: ['À 3, tout le monde pointe quelqu’un.', 'On 3, everyone points at someone.'], dur: 40, act: 'player' },
    price: { inst: ['Chacun annonce son montant. Argent fictif, honnêteté réelle.', 'Everyone names a price. Fake money, real honesty.'], dur: 60, act: 'amount' },
    never: { inst: ['Doigt levé si tu l’as déjà fait.', 'Hand up if you have.'], dur: 40, act: 'never' },
    lie: { inst: ['Énonce quatre affirmations. Une seule est fausse.', 'Make four statements. Only one is false.'], dur: 180, act: 'lie' },
    duel: { inst: ['Une minute, puis le groupe vote.', 'One minute, then the group votes.'], dur: 90, act: 'duel' },
    flag: { inst: ['Une réponse par personne. Défendez-la.', 'One answer each. Defend it.'], dur: 50, act: 'flag' },
    rank: { inst: ['Glisse les éléments ou utilise les flèches.', 'Drag the items or use the arrows.'], dur: 90, act: 'rank' },
    story: { inst: ['Prends ton temps, les détails comptent.', 'Take your time, details matter.'], dur: 120, act: 'answer' },
    dark: { inst: ['Réponds seulement si tu en as envie.', 'Only answer if you feel like it.'], dur: 75, act: 'answer' },
    five: { inst: ['Trois réponses avant la fin du chrono.', 'Three answers before time runs out.'], dur: 20, act: 'timer' },
    court: { inst: ['Accusation, défense, puis verdict.', 'Prosecution, defence, then a verdict.'], dur: 180, act: 'court' },
    deep: { inst: ['Écoutez jusqu’au bout.', 'Listen all the way through.'], dur: 120, act: 'answer' },
    hot: { inst: ['1 = pas du tout d’accord, 10 = évidemment.', '1 = no way, 10 = obviously.'], dur: 60, act: 'scale' },
    yesno: { inst: ['Tout le monde répond en même temps. Interdit de se justifier.', 'Everyone answers at once. No explaining.'], dur: 25, act: 'yesno' },
    guess: { inst: ['Réponse secrète, puis chacun tente de deviner.', 'Secret answer, then everyone guesses.'], dur: 120, act: 'guess' },
    clash: { inst: ['20 secondes chacun. Interdit d’interrompre, autorisé de soupirer.', '20 seconds each. No interrupting, sighing allowed.'], dur: 90, act: 'clash' },
    anon: { inst: ['Chacun écrit en secret. Ensuite, on cherche qui.', 'Everyone writes in secret. Then we work out who.'], dur: 180, act: 'anon' },
    fill: { inst: ['Écrivez la suite en secret. Ensuite, on vote pour la meilleure.', 'Write the ending in secret. Then vote for the best.'], dur: 120, act: 'fill' },
    judge: { inst: ['Tout le monde écrit une réponse, sauf la personne visée. C’est elle qui choisit la meilleure.', 'Everyone writes an answer except the person it’s about. They pick the best one.'], dur: 120, act: 'judge' },
    bazar: { inst: ['Lisez, faites, assumez. Un gage peut toujours se refuser.', 'Read it, do it, own it. You can always refuse a forfeit.'], dur: 45, act: 'gage' },
    bottle: { inst: ['Avec des mots, uniquement.', 'Words only.'], dur: 60, act: 'answer' }
  };
  const FOLLOW = {
    point: [['La personne désignée répond : vrai ou faux ?', 'The chosen one answers: true or false?'], ['Chacun dit pourquoi, en une phrase.', 'Everyone says why, in one sentence.'], ['La personne désignée relance : qui pointe-t-elle, elle ?', 'The chosen one points back: who’s their pick?']],
    move: [['La personne qui a bougé en premier raconte.', 'Whoever moved first tells the story.'], ['Quelqu’un a menti. Désignez qui.', 'Somebody lied. Point at them.'], ['La personne qui a hésité s’explique.', 'Whoever hesitated explains.']],
    truth: [['Et si on demandait à quelqu’un d’autre ici, la réponse serait la même ?', 'Would anyone else here give the same answer about you?'], ['Quel détail viens-tu de passer sous silence ?', 'What detail did you just skip?'], ['Tu le referais ?', 'Would you do it again?']],
    story: [['Qui d’autre était là, et que raconterait cette personne ?', 'Who else was there, and what would they say?'], ['À quel moment as-tu compris que ça partait mal ?', 'When did you realise it was going wrong?'], ['Quelle est la partie que tu racontes rarement ?', 'Which part do you usually leave out?']],
    deep: [['Depuis quand penses-tu ça ?', 'How long have you felt that way?'], ['Qui d’autre le sait ?', 'Who else knows?'], ['Quelqu’un ici a vécu la même chose ?', 'Has anyone here been through the same?']],
    dark: [['Et aujourd’hui, tu répondrais pareil ?', 'Would you say the same today?'], ['Leçon retenue, ou pas du tout ?', 'Lesson learned, or not at all?']],
    never: [['Une anecdote ? Facultative, mais attendue.', 'Got a story? Optional, but expected.']],
    hot: [['La personne la plus isolée prend la parole.', 'Whoever’s most alone in their score takes the floor.']],
    flag: [['Quelqu’un ici fait exactement ça. Qui ?', 'Someone here does exactly this. Who?']]
  };

  /* les relances en plus, voir cards-27.js */
  for (const k in window.AFTER_FOLLOW || {}) FOLLOW[k] = (FOLLOW[k] || []).concat(window.AFTER_FOLLOW[k]);

  /* ——— Listes typées : chaque valeur entre dans la phrase sans accord à recalculer ——— */
  const V = s => s.trim().split('\n').map(l => l.split('|'));
  const VARS = {
    AMOUNT: V(`3 €|€3
47 €|€47
200 €|€200
1 500 €|€1,500
12 000 €|€12,000
80 000 €|€80,000
2 millions d’euros|€2 million`),
    DURATION: V(`dix minutes|ten minutes
une nuit entière|one whole night
trois jours|three days
une semaine|a week
un mois entier|an entire month
six mois|six months
sept ans|seven years`),
    LOCATION: V(`au fond d’un bus de nuit|at the back of a night bus
dans un phare abandonné|in an abandoned lighthouse
sur une aire d’autoroute|at a motorway service station
dans un magasin de matelas|in a mattress shop
dans un musée du bouton|in a button museum
sur une île sans réseau|on an island with no signal
au milieu d’une fête de village|in the middle of a village fair
dans un ascenseur très lent|in a very slow lift
sur le parking d’un supermarché|in a supermarket car park
dans un château mal chauffé|in a badly heated castle
au milieu d’un champ de maïs|in the middle of a cornfield
dans un spa pour chiens|in a dog spa`),
    SOCIAL_SITUATION: V(`un escape game sans solution|an escape room with no solution
un mariage où tout le monde est en froid|a wedding where nobody’s on speaking terms
un séminaire de cohésion en forêt|a team-building retreat in the woods
un dîner de voisins interminable|an endless dinner with the neighbours
un cours de danse pour débutants très sûrs d’eux|a dance class for very confident beginners
un karaoké sans musique|a karaoke night with no music
une visite guidée de quatre heures|a four-hour guided tour
une réunion de copropriété|a residents’ meeting
un brunch en silence|a silent brunch
une fête où personne ne connaît l’hôte|a party where nobody knows the host
un atelier de poterie compétitif|a competitive pottery workshop
un vernissage incompréhensible|a baffling gallery opening`),
    OBJECT: V(`un grille-pain connecté|a smart toaster
une statue de flamant rose|a flamingo statue
un trampoline d’intérieur|an indoor trampoline
un aspirateur très bavard|a very chatty vacuum cleaner
une armure médiévale|a suit of medieval armour
un distributeur de fromage|a cheese dispenser
un poisson en peluche géant|a giant stuffed fish
un parapluie à deux places|a two-seater umbrella
une cloche d’église|a church bell
un gong|a gong
un portrait à l’huile d’un parfait inconnu|an oil portrait of a total stranger
un canoë|a canoe
une boule à neige de deux mètres|a two-metre snow globe
un cactus dépressif|a depressed cactus
un fauteuil qui juge|an armchair that judges you
une collection de clés sans serrure|a collection of keys with no locks`),
    PROFESSION: V(`des dentistes|dentists
des notaires|solicitors
des dresseurs de pigeons|pigeon trainers
des astronautes|astronauts
des professeurs de yoga|yoga teachers
des clowns en grève|clowns on strike
des juges de patinage|figure-skating judges
des agents immobiliers|estate agents
des clowns à la retraite|retired clowns
des apiculteurs|beekeepers
des chauffeurs de taxi|taxi drivers
des philosophes|philosophers`),
    PROFESSION_ONE: V(`astronaute|an astronaut
capitaine de sous-marin|a submarine captain
garde du corps|a bodyguard
pilote de montgolfière|a hot-air balloon pilot
guide de musée|a museum guide
diplomate|a diplomat
coach de sieste|a nap coach
juge de patinage|a figure-skating judge`),
    FICTIONAL_CHARACTER: V(`un vampire en télétravail|a vampire who works from home
une détective à la retraite|a retired detective
un pirate allergique à l’eau|a pirate who’s allergic to water
un fantôme très poli|a very polite ghost
une sorcière en reconversion|a witch changing careers
un super-héros sans assurance|an uninsured superhero
un robot susceptible|a touchy robot
un roi sans royaume|a king without a kingdom
une voyante qui se trompe toujours|a fortune teller who’s always wrong
un extraterrestre en stage|an alien on an internship`),
    PERSONALITY_TRAIT: V(`une confiance en soi injustifiée|unjustified confidence
une passion soudaine pour l’organisation|a sudden passion for organising
un calme inquiétant|a worrying sense of calm
un sens du drame très développé|a highly developed sense of drama
une honnêteté sans filtre|unfiltered honesty
un enthousiasme épuisant|exhausting enthusiasm
une mémoire beaucoup trop précise|an uncomfortably good memory
un besoin maladif d’avoir le dernier mot|a compulsive need to have the last word`),
    ABSURD_SCENARIO: V(`les pigeons prenaient le pouvoir|pigeons took over
le café devenait illégal|coffee became illegal
tout le monde pouvait lire les pensées le mardi|everyone could read minds on Tuesdays
tout le groupe se réveillait dans une comédie musicale|this group woke up inside a musical
Internet s’arrêtait pendant un mois|the internet shut down for a month
les meubles se mettaient à parler|furniture started talking
la gravité faisait grève le week-end|gravity went on strike at weekends
un dragon s’installait dans l’immeuble|a dragon moved into the building
l’argent était remplacé par des compliments|money was replaced by compliments`),
    ABSURD_PROMISE: V(`rendre les lundis facultatifs|make Mondays optional
interdire les réveils|ban alarm clocks
offrir une sieste nationale|introduce a national nap
remplacer les amendes par des câlins|replace fines with hugs
nationaliser les croûtes de pizza|nationalise pizza crusts
autoriser le pyjama partout|legalise pyjamas everywhere
installer des toboggans dans le métro|put slides in the Underground
taxer les réunions inutiles|tax pointless meetings`),
    RED_FLAG: V(`parle de son ex à chaque repas|brings up an ex at every meal
rit quand tu tombes, puis t’aide|laughs when you fall over, then helps
dit « mdr » à voix haute au lieu de rire|says “lol” out loud instead of laughing
ne dit jamais bonjour au chauffeur de bus|never says hello to the bus driver
lit tes messages par-dessus ton épaule|reads your texts over your shoulder
raconte la fin des films|spoils every film
a toujours une meilleure anecdote que toi|always has a better story than yours
met les pieds sur le tableau de bord|puts both feet on the dashboard
applaudit ses propres blagues|applauds their own jokes`),
    GREEN_FLAG: V(`retient tout ce que tu racontes|remembers everything you say
sait s’excuser sans « mais »|knows how to apologise without a “but”
rit de ses propres échecs|laughs at their own failures
te garde la dernière part|saves you the last slice
prévient toujours en cas de retard|always texts when running late
prend soin de tes plantes|takes care of your plants
pose de vraies questions|asks real questions
fait la vaisselle sans l’annoncer|does the dishes without announcing it`),
    EMOTION: V(`une jalousie mal dissimulée|badly hidden jealousy
un enthousiasme de présentateur télé|game-show-host enthusiasm
une nostalgie excessive|excessive nostalgia
une colère très polie|very polite anger
une panique contenue|contained panic
une fierté totalement disproportionnée|wildly disproportionate pride
le calme d’un pilote de ligne|the calm of an airline pilot
une tristesse de fin de série|series-finale sadness`),
    RELATIONSHIP_SCENARIO: V(`deux amis craquent pour la même personne|two friends fall for the same person
ton ami sort avec ton ex|your friend is dating your ex
quelqu’un ne répond plus depuis une semaine|someone hasn’t replied for a week
ton partenaire garde un secret sans gravité|your partner is keeping a harmless secret
un couple d’amis se dispute devant tout le monde|two friends who are dating fight in front of everyone
ton ami change complètement en couple|your friend becomes a different person in a relationship
quelqu’un dit « je t’aime » beaucoup trop tôt|someone says “I love you” way too soon`),
    TIME_PERIOD: V(`au Moyen Âge|in the Middle Ages
dans les années 80|in the 80s
en 2150|in 2150
à la préhistoire|in prehistoric times
à la cour de Versailles|at the court of Versailles
sous l’Empire romain|in Ancient Rome
dans un western|in a Western`),
    RANDOM_CONSTRAINT: V(`sans utiliser le mot « je »|without using the word “I”
en chuchotant|in a whisper
comme un commentateur sportif|like a sports commentator
en ne posant que des questions|using only questions
avec la voix d’un méchant de film|in a film-villain voice
en souriant du début à la fin|smiling from start to finish
avec un accent inventé|in a made-up accent
sans quitter une seule personne des yeux|staring at the same person throughout`),
    IMPROVISATION_TOPIC: V(`les chaussettes orphelines|orphaned socks
une dette de 4 €|a €4 debt
le dernier yaourt|the last yoghurt
un canapé d’occasion|a second-hand sofa
un chien qui parle trop|a dog that talks too much
une recette de famille ratée|a failed family recipe
un secret que tout le monde connaît|a secret everyone knows
une réunion sans raison|a meeting with no purpose`)
  };
  const PLAYER_VARS = ['A', 'B', 'C', 'F', 'M'], SESSION_VARS = ['GROUP', 'TEAM_A', 'TEAM_B'];

  const uniq = a => [...new Set(a)];
  function tokens(txt) {
    const letters = [], vars = [];
    String(txt).replace(/\{([A-Z_]+)(~[^}]*)?\}/g, (_, n) => { (PLAYER_VARS.includes(n) ? letters : vars).push(n); return ''; });
    return { letters: uniq(letters).sort(), vars: uniq(vars).filter(v => !SESSION_VARS.includes(v)), all: uniq(letters.concat(vars)) };
  }

  /* entre collègues, ces mots-là ne passent pas, même sur une carte notée « sage » */
  const CRUDE = /pipi|piss|vomi|crotte|fess|toilettes|grammes|police|p[eé]t[eé]|poil|à poil|\bnue?s?\b|couch[eé]|sexe|sexuel|porno|capote|slip|culotte|caleçon|alcool|ivre|drogue|prison|tromp|enterrement|cadavre|testament|enfer|secte|raciste|curé|baiser|nichon|cul\b|aisselle|ventre|caca|\bmort|tuer|crash|mourir|gros mot|verre|\blit\b|divorc|amoureu|célibataire|crush|urin|pète|dieu|paradis|exorci|commandement|pieds|odeur|draps|tombe\b|anesth|funèbre|identité|épitaphe|volonté|disparaît|insult|volé|cannibal|éméch|renifl|humili|dignité|pantalon|\bpsy\b|hommes|physique|fouill|galerie|déverrouill|dans ses bras|pose ta main|(fait|a) vir[eé]|pire défaut|enfants cachés|parents|as-tu encore peur|sans payer|un corps|jeune fille|sage-femme|médecin|coton-tige|lécher|dégoût|bébé|symptôme|résistance|dictat|gourou|sac de|rein pour|ne supporte pas|accent|crime|cicatrice|blessure|ado(lescen|\b)|pleur/i;
  const isClean = t => !CRUDE.test(t);
  /* normalise une ligne ou une carte perso vers le modèle complet */
  function makeCard(o) {
    const deck = o.deck, d = DECKS[deck], mode = o.mode || DECK_MODE[deck] || deck, cast = MODES[mode].cast;
    const src = o.fr + ' ' + (o.en || o.fr);
    const tk = tokens(src);
    const ax = o.ax, th = o.themes || [], need = { f: th.includes('gf') ? 2 : tk.letters.includes('F') ? 1 : 0, m: th.includes('gm') ? 2 : tk.letters.includes('M') ? 1 : 0 };
    const activeN = cast === 'solo' ? 1 : cast === 'self' ? 1 : cast === 'pair' ? (deck === 'bottle' ? 2 : 2) : 0;
    const extra = cast === 'solo' || cast === 'group' ? tk.letters.length : Math.max(0, tk.letters.length - activeN);
    const flirt = o.variant === 'flirt' || o.id === 'c45';
    const playersItems = !!(o.itemsFr && o.itemsFr[0] === '@players');
    return {
      id: o.id, deck, mode, fr: o.fr, en: o.en || o.fr, instFr: d.inst[0], instEn: d.inst[1],
      activeN, extra, minPlayers: Math.max(MODES[mode].min, activeN + extra, playersItems ? 3 : 2),
      ax, themes: th.filter(x => x !== 'gf' && x !== 'gm' && x !== 'wk'), work: th.includes('wk'), clean: ax.s === 0 && ax.p <= 3 && ax.g <= 3 && !flirt && !['se', 'ex', 'am'].some(x => th.includes(x)) && !CRUDE.test(o.fr), need: need.f || need.m ? need : null, letters: tk.letters, vars: tk.vars,
      constraints: { castDistinct: true, everyoneMustAllow: cast === 'group' || !!MODES[mode].all, needsPlayers: activeN + extra },
      interaction: d.act, duration: d.dur, followups: FOLLOW[deck] || [],
      consent: flirt ? 'flirt' : ax.s >= 3 ? 'dark' : ax.s >= 1 ? 'intimate' : ax.a >= 3 ? 'physical' : 'none',
      flirt, weight: o.weight || 1, variant: o.variant || null, itemsFr: o.itemsFr || null, itemsEn: o.itemsEn || null, blind: !!o.blind,
      custom: !!o.custom, pack: o.pack || null, proc: !!o.proc
    };
  }
  const parseAx = s => { const r = {}; AXES.forEach((k, i) => r[k] = +s[i]); return r; };

  function build() {
    const cards = [];
    for (const key in window.AFTER_RAW) {
      const deck = key.replace(/^x\d+_/, ''); /* x3_dark : paquet complémentaire du paquet dark */
      for (const line of window.AFTER_RAW[key].trim().split('\n')) {
        if (!line) continue; const f = line.split('|');
        const o = { id: f[0], deck, fr: f[1], en: f[2], ax: parseAx(f[3]), themes: (f[4] || '').split(',').filter(Boolean) };
        if (deck === 'rank') { o.itemsFr = f[5].split(';'); o.itemsEn = f[6].split(';'); o.blind = f[7] === 'blind'; }
        if (deck === 'bottle') o.variant = f[5];
        if (deck === 'proc') { o.deck = f[5]; o.proc = true; }
        cards.push(makeCard(o));
      }
    }
    return cards;
  }
  const CARDS = build();
  const BY_ID = new Map(CARDS.map(c => [c.id, c]));

  /* ——— texte ——— */
  const VOWEL = /^[aeiouyàâäéèêëîïôöùûüœæAEIOUYÀÂÄÉÈÊËÎÏÔÖÙÛÜŒÆ]/;
  function nbsp(s) { return s.replace(/ ([?!:;»€])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }
  /* env : {lang, name(pid), gender(pid), map:{A:pid}, vars:{OBJECT:3}, group, teamA, teamB} */
  function resolve(txt, env) {
    const L = env.lang === 'en' ? 1 : 0;
    const val = (n) => {
      if (PLAYER_VARS.includes(n)) return env.map && env.map[n] != null ? env.name(env.map[n]) : null;
      if (n === 'GROUP') return env.group || (L ? 'the group' : 'le groupe');
      if (n === 'TEAM_A') return env.teamA || (L ? 'Team Left' : 'l’équipe Gauche');
      if (n === 'TEAM_B') return env.teamB || (L ? 'Team Right' : 'l’équipe Droite');
      const list = VARS[n]; if (!list) return null;
      return list[((env.vars && env.vars[n]) || 0) % list.length][L];
    };
    let s = String(txt);
    if (!L) s = s.replace(/\b([Dd]e|[Qq]ue) \{([A-Z_]+)\}/g, (m, w, n) => { const v = val(n); return v && VOWEL.test(v) ? w.slice(0, -1) + '’' + v : w + ' ' + (v == null ? '…' : v); });
    s = s.replace(/\{([A-Z_]+)(?:~([^~}]*)~([^~}]*)~([^}]*))?\}/g, (m, n, a, b, c) => {
      const v = val(n); if (a === undefined) return v == null ? '…' : v;
      const g = env.gender ? env.gender(env.map[n]) : ''; return (v == null ? '…' : v) + ' ' + (g === 'm' ? a : g === 'f' ? b : c);
    });
    return L ? s : nbsp(s);
  }

  /* ——— comptage honnête des variantes ——— */
  function stats(cards) {
    cards = cards || CARDS;
    const quota = cards.filter(c => !c.proc && !c.custom && QUOTAS[c.deck]);
    const tpl = cards.filter(c => c.vars.length);
    const combos = c => c.vars.reduce((n, v) => n * VARS[v].length, 1);
    const perms = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= (n - i); return r; };
    const sem = tpl.reduce((n, c) => n + combos(c), 0), sorted = tpl.map(c => [c.id, combos(c)]).sort((a, b) => b[1] - a[1]);
    let named = 0; cards.forEach(c => { if (c.letters.length) named += combos(c) * perms(6, c.letters.length); });
    return { originals: quota.length, bonus: cards.filter(c => !c.proc && !QUOTAS[c.deck] && !c.custom).length, proc: cards.filter(c => c.proc).length, templates: tpl.length, withNames: cards.filter(c => c.letters.length).length, semantic: sem, top: sorted.slice(0, 5), named6: named, total: cards.length, words: window.AFTER_WORDS.length };
  }

  /* ——— validateur ——— */
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length > 3); }
  function validate(cards) {
    cards = cards || CARDS;
    const out = []; const add = (k, ok, info) => out.push({ k, ok, info: info || '' });
    const q = cards.filter(c => !c.proc && !c.custom && QUOTAS[c.deck]);
    add('count', q.length >= 500, q.length + ' / 500');
    const ids = cards.map(c => c.id), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    add('ids', !dup.length, dup.join(' ') || ids.length + ' ids');
    const miss = cards.filter(c => !c.fr || !c.en || (c.fr === c.en && !c.custom)); add('i18n', !miss.length, miss.map(c => c.id).join(' ') || 'FR + EN');
    const badQ = Object.keys(QUOTAS).filter(k => q.filter(c => c.deck === k).length < QUOTAS[k]); add('quotas', !badQ.length, badQ.join(' ') || Object.keys(QUOTAS).length + ' / ' + Object.keys(QUOTAS).length);
    const meta = cards.filter(c => !(c.instFr && c.instEn && c.minPlayers >= 2 && c.interaction && c.duration && c.weight && c.consent && c.constraints)); add('meta', !meta.length, meta.map(c => c.id).join(' ') || '22 champs');
    const ax = cards.filter(c => AXES.some(a => !(c.ax[a] >= 0 && c.ax[a] <= 5)) || !AXES.some(a => c.ax[a] > 0)); add('axes', !ax.length, ax.map(c => c.id).join(' ') || '0–5');
    const vr = cards.filter(c => tokens(c.fr).vars.concat(tokens(c.en).vars).some(v => !VARS[v]) || (!c.custom && tokens(c.fr).all.sort().join() !== tokens(c.en).all.sort().join())); add('vars', !vr.length, vr.map(c => c.id).join(' ') || Object.keys(VARS).length + ' listes');
    const names = { 1: 'Adam', 2: 'Emma', 3: 'Hugo' }, un = [];
    cards.forEach(c => ['fr', 'en'].forEach(l => { const t = resolve(c[l], { lang: l, name: i => names[i], gender: () => '', map: { A: 1, B: 2, C: 3 }, vars: {} }); if (/[{}]|undefined|\bnull\b/.test(t) || / de (un|une|des) /.test(t)) un.push(c.id); }));
    add('resolve', !un.length, uniq(un).join(' ') || 'ok');
    const th = cards.filter(c => c.themes.some(t => !THEMES.includes(t))); add('themes', !th.length, th.map(c => c.id).join(' ') || THEMES.length + ' thèmes');
    const pl = cards.filter(c => c.minPlayers < c.activeN + c.extra || c.minPlayers > 4); add('players', !pl.length, pl.map(c => c.id).join(' ') || '2–4 min');
    const seen = {}, ex = []; cards.forEach(c => ['fr', 'en'].forEach(l => { const k = l + c[l].toLowerCase(); if (seen[k]) ex.push(c.id + '=' + seen[k]); seen[k] = c.id; })); add('dups', !ex.length, ex.join(' ') || '0');
    const sets = cards.map(c => new Set(norm(c.fr))), near = [];
    for (let i = 0; i < cards.length; i++) for (let j = i + 1; j < cards.length; j++) { const a = sets[i], b = sets[j]; if (a.size < 3 || b.size < 3) continue; let n = 0; a.forEach(w => b.has(w) && n++); if (n / (a.size + b.size - n) >= .6) near.push(cards[i].id + '~' + cards[j].id); }
    add('near', !near.length, near.join(' ') || '0');
    const rk = cards.filter(c => c.deck === 'rank' && !(c.itemsFr && c.itemsEn && c.itemsFr.length === c.itemsEn.length && (c.itemsFr[0] === '@players' || c.itemsFr.length >= 4))); add('rules', !rk.length, rk.map(c => c.id).join(' ') || 'ok');
    const fb = Object.keys(MODES).filter(m => m !== 'chaos' && m !== 'impostor' && !MODES[m].decks.some(d => cards.some(c => c.deck === d && !c.vars.length && !c.extra))); add('fallback', !fb.length, fb.join(' ') || 'ok');
    add('words', window.AFTER_WORDS.length >= 100 && window.AFTER_WORDS.every(w => w.fr.length === 2 && w.en.length === 2 && w.fr[0] !== w.fr[1]), window.AFTER_WORDS.length + ' paires');
    return out;
  }

  /* ——— packs utilisateur : données seulement, jamais de code ——— */
  const CUSTOM_DECKS = ['truth', 'action', 'who', 'wyr', 'never', 'price', 'duel', 'flag', 'story', 'deep', 'dark', 'coin', 'hot', 'yesno', 'clash', 'anon', 'fill', 'point', 'move', 'judge', 'bazar'];
  function cleanCustom(o, pack) {
    if (!o || typeof o !== 'object' || !CUSTOM_DECKS.includes(o.deck)) return null;
    const str = x => typeof x === 'string' ? x.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 240) : '';
    const fr = str(o.fr) || str(o.en), en = str(o.en) || fr; if (fr.length < 4) return null;
    if (o.deck === 'wyr' && (fr.split('##').length !== 2 || en.split('##').length !== 2)) return null;
    const bad = tokens(fr + ' ' + en).all.some(v => !PLAYER_VARS.includes(v) && !VARS[v] && !SESSION_VARS.includes(v)); if (bad) return null;
    const ax = {}; AXES.forEach(k => { const n = Math.round(+(o.ax || {})[k]); ax[k] = n >= 0 && n <= 5 ? n : 0; });
    if (o.deck === 'dark') ax.s = Math.max(3, ax.s);
    if (!AXES.some(k => ax[k])) ax.h = 1;
    const id = typeof o.id === 'string' && /^u[a-z0-9]{4,20}$/.test(o.id) ? o.id : 'u' + Math.random().toString(36).slice(2, 10);
    return { id, deck: o.deck, fr, en, ax, themes: (Array.isArray(o.themes) ? o.themes : []).filter(t => THEMES.includes(t)), pack: str(o.pack || pack).slice(0, 40) || 'Perso' };
  }
  function parsePack(text) {
    let j; try { j = JSON.parse(text); } catch (e) { return { err: 'json' }; }
    if (!j || j.app !== 'after' || !Array.isArray(j.cards)) return { err: 'format' };
    if (j.cards.length > 500) return { err: 'size' };
    const cards = j.cards.map(c => cleanCustom(c, j.name)).filter(Boolean);
    if (!cards.length) return { err: 'empty' };
    return { cards, skipped: j.cards.length - cards.length };
  }
  const customCard = o => makeCard(Object.assign({}, o, { custom: true }));

  const api = { GROUPS, isClean, AXES, THEMES, MODES, DECKS, QUOTAS, VARS, CARDS, BY_ID, FOLLOW, CUSTOM_DECKS, tokens, resolve, stats, validate, cleanCustom, parsePack, customCard, nbsp };
  window.AFTER_CONTENT = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
