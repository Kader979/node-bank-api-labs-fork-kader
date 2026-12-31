// server.js

import { createServer } from "node:http";
import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { sendJson } from "./lib/send-json.js";

const PORT = 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.url === "/transactions") {
    sendJson(res,200,transactions);
    return;
  }

  if (req.url === "/balance") {
    const balance = getBalance(transactions);
    sendJson(res, 200, { balance });
  }
  
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bienvenue sur l'API du relevé bancaire");
    return;
  }

  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("OK");
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Page introuvable");
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
