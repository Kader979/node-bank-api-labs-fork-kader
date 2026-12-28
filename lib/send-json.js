// lib/send-json.js

/**
 * Envoie une réponse au format JSON.
 *
 * @param {Object} res - La réponse du serveur
 * @param {number} statusCode - Le code de statut, par exemple 200
 * @param {any} data - La donnée à envoyer
 */
export const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};
