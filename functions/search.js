// functions/search.js

/**
 * Garde les opérations d'une catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} category - La catégorie à garder
 * @returns {Object[]} Un nouveau tableau, vide si rien ne correspond
 */
export const filterByCategory = (transactions, category) =>
  transactions.filter((transaction) => transaction.category === category);

/** Renvoie l'opération demandée ou undefined si elle n'existe pas. */
export const findById = (transactions, id) =>
  transactions.find((transaction) => transaction.id === id);
