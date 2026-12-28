# Étape 5 : ajouter une opération

**Niveau :** 🟡 MEDIUM

Le client peut maintenant envoyer des données. Règle numéro un : ne jamais leur faire confiance.

## Les fichiers

- `server.js` : à modifier
- `functions/validation.js` : à créer
- `lib/read-json-body.js` : fourni, à utiliser sans le modifier

## Lancer le projet

```bash
npm run dev
```

Le serveur redémarre à chaque enregistrement. `Ctrl` + `C` pour l'arrêter. Pour le tester, ouvrez un second terminal.

## À vous de jouer

1. Le corps d'une requête arrive en plusieurs morceaux. La fonction fournie `readJsonBody` les rassemble, puis appelle votre fonction avec le résultat :

```js
readJsonBody(req, (body) => {
  // body est l'objet reçu, ou undefined si le JSON est invalide
});
```

2. Ajoutez la route `POST /transactions`. Placez-la **avant** la vérification qui répond 405. `Allow` doit maintenant valoir `GET, POST` pour `/transactions`
3. Si `body` vaut `undefined`, répondez avec le code 400 et `{ "error": "JSON invalide" }`
4. Dans `functions/validation.js`, écrivez `getTransactionErrors(data)`, qui renvoie un tableau de messages, vide si tout va bien :
   - `label` et `category` sont des textes non vides
   - `amount` est un nombre différent de 0
5. S'il y a des erreurs, répondez avec le code 400 et `{ "errors": [...] }`
6. Sinon, créez l'opération avec un nouvel `id` (le dernier + 1), ajoutez-la au relevé et répondez avec le code 201, l'en-tête `Location: /transactions/9` et l'opération créée
7. Vérifiez que `/balance` a changé. Redémarrez ensuite le serveur : que devient votre opération ?

## Points d'attention

- Répondez **dans** la fonction donnée à `readJsonBody`. Juste après l'appel, le corps n'est pas encore arrivé
- `"12"` n'est pas un nombre : `Number.isFinite` renvoie `false` pour un texte
- N'enregistrez que `label`, `category` et `amount`. Si le client envoie `"isAdmin": true`, ce champ ne doit pas être gardé
- Entre apostrophes, le JSON n'est pas modifié par le terminal

## Ce qu'on veut obtenir

Les autres en-têtes, comme `Date`, ne sont pas recopiés ici.

```txt
$ curl -i -X POST http://localhost:3000/transactions -H "Content-Type: application/json" -d '{"label": "Bus", "category": "transport", "amount": -2}'
HTTP/1.1 201 Created
Location: /transactions/9
Content-Type: application/json

{"id":9,"label":"Bus","category":"transport","amount":-2}

$ curl -X POST http://localhost:3000/transactions -H "Content-Type: application/json" -d '{"label": "", "amount": "12"}'
{"errors":["Le libellé est obligatoire","La catégorie est obligatoire","Le montant doit être un nombre différent de 0"]}

$ curl -X POST http://localhost:3000/transactions -H "Content-Type: application/json" -d '{"label"'
{"error":"JSON invalide"}

$ curl http://localhost:3000/balance
{"balance":1020}
```

## Bonus

- Refusez avec le code 415 une requête dont l'en-tête `Content-Type` ne commence pas par `application/json`
- Ajoutez `DELETE /transactions/3`, qui répond avec le code 204, sans corps

## Vérifier et continuer

Comparez avec la [correction de l'étape 5](https://github.com/ymtech-labs/node-bank-api-labs#étape-5), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 5"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-6-accept
```
