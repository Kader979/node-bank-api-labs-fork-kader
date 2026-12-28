// server.js

import { createServer } from "node:http";
import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { filterByCategory, findById } from "./functions/search.js";
import { sendJson } from "./lib/send-json.js";

const PORT = 3000;
const TRANSACTION_PATH = "/transactions/";

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  // pathname contient le chemin sans les paramètres : /transactions?category=courses → /transactions
  const url = new URL(`http://localhost${req.url}`);
  const pathname = url.pathname;

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    sendJson(res, 405, { error: "Méthode non autorisée" });
    return;
  }

  if (pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bienvenue sur l'API du relevé bancaire");
    return;
  }

  if (pathname === "/health") {
    sendJson(res, 200, { status: "ok" });
    return;
  }

  if (pathname === "/transactions") {
    const category = url.searchParams.get("category");
    if (category === null) {
      sendJson(res, 200, transactions);
      return;
    }
    sendJson(res, 200, filterByCategory(transactions, category));
    return;
  }

  if (pathname.startsWith(TRANSACTION_PATH)) {
    const id = Number(pathname.slice(TRANSACTION_PATH.length));
    if (!Number.isInteger(id) || id < 1) {
      sendJson(res, 400, { error: "Identifiant invalide" });
      return;
    }

    const transaction = findById(transactions, id);
    if (transaction === undefined) {
      sendJson(res, 404, { error: "Opération introuvable" });
      return;
    }
    sendJson(res, 200, transaction);
    return;
  }

  if (pathname === "/balance") {
    sendJson(res, 200, { balance: getBalance(transactions) });
    return;
  }

  sendJson(res, 404, { error: "Route introuvable" });
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
