// server.js

import { createServer } from "node:http";
import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { filterByCategory, findById } from "./functions/search.js";
import { sortByAmount } from "./functions/sort.js";
import { getTransactionErrors } from "./functions/validation.js";
import { readJsonBody } from "./lib/read-json-body.js";
import { sendJson } from "./lib/send-json.js";

const PORT = 3000;
const TRANSACTION_PATH = "/transactions/";

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  // pathname contient le chemin sans les paramètres : /transactions?category=courses → /transactions
  const url = new URL(`http://localhost${req.url}`);
  const pathname = url.pathname;

  if (pathname === "/transactions" && req.method === "POST") {
    const contentType = req.headers["content-type"] ?? "";
    if (contentType.split(";")[0].trim().toLowerCase() !== "application/json") {
      sendJson(res, 415, { error: "Le format attendu est application/json" });
      return;
    }

    readJsonBody(req, (body) => {
      if (body === undefined) {
        sendJson(res, 400, { error: "JSON invalide" });
        return;
      }

      const errors = getTransactionErrors(body);
      if (errors.length > 0) {
        sendJson(res, 400, { errors });
        return;
      }

      const lastId = transactions.at(-1)?.id ?? 0;
      const transaction = {
        id: lastId + 1,
        label: body.label,
        category: body.category,
        amount: body.amount,
      };
      transactions.push(transaction);
      res.setHeader("Location", TRANSACTION_PATH + transaction.id);
      sendJson(res, 201, transaction);
    });
    return;
  }

  const isTransaction = pathname.startsWith(TRANSACTION_PATH);
  if (req.method !== "GET" && !(isTransaction && req.method === "DELETE")) {
    let allowed = "GET";
    if (pathname === "/transactions") allowed = "GET, POST";
    if (isTransaction) allowed = "GET, DELETE";
    res.setHeader("Allow", allowed);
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
    let results = transactions;
    if (category !== null) {
      results = filterByCategory(results, category);
    }
    if (url.searchParams.get("sort") === "amount") {
      results = sortByAmount(results);
    }
    sendJson(res, 200, results);
    return;
  }

  if (isTransaction) {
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
    if (req.method === "DELETE") {
      transactions.splice(transactions.indexOf(transaction), 1);
      res.writeHead(204);
      res.end();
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
