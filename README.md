# Étape 4 : filtrer et chercher une opération

**Niveau :** 🟡 MEDIUM

Essayez `/transactions?category=courses` : le serveur répond 404. `req.url` contient aussi les paramètres, donc il n'est plus égal à `/transactions`.

## Les fichiers

- `server.js` : à modifier
- `functions/search.js` : à compléter avec `findById`

## Lancer le projet

```bash
npm run dev
```

Le serveur redémarre à chaque enregistrement. `Ctrl` + `C` pour l'arrêter. Pour le tester, ouvrez un second terminal.

## À vous de jouer

1. Séparez le chemin et les paramètres avec la classe `URL`, puis comparez `pathname` dans toutes vos routes

```js
const url = new URL(`http://localhost${req.url}`);
const pathname = url.pathname; // "/transactions"
const category = url.searchParams.get("category"); // "courses", ou null si absent
```

2. `/transactions?category=courses` renvoie seulement les opérations de la catégorie. Sans paramètre, la route renvoie toujours tout
3. Dans `functions/search.js`, écrivez `findById(transactions, id)`
4. Ajoutez la route `/transactions/3`, qui renvoie l'opération 3 :
   - si l'identifiant n'est pas un entier positif : code 400 et `{ "error": "Identifiant invalide" }`
   - si l'opération n'existe pas : code 404 et `{ "error": "Opération introuvable" }`

## Points d'attention

- L'identifiant lu dans l'adresse est du texte : `"3" === 3` vaut `false`. Convertissez-le avec `Number`, puis vérifiez-le avec `Number.isInteger`
- 400 ou 404 ? `/transactions/abc` est une demande incorrecte, `/transactions/99` est correcte mais l'opération n'existe pas
- Une catégorie inconnue renvoie un tableau vide avec le code 200 : la recherche a fonctionné, elle n'a rien trouvé
- Dans le terminal, mettez l'adresse entre guillemets dès qu'elle contient un `?`

## Ce qu'on veut obtenir

Les autres en-têtes, comme `Date`, ne sont pas recopiés ici.

```txt
$ curl "http://localhost:3000/transactions?category=loisirs"
[{"id":4,"label":"Netflix","category":"loisirs","amount":-14},{"id":7,"label":"Cinéma","category":"loisirs","amount":-11}]

$ curl http://localhost:3000/transactions/3
{"id":3,"label":"Carrefour","category":"courses","amount":-82}

$ curl http://localhost:3000/transactions/99
{"error":"Opération introuvable"}

$ curl http://localhost:3000/transactions/abc
{"error":"Identifiant invalide"}
```

## Bonus

- Ajoutez `?sort=amount` avec `sortByAmount`, utilisable en même temps que `category`

## Vérifier et continuer

Comparez avec la [correction de l'étape 4](https://github.com/ymtech-labs/node-bank-api-labs#étape-4), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 4"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-5-create
```
