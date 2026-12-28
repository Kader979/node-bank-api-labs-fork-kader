// lib/read-json-body.js

/**
 * Transforme un texte JSON en objet.
 *
 * @param {string} text - Le texte reçu
 * @returns {Object | undefined} L'objet, ou undefined si le texte n'est pas un objet JSON valide
 */
const parseJsonObject = (text) => {
  try {
    const data = JSON.parse(text);
    return typeof data === "object" && data !== null ? data : undefined;
  } catch {
    return undefined;
  }
};

/**
 * Lit le corps d'une requête, puis donne le résultat à onBody.
 * Le corps arrive en plusieurs morceaux : on attend le dernier avant de le lire.
 *
 * @param {Object} req - La requête reçue
 * @param {Function} onBody - Appelée avec l'objet reçu, ou undefined si le JSON est invalide
 */
export const readJsonBody = (req, onBody) => {
  let text = "";
  req.setEncoding("utf8");
  req.on("data", (chunk) => {
    text += chunk;
  });
  req.on("end", () => {
    onBody(parseJsonObject(text));
  });
};
