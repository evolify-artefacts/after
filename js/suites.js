/* AFTER. — les relances (« Relancer »), une liste par jeu, puis les gages et les surprises.
   Une relance prolonge la carte, elle ne lance jamais un autre jeu.
   {T} : la personne la plus désignée · {S} : la seule à avoir voté ainsi (votes affichés avec les noms). La relance ne sort que si cette personne existe. */
window.AFTER_FOLLOW = (() => {
  const T = s => s.trim().split('\n').map(l => l.split('|'));
  const pointe = T(`{T}, une phrase pour te défendre. Une seule.|{T}, one sentence to defend yourself. Just one.
{T}, tu contestes ou tu assumes ?|{T}, are you appealing or owning it?
{T}, qui aurait dû gagner à ta place ?|{T}, who should have won instead of you?
{T}, raconte la dernière fois.|{T}, tell us about the last time.
{T}, retrouve la première personne à avoir pointé vers toi.|{T}, find whoever pointed at you first.
Qui prend la défense de {T} ? Personne ? Noté.|Who’ll defend {T}? Nobody? Noted.
Quelqu’un a une preuve contre {T}. On t’écoute.|Somebody has evidence against {T}. Let’s hear it.
{T}, fais-nous la scène. Dix secondes, avec le ton.|{T}, act it out for us. Ten seconds, with the voice.
{T}, tu le savais déjà ou tu l’apprends ce soir ?|{T}, did you already know, or are you finding out tonight?
Chacun dit pourquoi, en une phrase.|Everyone says why, in one sentence.
Quelqu’un a hésité avant de pointer. Pourquoi ?|Somebody hesitated before pointing. Why?
Et parmi les gens que tout le monde connaît, mais qui ne sont pas là ?|And among people you all know who aren’t here?
Quelqu’un a pointé sa propre personne ? Respect. On veut l’histoire.|Did anyone point at themselves? Respect. Story, please.
La personne arrivée deuxième soupire de soulagement. À elle de s’expliquer.|Second place just sighed with relief. Their turn to explain.`);
  const camp = T(`{S}, contre toute la table. Tu as trente secondes pour rallier quelqu’un.|{S}, alone against the table. You have thirty seconds to win someone over.
{S}, tu maintiens ? Regarde-les bien avant de répondre.|{S}, sticking with that? Look at them carefully before you answer.
Qui a voté trop vite ? Cette personne a déjà réfléchi à la question.|Who voted too fast? They’ve thought about this before.
Qui changerait de réponse sans témoins ?|Who’d change their answer without witnesses?
Qui a répondu ce que le groupe voulait entendre ?|Who gave the answer the group wanted to hear?
Un seul argument par camp. Quelqu’un change d’avis ?|One argument per side. Does anyone switch?
Chacun dit ce qu’aurait répondu la personne à sa droite.|Everyone says what the person on their right would have answered.
La même question il y a dix ans. Votre réponse ?|Same question, ten years ago. Your answer?`);
  const drap = T(`Quelqu’un ici fait exactement ça. Qui ?|Someone here does exactly this. Who?
Et si la personne est très belle, le drapeau change de couleur ?|And if they’re gorgeous, does the flag change colour?
Tu l’as déjà accepté de quelqu’un ? Pourquoi ?|Have you ever put up with it from someone? Why?
À quel moment ça devient franchement rouge ?|At what point does it turn properly red?
Et si c’était ton propre défaut, même couleur ?|And if it were your own flaw, same colour?`);
  const ring = T(`{T}, savoure. Dix secondes de discours de victoire.|{T}, enjoy it. Ten seconds for a victory speech.
{T}, avoue : tu y crois vraiment ?|{T}, admit it: do you actually believe that?
Quel argument a fait basculer la table ? Citez-le mot pour mot.|Which argument swung it? Quote it word for word.
La personne qui a perdu a droit à une dernière phrase.|The loser gets one final sentence.
Qui dans le public aurait mieux défendu ça ? Prouve-le.|Who in the audience would have argued it better? Prove it.
Le public doit justifier son vote. Une raison valable, pour une fois.|The audience must justify its vote. A good reason, for once.
Échangez vos places. Vingt secondes chacun, avec la même conviction.|Swap sides. Twenty seconds each, just as convinced.`);
  const plume = T(`La réponse qui a gagné mérite une explication. À son auteur.|The winning answer deserves an explanation. Over to whoever wrote it.
Qui a deviné tous les noms ? Tu connais ces gens beaucoup trop bien.|Who guessed every name? You know these people far too well.
Quelle réponse personne n’osait attribuer ? Dites-le maintenant.|Which answer was nobody brave enough to pin on someone? Say it now.
Quelle réponse est vraie, au fond ? Son auteur raconte.|Which answer is actually true? Whoever wrote it tells the story.
La réponse la moins votée a droit à trente secondes de plaidoirie.|The least popular answer gets thirty seconds to plead its case.`);
  const dossier = T(`Qui d’autre était là, et que raconterait cette personne ?|Who else was there, and what would they say?
Quelle est la partie que tu racontes rarement ?|Which part do you usually leave out?
Quelle partie as-tu embellie ?|Which part did you embellish?
Que faisait ton visage à ce moment-là ? Montre.|What was your face doing at that point? Show us.
Et le lendemain, il s’est passé quoi ?|And what happened the next day?
Qui joue ton rôle dans le film ? Et le titre ?|Who plays you in the film? And what’s it called?
Qui ici aurait fait pire ?|Who here would have made it worse?
Quelle est la première personne à qui tu l’as dit ?|Who was the first person you told?
Tu en ris vraiment, ou pas encore ?|Do you actually laugh about it, or not yet?`);
  const profond = T(`Depuis quand penses-tu ça ?|How long have you felt that way?
Qui d’autre le sait ?|Who else knows?
Quelqu’un ici a vécu la même chose ?|Has anyone here been through the same?
Qu’est-ce que tu aurais aimé qu’on te réponde, ce jour-là ?|What do you wish someone had said to you that day?
Ta réponse aurait été la même il y a un an ?|Would your answer have been the same a year ago?
Une personne dit ce qu’elle retient. Une seule phrase.|One person says what they’ll take away from it. One sentence.
Qu’est-ce qui te ferait changer d’avis ?|What would change your mind?`);
  const action = T(`Encore une fois, au ralenti.|Once more, in slow motion.
Même chose, mais comme si ta vie en dépendait.|Same again, but as if your life depended on it.
Qui aurait fait mieux ? À cette personne de le prouver.|Who’d have done it better? Prove it.
Un rappel. Le public insiste.|An encore. The crowd insists.`);
  return {
    point: pointe, who: pointe,
    wyr: camp.concat(T(`Et si c’était pour toute la vie ?|And if it were for the rest of your life?
Pour combien changes-tu de camp ? Un vrai chiffre.|How much to switch sides? A real number.
Trouvez une troisième option, encore pire.|Come up with a third option that’s even worse.`)),
    yesno: camp.concat(T(`Donnez votre pire « oui, mais ».|Give us your worst “yes, but”.
Une preuve, une seule, pour appuyer votre réponse.|One piece of evidence, just one, to back up your answer.`)),
    hot: camp.concat(T(`Quel exemple vous ferait changer d’avis ?|What example would change your mind?
Et si ça parlait de vous, même réponse ?|And if it were about you, same answer?`)),
    flag: camp.slice(0, 4).concat(drap),
    price: camp.slice(0, 4).concat(T(`Négociez : la table propose la moitié. Qui cède ?|Haggle: the table offers half. Who caves?
Et si c’était filmé, le prix monte de combien ?|And if it were filmed, how much more?
Pour ce prix-là, tu recommences chaque semaine ?|For that price, would you do it every week?
La personne la moins chère s’explique.|The cheapest player explains.
Vous dépensez l’argent en quoi, là, ce soir ?|What are you spending the money on, tonight?`)),
    never: T(`L’histoire la plus courte gagne. Dix secondes chacun.|Shortest story wins. Ten seconds each.
Une seule fois, ou c’est une habitude ?|Just the once, or is it a habit?
Celles et ceux qui ne l’ont jamais fait : fierté ou regret ?|Those who never have: proud or missing out?
Qui l’a fait le plus récemment ? On compte en jours.|Who did it most recently? Count in days.
Qui l’a fait avec quelqu’un de cette pièce ?|Who did it with somebody in this room?
Qui risque de le faire dans l’année ?|Who’s most likely to do it this year?
Quelqu’un a menti. Tout le monde le sent.|Somebody lied. Everyone can feel it.
{S}, personne d’autre. On t’écoute.|{S}, nobody else. We’re listening.
{S}, tu as une minute pour convaincre les autres d’essayer. Ou de ne jamais le faire.|{S}, you have one minute to talk the others into it. Or out of it.`),
    truth: T(`Quel détail viens-tu de passer sous silence ?|What detail did you just skip?
Tu le referais ?|Would you do it again?
Qui ici savait déjà ? Levez la main.|Who here already knew? Hands up.
La vraie réponse, maintenant.|Now the real answer.
Et la version que tu racontes à ta famille ?|And the version you tell your family?
Quelqu’un ici aurait répondu à ta place. Que dirait cette personne ?|Someone here could have answered for you. What would they say?
Donne un détail que personne ne peut inventer.|Give us one detail nobody could make up.
À qui ne faut-il surtout pas répéter ça ?|Who must never hear this?`),
    action, bottle: action,
    clash: ring, duel: ring, court: ring,
    fill: plume, judge: plume, anon: plume, guess: plume,
    story: dossier, deep: profond,
    dark: T(`Et aujourd’hui, tu répondrais pareil ?|Would you say the same today?
Leçon retenue, ou pas du tout ?|Lesson learned, or not at all?
On veut le contexte. Pas les noms.|We want the context. Not the names.
Sur dix, tu recommences ?|Out of ten: would you do it again?
Qui s’en doutait déjà ? Levez la main.|Who saw that coming? Hands up.
Tu l’as déjà avoué à quelqu’un, ou c’est une première ?|Have you ever admitted that before, or is this a first?
Garde le détail le plus gênant. Donne-nous le deuxième.|Keep the most embarrassing detail. Give us the second one.
Le bruit, la lumière, l’heure : choisis un seul détail et raconte.|The noise, the light, the time: pick one detail and tell us.
Tu y as repensé quand, pour la dernière fois ?|When did you last think about it?
C’est plus drôle ou plus gênant avec le recul ?|Looking back, is it funnier or more embarrassing?`)
  };
})();

/* gages : un 1 en troisième position marque ceux où l’on bouge */
window.AFTER_GAGES = [
  ['Parle en chuchotant jusqu’à la prochaine carte.', 'Whisper until the next card.'],
  ['Fais un compliment sincère à la personne que tu connais le moins ici.', 'Pay a sincere compliment to the person you know least here.'],
  ['Montre la dernière photo de ta galerie. Ou assume le mystère.', 'Show the last photo in your camera roll. Or own the mystery.'],
  ['Appelle tout le monde « Maître » pendant deux cartes.', 'Call everyone “Master” for two cards.'],
  ['Fais dix secondes de danse sans musique.', 'Dance for ten seconds with no music.', 1],
  ['Imite un animal choisi par la personne à ta droite.', 'Imitate an animal chosen by the person on your right.', 1],
  ['Raconte ta plus grosse honte en vingt secondes.', 'Tell us your biggest embarrassment in twenty seconds.'],
  ['Chante le refrain de ton choix comme si tu jouais ta vie.', 'Sing a chorus of your choice as if your life depended on it.'],
  ['Tiens une pose de statue jusqu’à la prochaine carte.', 'Hold a statue pose until the next card.', 1],
  ['Termine toutes tes phrases par « votre honneur » pendant deux cartes.', 'End every sentence with “your honour” for two cards.'],
  ['Laisse le groupe choisir ton surnom pour la soirée.', 'Let the group pick your nickname for the night.'],
  ['Parle de toi à la troisième personne pendant trois cartes.', 'Talk about yourself in the third person for three cards.'],
  ['Fais ta meilleure imitation de quelqu’un ici.', 'Do your best impression of someone here.', 1],
  ['Vends-nous ta chaussure en quinze secondes.', 'Sell us your shoe in fifteen seconds.'],
  ['Interdiction de sourire jusqu’à la prochaine carte.', 'No smiling until the next card.'],
  ['Gage annulé. Mais on te regarde.', 'Forfeit cancelled. But we’re watching you.'],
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
  ['Immunité. Garde ce gage : tu pourras donner le prochain à quelqu’un d’autre.', 'Immunity. Keep this one: you can hand your next forfeit to someone else.']
];

/* surprises : aucune ne change la règle du jeu en cours */
window.AFTER_EVENTS = {
side: [
  ['Chacun dessine la personne à sa gauche en dix secondes, sur ce qui traîne. Puis on expose tout.', 'Everyone draws the person on their left in ten seconds, on whatever’s lying around. Then put it all on show.'],
  ['Vote à main levée : qui porte les chaussettes les plus suspectes ? La personne élue fait un discours.', 'Show of hands: who’s wearing the most suspicious socks? The winner gives a speech.'],
  ['Tout le monde change de place. Interdit de négocier, interdit de soupirer.', 'Everybody swaps seats. No negotiating, no sighing.'],
  ['Tour de table : la dernière chose que tu as mangée debout, devant le frigo ouvert.', 'Go round the table: the last thing you ate standing up in front of an open fridge.'],
  ['Donnez un prénom à un meuble de la pièce. Il fait maintenant partie du groupe, avec droit de vote.', 'Name a piece of furniture in this room. It’s now a member of the group, with voting rights.'],
  ['Tour de table express : la pire odeur de ta vie, en cinq mots.', 'Quick round: the worst smell of your life, in five words.'],
  ['Tenez la pose dix secondes : pochette d’album d’un groupe de rock qui se déteste.', 'Hold this pose for ten seconds: album cover of a band who can’t stand each other.'],
  ['Chacun prédit qui partira en premier ce soir, et avec quelle excuse. On vérifiera.', 'Everyone predicts who’ll leave first tonight, and with what excuse. We will be checking.'],
  ['Tenez ensemble la même note le plus longtemps possible. La première personne à court de souffle salue.', 'Everyone holds the same note for as long as possible. First to run out of breath takes a bow.'],
  ['Tour de table : un truc dégoûtant que tu aimes quand même. Les visages ont le droit de juger, pas les bouches.', 'Go round the table: something disgusting that you love anyway. Faces may judge. Mouths may not.'],
  ['Chacun montre son nombre de messages non lus. Le record explique son mode de vie.', 'Everyone shows how many unread messages they have. The record-holder explains their lifestyle.'],
  ['Trouvez en une minute le point commun le plus bizarre de toute la table.', 'You have one minute to find the strangest thing the whole table has in common.'],
  ['Tour de table : l’achat le plus inutile de l’année. Prix compris.', 'Go round the table: your most pointless purchase this year. Price included.'],
  ['Inventez un salut secret pour le groupe. Trois gestes, pas un de plus.', 'Invent a secret handshake for the group. Three moves, no more.'],
  ['Photo de groupe, thème : « on vient d’apprendre la nouvelle ».', 'Group photo, theme: “we’ve just heard the news”.'],
  ['Chacun cite un talent totalement inutile. La table choisit lequel doit être prouvé tout de suite.', 'Everyone names a completely useless talent. The table picks one to be proven right now.'],
  ['Tour de table : la phrase que tes parents répétaient tout le temps. Avec la voix.', 'Go round the table: the thing your parents always used to say. With the voice.'],
  ['Élisez la personne qui survivrait le moins longtemps sans téléphone. Elle le pose loin d’elle pendant cinq cartes.', 'Vote for who’d last the shortest time without a phone. They put it out of reach for five cards.'],
  ['Tour de table : le compliment le plus étrange que tu aies reçu.', 'Go round the table: the oddest compliment you’ve ever been paid.']
],
secret: [
  ['Fais dire le mot « parapluie » à quelqu’un sans l’expliquer.', 'Get someone to say the word “umbrella” without explaining why.'],
  ['Convaincs le groupe qu’un animal imaginaire existe vraiment.', 'Convince the group that a made-up animal is real.'],
  ['Fais dire « c’est dégoûtant » à quelqu’un sans jamais parler de nourriture.', 'Get someone to say “that’s disgusting” without ever mentioning food.'],
  ['Obtiens de deux personnes l’aveu qu’elles font pipi sous la douche.', 'Get two people to admit they wee in the shower.'],
  ['Parle trois fois de « Jean-Michel » comme si tout le monde le connaissait.', 'Mention “Keith” three times as if everybody knows him.'],
  ['Renifle l’air avec inquiétude jusqu’à ce que quelqu’un demande ce qui se passe.', 'Sniff the air with growing concern until someone asks what’s wrong.'],
  ['Évoque deux fois ta « période saumon » et refuse d’en dire plus.', 'Refer twice to your “salmon years” and refuse to elaborate.'],
  ['Déclenche des applaudissements généraux sans jamais les demander.', 'Trigger a full round of applause without ever asking for it.'],
  ['Fais bâiller quelqu’un d’autre. Vise la contagion, pas l’ennui.', 'Make somebody else yawn. By contagion, not conversation.'],
  ['Remercie quelqu’un pour un service qui n’a jamais existé, jusqu’à entendre « de rien ».', 'Thank someone for a favour that never happened until they say “you’re welcome”.'],
  ['Répète le dernier mot de quelqu’un, trois fois dans la soirée, comme si tu le découvrais.', 'Repeat someone’s last word three times tonight, as if hearing it for the first time.'],
  ['Fais croire que tu as déjà joué à cette carte. À chaque carte.', 'Pretend you’ve played this card before. Every single card.'],
  ['Obtiens que quelqu’un te serve à boire sans jamais le demander.', 'Get someone to pour you a drink without ever asking.'],
  ['Déplace un objet de la pièce trois fois. Personne ne doit le voir.', 'Move an object in the room three times. Nobody must notice.'],
  ['Appelle quelqu’un par un autre prénom, une seule fois, puis nie tout.', 'Call someone by the wrong name, just once, then deny everything.'],
  ['Copie discrètement les gestes d’une personne pendant deux cartes.', 'Quietly mirror someone’s gestures for two cards.'],
  ['Fais dire « tu as raison » à la personne la plus têtue de la table.', 'Get the most stubborn person here to say “you’re right”.']
],
rule: [
  ['Le mot « téléphone » est interdit. Dites « l’appareil ».', 'The word “phone” is banned. Say “the device”.', 'L’appareil', 'The device'],
  ['Tout le monde parle de soi à la troisième personne.', 'Everyone must talk about themselves in the third person.', 'Troisième personne', 'Third person only'],
  ['Toute critique commence par « avec tout l’amour que je te porte ».', 'Every criticism starts with “with all the love in the world”.', '« Avec tout l’amour… »', '“With all the love…”'],
  ['Tout le monde s’appelle « Votre Excellence », même pour demander les chips.', 'Address everyone as “Your Excellency”, even to ask for the crisps.', '« Votre Excellence »', '“Your Excellency”'],
  ['Toutes les questions se posent en chuchotant.', 'All questions must be whispered.', 'Questions chuchotées', 'Whisper your questions'],
  ['Dès que quelqu’un dit un chiffre, tout le monde le répète en chœur.', 'Whenever someone says a number, everyone repeats it in unison.', 'Chiffres en chœur', 'Chant the numbers'],
  ['Interdit de montrer ses dents. Surtout pour rire.', 'No showing your teeth. Especially when laughing.', 'Zéro dent', 'No teeth'],
  ['Chaque réponse se termine par « et je l’assume ».', 'Every answer ends with “and I stand by it”.', '« Et je l’assume »', '“And I stand by it”'],
  ['Quand quelqu’un dit « genre », tout le groupe soupire très fort.', 'When someone says “literally”, the whole group sighs very loudly.', 'Genre = gros soupir', 'Literally = big sigh'],
  ['Après chaque fou rire, quelqu’un doit dire « bien, reprenons », très sérieusement.', 'After every laughing fit, someone must say “right, back to business”, very seriously.', '« Bien, reprenons »', '“Back to business”'],
  ['Avant de répondre, tout le monde doit dire « excellente question ».', 'Before answering, everyone must say “excellent question”.', '« Excellente question »', '“Excellent question”'],
  ['Chaque fois que quelqu’un prend son téléphone, la table fait « oooh ».', 'Whenever someone picks up their phone, the table goes “oooh”.', 'Téléphone = « oooh »', 'Phone = “oooh”'],
  ['Toute anecdote doit commencer par « c’était une nuit d’orage ».', 'Every story must start with “it was a dark and stormy night”.', '« Une nuit d’orage… »', '“Dark and stormy…”'],
  ['Quand quelqu’un rit, la personne à sa droite doit garder son sérieux.', 'When someone laughs, the person on their right must keep a straight face.', 'Voisin de droite : sérieux', 'Right neighbour: no smile']
],
team: [
  ['Chaque équipe compose le menu le plus répugnant possible, dessert compris. Le plus de grimaces en face l’emporte.', 'Each team creates the most revolting menu possible, pudding included. Most grimaces from the other side wins.'],
  ['Débat : {TEAM_A} défend la douche du matin, {TEAM_B} celle du soir. Les draps seront évoqués.', 'Debate: {TEAM_A} defends morning showers, {TEAM_B} evening ones. Bed sheets will be mentioned.'],
  ['Une minute par équipe pour inventer le pire coloc du monde. Le plus invivable gagne.', 'One minute per team to invent the world’s worst flatmate. The most unbearable one wins.'],
  ['Chaque équipe raconte trois hontes de ses membres, dont une inventée. L’autre équipe cherche la fausse.', 'Each team shares three embarrassing moments from its members, one of them invented. The other team spots the fake.'],
  ['Chaque équipe désigne une personne qui doit rester de marbre. L’équipe d’en face a trente secondes pour la faire rire.', 'Each team picks one person who must keep a straight face. The other team has thirty seconds to crack them.'],
  ['À tour de rôle, citez des mots qui tueraient l’ambiance d’un premier baiser. La première équipe qui sèche perd.', 'Take turns naming words that would ruin a first kiss. First team to go blank loses.'],
  ['Chaque équipe invente une religion en une minute : un dieu, une règle, une fête. La plus tentante gagne.', 'Each team invents a religion in one minute: a god, a rule, a holiday. The most tempting wins.'],
  ['Chaque équipe écrit la pire annonce de rencontre possible, à deux phrases. Lecture à voix haute obligatoire.', 'Each team writes the worst dating profile imaginable, in two sentences. It must be read out loud.'],
  ['Une équipe chante un refrain sans les paroles, l’autre devine. Trois essais chacune.', 'One team hums a chorus without the words, the other guesses. Three tries each.'],
  ['Débat : {TEAM_A} défend l’arrivée en avance, {TEAM_B} le retard assumé. Des noms seront cités.', 'Debate: {TEAM_A} defends turning up early, {TEAM_B} being proudly late. Names will be named.'],
  ['Chaque équipe a une minute pour vendre un caillou. Le meilleur prix gagne.', 'Each team has one minute to sell a pebble. Best price wins.']
],
compliment: [
  ['{A}, dis à {B} une chose sincère. Pas de blague pour s’en sortir.', '{A}, tell {B} something sincere. No jokes to wriggle out of it.'],
  ['Tout le monde donne un mot gentil à {A}. {A} n’a le droit de répondre que merci.', 'Everyone gives {A} one kind word. {A} may only say thank you.'],
  ['{A}, explique ce qui manquerait au groupe si {B} n’était pas là.', '{A}, say what this group would be missing without {B}.'],
  ['{A} et {B}, citez en même temps la qualité principale de l’autre.', '{A} and {B}, name each other’s best quality at the same time.'],
  ['{A}, raconte le moment où tu t’es dit : « {B}, je garde. »', '{A}, tell us about the moment you thought: “{B} is a keeper.”'],
  ['{A}, dis à {B} ce que tu gardes pour toi parce que c’est presque trop gentil.', '{A}, tell {B} the thing you never say because it’s almost too nice.'],
  ['{A}, imagine que {B} a passé une journée horrible. Trouve la phrase qui répare tout.', '{A}, imagine {B} has had a horrible day. Find the one sentence that fixes it.'],
  ['{A}, quelle manie agaçante de {B} te manquerait terriblement ?', '{A}, which of {B}’s annoying habits would you miss terribly?'],
  ['{A}, cite une victoire de {B} que personne n’a assez fêtée. Le groupe rattrape les applaudissements.', '{A}, name a win of {B}’s that nobody celebrated enough. The group will now catch up on the applause.'],
  ['{A}, si {B} était une chaîne de télé, on regarderait quoi ? Que du positif.', '{A}, if {B} were a TV channel, what would be on? Good things only.'],
  ['{A}, choisis ce que tu volerais dans la personnalité de {B}.', '{A}, pick the one thing you’d steal from {B}’s personality.'],
  ['{A}, raconte une fois où {B} t’a vraiment fait rire. Avec le contexte.', '{A}, tell us about a time {B} really made you laugh. With context.'],
  ['{A}, écris à voix haute l’avis cinq étoiles de {B}.', '{A}, dictate {B}’s five-star review out loud.']
]
};
