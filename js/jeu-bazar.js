/* AFTER. — cartes du jeu « Le grand bazar ». Une ligne : id|français|anglais|7 intensités (humour, spicy, physique, gêne, dossiers, action, chaos)|sujets|variante */
(function (R) {
R.bazar = `
ud01|{A} et {B} : fixez-vous pendant que la table lance les pires cochonneries. Qui sourit prend un gage.|{A} and {B}: stare at each other while the table shouts the filthiest things it can. First to smile takes a forfeit.|5323024|
ud02|{A} et {B} : bataille de pouces. Qui perd prend un gage.|{A} and {B}: thumb war. The loser takes a forfeit.|4023033|
ud05|{A} et {B} : tenez sur une jambe et déconcentrez l’autre, sans toucher. Qui pose le pied prend un gage.|{A} and {B}: stand on one leg and distract the other one, no touching. First foot down takes a forfeit.|5022034|
ud06|{A} et {B} : dos au mur, assis sur une chaise invisible. Qui glisse en premier prend un gage.|{A} and {B}: backs to the wall, sitting on an invisible chair. First to slide down takes a forfeit.|3023043|
ud11|{A} et {B} : enlevez vos chaussettes sans les mains. Qui finit en dernier prend un gage.|{A} and {B}: get your socks off, no hands. Last one done takes a forfeit.|5024034|
wk192|{A} et {B} : fixez-vous et dites à tour de rôle « comme indiqué dans mon mail ». Qui rit prend un gage.|{A} and {B}: stare at each other and take turns saying “as per my email”. First to laugh takes a forfeit.|5021003|wk
wk193|{A} et {B} : à tour de rôle, un mot qu’on n’entend qu’en réunion. Qui sèche prend un gage.|{A} and {B}: take turns naming a word you only hear in meetings. Whoever dries up takes a forfeit.|4010004|wk
zn001|{A} et {B} : à tour de rôle, un vrai compliment, les yeux dans les yeux. Qui rit ou bloque prend un gage.|{A} and {B}: take turns giving a real compliment, eye to eye. First to laugh or get stuck takes a forfeit.|3112113|em
yr009|{A} et {B} : ne bougez plus. La table a trente secondes pour vous faire craquer. Qui bouge ou rit prend un gage.|{A} and {B}: freeze. The table has thirty seconds to break you. Whoever moves or laughs takes a forfeit.|4013033|
yr020|{A} a vingt secondes pour faire dire « non » à {B}. Réussi ? Gage pour {B}. Raté ? Gage pour {A}.|{A} has twenty seconds to make {B} say “no”. Success? Forfeit for {B}. Failure? Forfeit for {A}.|4022013|
bz03|Chacun son tour, citez une raison de quitter une soirée. Pas de répétition. Qui sèche prend un gage.|Take turns naming a reason to leave a party. No repeats. First to go blank takes a forfeit.|4010002|
bz07|{A} et {B} : dites le même mot en même temps, sans vous concerter. Raté ? Gage pour les deux.|{A} and {B}: say the same word at the same time, no planning. Failed? Forfeit for both.|3000012|
bz09|{A} commande les pouces : dès que son pouce touche la table, tout le monde copie. Le dernier prend un gage.|{A} rules the thumbs: whenever their thumb touches the table, everyone copies. Last one takes a forfeit.|4000012|
bz10|{A} a dix secondes pour faire rire quelqu’un, sans toucher. Le premier qui rit prend un gage. Personne ? Gage pour {A}.|{A} has ten seconds to make someone laugh, no touching. First to laugh takes a forfeit. Nobody? Forfeit for {A}.|5000022|
bz12|Les célibataires choisissent un gage pour les couples. Aucun couple ici ? Gage pour tout le monde.|The singles pick a forfeit for the couples. No couples here? Forfeit for everyone.|4120000|am
bz13|{A} raconte sa journée pendant trente secondes. Au premier « euh », gage.|{A} describes their day for thirty seconds. First “um”, forfeit.|4011011|
bz16|{A} imite quelqu’un du groupe. Si personne ne trouve qui, gage.|{A} does an impression of someone here. If nobody gets it, forfeit.|5021021|
bz19|Chacun son tour, comptez jusqu’à 20 en remplaçant les multiples de 3 par « miaou ». Erreur ? Gage.|Count to 20 around the table, replacing multiples of 3 with “meow”. Mistake? Forfeit.|4000012|
bz24|Pierre-feuille-ciseaux entre {A} et {B}. Le perdant prend un gage, le gagnant prend le melon.|Rock-paper-scissors between {A} and {B}. The loser takes a forfeit, the winner gets insufferable.|4010013|
bz27|Chacun son tour, une insulte d’un autre siècle à la personne de gauche. Qui sèche prend un gage.|Take turns throwing an insult from another century at the person on your left. First to go blank takes a forfeit.|5020012|
bz28|{A} choisit un mot interdit pendant dix minutes. Qui le dit prend un gage.|{A} bans one word for ten minutes. Whoever says it takes a forfeit.|4000001|
bz35|{A} invente une règle. Elle tient trois cartes. Qui l’enfreint prend un gage.|{A} makes up a rule. It lasts three cards. Break it, take a forfeit.|4010001|
bz40|Chacun son tour, citez un lieu insolite pour faire l’amour. Qui sèche prend un gage.|Take turns naming an unusual place to have sex. First to go blank takes a forfeit.|5421001|se
bz42|{A}, donne une note sur 10 à la soirée. En dessous de 7, gage pour l’hôte.|{A}, rate tonight out of 10. Below 7, forfeit for the host.|4020000|
bz43|Concours de clins d’œil. Le plus raté prend un gage. Interdit de filmer.|Winking contest. The worst one takes a forfeit. No filming.|5002012|
bv04|{A} commence une phrase par « Je dis ça, je dis rien, mais… ». Si personne n’est choqué, gage.|{A} starts a sentence with “I’m just saying, but…”. If nobody’s shocked, forfeit.|5042000|
bv05|Votez : qui a une tête de coupable ? Cette personne a vingt secondes pour donner un alibi, sinon gage.|Vote: who looks guilty? That person has twenty seconds to give an alibi, or takes a forfeit.|5031000|
bv06|{A}, excuse-toi publiquement comme une star prise en plein scandale. Pas assez faux ? Gage.|{A}, give a public apology like a celebrity mid-scandal. Not fake enough? Forfeit.|5032021|
bv09|{A} et {B} : inventez comment vous avez conçu un enfant ensemble par accident. Gage à qui rit.|{A} and {B}: explain how you accidentally made a baby together. Whoever laughs takes a forfeit.|5332021|am
bv10|{A} joue un télévangéliste et demande de l’argent au groupe. Zéro don ? Gage.|{A} plays a televangelist and asks the group for money. No donations? Forfeit.|5021031|
bv11|Le dernier à crier un gros mot prend un gage. Mamie n’est pas là, profitez.|Last one to shout a swear word takes a forfeit. Grandma’s not here, enjoy.|5010012|
bv13|{A}, récite une recette de cuisine de la façon la plus indécente possible. Raté ? Gage.|{A}, recite a recipe in the filthiest way possible. Failed? Forfeit.|5312021|
bv15|Chacun son tour, un titre de film auquel on ajoute « dans mon slip ». Qui sèche prend un gage.|Take turns adding “in my pants” to a film title. First to go blank takes a forfeit.|5112002|
bv20|{A} chuchote une énormité à {B}. Si {B} rougit ou rit, gage pour {B}.|{A} whispers something outrageous to {B}. If {B} blushes or laughs, forfeit for {B}.|5132001|
bv24|{A} mime la dernière fois où tout a mal tourné au lit. Personne ne devine ? Gage.|{A} mimes the last time it all went wrong in bed. Nobody guesses? Forfeit.|5434031|se
bv25|Chacun son tour, une autre façon de dire « faire l’amour ». Qui sèche ou répète prend un gage.|Take turns finding another way to say “having sex”. Go blank or repeat one and you take a forfeit.|5321002|se
bv28|{A} imite son propre orgasme avec la voix d’un GPS. Le premier qui rit prend un gage.|{A} performs their own orgasm in a satnav voice. First to laugh takes a forfeit.|5433031|se
nw085|À trois, montrez tous votre fond d’écran. Le plus gênant prend un gage.|On three, everyone shows their wallpaper. The most embarrassing takes a forfeit.|5023011|
nw087|Un mot chacun, on construit une histoire. Qui casse la phrase prend un gage.|One word each, build a story. Whoever breaks the sentence takes a forfeit.|5011012|
nw088|{A} imite le rire de {B}. Ressemblant ? Gage pour {B}. Raté ? Gage pour {A}.|{A} does {B}’s laugh. Spot on? Forfeit for {B}. Way off? Forfeit for {A}.|5023021|
nw090|{A} dit « je t’aime » à {B} de trois façons : drôle, triste et suspecte. Raté ? Gage.|{A} says “I love you” to {B} three ways: funny, sad and suspicious. Failed? Forfeit.|5122021|am
nw091|Chacun son tour, une phrase de profil de rencontre qui fait fuir. Qui sèche prend un gage.|Take turns with a dating profile line that makes people run. First to go blank takes a forfeit.|5122002|am
nw094|{A} vend un objet de la table comme une œuvre d’art. Personne n’achète ? Gage.|{A} sells something on the table as a work of art. No buyers? Forfeit.|5011021|
nw095|À trois, chantez tous une chanson, sans vous mettre d’accord avant. Aucune en commun ? Gage pour tous.|On three, everyone sings a song, no agreeing beforehand. No two the same? Forfeit for all.|5011022|
zv001|{A} joue une oie qui vient d’apprendre une trahison. Si personne ne rit, gage.|{A} plays a goose that’s just learned of a betrayal. If nobody laughs, forfeit.|5023031|
zv003|Montrez tous la dernière photo de votre galerie, en même temps. La plus inexplicable prend un gage.|Everyone shows the last photo in their camera roll at once. The least explainable takes a forfeit.|5034010|re
zv004|Chacun son tour, citez une bonne raison de rompre. Qui sèche prend un gage.|Take turns naming a good reason to break up. First to go blank takes a forfeit.|4132002|am
zv005|{A} donne un conseil de vie à {B}. Si {A} ne le suit pas non plus, gage pour {A}.|{A} gives {B} some life advice. If {A} doesn’t follow it either, forfeit for {A}.|4032010|
zv007|Silence total. Le premier bruit corporel prend un gage, volontaire ou non.|Total silence. First bodily noise takes a forfeit, deliberate or not.|5014010|
zv009|À trois, {A} et {B} disent qui commande dans leur amitié. Deux réponses différentes : deux gages.|On three, {A} and {B} say who’s in charge of their friendship. Two different answers, two forfeits.|4042011|
zv010|Chacun dit une chose gentille sur son voisin de droite. La plus tiède prend un gage.|Everyone says one nice thing about the person on their right. The most lukewarm takes a forfeit.|3022210|em
yx001|Tout le monde montre son nombre de messages non lus. Le plus grand chiffre prend un gage.|Everyone shows their number of unread messages. Highest number takes a forfeit.|4033010|re
yx004|Chacun résume sa semaine en trois mots. La plus ennuyeuse prend un gage.|Everyone sums up their week in three words. The dullest takes a forfeit.|3033100|
yx005|Comptez ensemble jusqu’à dix, un seul chiffre à la fois, sans ordre prévu. Deux personnes parlent en même temps ? Deux gages.|Count to ten as a group, one voice per number, no set order. Two people speak at once? Two forfeits.|4001022|
yx007|{A} raconte un mensonge énorme en gardant son sérieux. Le premier qui rit prend un gage.|{A} tells an enormous lie with a straight face. First to laugh takes a forfeit.|5022021|
yx009|Chacun annonce son dernier achat inutile. Le plus indéfendable prend un gage.|Everyone names their last pointless purchase. The least defensible takes a forfeit.|4032010|ar
yx011|{A} et {B} se fixent sans cligner des yeux. Qui cligne en premier prend un gage.|{A} and {B} stare at each other without blinking. First to blink takes a forfeit.|3012022|
yx014|Chacun fredonne une chanson pendant trois secondes. La plus méconnaissable prend un gage.|Everyone hums a song for three seconds. The least recognisable takes a forfeit.|5012021|
yx015|{A} a dix secondes pour décrire {B} sans dire « gentil » ni « drôle ». Raté ? Gage.|{A} has ten seconds to describe {B} without saying “nice” or “funny”. Failed? Forfeit.|4043010|
yx017|Chacun dit à quelle heure il voulait rentrer ce soir. Qui l’a le plus dépassée prend un gage.|Everyone says what time they meant to go home tonight. Whoever’s furthest past it takes a forfeit.|4011000|
yx018|{A} choisit deux personnes qui se ressemblent. Si elles protestent en même temps, gage pour les deux.|{A} picks two people who are alike. If they protest at the same time, both take a forfeit.|4032010|
`;
R.move = `
gm03|Les mecs se rangent du meilleur au pire coup, sans un mot. Les autres corrigent. Qui proteste prend un gage.|Men, line up from best to worst in bed, without a word. Everyone else corrects the order. Protest and you take a forfeit.|5445134|se,gm
gm12|Les filles en ligne : un pas en avant par mensonge déjà servi à un date. Celle qui finit devant raconte le pire, ou prend un gage.|Women in a line: one step forward per lie you’ve told a date. Whoever ends up in front tells the worst one, or takes a forfeit.|4234132|am,gf
gm13|Mecs à gauche, filles à droite, les autres où ils veulent. À trois, criez le mot qui vous coupe l’envie au lit. Même mot ? Gage.|Men left, women right, the rest wherever they like. On three, shout the word that kills it for you in bed. Same word? Forfeit.|5434134|se,gf,gm
gm14|Les mecs draguent comme des filles, les filles comme des mecs, tous en même temps. Votez : le numéro le plus gênant prend un gage.|Men flirt like women, women flirt like men, all at the same time. Vote: the most cringeworthy act takes a forfeit.|5243134|am,gf,gm
gm15|Tout le monde debout. Chacun son tour, citez un truc déjà fait au lit. Toi aussi ? Tu t’assois. Gage pour la dernière personne debout.|Everybody up. Take turns naming something you’ve done in bed. Done it too? Sit down. Forfeit for the last one standing.|5444133|se,gf,gm
mv05|Rangez-vous sans parler, de « j’ai fait l’amour hier » à « je ne sais plus quand ». Un mot, un gage.|Line up without talking, from “had sex yesterday” to “can’t remember when”. One word, one forfeit.|5444021|se
mv06|Tout le monde retire une chaussure. À trois, montrez la chaussette la plus suspecte. Gage pour son propriétaire.|Everyone takes off one shoe. On three, point at the dodgiest sock. Its owner takes a forfeit.|5034022|
mv07|Rangez-vous sans parler, par nombre de partenaires. Un mot, un gage. À la fin, seules les deux extrémités annoncent leur chiffre.|Line up by number of sexual partners, no talking. One word, one forfeit. At the end, only the two ends say their number.|4445021|se
mv14|À trois, chacun mime sa position préférée avec ses deux mains. La plus incompréhensible prend un gage.|On three, show your favourite position using only your two hands. The most baffling one takes a forfeit.|5423022|se
mv19|Rangez-vous sans parler, de la douche la plus récente à la plus ancienne. Le bout de la file prend un gage.|Line up without talking, from most recent shower to least recent. The far end of the line takes a forfeit.|5034022|
mv23|Rangez-vous sans parler, du compte en banque le plus vide au plus rempli. Un mot ou un chiffre, un gage.|Line up without talking, from emptiest bank account to fullest. One word or one figure, one forfeit.|3045022|ar
mv28|Le groupe explose ce soir. Va te mettre derrière la personne que tu suivrais. La dernière à choisir prend un gage.|The group falls apart tonight. Go and stand behind the person you’d follow. The last to choose takes a forfeit.|2045224|em
mv34|Tout le monde retient son souffle. Qui respire en premier raconte sa dernière nuit de sexe, ou prend un gage.|Everyone hold your breath. The first to breathe describes the last time they had sex, or takes a forfeit.|5444022|se
mv35|Sors le truc le plus sale de ta poche ou de ton sac et pose-le sur la table. Le pire objet vaut un gage.|Dig out the grimmest thing in your pocket or bag and put it on the table. The worst one earns a forfeit.|5034022|
mv36|Rangez-vous sans parler, par ancienneté dans ce groupe. Un mot, un gage.|Line up without talking, by how long you’ve been in this group. One word, one forfeit.|3022221|
mv47|Touchez tous votre nez. La dernière personne avoue un truc sorti de son corps qu’elle a déjà goûté, ou prend un gage.|Everyone touch your nose. Last one admits to something from their own body they’ve tasted, or takes a forfeit.|5045011|
mv52|À trois, embrassez tous le dos de votre main comme si c’était le grand soir. Le baiser le plus gênant prend un gage.|On three, everyone snog the back of your own hand like tonight’s the night. The most painful to watch takes a forfeit.|5324022|se
mv53|Debout tout le monde. Sans un mot, la personne qui commande ce groupe se rassoit. Deux assises ? Deux gages.|Everybody up. Without a word, the person who runs this group sits back down. Two sitting? Two forfeits.|4044123|
wk222|Rangez-vous sans parler, de l’arrivée la plus matinale à la plus tardive. Un mot, un gage.|Line up in silence, from earliest arrival at work to latest. One word, one forfeit.|4011020|wk
wk227|Va derrière la personne à qui tu demanderais de t’expliquer un tableur. La dernière à choisir prend un gage.|Stand behind whoever you’d ask to explain a spreadsheet. The last to choose takes a forfeit.|4011020|wk
zu002|Va derrière la personne qui te défendrait dans une bagarre. La dernière à choisir prend un gage.|Go and stand behind whoever would defend you in a fight. The last to choose takes a forfeit.|4033010|
zu005|Rangez-vous sans parler, du plus zen au plus susceptible. Qui conteste sa place prend un gage.|Line up without speaking, from most relaxed to most easily offended. Dispute your spot and you take a forfeit.|5042010|
zu010|Tout le monde imite une oie, maintenant. La dernière personne à s’y mettre reste une oie pendant un tour.|Everyone be a goose, now. The last one to start stays a goose for a round.|5013021|
yj007|Fermez les yeux et pointez la porte. Ouvrez. La personne la plus perdue prend un gage.|Close your eyes and point at the door. Open them. Whoever’s furthest off takes a forfeit.|4011010|
yj010|À trois, tout le monde se transforme en statue de soi-même. {A} donne un titre à chacune. Qui bouge prend un gage.|On three, everyone turns into their own statue. {A} gives each one a title. Move and you take a forfeit.|5022031|
yj014|Dix secondes pour changer de place : va à côté de la personne qui t’agace le moins ce soir. Qui traîne prend un gage.|Ten seconds to swap seats: go next to whoever annoys you least tonight. Dawdle and you take a forfeit.|5053010|
yj020|Courez toucher un mur. La dernière personne raconte sa pire honte de l’année, ou prend un gage.|Run and touch a wall. The last one tells us their worst embarrassment of the year, or takes a forfeit.|4024032|
`;
R.five = `
x201|Cite trois choses qu’on ne veut surtout pas sentir bouger dans sa bouche.|Name three things you never want to feel moving in your mouth.|4014012|
x202|Cite trois garnitures de sandwich capables de vider cette pièce.|Name three sandwich fillings that could clear this room.|5013012|
x203|Cite trois usages interdits de la brosse à dents d’un coloc.|Name three forbidden uses for a flatmate’s toothbrush.|5024012|
x208|Cite trois bruits qui ne devraient jamais sortir d’une cabine de toilettes.|Name three sounds that should never come out of a toilet cubicle.|5015012|
x211|Cite trois phrases qu’un dentiste ne devrait jamais dire en plein travail.|Name three things a dentist should never say mid-job.|5012012|
x213|Cite trois aliments à bannir du lit.|Name three foods that should be banned from bed.|4113012|
x214|Cite trois mots à ne jamais chuchoter au lit.|Name three words never to whisper in bed.|5423012|se
x215|Cite trois noms de position sexuelle qui sonnent comme un meuble en kit.|Name three sex positions that sound like flat-pack furniture.|5433012|se
x228|Cite trois trucs insupportables que les gens font au cinéma.|Name three unbearable things people do at the cinema.|4031012|
x234|Cite trois choses à ne jamais lécher.|Name three things you should never lick.|5013012|
hv01|Cite trois choses à faire avec une langue, sans parler ni manger.|Name three things to do with a tongue, not counting talking or eating.|5422012|se
hv02|Cite trois endroits de ce logement où tu ferais bien l’amour.|Name three spots in this place where you’d happily have sex.|5434012|se
hv03|Cite trois positions sexuelles que tu as vraiment essayées.|Name three sex positions you’ve actually tried.|4534012|se
hv04|Cite trois prénoms de gens que tu as embrassés.|Name three people you’ve kissed. First names.|4334012|am
hv05|Cite trois façons de dire « faire l’amour » devant ta grand-mère.|Name three ways to say “having sex” in front of your nan.|5423012|se,fa
hv06|Fais trois bruits qu’on entend pendant le sexe.|Make three noises people make during sex.|5535112|se
hv07|Cite trois objets de cette pièce qui pourraient servir au lit.|Name three things in this room that could come in handy in bed.|5534012|se
hv08|Cite trois choses que {A} fait sûrement au lit.|Name three things {A} definitely does in bed.|5445012|se
hv09|Cite trois bonnes raisons de tromper quelqu’un.|Name three good reasons to cheat on someone.|3254012|am
hv11|Cite trois excuses pour éviter le sexe ce soir. La migraine est déjà prise.|Name three excuses to get out of sex tonight. The headache’s already taken.|5423012|se
hv12|Cite trois phrases à dire quand l’autre a une panne au lit.|Name three things to say when things won’t stay up in bed.|5534012|se
uv01|Cite trois personnes d’ici, de la plus coincée à la plus perverse.|Name three people here, from most uptight to filthiest.|5344013|
uv02|Cite trois défauts de {A}, les yeux dans les yeux.|Name three of {A}’s flaws, looking them straight in the eye.|4044012|
uv03|Cite trois choses qui t’excitent et qui n’ont rien de sexuel.|Name three things that turn you on and have nothing to do with sex.|3323000|
uv04|Cite trois catégories de porno. Sans faire semblant de chercher.|Name three categories of porn. Don’t pretend you have to think.|5434001|se
uv06|Cite trois mots pour dire « vulve ». Plus dur que pour l’autre, non ?|Name three words for “vulva”. Harder than for the other one, isn’t it?|5334001|se
uv07|Cite trois raisons de ne jamais sortir avec {A}.|Name three reasons never to go out with {A}.|5144012|am
uv08|Cite trois bonnes raisons de passer la nuit avec {A}.|Name three good reasons to spend the night with {A}.|4433012|se
uv09|Cite trois endroits où tu as fait pipi, toilettes non comprises.|Name three places you’ve had a wee, toilets not included.|5024001|
uv12|Cite trois mensonges qu’on dit juste après l’amour.|Name three lies people tell straight after sex.|4423000|se
uv13|Cite trois achats à ne jamais poser ensemble sur le tapis de caisse.|Name three things you should never put on the checkout belt together.|5323001|
uv14|Cite trois couples possibles dans cette pièce, officiels exclus.|Name three possible couples in this room, official ones don’t count.|4343013|am
uv16|Cite trois personnes qui ont vu tes fesses cette année.|Name three people who’ve seen your bum this year.|5324001|ph
uv17|Cite trois personnes d’ici dont tu connais un secret. Juste les prénoms.|Name three people here whose secrets you know. Names only.|3043012|sc
uv20|Cite trois choses que {A} cherche sûrement sur Internet à 2 h du matin.|Name three things {A} is definitely googling at 2 a.m.|5333012|re
wk261|Cite trois phrases qui annoncent une réunion inutile.|Name three phrases that announce a pointless meeting.|5020001|wk
wk262|Cite trois excuses pour couper sa caméra.|Name three excuses for turning your camera off.|5020001|wk
wk264|Cite trois mots qu’on n’utilise qu’au travail.|Name three words nobody uses outside work.|4010001|wk
wk265|Cite trois raisons de partir à 16 h.|Name three reasons to leave at 4 pm.|4020001|wk
yy001|Cite trois phrases que {A} dirait la main dans le sac.|Name three things {A} would say when caught red-handed.|5032012|
yy002|Cite trois excuses pour quitter un mauvais date avant le dessert.|Name three excuses for leaving a bad date before dessert.|4122012|am
yy005|Cite trois raisons d’appeler {A} en pleine nuit.|Name three reasons to ring {A} in the middle of the night.|4032012|
yy006|Cite trois choses qui collent.|Name three things that stick.|4012012|
yy007|Cite trois prénoms à ne jamais donner à un bébé.|Name three names you should never give a baby.|5001012|
yy008|Cite trois façons de rater un baiser.|Name three ways to ruin a kiss.|5222012|am
yy010|Cite trois phrases que disent les gens qui mentent.|Name three things people say when they’re lying.|4032012|
yy011|Cite trois métiers où {A} serait un danger public.|Name three jobs in which {A} would be a public menace.|5032012|tr
yy012|Cite trois choses à ne pas dire à un mariage.|Name three things not to say at a wedding.|5032012|am
yy017|Cite trois plats qui ressemblent à une punition.|Name three dishes that feel like a punishment.|4011012|
yy018|Cite trois qualités de la personne à ta droite.|Name three good things about the person on your right.|0021212|em
yy020|Cite trois choses qu’on fait en pensant être seul.|Name three things people do when they think they’re alone.|5024012|
yy022|Cite trois raisons de se disputer en voiture.|Name three reasons to argue in a car.|4021012|
yy023|Cite trois mots qui sonnent sales mais ne le sont pas.|Name three words that sound dirty but aren’t.|5223012|
yy025|Cite trois objets de cette pièce utiles contre un zombie.|Name three things in this room that would work against a zombie.|5011012|
yy027|Cite trois compliments qui sont en fait des insultes.|Name three compliments that are really insults.|5042012|
`;
})(window.AFTER_RAW = window.AFTER_RAW || {});
