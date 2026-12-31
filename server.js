import { createServer } from "node:http";

const PORT = process.env.PORT || 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  const headers = { "Content-Type": "text/plain; charset=utf-8" };

  if (req.url === "/") {
    res.writeHead(200, headers);
    res.end("Bienvenue sur l'API du relevé bancaire");
    return;
  }

  if (req.url === "/health") {
    res.writeHead(200, headers);
    res.end("OK");
    return;
  }

  res.writeHead(404, headers);
  res.end("Page introuvable");
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
