import { getBalance } from "./balance.js";

// Échapper & en premier pour ne pas modifier les entités créées ensuite.
const escapeHtml = (text) =>
  text.replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export const renderReport = (transactions) => {
  const rows = transactions.map(({ label, category, amount }) => `
      <li>
        <div>${escapeHtml(label)}<small>${escapeHtml(category)}</small></div>
        <strong class="${amount > 0 ? "credit" : "debit"}">${amount > 0 ? "+" : ""}${amount} €</strong>
      </li>`);

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Relevé bancaire</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main>
    <header>
      <p>Relevé bancaire</p>
      <h1>Solde : ${getBalance(transactions)} €</h1>
    </header>
    <h2>Opérations (${transactions.length})</h2>
    <ul>${rows.join("")}
    </ul>
  </main>
</body>
</html>`;
};
