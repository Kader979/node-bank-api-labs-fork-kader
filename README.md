# Étape 1 : interroger le relevé depuis le terminal

**Niveau :** 🟢 EASY

Avant de créer un serveur, on réutilise les fonctions du relevé dans un petit programme en ligne de commande.

## Les fichiers

- `cli.js` : à créer
- `data/transactions.js` : fourni, le relevé
- `functions/` : fourni, `getBalance`, `filterByCategory`, `countByCategory` et `sortByAmount`

## Lancer le projet

Rien à lancer pour l'instant : vous allez créer `cli.js`.

## À vous de jouer

1. Créez `cli.js`. Affichez `process.argv`, puis lancez `node cli.js courses`. Où se trouve votre mot dans le tableau ?
2. Gardez seulement vos arguments avec `process.argv.slice(2)`. La catégorie est la première case
3. Affichez les opérations de cette catégorie avec `filterByCategory`
4. Affichez leur total avec `getBalance`
5. Sans catégorie, affichez comment utiliser la commande
6. Si la catégorie n'existe pas, affichez un message clair

## Points d'attention

- Les arguments du terminal sont toujours du texte, même `12`
- `filterByCategory` renvoie un tableau vide si rien ne correspond, jamais `undefined`
- Affichez les erreurs avec `console.error` et ajoutez `process.exitCode = 1` : le terminal sait ainsi que la commande a échoué
- Dans un `import`, l'extension `.js` est obligatoire

## Ce qu'on veut obtenir

```txt
$ node cli.js courses
Carrefour : -82 €
Carrefour : -45 €
Boulangerie : -6 €
Total : -133 €

$ node cli.js
Usage : node cli.js <catégorie>

$ node cli.js voyages
Aucune opération pour : voyages
```

## Bonus

- Acceptez plusieurs catégories : `node cli.js courses loisirs`
- Affichez les opérations triées avec `sortByAmount`

## Vérifier et continuer

Comparez avec la [correction de l'étape 1](https://github.com/ymtech-labs/node-bank-api-labs#étape-1), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 1"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-2-server
```
