# AFTER.

Le party game qui réunit 28 jeux de soirée, en français et en anglais. Un seul téléphone qui tourne, ou chacun le sien avec un QR code. Pour adultes.

## L'utiliser

- **Par lien** : https://evolify-artefacts.github.io/after/
- **Dans une page (widget)** :

```html
<iframe src="https://evolify-artefacts.github.io/after/" title="AFTER." style="width:100%;height:760px;border:0;border-radius:24px" allow="clipboard-write; web-share; screen-wake-lock"></iframe>
```

- **Ta propre version** : bouton **Use this template** en haut du dépôt, puis **Settings > Pages > Deploy from a branch > main > Save**. Ton appli est en ligne une minute plus tard. Rien à installer, rien à compiler.

## Jouer à plusieurs téléphones

Les téléphones se parlent par des relais MQTT publics et gratuits, listés dans `js/live.js`. Les messages sont chiffrés avec une clé tirée du mot de la partie : qui connaît le mot peut rejoindre. Ces relais n'offrent aucune garantie de disponibilité ; un seul suffit pour jouer. Pour utiliser le tien, définis `window.AFTER_RELAYS` avant `js/live.js`. Le site doit être en **https**.

## Fichiers

- `index.html`, `css/`, `js/` : l'appli
- `js/cards-*.js` : les cartes, `js/i18n.js` : les textes
- `vendor/` : React, htm et le générateur de QR code
