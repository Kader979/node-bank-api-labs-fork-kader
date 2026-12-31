const isFilledText = (value) =>
  typeof value === "string" && value.trim() !== "";

// Un tableau vide signifie que tous les champs sont valides.
export const getTransactionErrors = (data) => {
  const errors = [];

  if (!isFilledText(data.label)) {
    errors.push("Le libellé est obligatoire");
  }
  if (!isFilledText(data.category)) {
    errors.push("La catégorie est obligatoire");
  }
  if (!Number.isFinite(data.amount) || data.amount === 0) {
    errors.push("Le montant doit être un nombre différent de 0");
  }

  return errors;
};
