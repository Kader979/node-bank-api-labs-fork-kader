// server.js

import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { renderReport } from "./functions/report.js";
import { sortByAmount } from "./functions/sort.js";
import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { filterByCategory, findById } from "./functions/search.js";
import { getTransactionErrors } from "./functions/validation.js";
import { readJsonBody } from "./lib/read-json-body.js";
import { sendJson } from "./lib/send-json.js";

const PORT = 3000;
const css = readFileSync(new URL("./style.css", import.meta.url));
const TRANSACTION_PATH = "/transactions/";

/**
 * Vérifie l'opération reçue, puis l'ajoute au relevé.
 *
 * @param {Object} res - La réponse du serveur
 * @param {Object | undefined} body - Le corps de la requête
 */
const createTransaction = (res, body) => {
  if (body === undefined) {
    sendJson(res, 400, { error: "JSON invalide" });
    return;
  }

  const errors = getTransactionErrors(body);
  if (errors.length > 0) {
    sendJson(res, 400, { errors: errors });
    return;
  }

  // On ne garde que les champs attendus, même si le client en envoie d'autres
  const transaction = {
    id: (transactions.at(-1)?.id ?? 0) + 1,
    label: body.label,
    category: body.category,
    amount: body.amount,
  };
  transactions.push(transaction);

  res.setHeader("Location", `${TRANSACTION_PATH}${transaction.id}`);
  sendJson(res, 201, transaction);
};

const server = createServer((req, res) => {
  const accept = req.headers.accept ?? "*/*";
  console.log(req.method, req.url, "Accept:", req.headers.accept);

  // pathname contient le chemin sans les paramètres : /transactions?category=courses → /transactions
  const url = new URL(`http://localhost${req.url}`);
  const pathname = url.pathname;

  if (req.method === "POST" && pathname === "/transactions") {
    const type = req.headers["content-type"] ?? "";
    if (type.split(";")[0].trim().toLowerCase() !== "application/json") {
      sendJson(res, 415, { error: "Le format attendu est application/json" });
      return;
    }
    readJsonBody(req, (body) => {
      createTransaction(res, body);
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
    if (category !== null) results = filterByCategory(results, category);
    if (url.searchParams.get("sort") === "amount") results = sortByAmount(results);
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

  if (pathname === "/style.css") {
    res.writeHead(200, { "Content-Type": "text/css; charset=utf-8" });
    res.end(css);
    return;
  }

  if (pathname === "/balance") {
    res.setHeader("Vary", "Accept");
    const formats = accept.toLowerCase().split(",").map((item) => item.split(";")[0].trim());
    if (formats.includes("text/html")) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(renderReport(transactions));
    } else if (formats.includes("application/json") || formats.includes("*/*")) {
      sendJson(res, 200, { balance: getBalance(transactions) });
    } else {
      res.writeHead(406);
      res.end();
    }
    return;
  }

  sendJson(res, 404, { error: "Route introuvable" });
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
