# Étape 2 : créer un premier serveur

**Niveau :** 🟢 EASY

Un serveur attend des requêtes et renvoie une réponse pour chacune. Node fournit tout ce qu'il faut avec le module `node:http`.

## Les fichiers

- `server.js` : à créer

## Lancer le projet

```bash
npm run dev
```

Le serveur redémarre à chaque enregistrement. `Ctrl` + `C` pour l'arrêter. Pour le tester, ouvrez un second terminal. Cette commande fonctionne dès que `server.js` existe.

## À vous de jouer

1. Créez `server.js` avec ce code, puis lancez `npm run dev`. Ouvrez `http://localhost:3000`

```js
import { createServer } from "node:http";

const PORT = 3000;

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Bienvenue sur l'API du relevé bancaire");
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
```

2. Affichez dans le terminal la méthode et l'adresse de chaque requête, avec `req.method` et `req.url`
3. Répondez selon `req.url` :
   - `/` : le message de bienvenue, code 200
   - `/health` : `OK`, code 200. Cette route sert à vérifier que le serveur fonctionne
   - toute autre adresse : `Page introuvable`, code 404
4. Testez les trois cas dans un second terminal avec `curl -i`

## Points d'attention

- Chaque requête doit se terminer par `res.end()`. Sans lui, le navigateur attend sans fin
- Après une réponse, écrivez `return` : sinon le code continue et essaie de répondre une deuxième fois
- Le navigateur demande aussi `/favicon.ico` : c'est l'icône de l'onglet
- Si vous voyez `EADDRINUSE`, un autre serveur utilise déjà le port 3000. Arrêtez-le avec `Ctrl` + `C`

## Ce qu'on veut obtenir

Les autres en-têtes, comme `Date`, ne sont pas recopiés ici.

```txt
$ curl -i http://localhost:3000/health
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8

OK

$ curl -i http://localhost:3000/nope
HTTP/1.1 404 Not Found
Content-Type: text/plain; charset=utf-8

Page introuvable
```

## Bonus

- Lisez le port dans `process.env.PORT`, avec 3000 par défaut, puis testez `PORT=4000 npm run dev`
- Retirez `charset=utf-8` et regardez les accents dans le navigateur

## Vérifier et continuer

Comparez avec la [correction de l'étape 2](https://github.com/ymtech-labs/node-bank-api-labs#étape-2), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 2"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-3-json-api
```
