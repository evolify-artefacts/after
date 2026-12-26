/* À lancer après une modification : node outils/version.cjs
   Donne à chaque fichier de index.html un numéro tiré de son contenu, pour que tout le monde reçoive la même version en même temps. */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), R = path.join(__dirname, '..');
const page = path.join(R, 'index.html'), avant = fs.readFileSync(page, 'utf8');
const apres = avant.replace(/((?:src|href)=")((?:js|css|vendor)\/[^"?]+)(?:\?v=[a-z0-9]+)?"/g, (m, a, f) => a + f + '?v=' + crypto.createHash('sha1').update(fs.readFileSync(path.join(R, f), 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8) + '"');
if (apres !== avant) fs.writeFileSync(page, apres);
console.log(apres === avant ? 'déjà à jour' : 'index.html mis à jour');
