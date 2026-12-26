/* AFTER. — cartes du jeu « Face cachée ». Une ligne : id|français|anglais|7 intensités (humour, spicy, physique, gêne, dossiers, action, chaos)|sujets|variante */
(function (R) {
R.coin = `
c11|Qui ferait le pire colocataire ?|Who’d be the worst flatmate?|3032000|
c13|À qui confierais-tu ton téléphone déverrouillé pendant une heure ?|Who would you trust with your unlocked phone for an hour?|2012100|sc,re
c19|Qui drague sans jamais s’en apercevoir ?|Who flirts without ever noticing?|3322000|am
c36|Qui appellerais-tu à 4 h du matin en sachant que la réponse serait « j’arrive » ?|Who would you call at 4 a.m. knowing they’d say “on my way”?|0000300|em
c43|Qui a le goût musical que tu juges le plus en silence ?|Whose taste in music do you silently judge the most?|3032000|
c106|Qui ici a forcément déjà recyclé la même phrase de drague avec trois personnes ?|Who here has definitely sent the same chat-up line to three different people?|4232000|am,re
c107|Qui ici conclurait une nuit torride par une poignée de main ?|Who here would end a steamy night with a handshake?|5422000|se
c201|Qui te donne des conseils que tu fais seulement semblant d’écouter ?|Whose advice do you nod along to, then completely ignore?|4041000|
c202|Qui ici te doit des excuses, même minuscules ?|Who here owes you an apology, even a tiny one?|2142100|em
c204|Qui ici exagère tellement que tu divises tout par deux ?|Who here exaggerates so much that you halve everything they say?|5041000|
c205|Qui te ferait démissionner dès le premier matin en devenant ton boss ?|Who would make you quit before lunch if they became your boss?|5041000|tr
c206|Qui t’a déjà menti en pensant que c’était passé ?|Who has lied to you and thinks they got away with it?|3152000|sc
c207|Dans le téléphone de qui aimerais-tu chercher ton propre prénom ?|Whose phone would you love to search for your own name?|3153000|re,sc
c208|À qui réponds-tu « mdr » sans avoir bougé un sourcil ?|Who gets a “lol” from you without a flicker of a smile?|5042000|re
c209|Qui choisirais-tu en dernier pour un quiz, malgré toute ton affection ?|Who would you pick last for a pub quiz, with all the love in the world?|4042001|
c301|Qui ici sent le meilleur ?|Who here smells the best?|3212000|ph
c303|Si tu devais prendre un bain dans l’eau de quelqu’un d’ici, ce serait qui ?|If you had to have a bath in someone here’s used water, whose would it be?|5224000|ph
c304|À qui confierais-tu le bouton que tu n’arrives pas à atteindre dans ton dos ?|Who would you trust with the spot on your back you can’t reach?|5214000|ph
c309|Qui ici te manquerait le plus, même si tu refuserais de l’avouer ?|Who here would you miss the most, and flatly refuse to admit it?|1211300|em
c313|Qui ici a un avis sur toi qui compte plus que tu ne le voudrais ?|Whose opinion of you matters more than you’d like it to?|0222400|em
c316|Qui ici connaît ton plus gros point faible ?|Who here knows your biggest weak spot?|0222300|sc
c317|Qui ici ne recevrait pas d’invitation à ton mariage ?|Who here wouldn’t get an invitation to your wedding?|4042000|am
c318|Qui ici est d’accord avec tout le monde, puis donne son vrai avis dans le taxi ?|Who here agrees with everyone, then gives their real opinion in the taxi home?|4042000|
c319|Avec qui ici refuserais-tu de partir en vacances ?|Who here would you refuse to go on holiday with?|5042000|
c321|Qui ici panique déjà à l’idée d’entendre son prénom ?|Who here is already terrified you’re about to say their name?|4032000|
c324|Qui ici embrasse sûrement très bien ?|Who here is probably a great kisser?|4333000|am
c328|Qui ici fouille ta salle de bains à chaque visite ?|Who here snoops around your bathroom every time they come round?|4143000|sc
sc01|Qui ici est le meilleur coup ?|Who here is best in bed?|5454002|se
sc02|Avec qui ici accepterais-tu une nuit, si tout le monde oubliait demain ?|Who here would you spend a night with, if everyone forgot by tomorrow?|4455002|se
sc03|Qui ici embrasse le plus mal ?|Who here is the worst kisser?|4354002|se
sc04|Qui ici a les fantasmes les plus tordus ?|Who here has the most twisted fantasies?|5444002|se
sc05|Qui ici n’a pas couché depuis le plus longtemps ?|Who here has gone longest without sex?|5455002|se
sc06|Qui ici aurait le plus de choses à cacher dans son historique ?|Who here would have most to hide in their browser history?|5344002|re
sc07|Qui ici choisirais-tu pour un plan à trois ?|Who here would you pick for a threesome?|4555002|se
sc08|Qui ici ne tiendrait pas une semaine sans sexe ?|Who here wouldn’t last a week without sex?|5433002|se
wk211|Qui ici serait le meilleur patron ?|Who here would make the best boss?|3022000|wk
wk213|Qui ici te fait rire en réunion, au pire moment ?|Who here makes you laugh in meetings at the worst moment?|5011000|wk
wk214|Qui ici travaille beaucoup plus qu’on ne le croit ?|Who here works much harder than people think?|1011300|wk
wk215|Qui ici travaille un peu moins qu’on ne le croit ?|Who here works slightly less than people think?|5033000|wk
wk216|Avec qui monterais-tu une boîte dès demain ?|Who would you start a company with tomorrow?|2011200|wk
wk217|Qui ici aurait dû avoir la promotion ?|Who here should have got the promotion?|2033100|wk
zi001|Qui ici vendrait tes secrets au prix le plus bas ?|Who here would sell your secrets for the lowest price?|4044000|sc
zi002|Qui aurais-tu le plus de mal à voir réussir mieux que toi ?|Whose success would you find hardest to swallow?|1055200|em
zi003|Qui garde ce groupe soudé, sans jamais recevoir de merci ?|Who holds this group together and never gets thanked?|0011400|em
zi004|Avec qui un ascenseur en panne serait le plus gênant ?|Who’d be the most awkward to get stuck in a lift with?|4044000|
zi005|Qui fait le plus semblant d’aller bien ?|Who’s best at pretending they’re fine?|0033400|em
zi006|Qui embrasserais-tu pour sauver la vie de tous les autres ?|Who would you kiss to save everyone else’s life?|4243000|am
zi007|Crash en montagne, plus rien à manger : qui mangerais-tu en premier ?|Plane crash in the mountains, nothing left to eat: who do you eat first?|5044000|
zi008|De qui es-tu secrètement fan ?|Who are you secretly a fan of?|1111300|em
zi009|Qui t’a déjà fait regretter une confidence ?|Who’s made you regret telling them something?|1055200|sc
zi012|Qui te plaît un peu, certains soirs, quand la lumière aide ?|Who do you fancy a bit, some nights, when the lighting helps?|4344000|am
zi014|À qui ici dois-tu des excuses ?|Who here do you owe an apology?|0044400|em
yc001|Qui ici ferait un excellent partenaire pendant trois mois, pas un de plus ?|Who here would make an excellent partner for three months, and not a day more?|4243000|am
yc003|Qui aimerais-tu mieux connaître, sans oser le dire ?|Who would you like to know better, but don’t dare say?|1122300|em
yc004|Qui est différent quand il y a du monde ?|Who’s a different person when there’s an audience?|1054200|
yc005|Qui choisirais-tu comme témoin de mariage, au risque de vexer les autres ?|Who’d be your best man or maid of honour, at the risk of offending the rest?|2044100|
yc006|Qui te fait le plus rire sans le vouloir ?|Who makes you laugh the most without meaning to?|5031000|
yc008|À qui ici enlèverais-tu un gros défaut, si tu pouvais ?|Who here would you cure of one big flaw, if you could?|4054000|
yc010|Qui dirait oui en premier à une très mauvaise idée ?|Who’d be the first to say yes to a terrible idea?|5021000|
yc011|À qui cacherais-tu une bonne nouvelle, par peur de sa réaction ?|Who would you hide good news from, for fear of how they’d react?|1054300|em
yc012|Qui a le plus de charme en colère ?|Who’s most attractive when they’re angry?|3233000|am
yc013|Qui paierais-tu pour avoir une heure de silence ?|Who would you pay for one hour of silence?|5043000|
yc015|Qui aurait pu te plaire si vous vous étiez rencontrés autrement ?|Who could you have fallen for if you’d met another way?|1344200|am
yc016|Qui ne devrait jamais avoir accès à un mégaphone ?|Who should never be given a megaphone?|5031000|
yc017|Qui a la vie dont tu rêvais à dix-huit ans ?|Who’s living the life you dreamed of at eighteen?|1033300|em
yc019|Qui prendrais-tu en photo pour illustrer le mot « lundi » ?|Whose photo would you use to illustrate the word “Monday”?|5031000|
yc020|Avec qui ici as-tu un secret que les autres ignorent ?|Who here do you share a secret with that the others don’t know about?|2144100|sc
yc021|Qui supporterait le plus mal de lire tes messages ce mois-ci ?|Who’d cope worst with reading your messages from this month?|3054000|re,sc
`;
})(window.AFTER_RAW = window.AFTER_RAW || {});
