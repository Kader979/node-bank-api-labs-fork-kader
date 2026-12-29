import { createServer } from "node:http";

const PORT = 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Bienvenue sur l'API du relevé bancaire");
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
