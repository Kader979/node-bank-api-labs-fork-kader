import { transactions } from "./data/transactions.js";
import { filterByCategory } from "./functions/search.js";
import { getBalance } from "./functions/balance.js";

console.log(process.argv)

const args = process.argv.slice(2);
const category = args[0];

if (category === undefined) {
    console.error("Usage : node cli.js <catégorie>");
    process.exitCode = 1
}

const results = filterByCategory(transactions, category);

if (results.length === 0) {
    console.error(`Aucune opération pour : ${category}`);
    process.exitCode = 1
}

for (const transaction of results) {
    console.log(`${transaction.label} : ${transaction.amount} €`);
}

const total = getBalance(results);

console.log(`Total : ${total} €`);