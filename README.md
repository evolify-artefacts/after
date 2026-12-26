# AFTER.

<img src="images/couverture-carree.png" width="420" alt="AFTER.">

Le party game qui réunit onze jeux de soirée et plus de 1 800 cartes, en français et en anglais. Un seul téléphone qui tourne, ou chacun le sien avec un QR code. Pour adultes.

## Les onze jeux

| Jeu | Comment on joue |
| --- | --- |
| **Coupable idéal** | À 3, tout le monde pointe quelqu'un. La personne la plus pointée s'explique. |
| **Le Goulot** | La bouteille désigne quelqu'un : action ou vérité ? |
| **Casier vierge** | « Je n'ai jamais… » Doigt levé si tu l'as fait. |
| **Zizanie** | Tout le monde vote, le plus petit camp se défend. |
| **Face cachée** | Une question secrète, un prénom, et une pièce décide si on révèle la question. |
| **Prise de bec** | Deux joueurs, 20 secondes chacun, la table vote. |
| **Le Corbeau** | Chacun écrit en secret, on vote, on devine qui a écrit quoi. |
| **Sauve qui peut** | On fait ce que dit la carte. Qui rate prend un gage. |
| **Faux jeton** | Une personne n'a pas le même mot. Il faut la démasquer. |
| **Dossier sensible** | Une histoire vraie, puis les questions des autres. |
| **Sous la couette** | Les questions intimes. Passer est toujours gratuit. |

**La Totale** mélange les onze.

## L'ouvrir

**https://evolify-artefacts.github.io/after/**

Gratuit. Pas de compte, pas d'abonnement, et **pas besoin de Claude** ni d'une autre IA : un navigateur suffit.

## L'installer comme une app

L'icône carrée arrive sur l'écran d'accueil et l'appli s'ouvre en plein écran. C'est gratuit, sans magasin d'applis et sans Claude.

- **iPhone** : ouvre le lien dans Safari, puis **Partager > Sur l'écran d'accueil**.
- **Android** : ouvre le lien dans Chrome, puis **menu ⋮ > Installer l'application**.
- **Ordinateur** : dans Chrome ou Edge, icône d'installation à droite de la barre d'adresse.

Après une première ouverture avec du réseau, elle marche aussi **sans réseau** sur un seul téléphone. À plusieurs téléphones, il faut du réseau.

## Le widget

<img src="images/widget-carre.png" width="150" alt="Widget carré"> <img src="images/widget-moyen.png" width="316" alt="Widget moyen">

**Sur un site**, le carré cliquable :

```html
<iframe src="https://evolify-artefacts.github.io/after/widget/" title="AFTER." style="width:170px;height:170px;border:0"></iframe>
```

ou l'appli entière :

```html
<iframe src="https://evolify-artefacts.github.io/after/" title="AFTER." style="width:100%;height:760px;border:0;border-radius:24px" allow="clipboard-write; web-share; screen-wake-lock"></iframe>
```

**En option, sur iPhone** : si tu as déjà l'appli Claude (iOS 26.4 ou plus récent), elle peut afficher un vrai widget. Télécharge `widget/widget.js` et `widget/widget.json`, joins-les à une conversation dans l'appli Claude sur l'iPhone et écris « Crée ce widget avec ces fichiers, sans rien changer ». Le petit format carré ressemble à une icône d'app et ouvre l'appli d'un appui. Sans Claude, l'icône installée plus haut ouvre l'appli de la même façon.

## En faire ta version

Pour jouer, aucun compte GitHub. Pour ta version, soit **Code > Download ZIP** (sans compte), à déposer chez l'hébergeur de ton choix, soit, avec un compte GitHub gratuit, le bouton **Use this template** en haut du dépôt, puis **Settings > Pages > Deploy from a branch > main > Save**. Ton appli est en ligne une minute plus tard. Tu peux modifier le code à la main ou avec l'IA de ton choix. Pour que le widget ouvre ta version, remplace l'adresse au début de `widget/widget.js` (ligne `const PLAY`).

## Les images

<img src="images/ecran-1.png" width="180" alt="L’accueil et ses onze jeux"> <img src="images/ecran-2.png" width="180" alt="Zizanie"> <img src="images/ecran-3.png" width="180" alt="Casier vierge">

Dans `images/` : la couverture carrée (1080 × 1080), les captures d'écran et les trois tailles du widget. `thumb.png` est l'aperçu du lien (1200 × 630).

## Jouer à plusieurs téléphones

Les téléphones se parlent par des relais MQTT publics et gratuits, listés dans `js/live.js`. Les messages sont chiffrés avec une clé tirée du mot de la partie : qui connaît le mot peut rejoindre. Ces relais n'offrent aucune garantie de disponibilité ; un seul suffit pour jouer. Pour utiliser le tien, définis `window.AFTER_RELAYS` avant `js/live.js`. Le site doit être en **https**.

## Fichiers

- `index.html`, `css/`, `js/` : l'appli
- `js/jeu-*.js` : les cartes, un fichier par jeu, `js/rules.js` : les règles, `js/suites.js` : les relances et les gages, `js/i18n.js` : les textes
- `sw.js` : la copie qui permet de jouer sans réseau
- `outils/version.cjs` : à lancer après une modification (`node outils/version.cjs`), pour que tout le monde reçoive la même version
- `vendor/` : React, htm et le générateur de QR code

## Licence

[MIT](LICENSE), © 2026 Evolify : tu peux utiliser, modifier et partager cette appli, même pour un usage commercial, en gardant la mention de licence.

React, htm, le générateur de QR code et les polices Anybody et Instrument Sans gardent leur propre licence libre (fichiers `LICENSE-…` dans `vendor/` et `css/`).
