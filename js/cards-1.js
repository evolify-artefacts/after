/* AFTER. — contenu original, partie 1
   Une carte par ligne : id | français | anglais | intensités | thèmes sensibles
   Intensités (7 chiffres, 0 à 5) : humour, intimité, provocation, gêne, profondeur, action, compétition
   Thèmes : ex, am(our), se(xualité), ar(gent), fa(mille), tr(avail), ph(ysique), re(seaux), sc (secrets), em(otions)
   Variables : {A} {B} {C} = joueurs, {OBJECT} etc. = listes typées (content.js)
   {A~masculin~féminin~neutre} = accord selon le profil, neutre par défaut */
window.AFTER_RAW = window.AFTER_RAW || {};

AFTER_RAW.truth = `
t07|Quelle est la raison la plus mesquine pour laquelle tu as arrêté de parler à quelqu’un ?|What’s the pettiest reason you ever stopped talking to someone?|3023000|
t17|Quel contact dans ton téléphone porte un nom que tu aurais du mal à expliquer ?|Which contact in your phone has a name you’d struggle to explain?|4103000|re
t24|Qu’as-tu cassé, perdu ou renversé chez quelqu’un sans jamais l’avouer ?|What have you broken, lost or spilled at someone’s place without ever owning up?|3004000|sc
t43|Quelle est la chose la plus passive-agressive que tu aies écrite dans un message ?|What’s the most passive-aggressive thing you’ve ever typed?|4023000|re
t49|Si {A} lisait dans tes pensées depuis le début de la soirée, qu’aurais-tu à expliquer ?|If {A} had been reading your mind all evening, what would you need to explain?|4122000|
t50|Quelle est la première chose que tu as pensée de {A}, honnêtement ?|What was your honest first thought about {A}?|2021100|
`;

AFTER_RAW.action = `
a18|Imite quelqu’un du groupe pendant vingt secondes, avec tendresse. Les autres devinent.|Lovingly impersonate someone in the group for twenty seconds. The others guess who.|4021030|
a34|Recrée l’expression de ta photo d’identité la plus catastrophique.|Recreate the face from your most catastrophic ID photo.|4004030|ph
a45|Échange ta place avec {A} : chacun joue l’autre jusqu’à la prochaine carte.|Swap seats with {A} and be each other until the next card.|4021030|
`;

AFTER_RAW.coin = `
c11|Qui ferait le pire colocataire, avec les meilleures excuses ?|Who’d be the worst flatmate, with the best excuses?|3032000|
c13|À qui confierais-tu ton téléphone déverrouillé pendant une heure ?|Who would you trust with your unlocked phone for an hour?|2012100|sc,re
c19|Qui drague sans jamais s’en apercevoir ?|Who flirts without ever noticing?|3322000|am
c35|Qui a probablement un compte secret quelque part ?|Who probably has a secret account somewhere?|3132000|re,sc
c36|Qui appellerais-tu à 4 h du matin en sachant que la réponse serait « j’arrive » ?|Who would you call at 4 a.m. knowing they’d say “on my way”?|0000300|em
c38|Qui a le plus de charme sans faire le moindre effort ?|Who’s most charming when they’re not even trying?|1311100|am
c43|Qui a le goût musical que tu juges le plus en silence ?|Whose taste in music do you silently judge the most?|3032000|
c45|Qui ici pourrait devenir un crush dans un univers parallèle ?|Who here could be a crush in a parallel universe?|2422000|am
`;

AFTER_RAW.wyr = `
w05|Un ex qui écrit un livre sur votre relation##Un ami qui réalise un documentaire sur tes soirées|An ex writes a book about your relationship##A friend makes a documentary about your nights out|4114000|ex
w12|Répondre à tous tes messages en direct devant tout le monde##Ne plus jamais pouvoir en supprimer un seul|Answer all your texts live in front of everyone##Never be able to delete a single one|3013000|re
w18|Ton patron tombe sur ta galerie photo##Ta famille tombe sur tes messages vocaux|Your boss scrolls through your camera roll##Your family listens to your voice notes|4114000|tr,fa
w22|Une relation parfaite dont personne n’a le droit d’être au courant##Une relation moyenne que tout le monde envie|A perfect relationship nobody can know about##An average one everybody envies|0221200|am
w30|Savoir qui a déjà eu un crush sur toi##Que tous tes anciens crushs l’apprennent|Find out who has ever had a crush on you##All your old crushes find out about it|3314000|am
`;

AFTER_RAW.who = `
q13|Qui pourrait écrire à son ex juste après avoir dit « j’ai tourné la page » ?|Who could text their ex right after saying “I’ve moved on”?|3122000|ex
q29|Entre {A} et {B}, qui cacherait le mieux un crush ?|Between {A} and {B}, who’d be better at hiding a crush?|3222000|am
q42|Qui pourrait être en couple depuis des mois sans l’avoir dit à personne ?|Who could be dating someone for months without telling anyone?|2222000|am,sc
`;
