/* AFTER. — une règle par jeu, en trois étapes, et une seule. Elle est montrée la première fois, puis derrière le « ? ».
   one : un seul téléphone · many : chacun le sien (si différent) · pos : où est le téléphone au début.
   Aucune étape ne dit « parfois » : si une carte ne suit pas ces trois étapes, elle n'est pas dans le bon jeu. */
(function () {
  const M = (pos, one, many) => ({ pos, one, many: many || one });
  window.AFTER_RULES = {
    point: M('table', [
      ['Quelqu’un lit la carte à voix haute.', 'Someone reads the card out loud.'],
      ['3, 2, 1 : tout le monde pointe quelqu’un du doigt, en même temps.', '3, 2, 1: everyone points at someone, at the same time.'],
      ['La personne la plus pointée s’explique.', 'Whoever gets the most fingers has to explain.']
    ], [
      ['Tout le monde voit la même carte.', 'Everyone sees the same card.'],
      ['Touche le prénom de la personne à qui tu penses.', 'Tap the name of the person you’re thinking of.'],
      ['Le résultat tombe partout. La personne la plus désignée s’explique.', 'The result drops everywhere. Whoever got picked most has to explain.']
    ]),
    tod: M('flat', [
      ['Faites tourner la bouteille. Elle désigne quelqu’un.', 'Spin the bottle. It picks someone.'],
      ['Cette personne choisit : action, vérité ou surprise.', 'That person chooses: truth, dare or surprise.'],
      ['Elle répond ou joue la scène. Passer est toujours permis.', 'They answer or perform. Skipping is always allowed.']
    ], [
      ['La bouteille tourne chez la personne qui a créé la partie.', 'The bottle spins on the host’s phone.'],
      ['La personne désignée choisit sur son téléphone : action, vérité ou surprise.', 'Whoever it picks chooses on their phone: truth, dare or surprise.'],
      ['La carte s’affiche partout. Elle répond ou joue la scène.', 'The card appears everywhere. They answer or perform.']
    ]),
    never: M('table', [
      ['Quelqu’un lit la phrase à voix haute.', 'Someone reads the sentence out loud.'],
      ['Lève un doigt si tu l’as déjà fait. On ne ment pas.', 'Raise a finger if you have done it. No lying.'],
      ['Les doigts levés racontent, s’ils veulent.', 'Raised fingers tell the story, if they like.']
    ], [
      ['Tout le monde voit la même phrase.', 'Everyone sees the same sentence.'],
      ['Réponds en secret : « Je l’ai fait » ou « Jamais ».', 'Answer in secret: “I have” or “Never”.'],
      ['On découvre combien l’ont fait. Racontez, si vous voulez.', 'You see how many have. Tell the story, if you like.']
    ]),
    wyr: M('table', [
      ['Quelqu’un lit la carte et les réponses à voix haute.', 'Someone reads the card and the answers out loud.'],
      ['Chacun choisit une réponse, en même temps. Touchez une fois par voix.', 'Everyone picks one answer, all at once. Tap once per vote.'],
      ['Le camp le plus petit se défend en premier.', 'The smaller side defends itself first.']
    ], [
      ['Tout le monde voit la même carte et les mêmes réponses.', 'Everyone sees the same card and the same answers.'],
      ['Touche ta réponse.', 'Tap your answer.'],
      ['Le résultat tombe quand tout le monde a voté. Le camp le plus petit se défend.', 'The result drops once everyone has voted. The smaller side defends itself.']
    ]),
    coin: M('secret', [
      ['Une seule personne lit la question, en secret.', 'One player reads the question in secret.'],
      ['Elle répond à voix haute par un prénom de la table.', 'They answer out loud with someone’s name.'],
      ['La personne citée lance la pièce. Pile : on révèle la question. Face : elle reste secrète.', 'Whoever was named flips the coin. Tails: the question is revealed. Heads: it stays secret.']
    ]),
    clash: M('between', [
      ['Deux joueurs s’affrontent sur la même carte.', 'Two players face off over the same card.'],
      ['Chacun a 20 secondes pour convaincre, sans se faire couper.', 'Each gets 20 seconds to win you over, no interruptions.'],
      ['La table vote. Qui perd fait un vrai compliment à l’autre.', 'The table votes. The loser pays the winner a sincere compliment.']
    ]),
    fill: M('pass', [
      ['Le téléphone passe de main en main. Chacun écrit sa réponse en secret.', 'Pass the phone around. Everyone writes an answer in secret.'],
      ['Lisez toutes les réponses à voix haute, sans les noms, et votez pour la meilleure.', 'Read every answer out loud, without names, and vote for the best.'],
      ['Devinez qui a écrit quoi, puis révélez les noms.', 'Guess who wrote what, then reveal the names.']
    ], [
      ['Écris ta réponse sur ton téléphone.', 'Write your answer on your phone.'],
      ['Toutes les réponses s’affichent sans les noms. Vote pour la meilleure, sauf la tienne.', 'All the answers appear without names. Vote for the best one, but not your own.'],
      ['Devinez qui a écrit quoi, puis les noms tombent.', 'Guess who wrote what, then the names drop.']
    ]),
    bazar: M('table', [
      ['Quelqu’un lit la carte à voix haute.', 'Someone reads the card out loud.'],
      ['Faites tout de suite ce qu’elle dit.', 'Do what it says, right away.'],
      ['Qui perd, rate ou traîne prend un gage. On peut toujours refuser.', 'Lose, fail or dawdle and you take a forfeit. You can always refuse.']
    ]),
    impostor: M('pass', [
      ['Le téléphone passe : chacun lit son mot en secret. Une personne n’a pas le même, et elle ne le sait pas.', 'Pass the phone: everyone reads their word in secret. One player’s is different, and they don’t know it.'],
      ['Chacun donne un indice, en un mot, sans dire le sien. Faites deux tours.', 'Everyone gives a one-word clue, without saying their word. Go round twice.'],
      ['Votez. Démasqué, le faux jeton peut encore gagner en devinant votre mot.', 'Vote. If caught, the fake friend can still win by guessing your word.']
    ], [
      ['Lis ton mot en secret. Une personne n’a pas le même, et elle ne le sait pas.', 'Read your word in secret. One player’s is different, and they don’t know it.'],
      ['Chacun donne un indice à voix haute, en un mot, sans dire le sien. Faites deux tours.', 'Everyone gives a one-word clue out loud, without saying their word. Go round twice.'],
      ['Votez. Démasqué, le faux jeton peut encore gagner en devinant votre mot.', 'Vote. If caught, the fake friend can still win by guessing your word.']
    ]),
    story: M('give', [
      ['La personne désignée lit la carte à voix haute.', 'The chosen player reads the card out loud.'],
      ['Elle raconte quelque chose de vrai.', 'They tell something true.'],
      ['Les autres écoutent, puis posent leurs questions. « Relancer » en propose.', 'The others listen, then ask questions. “Dig deeper” suggests some.']
    ]),
    dark: M('give', [
      ['La personne désignée lit la question à voix haute.', 'The chosen player reads the question out loud.'],
      ['Elle répond si elle en a envie. Passer est gratuit.', 'They answer if they feel like it. Skipping is free.'],
      ['Ce qui se dit ici reste ici.', 'What’s said here stays here.']
    ]),
    chaos: M('table', [
      ['Les jeux se mélangent. Le nom du jeu est toujours écrit en haut.', 'The games are mixed. The name of the game is always at the top.'],
      ['À chaque nouveau jeu, sa règle s’affiche avant la première carte.', 'Each new game shows its rule before the first card.'],
      ['Un doute ? Touchez le « ? » en haut à droite.', 'Not sure? Tap the “?” at the top right.']
    ])
  };
  window.AFTER_POS = {
    table: ['Au milieu. Quelqu’un lit à voix haute.', 'In the middle. Someone reads it out.'], centre: ['Téléphone au milieu de la table.', 'Phone in the middle of the table.'], give: ['Donne le téléphone à {n}.', 'Hand the phone to {n}.'], secret: ['Donne le téléphone à {n}. Les autres, on ne regarde pas.', 'Hand the phone to {n}. No peeking.'],
    flat: ['Téléphone à plat, au milieu de la table.', 'Phone flat, in the middle of the table.'], between: ['Téléphone entre {n} et {m}.', 'Phone between {n} and {m}.'], other: ['{n} répond. Quelqu’un d’autre tient le téléphone.', '{n} answers. Someone else holds the phone.'], pass: ['Le téléphone va passer de main en main.', 'The phone is about to go round the table.']
  };
})();
