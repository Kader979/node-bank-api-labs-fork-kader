# Étape 6 : répondre en JSON ou en HTML

**Niveau :** 🔴 HARD

Une même adresse peut avoir plusieurs formats. Le client annonce ce qu'il préfère dans l'en-tête `Accept` : un navigateur demande du HTML, `curl` accepte tout.

## Les fichiers

- `server.js` : à modifier
- `functions/report.js` : à créer

## Lancer le projet

```bash
npm run dev
```

Le serveur redémarre à chaque enregistrement. `Ctrl` + `C` pour l'arrêter. Pour le tester, ouvrez un second terminal.

## À vous de jouer

1. Affichez `req.headers.accept` pour chaque requête. Comparez ce qu'envoient le navigateur et `curl`
2. Dans `functions/report.js`, écrivez `renderReport(transactions)`. Elle renvoie une page HTML complète, sous forme de texte, avec le solde dans un `<h1>` et les opérations dans une liste `<ul>`
3. Sur `/balance`, si `Accept` contient `text/html`, envoyez cette page avec le bon `Content-Type`. Sinon, gardez la réponse en JSON
4. Ajoutez l'en-tête `Vary: Accept` aux deux réponses : il prévient les caches que la réponse dépend de `Accept`
5. Ajoutez cette opération, puis ouvrez `/balance` dans le navigateur. Que se passe-t-il ?

```bash
curl -X POST http://localhost:3000/transactions -H "Content-Type: application/json" -d '{"label": "<script>alert(1)</script>", "category": "test", "amount": -1}'
```

6. Corrigez cette faille avec une fonction `escapeHtml(text)`, qui remplace `&`, `<`, `>` et `"` par `&amp;`, `&lt;`, `&gt;` et `&quot;`

## Points d'attention

- `Accept` peut être absent : `undefined.includes(...)` arrêterait tout le serveur
- Remplacez `&` en premier, sinon vous transformez aussi le `&` de `&lt;`
- La faille s'appelle XSS : du code envoyé par une personne s'exécute dans le navigateur d'une autre
- `renderReport` ne fait que renvoyer un texte. C'est `server.js` qui répond

## Ce qu'on veut obtenir

Les autres en-têtes, comme `Date`, ne sont pas recopiés ici.

```txt
$ curl http://localhost:3000/balance
{"balance":1022}

$ curl -i -H "Accept: text/html" http://localhost:3000/balance
HTTP/1.1 200 OK
Vary: Accept
Content-Type: text/html; charset=utf-8

<!DOCTYPE html>
<html lang="fr">
...
      <h1>Solde : 1022 €</h1>
```

## Bonus

- Répondez avec le code 406 si le client n'accepte ni JSON, ni HTML, ni `*/*`
- Ajoutez une feuille de style servie par votre serveur sur `/style.css`. Quel `Content-Type` faut-il ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 6](https://github.com/ymtech-labs/node-bank-api-labs#étape-6), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 6"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-7-express
```
