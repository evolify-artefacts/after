/* AFTER. — relances par type de carte, gages et surprises en plus.
   {T} : la personne la plus désignée · {S} : la seule à avoir voté ainsi (votes affichés avec les noms). La relance ne sort que si cette personne existe. */
window.AFTER_FOLLOW = (() => {
  const T = s => s.trim().split('\n').map(l => l.split('|'));
  const vise = T(`{T}, une phrase pour te défendre. Une seule.|{T}, one sentence to defend yourself. Just one.
{T}, tu contestes ou tu assumes ?|{T}, are you appealing or owning it?
{T}, qui aurait dû gagner à ta place ?|{T}, who should have won instead of you?
{T}, raconte la dernière fois.|{T}, tell us about the last time.
{T}, retrouve la première personne à avoir pointé vers toi.|{T}, find whoever pointed at you first.
Qui prend la défense de {T} ? Personne ? Noté.|Who’ll defend {T}? Nobody? Noted.
Quelqu’un a une preuve contre {T}. On t’écoute.|Somebody has evidence against {T}. Let’s hear it.
{T}, fais-nous la scène. Dix secondes, avec le ton.|{T}, act it out for us. Ten seconds, with the voice.
Chacun donne un exemple précis sur {T}, en cinq mots maximum.|Everyone gives one specific example about {T}, five words at most.
{T}, tu le savais déjà ou tu l’apprends ce soir ?|{T}, did you already know, or are you finding out tonight?`);
  const table = T(`Quelqu’un a hésité avant de pointer. Pourquoi ?|Somebody hesitated before pointing. Why?
Refaites le vote à l’envers : qui serait vraiment le dernier choix ?|Vote again, backwards: who’d be the very last choice?
Et parmi les gens que tout le monde connaît, mais qui ne sont pas là ?|And among people you all know who aren’t here?
Quelqu’un a pointé sa propre personne ? Respect. On veut l’histoire.|Did anyone point at themselves? Respect. Story, please.
Il y a cinq ans, le résultat aurait été le même ?|Would the result have been the same five years ago?
La personne arrivée deuxième soupire de soulagement. À elle de s’expliquer.|Second place just sighed with relief. Their turn to explain.`);
  const seul = T(`{S}, contre toute la table. Tu as trente secondes pour rallier quelqu’un.|{S}, alone against the table. You have thirty seconds to win someone over.
{S}, tu maintiens ? Regarde-les bien avant de répondre.|{S}, sticking with that? Look at them carefully before you answer.`);
  return {
    point: vise.concat(table), who: vise.concat(table),
    move: T(`La dernière personne à bouger a réfléchi. À quoi ?|The last person to move was thinking. About what?
Qui a bougé sans aucune honte ? On veut les détails.|Who moved without a shred of shame? Details, please.
Regardez votre nouvelle place. Quelqu’un ici te surprend ?|Look at where you’ve ended up. Does anyone here surprise you?
Une personne est restée immobile un peu trop vite. Vous l’avez vue ?|Someone stayed still a bit too quickly. Did you catch it?
Chacun cherche la personne qui a la pire histoire là-dessus. Elle a vingt secondes.|Work out who has the worst story about this. They get twenty seconds.
Refaites-le, mais avec ce que vous répondriez devant vos parents.|Do it again, but as you’d answer in front of your parents.
Deux personnes ont bougé ensemble. Coïncidence ?|Two people moved together. Coincidence?`),
    truth: T(`Qui ici savait déjà ? Levez la main.|Who here already knew? Hands up.
La vraie réponse, maintenant.|Now the real answer.
Note ta réponse sur dix en honnêteté.|Rate that answer out of ten for honesty.
Et la version que tu racontes à ta famille ?|And the version you tell your family?
Quelqu’un ici aurait répondu à ta place. Que dirait cette personne ?|Someone here could have answered for you. What would they say?
Donne un détail que personne ne peut inventer.|Give us one detail nobody could make up.
Quel serait le titre de cette histoire dans un journal ?|What would the newspaper headline be?
À qui ne faut-il surtout pas répéter ça ?|Who must never hear this?
Ça t’a coûté quoi, au juste ?|What did it cost you, exactly?`),
    action: T(`Le groupe note la performance sur dix. Sans pitié.|The group scores that out of ten. No mercy.
Encore une fois, au ralenti.|Once more, in slow motion.
Même chose, mais comme si ta vie en dépendait.|Same again, but as if your life depended on it.
Qui aurait fait mieux ? À cette personne de le prouver.|Who’d have done it better? Prove it.
Un rappel. Le public insiste.|An encore. The crowd insists.
Désigne la personne qui devra le faire au prochain tour.|Pick who has to do it next time.`),
    story: T(`Quelle partie as-tu embellie ?|Which part did you embellish?
Que faisait ton visage à ce moment-là ? Montre.|What was your face doing at that point? Show us.
Et le lendemain, il s’est passé quoi ?|And what happened the next day?
Raconte la même histoire en une seule phrase.|Tell the same story in a single sentence.
Qui joue ton rôle dans le film ? Et le titre ?|Who plays you in the film? And what’s it called?
Qui ici aurait fait pire ?|Who here would have made it worse?
Quelle est la première personne à qui tu l’as dit ?|Who was the first person you told?
Tu en ris vraiment, ou pas encore ?|Do you actually laugh about it, or not yet?`),
    deep: T(`Qu’est-ce que tu aurais aimé qu’on te réponde, ce jour-là ?|What do you wish someone had said to you that day?
Ta réponse aurait été la même il y a un an ?|Would your answer have been the same a year ago?
Quelqu’un ici peut t’aider avec ça ? Demande.|Could someone here help you with that? Ask.
Quelle part de la réponse te fait encore quelque chose ?|Which part of that still gets to you?
Une personne dit ce qu’elle retient. Une seule phrase.|One person says what they’ll take away from it. One sentence.
Qu’est-ce qui te ferait changer d’avis ?|What would change your mind?`),
    dark: T(`On veut le contexte. Pas les noms.|We want the context. Not the names.
Sur dix, tu recommences ?|Out of ten: would you do it again?
Qui s’en doutait déjà ? Levez la main.|Who saw that coming? Hands up.
Bonne idée sur le moment, ou bonne idée tout court ?|Good idea at the time, or just a good idea?
Tu l’as déjà avoué à quelqu’un, ou c’est une première ?|Have you ever admitted that before, or is this a first?
Garde le détail le plus gênant. Donne-nous le deuxième.|Keep the most embarrassing detail. Give us the second one.
Quel conseil en tires-tu pour la table ?|What’s your advice for the table?
Le bruit, la lumière, l’heure : choisis un seul détail et raconte.|The noise, the light, the time: pick one detail and tell us.
Tu y as repensé quand, pour la dernière fois ?|When did you last think about it?
C’est plus drôle ou plus gênant avec le recul ?|Looking back, is it funnier or more embarrassing?
À qui ici oserais-tu demander la même chose en privé ?|Who here would you dare ask the same thing in private?
Ta version d’il y a cinq ans serait choquée ou fière ?|Would you from five years ago be shocked or proud?
Quelqu’un a souri trop vite. À cette personne de répondre aussi.|Someone smiled too quickly. Their turn to answer too.`),
    never: T(`L’histoire la plus courte gagne. Dix secondes chacun.|Shortest story wins. Ten seconds each.
Qui a menti ? Pointez à trois.|Who lied? Point on three.
Une seule fois, ou c’est une habitude ?|Just the once, or is it a habit?
Celles et ceux qui ne l’ont jamais fait : fierté ou regret ?|Those who never have: proud or missing out?
Qui l’a fait le plus récemment ? On compte en jours.|Who did it most recently? Count in days.
Qui l’a fait avec quelqu’un de cette pièce ?|Who did it with somebody in this room?
Qui risque de le faire dans l’année ? Désignez.|Who’s most likely to do it this year? Point.
{S}, personne d’autre. On t’écoute.|{S}, nobody else. We’re listening.
{S}, tu as une minute pour convaincre les autres d’essayer. Ou de ne jamais le faire.|{S}, you have one minute to talk the others into it. Or out of it.`),
    hot: T(`La note la plus haute et la note la plus basse s’expliquent, dans cet ordre.|Highest and lowest scores explain themselves, in that order.
Qui a mis une note pour faire plaisir ? On le sait.|Who picked a number to please people? We know.
Revotez après trente secondes de débat. Quelqu’un a bougé ?|Vote again after thirty seconds of debate. Did anyone move?
Celles et ceux qui ont mis cinq : prenez position, enfin.|Anyone who said five: take a side, for once.
Quel exemple vous ferait changer de deux points ?|What example would shift you by two points?
Et si ça parlait de vous, même note ?|And if it were about you, same score?`),
    flag: T(`Et si la personne est très belle, le drapeau change de couleur ?|And if they’re gorgeous, does the flag change colour?
Tu l’as déjà accepté de quelqu’un ? Pourquoi ?|Have you ever put up with it from someone? Why?
Qui fait ça ici, et se croit discret ?|Who here does this and thinks nobody’s noticed?
À quel moment ça devient franchement rouge ?|At what point does it turn properly red?
Votre pire souvenir sur le sujet, en dix mots.|Your worst memory of this, in ten words.
Et si c’était ton propre défaut, même couleur ?|And if it were your own flaw, same colour?
Citez pire. Celui ou celle qui trouve distribue un gage.|Name something worse. Whoever finds it hands out a forfeit.`).concat(seul),
    wyr: T(`Le camp minoritaire a trente secondes pour débaucher quelqu’un.|The minority has thirty seconds to poach someone.
Et si c’était pour toute la vie ?|And if it were for the rest of your life?
Et si tout le monde devait le savoir ?|And if everybody had to know about it?
Pour combien changes-tu de camp ? Un vrai chiffre.|How much to switch sides? A real number.
Chacun dit quel camp choisirait la personne à sa droite.|Everyone says which side the person on their right would pick.
Trouvez une troisième option, encore pire.|Come up with a third option that’s even worse.
Qui a voté trop vite ? Cette personne a déjà réfléchi à la question.|Who voted too fast? They’ve thought about this before.
Un seul argument par camp. Puis on revote.|One argument per side. Then vote again.
Que choisirait votre mère ? Répondez à trois.|What would your mum choose? Answer on three.`).concat(seul),
    yesno: T(`Le droit de se justifier est rétabli. Dix secondes.|The right to explain yourself is back. Ten seconds.
Qui a répondu ce que le groupe voulait entendre ?|Who gave the answer the group wanted to hear?
Qui changerait de réponse sans témoins ?|Who’d change their answer without witnesses?
Donnez votre pire « oui, mais ».|Give us your worst “yes, but”.
La même question, version d’il y a dix ans. Votre réponse ?|Same question, ten years ago. Your answer?
Qui savait déjà ce que son voisin allait répondre ?|Who already knew what their neighbour would say?
Une preuve, une seule, pour appuyer votre réponse.|One piece of evidence, just one, to back up your answer.`).concat(seul),
    price: T(`Négociez : la table propose la moitié. Qui cède ?|Haggle: the table offers half. Who caves?
La personne la moins chère s’explique.|The cheapest player explains.
La personne la plus chère : tu te crois où ?|The most expensive player: who do you think you are?
Et si c’était filmé, le prix monte de combien ?|And if it were filmed, how much more?
Pour ce prix-là, tu recommences chaque semaine ?|For that price, would you do it every week?
Qui le ferait gratuitement, soyons sérieux ?|Who’d do it for free, let’s be honest?
Vous dépensez l’argent en quoi, là, ce soir ?|What are you spending the money on, tonight?`),
    duel: T(`{T}, savoure. Dix secondes de discours de victoire.|{T}, enjoy it. Ten seconds for a victory speech.
La personne qui a perdu demande la revanche ou serre la main. Maintenant.|Loser: demand a rematch or shake hands. Now.
Le public doit justifier son vote. Une raison valable, pour une fois.|The audience must justify its vote. A good reason, for once.
{T} choisit le prochain duel : qui contre qui ?|{T} picks the next duel: who against who?
Échangez les rôles et recommencez.|Swap places and go again.`),
    clash: T(`Échangez vos camps. Vingt secondes chacun, avec la même conviction.|Swap sides. Twenty seconds each, just as convinced.
{T}, avoue : tu y crois vraiment ?|{T}, admit it: do you actually believe that?
Quel argument a fait basculer la table ? Citez-le mot pour mot.|Which argument swung it? Quote it word for word.
La personne qui a perdu a droit à une dernière phrase.|The loser gets one final sentence.
Qui dans le public aurait mieux défendu ça ? Prouve-le.|Who in the audience would have argued it better? Prove it.`),
    court: T(`Dernière déclaration de l’accusation. En rimes, si possible.|Closing statement from the prosecution. In rhyme, if possible.
Un témoin surprise se lève. Qui, et que sait cette personne ?|A surprise witness stands up. Who, and what do they know?
La personne accusée peut négocier sa peine. Elle a une phrase.|The accused may bargain over the sentence. One line.
Le jury ajoute une circonstance aggravante.|The jury adds an aggravating circumstance.`),
    lie: T(`Quelle vérité mérite d’être racontée en entier ?|Which of the truths deserves the full story?
Qu’est-ce qui t’a trahi, d’après la table ?|What gave you away, according to the table?
Les gens qui se sont trompés : d’où venait cette belle assurance ?|Those who got it wrong: where did all that confidence come from?`),
    guess: T(`Qui est tombé le plus loin ? On veut le raisonnement.|Who was furthest off? Talk us through it.
La personne qui te connaît le mieux, c’est elle. Ça te surprend ?|That’s who knows you best. Surprised?
Même question à la personne qui a trouvé.|Same question to whoever got it right.`)
  };
})();

/* gages : le troisième champ marque ceux où l’on bouge */
window.AFTER_GAGES.push(
  ['Lis ton dernier message envoyé avec la voix d’un documentaire animalier.', 'Read the last message you sent in a nature-documentary voice.'],
  ['Raconte ta journée comme si c’était la bande-annonce d’un film catastrophe.', 'Describe your day like the trailer for a disaster film.'],
  ['Défends l’ananas sur la pizza. Ou attaque-le. Mais avec des larmes.', 'Defend pineapple on pizza. Or attack it. But with tears.'],
  ['La personne à ta gauche écrit ta prochaine phrase. Tu la dis très sérieusement.', 'The person on your left writes your next sentence. Say it with a straight face.'],
  ['Commente la soirée comme un match, pendant une minute.', 'Commentate the evening like a football match for one minute.'],
  ['Demande pardon à ton téléphone pour tout ce que tu lui fais subir.', 'Apologise to your phone for everything you put it through.'],
  ['Fais une critique de restaurant du dernier truc que tu as mangé ici.', 'Give a restaurant review of the last thing you ate here.'],
  ['Explique ton métier comme si tu parlais à un chien.', 'Explain your job as if you were talking to a dog.'],
  ['Marche jusqu’à la porte et reviens comme sur un podium. Musique faite par la table.', 'Walk to the door and back like it’s a catwalk. The table does the music.', 1],
  ['Fais semblant de recevoir un appel très gênant. Trente secondes.', 'Pretend to take a very awkward phone call. Thirty seconds.'],
  ['Trouve un slogan pour chaque personne ici. Cinq secondes chacune.', 'Come up with a slogan for everyone here. Five seconds each.'],
  ['Raconte une blague. Si personne ne rit, tu en racontes une autre.', 'Tell a joke. If nobody laughs, tell another.'],
  ['Fais le tour de la pièce sans jamais tourner le dos au groupe.', 'Walk round the room without ever turning your back on the group.', 1],
  ['Parle comme une voix de GPS pendant deux cartes. « Faites demi-tour. »', 'Talk like a sat nav for two cards. “Make a U-turn.”'],
  ['Présente la personne à ta droite comme une star mondiale qui entre en scène.', 'Introduce the person on your right like a global star walking on stage.'],
  ['Rejoue la dernière minute de la soirée en accéléré.', 'Replay the last minute of the evening at double speed.', 1],
  ['Donne la météo de l’ambiance, avec les prévisions pour minuit.', 'Give the weather report for this party, with a forecast for midnight.'],
  ['Fais une grimace et garde-la pendant que quelqu’un te pose trois questions.', 'Pull a face and hold it while someone asks you three questions.'],
  ['Le groupe choisit un mot. Tu dois le placer trois fois avant la fin de la partie.', 'The group picks a word. Work it in three times before the game ends.'],
  ['Fais une annonce de train sur l’état de ta vie amoureuse.', 'Make a train announcement about the state of your love life.'],
  ['Chante « Joyeux anniversaire » à la personne dont l’anniversaire est le plus loin.', 'Sing “Happy Birthday” to whoever’s birthday is furthest away.'],
  ['Mime ton réveil de lundi matin. Avec tous les détails.', 'Mime your Monday-morning wake-up. In full detail.', 1],
  ['Avoue la chanson que tu écoutes en cachette. Puis un extrait, en direct.', 'Confess the song you listen to in secret. Then a live sample.'],
  ['Invente une fausse anecdote sur ton enfance. La table dit si elle y croit.', 'Make up a story about your childhood. The table says if they buy it.'],
  ['Sers d’assistant personnel à la personne de ton choix pendant trois cartes.', 'Be a personal assistant to someone of your choice for three cards.'],
  ['Tu ne parles qu’en questions jusqu’à la prochaine carte. D’accord ?', 'You may only speak in questions until the next card. All right?'],
  ['Fais un discours de remerciement pour un prix que tu viens d’inventer.', 'Give an acceptance speech for an award you’ve just made up.'],
  ['Reste debout sur un pied jusqu’à ce que quelqu’un dise ton prénom.', 'Stand on one leg until someone says your name.', 1],
  ['Vends-nous la pire qualité de la personne en face comme un argument de vente.', 'Pitch us the worst trait of the person opposite as a selling point.'],
  ['Immunité. Garde ce gage : tu pourras refuser le prochain sans te justifier.', 'Immunity. Keep this one: you can refuse the next forfeit, no questions asked.']
);

window.AFTER_EVENTS.side.push(
  ['Chacun montre son nombre de messages non lus. Le record explique son mode de vie.', 'Everyone shows how many unread messages they have. The record-holder explains their lifestyle.'],
  ['Trouvez en une minute le point commun le plus bizarre de toute la table.', 'You have one minute to find the strangest thing the whole table has in common.'],
  ['Tour de table : l’achat le plus inutile de l’année. Prix compris.', 'Go round the table: your most pointless purchase this year. Price included.'],
  ['Inventez un salut secret pour le groupe. Trois gestes, pas un de plus.', 'Invent a secret handshake for the group. Three moves, no more.'],
  ['Photo de groupe, thème : « on vient d’apprendre la nouvelle ».', 'Group photo, theme: “we’ve just heard the news”.'],
  ['Chacun cite un talent totalement inutile. La table choisit lequel doit être prouvé tout de suite.', 'Everyone names a completely useless talent. The table picks one to be proven right now.'],
  ['Tour de table : la phrase que tes parents répétaient tout le temps. Avec la voix.', 'Go round the table: the thing your parents always used to say. With the voice.'],
  ['Élisez la personne qui survivrait le moins longtemps sans téléphone. Elle le pose loin d’elle pendant cinq cartes.', 'Vote for who’d last the shortest time without a phone. They put it out of reach for five cards.'],
  ['Tour de table : le compliment le plus étrange que tu aies reçu.', 'Go round the table: the oddest compliment you’ve ever been paid.'],
  ['Chacun donne une note à la soirée. Puis dites ce qu’il manque pour gagner un point.', 'Everyone rates the evening. Then say what it needs to gain a point.']
);
window.AFTER_EVENTS.secret.push(
  ['Répète le dernier mot de quelqu’un, trois fois dans la soirée, comme si tu le découvrais.', 'Repeat someone’s last word three times tonight, as if hearing it for the first time.'],
  ['Fais croire que tu as déjà joué à cette carte. À chaque carte.', 'Pretend you’ve played this card before. Every single card.'],
  ['Obtiens que quelqu’un te serve à boire sans jamais le demander.', 'Get someone to pour you a drink without ever asking.'],
  ['Déplace un objet de la pièce trois fois. Personne ne doit le voir.', 'Move an object in the room three times. Nobody must notice.'],
  ['Fais naître une rumeur positive sur quelqu’un, et écoute-la revenir.', 'Start a flattering rumour about someone and wait for it to come back to you.'],
  ['Appelle quelqu’un par un autre prénom, une seule fois, puis nie tout.', 'Call someone by the wrong name, just once, then deny everything.'],
  ['Copie discrètement les gestes d’une personne pendant deux cartes.', 'Quietly mirror someone’s gestures for two cards.'],
  ['Fais dire « tu as raison » à la personne la plus têtue de la table.', 'Get the most stubborn person here to say “you’re right”.']
);
window.AFTER_EVENTS.rule.push(
  ['Avant de répondre, tout le monde doit dire « excellente question ».', 'Before answering, everyone must say “excellent question”.', '« Excellente question »', '“Excellent question”'],
  ['On ne dit plus « moi » ni « je ». Oui, c’est difficile.', 'No more “I” or “me”. Yes, it’s hard.', 'Ni « je » ni « moi »', 'No “I”, no “me”'],
  ['Chaque fois que quelqu’un prend son téléphone, la table fait « oooh ».', 'Whenever someone picks up their phone, the table goes “oooh”.', 'Téléphone = « oooh »', 'Phone = “oooh”'],
  ['Toute anecdote doit commencer par « c’était une nuit d’orage ».', 'Every story must start with “it was a dark and stormy night”.', '« Une nuit d’orage… »', '“Dark and stormy…”'],
  ['Personne n’applaudit avec les mains. Avec les pieds, oui.', 'No clapping with your hands. Feet only.', 'On applaudit des pieds', 'Clap with your feet'],
  ['Quand quelqu’un rit, la personne à sa droite doit garder son sérieux.', 'When someone laughs, the person on their right must keep a straight face.', 'Voisin de droite : sérieux', 'Right neighbour: no smile']
);
window.AFTER_EVENTS.team.push(
  ['Chaque équipe invente une religion en une minute : un dieu, une règle, une fête. La plus tentante gagne.', 'Each team invents a religion in one minute: a god, a rule, a holiday. The most tempting wins.'],
  ['Chaque équipe écrit la pire annonce de rencontre possible, à deux phrases. Lecture à voix haute obligatoire.', 'Each team writes the worst dating profile imaginable, in two sentences. It must be read out loud.'],
  ['Une équipe chante un refrain sans les paroles, l’autre devine. Trois essais chacune.', 'One team hums a chorus without the words, the other guesses. Three tries each.'],
  ['Débat : {TEAM_A} défend l’arrivée en avance, {TEAM_B} le retard assumé. Des noms seront cités.', 'Debate: {TEAM_A} defends turning up early, {TEAM_B} being proudly late. Names will be named.'],
  ['Chaque équipe a une minute pour vendre un caillou. Le meilleur prix gagne.', 'Each team has one minute to sell a pebble. Best price wins.']
);
window.AFTER_EVENTS.compliment.push(
  ['{A}, si {B} était une chaîne de télé, on regarderait quoi ? Que du positif.', '{A}, if {B} were a TV channel, what would be on? Good things only.'],
  ['{A}, choisis ce que tu volerais dans la personnalité de {B}.', '{A}, pick the one thing you’d steal from {B}’s personality.'],
  ['{A}, raconte une fois où {B} t’a vraiment fait rire. Avec le contexte.', '{A}, tell us about a time {B} really made you laugh. With context.'],
  ['{A}, écris à voix haute l’avis cinq étoiles de {B}.', '{A}, dictate {B}’s five-star review out loud.']
);
