# Étape 7 : refaire l'API avec Express

**Niveau :** 🟡 MEDIUM

Express est un package qui simplifie l'écriture d'un serveur. Vous allez refaire **la même API** et comparer les deux versions. Les fichiers de `data` et `functions` ne changent pas.

## Les fichiers

- `server.js` : à réécrire
- `lib/` : à supprimer à la fin, Express fait ce travail

## Lancer le projet

```bash
npm run dev
```

Le serveur redémarre à chaque enregistrement. `Ctrl` + `C` pour l'arrêter. Pour le tester, ouvrez un second terminal.

## À vous de jouer

1. Installez Express avec `npm install express`. Regardez ce qui a changé dans `package.json`, et les nouveaux éléments du projet
2. Réécrivez `server.js`, en commençant par ce code :

```js
import express from "express";

const PORT = 3000;

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
```

3. Refaites chaque route. Voici les équivalents :

| Avec `node:http` | Avec Express |
| --- | --- |
| `if (pathname === "/balance")` | `app.get("/balance", (req, res) => { ... })` |
| `url.searchParams.get("category")` | `req.query.category`, ou `undefined` si absent |
| `pathname.slice(...)` | `app.get("/transactions/:id", ...)` et `req.params.id` |
| `readJsonBody(req, ...)` | `app.use(express.json())` et `req.body` |
| `sendJson(res, 201, data)` | `res.status(201).json(data)` |
| `req.headers.accept` | `res.format({ ... })` |

4. Affichez chaque requête dans le terminal avec un **middleware**, une fonction qui passe la main à la suite avec `next()` :

```js
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
```

5. Après toutes les routes, ajoutez un dernier `app.use((req, res) => { ... })` pour les réponses 404 et 405
6. Envoyez un JSON invalide : Express répond avec une page HTML. Ajoutez tout à la fin une fonction à quatre paramètres, `(error, req, res, next)`, pour répondre `{ "error": "JSON invalide" }` avec le code 400 quand `error.type` vaut `"entity.parse.failed"`
7. Relancez les tests des étapes 2 à 6 : les codes et les données doivent être les mêmes
8. Supprimez le dossier `lib`

## Points d'attention

- L'ordre compte : Express essaie les fonctions de haut en bas. Le 404 se place après les routes, la gestion des erreurs en dernier
- Express reconnaît une fonction de gestion des erreurs à ses **quatre** paramètres, même si vous n'utilisez pas `next`
- Sans l'en-tête `Content-Type: application/json`, `req.body` vaut `undefined`
- `req.params.id` est toujours du texte
- `package.json` et `package-lock.json` vont dans Git, `node_modules` non

## Ce qu'on veut obtenir

Les autres en-têtes, comme `Date`, ne sont pas recopiés ici.

```txt
$ curl -i http://localhost:3000/transactions/3
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8

{"id":3,"label":"Carrefour","category":"courses","amount":-82}

$ curl -X POST http://localhost:3000/transactions -H "Content-Type: application/json" -d '{"label"'
{"error":"JSON invalide"}
```

## Bonus

- Comparez les deux versions : qu'est-ce qu'Express fait à votre place ? Qu'est-ce qui n'a pas changé ?
- Testez `curl -I http://localhost:3000/balance` : Express répond 200, alors que votre serveur répondait 405. Pourquoi ?
- Retirez l'en-tête `X-Powered-By` avec `app.disable("x-powered-by")`

## Vérifier et continuer

Comparez avec la [correction de l'étape 7](https://github.com/ymtech-labs/node-bank-api-labs#étape-7), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 7"
git push
```

C'était la dernière étape. Le projet fini est sur la branche principale : `git switch main`, puis `npm install`.
