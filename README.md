# Étape 3 : envoyer le relevé en JSON

**Niveau :** 🟢 EASY

Le serveur renvoie du texte. Une API renvoie des données : on va envoyer le relevé et le solde en JSON.

## Les fichiers

- `server.js` : à modifier
- `lib/send-json.js` : à créer

## Lancer le projet

```bash
npm run dev
```

Le serveur redémarre à chaque enregistrement. `Ctrl` + `C` pour l'arrêter. Pour le tester, ouvrez un second terminal.

## À vous de jouer

1. Dans `lib/send-json.js`, écrivez et exportez `sendJson(res, statusCode, data)`. Elle envoie le code, l'en-tête `Content-Type: application/json` et la donnée transformée en texte avec `JSON.stringify`
2. Ajoutez deux routes :
   - `/transactions` : toutes les opérations, code 200
   - `/balance` : `{ "balance": 1022 }`, code 200, calculé avec `getBalance`
3. Passez `/health` en JSON : `{ "status": "ok" }`
4. Passez l'erreur 404 en JSON : `{ "error": "Route introuvable" }`
5. L'API est en lecture seule. Si la méthode n'est pas `GET`, répondez avec le code 405, l'en-tête `Allow: GET` et `{ "error": "Méthode non autorisée" }`

## Points d'attention

- `res.end()` attend du texte : lui donner un tableau provoque une erreur
- `res.setHeader("Allow", "GET")` ajoute un en-tête. Il doit être appelé avant `sendJson`
- Testez avec `curl -i`, pas `curl -I` : `-I` envoie une requête `HEAD`, donc votre serveur répond 405

## Ce qu'on veut obtenir

Les autres en-têtes, comme `Date`, ne sont pas recopiés ici.

```txt
$ curl -i http://localhost:3000/balance
HTTP/1.1 200 OK
Content-Type: application/json

{"balance":1022}

$ curl -i -X DELETE http://localhost:3000/balance
HTTP/1.1 405 Method Not Allowed
Allow: GET
Content-Type: application/json

{"error":"Méthode non autorisée"}
```

## Bonus

- Ajoutez `/categories`, qui renvoie le nombre d'opérations par catégorie avec `countByCategory`

## Vérifier et continuer

Comparez avec la [correction de l'étape 3](https://github.com/ymtech-labs/node-bank-api-labs#étape-3), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 3"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-4-filters
```
