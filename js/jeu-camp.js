/* AFTER. — cartes du jeu « Choisis ton camp ». Une ligne : id|français|anglais|7 intensités (humour, spicy, physique, gêne, dossiers, action, chaos)|sujets|variante */
(function (R) {
R.wyr = `
w05|Un ex qui écrit un livre sur votre relation##Un ami qui réalise un documentaire sur tes soirées|An ex writes a book about your relationship##A friend makes a documentary about your nights out|4114000|ex
w18|Ton patron tombe sur ta galerie photo##Ta famille tombe sur tes messages vocaux|Your boss scrolls through your camera roll##Your family listens to your voice notes|4114000|tr,fa
w101|Des voisins qui applaudissent après chacun de tes ébats##Des voisins qui glissent un avis détaillé sous ta porte|Neighbours who applaud every time you have sex##Neighbours who slip detailed feedback under your door|5514000|se
w102|Envoyer un seul sexto à ton patron, par erreur##Finir chaque mail à ton patron par « je t’aime » pendant un an|Accidentally sext your boss, once##Sign off every email to your boss with “love you” for a year|5415000|se,tr
w103|Quelqu’un qui pouffe au pire moment, au lit##Quelqu’un qui annonce « et voilà ! » à la fin|Someone who snorts with laughter at the worst moment in bed##Someone who says “ta-da!” when it’s over|5413000|se
w104|Du sexe incroyable avec une personne insupportable##Du sexe moyen avec la personne de ta vie|Incredible sex with someone unbearable##Distinctly average sex with the love of your life|3532200|se
w105|Que tous tes ex créent un groupe de discussion##Que deux de tes ex se marient, avec toi au premier rang|All your exes start a group chat##Two of your exes get married and sit you in the front row|5234000|ex
w106|Avoir ton nombre de conquêtes affiché sur le front##Avoir le prénom de ton crush affiché sur le front|Your number displayed on your forehead##Your crush’s name displayed on your forehead|4435000|se,sc
w107|Un walk of shame accompagné par une fanfare##Une panne d’ascenseur avec trois anciens plans cul|A walk of shame with a full brass band##Being stuck in a lift with three former hook-ups|5414000|se
w109|Savoir ce que tes ex pensaient vraiment de toi au lit##Que tes ex sachent ce que tu pensais vraiment d’eux|Find out what your exes really thought of you in bed##Your exes find out what you really thought of them|4535000|se,ex
w201|{A} gère ton argent pendant un an##{B} gère ta vie amoureuse pendant un an|{A} runs your finances for a year##{B} runs your love life for a year|4141000|ar,am
w204|Dire à {A} la vérité sur sa cuisine##Manger sa cuisine chaque dimanche pendant un an, avec le sourire|Tell {A} the truth about their cooking##Eat it every Sunday for a year, smiling|5042000|
w205|Tes amis préfèrent ton ex à ton partenaire##Tes amis préfèrent ton partenaire à toi|Your friends like your ex more than your partner##Your friends like your partner more than you|3152000|ex,am
w206|Tu gagnes 10 000 €, et {A} en gagne 100 000##Tu gagnes 5 000 €, et {A} ne gagne rien|You win €10,000 and {A} wins €100,000##You win €5,000 and {A} gets nothing|4040002|ar
w207|Vivre un mois sans ton téléphone##Le laisser une heure à ce groupe, déverrouillé|Live without your phone for a month##Leave it unlocked with this group for an hour|3143000|re,sc
w210|Entendre tout ce que {A} dit de toi en ton absence##Que {A} entende tout ce que tu dis en son absence|Hear everything {A} says once you’ve left the room##{A} hears everything you say once they’ve left it|3153000|sc
w211|Un an de vacances, toujours avec {A} et {B}##Cinq jours de vacances, dans une paix totale|A year-long holiday, always with {A} and {B}##Five days off, in total peace|4030000|
w213|Ton crush t’appelle « {A} » par erreur##Ton crush envoie {A} te dire non|Your crush calls you “{A}” by mistake##Your crush sends {A} to turn you down|4245000|am
w301|Boire l’eau tiède d’un bocal de saucisses##Finir un kebab en contournant un long cheveu gris|Drink the warm water from a jar of hot dogs##Finish a kebab by eating around one long grey hair|4014000|
w309|Prendre ton bain dans l’eau de {A}##Finir le chewing-gum de {B}|Have a bath in {A}’s used water##Finish {B}’s chewing gum|5224000|
w310|Un partenaire sans aucun humour##Un partenaire hilarant, toujours à tes dépens|A partner with no sense of humour##A hilarious partner, and you’re always the joke|2131200|am
w313|Ton crush entend tout ce que tu fais aux toilettes##Ton crush y entre juste après toi|Your crush hears everything you do in the loo##Your crush goes in straight after you|5215000|am
w317|Ton partenaire te trompe une fois et te le dit##Ton partenaire te trompe une fois et ne te le dit jamais|Your partner cheats once and tells you##Your partner cheats once and never tells you|0251400|am,sc
w318|Des pets silencieux, mais verts##Des pets inodores, mais qui crient ton prénom|Silent farts that come out bright green##Odourless farts that shout your name|5014000|
w325|Gagner 2 000 € de moins par mois que tous tes amis##Gagner 2 000 € de plus par mois et payer chaque addition|Earn €2,000 a month less than all your friends##Earn €2,000 a month more and pay every single bill|2141001|ar
w329|Des vacances de rêve avec les parents de ton ex##Des vacances pourries avec ton ex|A dream holiday with your ex’s parents##A dreadful holiday with your ex|4133000|ex,fa
hy01|Ton partenaire couche avec quelqu’un d’autre##Ton partenaire aime quelqu’un d’autre, mais il ne se passe jamais rien|Your partner sleeps with someone else##Your partner loves someone else, but nothing ever happens|1244302|am
hy02|Plus jamais de sexe oral##Plus jamais un seul baiser|No more oral, ever##No more kissing, ever|4523002|se
hy03|Plus jamais de plaisir en solo##Plus jamais d’orgasme à deux|Never get yourself off again##Never climax with someone else again|4534002|se
hy04|Refaire ta meilleure nuit quand tu veux, toujours la même##Une nouvelle personne chaque fois, jamais la même|Relive your best night ever, on demand##Someone new every time, never twice|3422002|se
hy05|Embrasser {A} comme au cinéma, devant tout le monde##Embrasser {B} en secret, et ne jamais en parler|A proper film kiss with {A}, in front of everyone##A secret kiss with {B} you can never mention|3354002|am
hy06|{A} choisit ton prochain coup d’un soir##{B} écrit tous tes sextos pendant un mois|{A} picks your next one-night stand##{B} writes all your sexts for a month|5433002|se
hy07|Un partenaire qui a envie trois fois par jour##Un partenaire qui a envie trois fois par an|A partner who wants it three times a day##A partner who wants it three times a year|4423002|se,am
hy08|Savoir combien de fois on a simulé avec toi##Savoir à qui on pensait en couchant avec toi|Know how often people faked it with you##Know who they were thinking about instead|4545002|se
hy09|Un couple ouvert où l’autre plaît dix fois plus que toi##Un couple fermé où l’autre s’ennuie avec toi|An open relationship where they pull ten times more than you##A closed one where they’re bored of you|3345102|se,am
hy10|Les yeux bandés, sans savoir ce qui arrive##Les mains attachées, en voyant tout venir|Blindfolded, no idea what’s coming##Hands tied, watching it all coming|2522002|se
hy11|Ton partenaire est resté très ami avec son meilleur coup##Ton partenaire est encore amoureux de son pire coup|Your partner’s close friends with their best shag##Your partner’s still in love with their worst|5344002|se,am
hy12|Jouir en dix secondes, à chaque fois##Avoir besoin de trois heures, à chaque fois|Finish in ten seconds, every time##Need three hours, every time|5533002|se
hy13|Ne plus avoir envie de la personne que tu aimes##Que la personne que tu aimes n’ait plus envie de toi|Stop wanting the person you love##The person you love stops wanting you|0244402|se,am
hy14|Ta mère reçoit une notification à chacun de tes orgasmes##Tu en reçois une à chacun des siens|Your mum gets a notification every time you climax##You get one every time she does|5445002|se,fa
hy15|Crier le prénom de ton ex au lit##Entendre ton partenaire crier celui de {A}|Scream your ex’s name in bed##Hear your partner scream {A}’s|5445002|se
hy19|Coucher avec quelqu’un d’ici, et tout le monde le sait##Ne rien faire, mais tout le monde est sûr que si|Sleep with someone here and everyone knows##Don’t, but everyone’s convinced you did|4454002|se,re
hy20|Du sexe génial, mais seulement après une dispute##Aucune dispute, et du sexe tiède|Amazing sex, but only after a row##No rows, and lukewarm sex|3433002|se,am
hy21|Un plan à trois avec ton partenaire et ton ex##Un plan à trois avec ton partenaire et son ex|A threesome with your partner and your ex##A threesome with your partner and their ex|4555002|se,ex
sw01|Plus jamais de sexe##Plus jamais d’orgasme, mais du sexe tous les jours|No more sex, ever##No more orgasms, but sex every day|4533002|se
sw03|Toujours au-dessus##Toujours en dessous|Always on top##Always underneath|4533002|se
sw04|Que {A} tombe sur ta sextape##Tomber sur celle de {A}|{A} finds your sex tape##You find {A}’s|5455002|se
sw05|Coucher avec ton ex##Coucher avec l’ex de {A}|Sleep with your ex##Sleep with {A}’s ex|4454002|se,ex
sw06|Dix minutes inoubliables##Trois heures correctes|Ten unforgettable minutes##Three decent hours|4423002|se
sw07|Dire tes fantasmes à ta mère##Entendre les siens|Tell your mum your fantasies##Hear hers|5445002|se,fa
sw08|Faire l’amour avec des chaussettes à vie##Avec une chanson de Noël en boucle|Sex in socks for life##Sex to a Christmas song on repeat|5323002|se
wk051|Une réunion de quatre heures le vendredi soir##Une réunion de dix minutes chaque matin à 6 h|A four-hour meeting on Friday night##A ten-minute meeting every morning at 6|4020000|wk
wk052|Travailler quatre jours et gagner 10 % de moins##Gagner 20 % de plus et travailler le samedi|Work four days for 10% less pay##Earn 20% more and work Saturdays|2020100|wk
wk053|Un patron adorable et incompétent##Un patron brillant et odieux|A lovely, useless boss##A brilliant, horrible boss|3030100|wk
wk054|Que ton historique de recherche s’affiche en réunion##Que tes messages privés s’affichent en réunion|Your search history on the meeting screen##Your private messages on the meeting screen|5033000|wk
wk055|Partager un open space avec {A} qui chantonne##Avec {B} qui commente tout|Share an office with {A} who hums##With {B} who comments on everything|5032000|wk
wk056|Que tes collègues connaissent ton salaire##Que tes collègues sachent ce que tu penses vraiment d’eux|Your colleagues know your salary##Your colleagues know what you really think of them|3033000|wk,ar
wk059|Ne plus jamais recevoir de mail##Ne plus jamais avoir de réunion|Never get another email##Never have another meeting|3010000|wk
wk060|Que {A} devienne ton chef##Devenir le chef de {A}|{A} becomes your boss##You become {A}’s boss|5032000|wk
wk061|Finir ta carrière ici##Tout recommencer dans un métier que tu ne connais pas|Finish your career here##Start again in a job you know nothing about|1010300|wk
wk062|Lire ton évaluation à voix haute##Écrire celle de tout le monde ici|Read your appraisal aloud##Write everyone else’s|4033100|wk
za002|Tout le monde ici entend tes pensées pendant une minute##{A} les entend pendant un mois|Everyone here hears your thoughts for one minute##{A} hears them for a month|4044100|sc
za003|Choisir un seul ami ici et perdre les autres##Garder tout le monde, mais ils savent qui tu aurais choisi|Keep one friend from this table and lose the rest##Keep everyone, but they know who you’d have picked|3044300|em
za004|Sauver ton chien##Sauver un inconnu pendant que ton chien te regarde|Save your dog##Save a stranger while your dog watches|3032200|
za005|Vivre un an avec {A} sans porte aux toilettes##Vivre un an sans toilettes, mais sans {A}|A year living with {A} and no bathroom door##A year with no bathroom, but no {A}|5034000|
za006|{A} élève tes enfants##{A} écrit ton éloge funèbre, sans relecture|{A} raises your children##{A} writes your eulogy, unedited|5041000|fa
za007|Ton historique de recherche lu à ton mariage##Ton historique de recherche lu à ton enterrement|Your search history read out at your wedding##Your search history read out at your funeral|5034000|re
za009|Un ami qui te doit 2 000 € et te fait hurler de rire##Un ami qui rembourse dans l’heure et t’ennuie à mourir|A friend who owes you €2,000 and makes you howl##A friend who pays back within the hour and bores you senseless|4031000|ar
za010|Lécher une barre de métro##Lécher le téléphone de {A}|Lick a pole on the underground##Lick {A}’s phone|5024000|
za011|Ton ex épouse quelqu’un de mieux que toi##Ton ex épouse {A}|Your ex marries someone better than you##Your ex marries {A}|4144000|ex
za014|Transpirer du fromage fondu##Pleurer de la mayonnaise|Sweat melted cheese##Cry mayonnaise|5013000|
za015|Un narrateur commente ta vie à voix haute##Une musique triste démarre chaque fois que tu mens|A narrator describes your life out loud##Sad music starts every time you lie|5022000|
za016|Sentir le poney chaque fois que tu mens##Hennir chaque fois que quelqu’un te plaît|Smell of pony every time you lie##Neigh every time you fancy someone|5123000|
za017|Perdre tous tes souvenirs avec tes amis##Que tes amis perdent tous leurs souvenirs de toi|Lose every memory of your friends##Your friends lose every memory of you|0021500|em
za022|Un tatouage choisi par {A}, sur le front, pendant un an##Un tatouage choisi par ton ex, bien caché, à vie|A tattoo picked by {A}, on your forehead, for a year##A tattoo picked by your ex, well hidden, for life|5143000|ex
za023|Ton partenaire a peur de tes parents##Ton partenaire adore un peu trop ta mère|Your partner is scared of your parents##Your partner likes your mum a little too much|5143000|fa,am
za024|Voler 500 € à {A} sans aucun risque##Avouer à {A} le pire truc que tu as dit dans son dos|Steal €500 from {A}, zero risk##Confess to {A} the worst thing you’ve said behind their back|3054000|ar,sc
za026|Vieillir en colocation avec {A}##Vieillir dans le calme, sans personne|Grow old sharing a flat with {A}##Grow old in peace, with nobody|4021200|
za027|Ton partenaire embauche ton ex##Ton ex embauche ton partenaire|Your partner hires your ex##Your ex hires your partner|4143000|ex,am
za029|Appeler ton chef « maman » devant toute l’équipe##Envoyer un cœur à ton chef à 3 h du matin|Call your boss “mum” in front of the whole team##Send your boss a heart at 3 a.m.|5024000|tr
za032|Passer une nuit avec ton propre clone##Apprendre que {A} a passé une nuit avec ton clone|Spend a night with your own clone##Find out {A} spent a night with your clone|5344000|se
za033|{A} couche avec ton ex et te prévient avant##{A} couche avec ton ex et tu l’apprends au réveillon|{A} sleeps with your ex and warns you first##{A} sleeps with your ex and you find out on New Year’s Eve|3355000|ex,se
za034|Connaître la date de ta mort##Connaître celle de tout le monde ici, sans pouvoir le dire|Know the date of your death##Know everyone else’s here, and never be able to tell|1023500|em
za036|Un bébé avec le rire de {A}, à 4 h du matin##Un bébé avec les opinions de {A}|A baby with {A}’s laugh, at 4 a.m.##A baby with {A}’s opinions|5032000|
za037|Te battre contre une oie de la taille d’un cheval##Te battre contre {A}, qui a eu une mauvaise journée|Fight a horse-sized goose##Fight {A} after a bad day|5022010|
za039|Un partenaire parfait que tous tes amis détestent##Un partenaire moyen que tous tes amis adorent|A perfect partner all your friends hate##An average partner all your friends love|2133200|am
za040|Laisser {A} choisir ton prénom à partir de demain##Laisser {A} choisir ta coupe de cheveux, ce soir|{A} picks your new first name from tomorrow##{A} picks your haircut, tonight|5023000|
za041|Dénoncer ton frère pour un vrai crime##Aller en prison un an à sa place|Turn in your brother for a real crime##Do a year in prison for him|1043400|fa
za042|Refaire ta vie avec 5 millions, sans aucune personne d’ici##Garder ta vie, et tout le monde d’ici|Start again with €5 million and nobody from this table##Keep your life, and everyone here|2042300|ar,em
yd003|Un amour fou qui dure un an##Un amour tranquille qui dure toujours|A mad love that lasts a year##A quiet love that lasts for ever|0221400|am
yd005|Que ta mère commente toutes tes photos##Que ton chef commente toutes tes photos|Your mum comments on all your photos##Your boss comments on all your photos|5033000|fa,tr,re
yd008|Te marier demain avec la dernière personne à qui tu as écrit##Ne jamais te marier|Marry the last person you texted, tomorrow##Never marry|4243000|am
yd011|Raconter ta vie à {A} pendant huit heures##Écouter {A} pendant huit heures|Tell {A} your life story for eight hours##Listen to {A} for eight hours|4042000|
yd013|Danser en solo devant 200 personnes##Chanter en solo devant tes beaux-parents|Dance alone in front of 200 people##Sing alone in front of your in-laws|5024010|fa
yd014|Retourner au collège pendant un an##Vivre un an chez ton ex|Go back to school for a year##Live with your ex for a year|5043000|ex
yd016|Trouver un doigt dans ta soupe##Trouver un mot dans ta soupe : « désolé »|Find a finger in your soup##Find a note in your soup: “sorry”|5023000|
yd017|Que {A} organise ton enterrement##Que {A} organise ton anniversaire, tous les ans, à vie|{A} plans your funeral##{A} plans your birthday, every year, for life|5032000|
yd018|Gagner toutes les disputes##Ne plus jamais en avoir|Win every argument##Never have one again|2031200|
yd020|Oublier le prénom de ton partenaire devant ta famille##L’appeler par celui de ton ex|Forget your partner’s name in front of your family##Call them by your ex’s|5245000|am,ex
yd024|Manger froid toute ta vie##Te doucher froid toute ta vie|Cold food for life##Cold showers for life|3012000|
yd028|Être riche et détesté##Être aimé et toujours à découvert|Rich and hated##Loved and always overdrawn|2032200|ar
yd031|Vivre dans une maison hantée très bien placée##Vivre à deux heures de tout, sans fantôme|Live in a haunted house in a great location##Live two hours from everything, ghost-free|4011000|
`;
R.yesno = `
y08|Prêterais-tu 1 000 € à {A} sans poser de question ?|Would you lend {A} €1,000, no questions asked?|2020000|ar
y101|Penses-tu que quelqu’un ait déjà simulé avec toi ?|Do you think anyone has ever faked it with you?|4535000|se
y102|Te donnerais-tu plus de 7 sur 10 au lit ?|Would you give yourself more than 7 out of 10 in bed?|4533001|se
y109|As-tu une anecdote de sexe que tu ne raconteras jamais, même ce soir ?|Do you have a sex story you’ll never tell, not even tonight?|3533000|se,sc
y110|As-tu déjà répondu « merci » à un « je t’aime » ?|Have you ever replied “thanks” to an “I love you”?|4325000|am
y202|Mangerais-tu une frite ramassée par terre dans le métro pour 200 € ?|Would you eat a chip off the floor of the Tube for €200?|5024000|ar
y203|Pourrais-tu utiliser la brosse à dents de {A} ce soir ?|Could you use {A}’s toothbrush tonight?|5225000|ph
y205|Sous la douche, penses-tu que l’eau qui coule suffit pour laver les pieds ?|In the shower, does water running over your feet count as washing them?|5033000|ph
y208|Regardes-tu dans le mouchoir après usage ?|Do you look in the tissue afterwards?|5014000|ph
y210|Embrasserais-tu {A} pour sauver ton téléphone d’une chute dans les toilettes ?|Would you kiss {A} to stop your phone falling down the loo?|5333000|am
y211|As-tu déjà rêvé de quelqu’un d’ici d’une façon impossible à raconter ?|Have you ever had a dream about someone here that you could never repeat out loud?|3334000|am,sc
y214|Inviterais-tu {A} à ton mariage si chaque invité te coûtait 150 € ?|Would you invite {A} to your wedding if every guest cost you €150?|4042000|am,ar
y215|Penses-tu être dans le top 3 des amis de {A} ?|Do you think you’re one of {A}’s top three friends?|2143201|em
y216|As-tu déjà passé une meilleure soirée avec un autre groupe, sans nous le dire ?|Have you ever had a better night with another group and kept it from us?|3043000|sc
y217|As-tu déjà changé de trottoir en reconnaissant quelqu’un d’ici ?|Have you ever crossed the road after spotting someone from this group?|4044000|
y225|As-tu déjà pleuré à cause de quelqu’un d’ici ?|Have you ever cried because of someone here?|0234300|em
y229|Préfères-tu huit heures de sommeil à une nuit de sexe ?|Would you rather have eight hours’ sleep than a night of sex?|4421000|se
y230|As-tu dans ton téléphone une photo de toi réservée à un médecin ou à un plan cul ?|Is there a photo of you on your phone meant only for a doctor or a hook-up?|4434000|se,ph
y233|Quitterais-tu ton partenaire si tout le monde ici te le demandait ?|Would you leave your partner if every single person here asked you to?|1243200|am
yb01|Tu pourrais sortir avec l’ex d’un pote ?|Could you date a friend’s ex?|2242000|ex
yb03|Tu te laves les fesses à la main ?|Do you wash your bum by hand?|5023000|
yb16|Tu as déjà pensé à quelqu’un d’autre pendant l’amour ?|Have you ever thought about someone else during sex?|3443000|se
yb17|Tu pourrais coucher le premier soir ?|Could you sleep with someone on the first night?|3421000|se
yb19|Tu dénoncerais un pote pour un million ?|Would you snitch on a friend for a million?|4040000|ar
yb21|Tu dors avec un doudou, un vrai ?|Do you sleep with a cuddly toy, a real one?|4013000|
sy01|As-tu fait l’amour cette semaine ?|Have you had sex this week?|4435002|se
sy02|Pourrais-tu coucher avec quelqu’un d’ici si personne ne l’apprenait jamais ?|Could you sleep with someone here if nobody ever found out?|4455002|se
sy03|As-tu déjà imaginé quelqu’un d’ici sans vêtements ?|Have you ever pictured someone here with no clothes on?|4445002|se
sy04|Peux-tu coucher sans sentiments ?|Can you have sex without feelings?|2433002|se
sy07|Ouvrirais-tu ton couple si ton partenaire le demandait ?|Would you open up your relationship if your partner asked?|2444002|se
sy09|La taille compte ?|Does size matter?|5543002|se
wk082|Referais-tu le même métier si tu recommençais ?|Would you pick the same job again?|1010300|wk
wk083|As-tu un surnom secret pour quelqu’un du bureau ?|Do you have a secret nickname for someone at work?|5033000|wk
wk084|Partirais-tu une semaine en vacances avec toute l’équipe ?|Would you go on holiday for a week with the whole team?|3022100|wk
wk086|Gardes-tu de vieux mails comme preuves, « au cas où » ?|Do you keep old emails as evidence, “just in case”?|5033000|wk
wk088|Penses-tu gagner plus que {A} ?|Do you think you earn more than {A}?|2033000|wk,ar
wk090|Saurais-tu expliquer le métier de {A} à un enfant ?|Could you explain {A}’s job to a child?|5021000|wk
nw042|Partirais-tu une semaine en van avec {A} ?|Would you spend a week in a camper van with {A}?|4022000|
nw044|Si tu tombais sur {A} sur une appli de rencontre, swiperais-tu à droite ?|If {A} came up on a dating app, would you swipe right?|4333000|am
nw047|Renoncerais-tu au fromage pour une vie sexuelle légendaire ?|Would you give up cheese for a legendary sex life?|5421000|se
nw049|Dirais-tu à {A} que son nouveau tatouage est raté ?|Would you tell {A} that their new tattoo is a disaster?|4032000|
nw052|Pourrais-tu passer une journée entière sans parler de toi ?|Could you go a whole day without talking about yourself?|4022000|
nw053|Regardes-tu la carte du resto avant d’y aller ?|Do you check the restaurant menu before you go?|4011000|
ze002|As-tu déjà ri d’une photo de {A} dans une conversation où {A} n’est pas ?|Have you ever laughed at a photo of {A} in a chat {A} isn’t in?|4054000|re
ze003|Donnerais-tu un rein à {A} ?|Would you give {A} a kidney?|3032200|
ze004|Penses-tu finir plus riche que {A} ?|Do you think you’ll end up richer than {A}?|3042001|ar
ze005|Quitterais-tu cette soirée tout de suite pour 500 € ?|Would you leave this party right now for €500?|4032000|ar
ze006|Y a-t-il ici quelqu’un à qui tu ne prêterais pas 50 € ?|Is there anyone here you wouldn’t lend €50?|4044000|ar
ze007|Prendrais-tu {A} comme avocat ?|Would you hire {A} as your lawyer?|5021000|
ze009|Laisserais-tu {A} garder ton enfant pendant une semaine ?|Would you leave your child with {A} for a week?|4032100|fa
ze010|Laisserais-tu ton téléphone déverrouillé à {A} pendant dix minutes ?|Would you leave your phone unlocked with {A} for ten minutes?|4044000|re,sc
ze011|Caches-tu à quelqu’un d’ici ce que tu penses vraiment de son partenaire ?|Are you hiding from someone here what you really think of their partner?|3155000|am,sc
ze013|As-tu fait semblant d’aimer un cadeau offert par quelqu’un ici ?|Have you pretended to like a present from someone here?|4043000|
ze014|Gagnerais-tu contre une oie, sans arme ?|Could you beat a goose, unarmed?|5011001|
ze015|Si le groupe devait virer quelqu’un, aurais-tu déjà un prénom ?|If the group had to kick someone out, would you already have a name?|3055000|
ze016|As-tu menti depuis le début de cette partie ?|Have you lied since this game began?|4033000|sc
ze017|Es-tu l’enfant préféré de tes parents ?|Are you your parents’ favourite?|3032100|fa
ze018|Pardonnerais-tu une infidélité si personne d’autre ne devait jamais l’apprendre ?|Would you forgive cheating if nobody else ever found out?|0244300|am
ze021|Accepterais-tu que ton partenaire parte une semaine en vacances avec {A} ?|Would you be fine with your partner going on holiday with {A} for a week?|3244000|am
ze022|Épouserais-tu {A} pour payer moins d’impôts ?|Would you marry {A} for the tax break?|5132000|ar
ze025|Crois-tu que tout le monde ici t’apprécie ?|Do you think everyone here likes you?|1044300|em
ze027|Échangerais-tu ta vie contre celle de {A} pendant un an ?|Would you swap lives with {A} for a year?|3033200|
ze028|Si {A} disparaissait, serais-tu sur la liste des suspects ?|If {A} vanished, would you be on the list of suspects?|5042000|
ze030|Y a-t-il quelqu’un ici à qui tu dirais oui pour un date ?|Is there anyone here you’d say yes to if they asked you on a date?|2355000|am
ze031|Te trouves-tu plus drôle que la moyenne de cette table ?|Do you think you’re funnier than this table’s average?|5031001|
ze033|Mettrais-tu {A} au volant avec tes parents à l’arrière ?|Would you put {A} behind the wheel with your parents in the back?|5021000|fa
ye102|Sortirais-tu avec quelqu’un qui a exactement ton caractère ?|Would you date someone with exactly your personality?|3133200|am
ye106|Mentirais-tu à la police pour {A} ?|Would you lie to the police for {A}?|2043100|
ye111|Oserais-tu dire ton salaire maintenant ?|Would you dare say your salary right now?|2044000|ar
ye113|Reconnaîtrais-tu {A} à l’odeur, les yeux fermés ?|Could you recognise {A} by smell, eyes closed?|4223000|ph
ye114|As-tu détesté quelqu’un d’ici avant même de lui parler ?|Did you dislike someone here before you’d even spoken to them?|3042000|
ye115|Regarderais-tu la vidéo de ta propre naissance ?|Would you watch the video of your own birth?|4013000|fa
ye119|Crois-tu que tu vivras plus longtemps que {A} ?|Do you think you’ll live longer than {A}?|4042001|
ye124|Laisserais-tu {A} te couper les cheveux ce soir ?|Would you let {A} cut your hair tonight?|5023010|
ye126|Penses-tu avoir été le méchant dans l’histoire de quelqu’un ?|Do you think you’re the villain in someone’s story?|0043400|em
`;
R.flag = `
f03|La personne tient un tableau Excel de ses dates.|They keep a spreadsheet of their dates.|4121000|am
f11|La personne est restée très amie avec tous ses ex.|They’re best friends with all their exes.|2131000|ex
f12|La personne corrige tes fautes de français en pleine dispute.|They correct your grammar mid-argument.|4031000|
f24|La personne partage sa position en permanence avec toute sa famille.|They share their live location with their whole family.|2020000|fa
f29|La personne t’envoie une demande de 1,80 € pour le café d’hier.|They send you a payment request for €1.80 for yesterday’s coffee.|4031000|ar
f31|La personne raconte tes anecdotes comme si elles étaient les siennes.|They tell your stories as if they’d happened to them.|3031000|
z01|La personne {GREEN_FLAG}, mais elle {RED_FLAG}.|Someone who {GREEN_FLAG}, but also {RED_FLAG}.|3121000|am
f101|La personne fait valider chaque réponse par trois amis avant de te l’envoyer.|They run every reply to you past a committee of three friends.|4131000|am,re
f102|La personne a encore le prénom de son ex en mot de passe, « par habitude ».|Their password is still their ex’s name, “out of habit”.|4143000|ex
f103|La personne t’envoie un compte rendu écrit après chaque dispute.|They email you the minutes after every argument.|5132000|am
f104|La personne pose toujours son téléphone écran contre la table.|They always put their phone face down on the table.|2142000|re,sc
f106|La personne fête chaque mois de relation avec un gâteau et un discours.|They mark every month together with a cake and a speech.|4223000|am
f107|La personne appelle sa mère pour trancher vos désaccords.|They ring their mum to settle your arguments.|5143000|am,fa
f108|Au bout de trois mois, la personne te présente encore comme « quelqu’un que je connais ».|Three months in, they still introduce you as “someone I know”.|4154000|am
f111|La personne dit beaucoup de bien de ses ex, avec beaucoup trop de détails.|They speak very highly of their exes, in far too much detail.|4243000|ex
f201|La personne te refuse son lit tant que tu n’as pas pris ta douche.|They won’t let you into bed until you’ve had a shower.|3132000|ph
f203|La personne fait pipi la porte ouverte pour ne pas interrompre la conversation.|They wee with the door open so the conversation doesn’t have to stop.|5224000|ph
f208|La personne dort avec son chien sous la couette, et toi au bord.|They sleep with the dog under the duvet and you on the edge.|4221000|am
f209|La personne s’attaque aux boutons de ton dos sans prévenir, par amour.|They go for the spots on your back without warning, out of love.|5324000|am,ph
f210|La personne annonce chaque passage aux toilettes, avec la durée estimée.|They announce every trip to the loo, with an estimated return time.|5123000|ph
f212|La personne n’a qu’une éponge pour la vaisselle, l’évier et le sol.|They own one sponge. It does the dishes, the sink and the floor.|5035000|
f213|La personne a encadré une photo de vous deux. Vous vous connaissez depuis une semaine.|They’ve framed a photo of the two of you. You met a week ago.|3233000|am
f219|La personne pleure pendant les disputes, puis les gagne.|They cry during arguments, then win them.|3142000|em
f220|La personne a un compte épargne secret « au cas où ça tourne mal entre nous ».|They have a secret savings account “in case things go wrong between us”.|1142200|am,ar
f223|La personne ne raconte votre vie sexuelle qu’à un seul ami, mais avec des schémas.|They only tell one friend about your sex life, but with diagrams.|5444000|se
f224|La personne met un minuteur pendant les préliminaires, « par souci d’équité ».|They set a timer for foreplay, “to keep things fair”.|5434000|se
f225|La personne dit « merci » après le sexe, avec une sincérité désarmante.|They say “thank you” after sex and mean it from the bottom of their heart.|4423000|se
f226|La personne se lève juste après le sexe pour lancer une machine.|They get up straight after sex to put a wash on.|4422000|se
f227|La personne dort encore dans le même lit qu’un ami proche et ne voit pas le problème.|They still share a bed with a close friend and don’t see the problem.|2343000|am
f228|La personne ne dit jamais « je t’aime », mais gratte le givre de ton pare-brise à 6 h.|They never say “I love you”, but they’re out de-icing your windscreen at 6 a.m.|1210300|am,em
f231|La personne refuse de dormir tant que la dispute n’est pas réglée. Il est 4 h.|They refuse to go to sleep until the argument is settled. It’s 4 a.m.|3142100|am
f234|La personne colle ses cheveux au mur de la douche « pour ne pas boucher le siphon ».|They stick their loose hair to the shower wall “so it doesn’t block the drain”.|5025000|ph
hf02|La personne a une brosse à dents neuve pour chaque invité d’un soir. Il lui en reste douze.|They keep a new toothbrush for every overnight guest. There are twelve left.|5332002|se
hf03|La personne te tend ses résultats de dépistage au deuxième date et demande les tiens.|On the second date they hand you their STI results and ask for yours.|3423002|se
hf04|La personne te fait remplir une liste « oui, non, peut-être » avant votre première nuit.|They have you fill in a “yes, no, maybe” list before your first night together.|4422002|se
hf05|La personne range ses nudes dans un dossier « Impôts ».|They keep their nudes in a folder called “Tax return”.|5323002|se,sc
hf06|La personne a donné un prénom à chacun de ses sex-toys, et te les présente.|They’ve named every one of their sex toys, and they introduce you.|5533002|se
hf07|La personne demande une note sur dix juste après l’amour, et boude en dessous de neuf.|They ask for a mark out of ten straight after sex, and sulk at anything under nine.|5434002|se
hf09|La personne enlève ses lunettes avant le sexe et dit « c’est mieux flou ».|They take off their glasses before sex and say “it’s better blurry”.|5434002|se,ph
hf10|La personne a couché avec la moitié de ses amis et te le dit juste avant la soirée.|They’ve slept with half their friends and tell you right before the party.|5344002|se
hf11|La personne t’envoie un message très cru pendant que tu manges chez tes parents.|They send you something absolutely filthy while you’re having lunch with your parents.|4433002|se,fa
hf13|La personne note dans son téléphone ce qui te fait jouir, pour ne rien oublier.|They keep notes on their phone about what makes you come, so they don’t forget.|4523002|se
hf14|La personne propose un plan à trois et a déjà quelqu’un en tête.|They suggest a threesome and already have someone in mind.|4544002|se
hf15|La personne refuse de coucher tant que la vaisselle n’est pas faite.|No sex until the washing-up’s done. That’s their rule.|5322002|se,am
wk101|La personne met son mail en gras, en rouge, et ajoute « cordialement ».|They write in bold red and sign off “kind regards”.|5021000|wk
wk102|La personne arrive à 7 h et le fait savoir à 7 h 01.|They’re in at 7 and make sure you know by 7:01.|5021000|wk
wk103|La personne appelle pour demander si tu as bien reçu son mail.|They ring to check you got their email.|5021000|wk
wk104|La personne garde une paire de chaussons sous son bureau.|They keep slippers under their desk.|4010000|wk
wk107|La personne réchauffe du poisson à midi, fenêtres fermées.|They microwave fish at lunch, windows shut.|5023000|wk
wk108|La personne répond « ok » à un message de quarante lignes.|They reply “ok” to a forty-line message.|5021000|wk
wk109|La personne lance une cagnotte pour chaque anniversaire du bureau et relance ceux qui n’ont rien mis.|They start a collection for every office birthday and chase anyone who hasn’t chipped in.|1000200|wk
wk110|La personne dit « petite question rapide » à 17 h 58.|They say “quick question” at 5:58 pm.|5021000|wk
zc002|La personne a déjà la liste des invités de son enterrement. Tu es en attente.|They already have a guest list for their funeral. You’re on the waiting list.|5032000|
zc005|La personne a gardé les clés de chez son ex, « pour le chat ».|They still have the keys to their ex’s place, “for the cat”.|4142000|ex
zc006|La personne s’entend mieux avec ton ex qu’avec toi.|They get on better with your ex than with you.|4143000|ex
zc007|La personne t’offre le cadeau parfait, trouvé en lisant tes messages.|They give you the perfect present, found by reading your messages.|3143000|am,re
zc010|La personne mange un kiwi avec la peau en te regardant dans les yeux.|They eat a kiwi, skin on, while looking you in the eye.|5013000|
zc012|La personne a un coffre-fort dans sa chambre et refuse de dire ce qu’il y a dedans.|They have a safe in their bedroom and won’t say what’s in it.|4032000|sc
zc014|La personne adore tes amis. Un en particulier.|They love your friends. One in particular.|4243000|am
zc015|La personne te laisse gagner à tous les jeux, puis te l’avoue six mois plus tard.|They let you win every game, then admit it six months later.|4021001|
zc016|La personne a donné le prénom de son ex à son chat, après la rupture.|They named their cat after their ex, after the break-up.|5143000|ex
zc019|La personne demande à sa peluche ce qu’elle pense de toi. Et attend.|They ask their teddy what it thinks of you. And wait.|5122000|
zc020|La personne utilise ta brosse à dents, « puisqu’on s’embrasse ».|They use your toothbrush, “since we kiss anyway”.|5224000|ph
zc021|La personne te dit « je t’aime » au bout de quatre jours.|They say “I love you” after four days.|3232100|am
zc022|La personne garde 3 000 € en liquide au congélateur, sous les frites.|They keep €3,000 in cash in the freezer, under the chips.|5031000|ar
zc023|La personne a déjà réservé une concession pour deux au cimetière. C’est votre troisième date.|They’ve booked a double plot at the cemetery. This is your third date.|5243000|am
zc024|La personne s’endort au milieu des disputes.|They fall asleep in the middle of arguments.|5131000|am
zc025|La personne applaudit à l’atterrissage, au générique et au lit.|They clap when the plane lands, when the credits roll and in bed.|5333000|se
zc029|La personne a trois téléphones et n’en explique que deux.|They have three phones and can only explain two.|5042000|re,sc
yf004|La personne ne rit jamais à tes blagues, mais les raconte à ses amis.|They never laugh at your jokes, but tell them to their friends.|4132000|am
yf006|La personne dit merci aux distributeurs de billets.|They say thank you to cash machines.|5011000|
yf008|La personne n’a aucun ami de plus de six mois.|They have no friend they’ve known longer than six months.|1043000|
yf009|La personne cuisine divinement et laisse la cuisine comme une scène de crime.|They cook like a god and leave the kitchen like a crime scene.|5021000|
yf012|La personne laisse des avis d’une étoile pour se détendre.|They leave one-star reviews to unwind.|5031000|re
yf013|La personne garde ses chaussettes au lit, quelle que soit l’activité.|They keep their socks on in bed, whatever the activity.|5333000|se
yf014|La personne t’a cherché sur Internet et connaît tes notes au bac.|They’ve looked you up online and know your exam results.|4133000|re
yf015|La personne ne dit jamais « pardon », mais t’apporte un sandwich.|They never say sorry, but they bring you a sandwich.|4111200|am
yf017|La personne s’est fait tatouer le prénom de sa mère sur la fesse.|They’ve got their mum’s name tattooed on their bum.|5224000|fa,ph
yf018|La personne met trois jours à répondre, puis envoie onze messages d’affilée.|They take three days to reply, then send eleven messages in a row.|4122000|re
yf019|La personne défend toujours l’autre camp quand tu racontes ta journée.|They always take the other side when you talk about your day.|2142100|am
yf022|La personne ne supporte pas ta meilleure amie, et ne veut pas dire pourquoi.|They can’t stand your best friend, and won’t say why.|1143100|am
yf024|La personne a prévu une chanson pour votre rupture, « au cas où ».|They’ve already picked a song for your break-up, “just in case”.|4232000|am
`;
R.hot = `
h11|Rester ami avec un ex, c’est rarement juste de l’amitié.|Staying friends with an ex is rarely just friendship.|1230000|ex
h102|Fouiller le téléphone de l’autre est excusable si on avait raison.|Going through your partner’s phone is fine if you turn out to be right.|2251000|am,re
h103|Un ami qui vient de se mettre en couple devient un ami à mi-temps.|A friend in a new relationship is a friend on reduced hours.|3130000|am
h105|Ne jamais montrer son couple en ligne, c’est avoir quelque chose à cacher.|If you never post your partner, you’re hiding something.|3241000|am,re
h109|Deux semaines de vacances entre amis, c’est dix jours de trop.|A two-week holiday with friends is ten days too long.|4030000|
h110|Un like sur la photo d’un ex, c’est déjà un message.|Liking your ex’s photo counts as texting them.|3142000|ex,re
h111|Demander « on est quoi ? » avant un mois, c’est beaucoup trop tôt.|Asking “so what are we?” in the first month is far too soon.|2231000|am
h113|Faire chambre à part sauverait la moitié des couples.|Separate bedrooms would save half the couples you know.|3230100|am
h114|Devenir ami avec ses collègues est une erreur de débutant.|Making friends at work is a rookie mistake.|3030000|tr
h115|Entre vrais amis, on devrait connaître le salaire de tout le monde.|Real friends should know exactly what the others earn.|1041100|ar
h123|Un ami qui reste proche de ton ex n’est plus tout à fait ton ami.|A friend who stays close to your ex isn’t quite your friend any more.|3152000|ex
h125|Se remettre avec son ex, c’est toujours une mauvaise idée.|Getting back with your ex is always a bad idea.|3252000|ex
h201|Se doucher seulement le matin, c’est se coucher sale tous les soirs.|If you only shower in the morning, you go to bed dirty every night.|3031000|
h202|Le sexe de réconciliation ne règle jamais rien.|Make-up sex never fixes anything.|4431200|se,am
h204|Dans tout groupe d’amis, il y a une personne insupportable. Si tu ne la vois pas, c’est toi.|Every friend group has one unbearable person. If you can’t spot them, it’s you.|5042100|
h205|Faire pipi sous la douche est un geste citoyen.|Weeing in the shower is a public service.|5033000|
h206|Avouer une infidélité, ça ne soulage que la personne qui a trompé.|Confessing to cheating only helps the person who cheated.|0251300|am,sc
h207|Un jean, ça se lave une fois par mois, pas plus.|Jeans need washing once a month, no more.|5022000|
h209|Quand on ne veut plus d’un ami, on doit le quitter en face, comme en couple.|If you’re done with a friend, you owe them a proper break-up, face to face.|1130300|em
h212|Si personne n’a jamais pété devant l’autre, ce n’est pas un vrai couple.|If you’ve never farted in front of each other, you’re not a real couple.|5224000|am
h217|Bloquer un créneau « sexe » dans un agenda partagé, c’est romantique.|Booking sex in a shared calendar is romantic.|4431000|se,am
h224|Le chien de la maison a plus de droits sur le canapé que les invités.|The dog has more right to the sofa than the guests do.|4030000|
h232|En couple, on ne partage pas la salle de bains quand l’autre est aux toilettes.|Couples shouldn’t share the bathroom while one of them is on the loo.|4233000|am
ho01|Un couple qui ne couche plus est une colocation.|A couple who’ve stopped having sex are flatmates.|3344102|se,am
ho02|Simuler de temps en temps, c’est de la gentillesse.|Faking it now and then is just good manners.|4443002|se
ho03|Le sexe du matin n’excite que la personne qui le propose.|Morning sex only excites the person suggesting it.|5433002|se
ho04|Dans un plan à trois, il y a toujours une personne de trop.|In a threesome, there’s always one person too many.|5533002|se
ho05|Un mauvais coup, ça se quitte, même quand on l’aime.|If the sex is bad, you leave, even if you love them.|2353102|se,am
ho07|Embrasser quelqu’un d’autre en soirée, ce n’est pas tromper.|Kissing someone else on a night out isn’t cheating.|2254002|am
ho08|Recoucher avec un ex n’ajoute personne au compteur, donc ça ne compte pas.|Sleeping with an ex doesn’t change your number, so it doesn’t count.|5432002|se,ex
ho09|Attendre le troisième date pour coucher, c’est du théâtre.|Waiting until the third date to have sex is pure theatre.|3432002|se
ho10|Le meilleur sexe de sa vie, on ne le vit presque jamais avec la personne qu’on épouse.|The best sex of your life is almost never with the person you marry.|3454202|se,am
ho11|Regarder du porno sans le dire à son partenaire, c’est lui mentir.|Watching porn without telling your partner is lying to them.|1444002|se,sc
ho12|Après avoir couché ensemble, on ne redevient jamais de simples amis.|Once you’ve slept together, you’re never just friends again.|1343102|se,am
ho13|Dire « je t’aime » avant d’avoir couché ensemble, c’est signer sans avoir lu.|Saying “I love you” before you’ve had sex is signing without reading.|4342002|se,am
ho14|On devrait toujours connaître le nombre de partenaires de la personne avec qui on sort.|You should always know how many people your partner has slept with.|2343102|se
ho15|La plupart des gens fidèles manquent surtout d’occasions.|Most faithful people just haven’t had the opportunity.|3254102|am
wk122|On travaille mieux chez soi qu’au bureau.|People work better at home than at the office.|3030000|wk
wk123|Tous les salaires devraient être affichés à la machine à café.|Every salary should be posted by the coffee machine.|3032000|wk,ar
wk124|Au fond, personne n’aime le team building.|Deep down, nobody likes team building.|3020000|wk
wk125|On devrait pouvoir virer son chef une fois dans sa carrière.|Everyone should get to sack their boss once in their career.|5033000|wk
wk126|Répondre à un mail après 20 h est un problème, pas une qualité.|Answering email after 8 pm is a problem, not a virtue.|2020200|wk
wk127|Les gens débordés sont surtout mal organisés.|People who are always swamped are mostly badly organised.|3033000|wk
zb001|On garde certains amis par flemme de les quitter.|We keep some friends because leaving them is too much effort.|3042200|
zb002|Prêter plus de 100 € à un ami, c’est dire adieu à l’argent et à l’ami.|Lend a friend more than €100 and you can say goodbye to the money and the friend.|3032100|ar
zb004|Les gens qui disent « moi, je suis cash » sont juste mal élevés.|People who say “I just tell it like it is” are simply rude.|4040000|
zb005|On a le droit de dire à un ami que son enfant est insupportable.|It’s OK to tell a friend that their child is unbearable.|4041100|fa
zb007|En cas d’apocalypse, {A} survivrait plus longtemps que {B}.|In an apocalypse, {A} would outlast {B}.|5031001|
zb008|En couple, refuser de donner son code de téléphone, c’est louche.|Refusing to give your partner your phone code is suspicious.|2143100|am,re
zb009|Un mariage qui coûte 400 € à chaque invité est une prise d’otages.|A wedding that costs each guest €400 is a hostage situation.|5040000|ar
zb010|On devrait pouvoir noter ses ex, comme un hôtel.|You should be able to review your exes, like hotels.|5142000|ex
zb011|Disparaître sans un mot, c’est moins cruel que « on reste amis ».|Vanishing without a word is less cruel than “let’s stay friends”.|2132200|am
zb014|Un ami qui ne t’a jamais vu pleurer ne te connaît pas.|A friend who’s never seen you cry doesn’t know you.|1021400|em
zb016|La vengeance fait du bien. Ceux qui disent le contraire l’ont ratée.|Revenge feels great. Anyone who says otherwise did it badly.|4041100|
zb018|Si {A} devenait célèbre, on n’aurait plus jamais de nouvelles.|If {A} got famous, we’d never hear from them again.|5042000|
zb019|On devrait pouvoir quitter sa famille sans se justifier.|You should be able to leave your family without explaining yourself.|0042400|fa
zb020|La jalousie est une preuve d’amour.|Jealousy is proof of love.|1142200|am
zb021|Mentir sur l’argent pendant un an, c’est pire que tromper un soir.|Lying about money for a year is worse than cheating for one night.|1143300|am,ar
zb023|Les couples vraiment heureux n’en parlent jamais sur Internet.|Truly happy couples never post about it.|3131100|am,re
zb025|Même en couple, tout le monde a un ex qu’il rappellerait.|Even in a relationship, everyone has an ex they’d call back.|1244300|am
zb028|L’ex d’un ami est interdit à vie, sans exception, même en 2050.|A friend’s ex is off limits for life. No exceptions. Not even in 2050.|3143100|ex
zb030|Le pire cadeau, c’est un cadeau fait main par quelqu’un sans talent.|The worst gift is a handmade one from someone with no talent.|5031000|
zb034|Dix minutes suffisent pour savoir si on couchera avec quelqu’un.|Ten minutes is all it takes to know if you’ll sleep with someone.|3432000|se
zb037|{A} a raison plus souvent que tout le monde ici.|{A} is right more often than anyone else here.|5031001|
yg002|Un ami en retard chronique est un ami qui s’en fiche.|A friend who’s always late is a friend who doesn’t care.|2042000|
yg006|Une dispute par semaine garde un couple en bonne santé.|One argument a week keeps a couple healthy.|2132200|am
yg007|Les surprises ne font plaisir qu’à la personne qui les organise.|Surprises only please the person organising them.|4031000|
yg008|Tout le monde ment sur le nombre de personnes avec qui il a couché.|Everyone lies about how many people they’ve slept with.|4433000|se
yg011|{A} serait {A~plus heureux~plus heureuse~plus heureux·se} à la campagne, avec des chèvres.|{A} would be happier in the countryside, with goats.|5021000|
yg014|Dire « je t’aime » en premier, c’est perdre un peu.|Saying “I love you” first means losing a little.|1232200|am
yg016|La plupart des couples restent ensemble par peur d’être seuls.|Most couples stay together because they’re scared of being alone.|3142300|am
yg017|Quelqu’un qui ne ramène pas son chariot de courses n’est pas une bonne personne.|If you don’t return your shopping trolley, you’re not a good person.|4021000|
yg018|Avoir de la chance compte plus que travailler dur.|Luck matters more than hard work.|1032300|tr
yg019|Quand un ami te confie un secret, tu as le droit de le dire à ton partenaire.|When a friend tells you a secret, you’re allowed to tell your partner.|3031100|sc
yg021|{A} et {B} ne tiendraient pas une semaine en coloc.|{A} and {B} wouldn’t last a week as flatmates.|4132001|
yg022|Il vaut mieux être drôle que beau.|It’s better to be funny than good-looking.|2121000|ph
yg024|Les vrais amis devraient avoir le droit de s’opposer à un mariage.|Real friends should have the right to veto a wedding.|4142000|am
`;
R.price = `
p11|Pour combien laisses-tu {A} répondre à tous tes messages pendant 24 heures ?|How much to let {A} answer all your messages for 24 hours?|4123000|re
p101|Pour combien laisses-tu {A} commenter toutes tes photos pendant un an, sans rien pouvoir supprimer ?|How much to let {A} comment on all your photos for a year, with no delete button?|4033000|re
p102|Pour combien donnes-tu raison à {A} sur absolument tout pendant un mois ?|How much to agree with {A} about absolutely everything for a month?|4040000|
p103|Pour combien lis-tu à voix haute ta dernière conversation avec ton crush ?|How much to read out your last chat with your crush?|4244000|am,re
p105|Pour combien envoies-tu « il faut qu’on parle » à dix contacts avant d’éteindre ton téléphone une heure ?|How much to text ten people “we need to talk”, then switch your phone off for an hour?|5044000|re
p106|Pour combien révèles-tu qui, dans ce groupe, est l’enfer en vacances ?|How much to reveal which of us is hell on holiday?|4052000|
p107|Pour combien fais-tu un discours au mariage de ton ex ?|How much to give a speech at your ex’s wedding?|4145000|ex
p201|Pour combien portes-tu toute une journée les chaussettes de sport que {A} vient d’enlever ?|How much to spend a whole day in the gym socks {A} has just taken off?|5024000|
p202|Pour combien bois-tu un smoothie sardine, banane et café froid, sans te pincer le nez ?|How much to drink a sardine, banana and cold coffee smoothie without holding your nose?|4014000|
p204|Pour combien débouches-tu à mains nues la douche d’une coloc de sept personnes ?|How much to unblock the shower of a seven-person flat-share with your bare hands?|4014000|
p208|Pour combien répètes-tu à ton partenaire tout ce que tes amis en disent vraiment ?|How much to tell your partner every single thing your friends really say about them?|3152000|am,sc
p210|Pour combien te fais-tu tatouer le mot de passe wifi de {A} ?|How much to get {A}’s wifi password tattooed on you?|5022000|
p212|Pour combien emménages-tu avec tout le monde ici, avec une seule salle de bains ?|How much to move in with everyone here, with only one bathroom?|4132100|
p215|Pour combien passes-tu Noël dans la famille de ton ex, sans ton ex ?|How much to spend Christmas with your ex’s family, without your ex?|4134000|ex,fa
p217|Pour combien passes-tu un an sans sexe ?|How much to go a year without sex?|5434000|se
p226|Pour combien présentes-tu ta dernière nuit de sexe à ta direction, avec questions à la fin ?|How much to present your last night of sex to senior management, followed by a Q&A?|5545000|se,tr
p231|Pour combien renonces-tu au déodorant de juin à septembre, sans jamais expliquer pourquoi ?|How much to give up deodorant from June to September and never explain why?|4024000|
p234|Pour combien publies-tu une photo de tes pieds avec la légende « offres sérieuses uniquement » ?|How much to post a photo of your feet captioned “serious offers only”?|5234000|re
hp01|Pour combien appelles-tu un ex, sur haut-parleur, pour lui demander ta note au lit ?|How much to ring an ex, on speaker, and ask for your score in bed?|5455002|se,ex
hp02|Pour combien poses-tu à poil devant un cours de dessin, {A} au premier rang ?|How much to pose naked for a life-drawing class with {A} in the front row?|5444002|se,ph
hp03|Pour combien laisses-tu {A} répondre à ta place à ton dernier plan cul ?|How much to let {A} text your last hook-up as you?|5444002|se,re
hp04|Pour combien laisses-tu ton partenaire revoir son meilleur coup, une seule nuit ?|How much to let your partner have one more night with the best sex of their life?|2455002|se,am
hp06|Pour combien passes-tu une soirée dans un club libertin avec tous tes collègues ?|How much to spend an evening at a swingers’ club with everyone from work?|5545002|se,tr
hp07|Pour combien laisses-tu {A} coucher avec ton ex, et tout te raconter au brunch ?|How much to let {A} sleep with your ex and tell you everything over brunch?|5454002|se,ex
hp08|Pour combien portes-tu un vibro en réunion, avec {A} à la télécommande ?|How much to wear a vibrator to a work meeting with {A} on the remote?|5555002|se,tr
hp09|Pour combien offres-tu un sex-toy à ta belle-mère, à Noël, devant tout le monde ?|How much to give your mother-in-law a sex toy at Christmas, in front of everyone?|5445002|se,fa
hp10|Pour combien donnes-tu ici, ce soir, le nom de ton pire coup ?|How much to name the worst sex of your life, here, tonight?|4455002|se,sc
hp11|Pour combien dis-tu à la personne la plus sexy de cette pièce que c’est elle ?|How much to tell the sexiest person in this room that it’s them?|3344002|se
hp12|Pour combien laisses-tu {A} te coacher au lit, depuis une chaise dans le coin ?|How much to let {A} coach you in bed from a chair in the corner?|5555002|se
hp14|Pour combien laisses-tu un musée exposer un moulage de ton sexe, avec ton nom dessous ?|How much to let a museum display a cast of your genitals, with your name underneath?|5545002|se,ph
hp15|Pour combien te maries-tu avec ton pire coup ?|How much to marry the worst shag of your life?|5443002|se,am
wk071|Pour combien finis-tu un mail à la direction par « bisous » ?|How much to sign off an email to senior management with “kisses”?|5031000|wk
wk072|Pour combien viens-tu travailler en costume de licorne pendant une semaine ?|How much to come to work dressed as a unicorn for a week?|5011020|wk
wk073|Pour combien laisses-tu {A} répondre à tous tes mails demain ?|How much to let {A} answer all your emails tomorrow?|5032000|wk
wk074|Pour combien dis-tu enfin ce que tu penses en réunion, pendant une journée ?|How much to say exactly what you think in meetings for a whole day?|4033100|wk
wk077|Pour combien quittes-tu ce travail dès demain matin ?|How much to leave this job tomorrow morning?|2033200|wk,ar
zf001|Pour combien abandonnes-tu {A} sur une aire d’autoroute, sans explication ?|How much to leave {A} at a motorway service station without a word?|5042000|
zf002|Pour combien laisses-tu {A} répondre à ta mère pendant une semaine ?|How much to let {A} answer your mum’s messages for a week?|5033000|fa,re
zf003|Pour combien ne parles-tu plus jamais à la personne à ta gauche ?|How much to never speak to the person on your left again?|4054100|
zf005|Pour combien prends-tu tous tes repas du mois dans une gamelle, par terre ?|How much to eat every meal this month from a dog bowl, on the floor?|5024000|
zf007|Pour combien dors-tu une nuit dans un cimetière avec {A}, qui veut discuter ?|How much to spend a night in a cemetery with {A}, who wants to chat?|5022000|
zf008|Pour combien effaces-tu ton plus beau souvenir, pour toujours ?|How much to erase your best memory, for ever?|0022500|em
zf009|Pour combien donnes-tu à {A} un droit de veto sur tes dates pendant un an ?|How much to give {A} a veto over your dates for a year?|4133000|am
zf011|Pour combien te rases-tu les sourcils ce soir ?|How much to shave off your eyebrows tonight?|5014010|ph
zf013|Pour combien dis-tu à chaque personne ici ce que tu penses vraiment d’elle ?|How much to tell everyone here what you truly think of them?|2055200|sc
zf015|Pour combien cries-tu « je m’oppose ! » au mariage de {A} ?|How much to shout “I object!” at {A}’s wedding?|5045010|am
zf017|Pour combien vends-tu le plus gros secret de {A} ?|How much would you sell {A}’s biggest secret for?|3055000|sc,ar
zf018|Pour combien héberges-tu {A} pendant trois mois ?|How much to have {A} stay at yours for three months?|5012000|
yh001|Pour combien laisses-tu {A} raconter ta vie amoureuse sur scène, sans changer les noms ?|How much to let {A} tell your love life on stage, real names included?|5144000|am,sc
yh002|Pour combien passes-tu une semaine menotté·e à la personne en face de toi ?|How much to spend a week handcuffed to the person opposite you?|5023010|
yh007|Pour combien arrêtes-tu les réseaux pendant cinq ans ?|How much to quit social media for five years?|1021100|re
yh010|Pour combien appelles-tu ta mère, là, pour lui dire que tu plaques tout pour un cirque ?|How much to ring your mum right now and say you’re dropping everything to join the circus?|5022010|fa
yh012|Pour combien donnes-tu ton numéro à toutes les personnes que tu as bloquées ?|How much to give your number to everyone you’ve ever blocked?|3044000|re
yh013|Pour combien renonces-tu à toute musique, pour toujours ?|How much to give up all music, for ever?|0011300|
yh014|Pour combien laisses-tu {A} t’accompagner à ton prochain rendez-vous amoureux ?|How much to let {A} come along on your next date?|5134000|am
yh020|Pour combien coupes-tu les ponts avec ton meilleur ami ?|How much to cut ties with your best friend?|0054400|ar,em
`;
})(window.AFTER_RAW = window.AFTER_RAW || {});
