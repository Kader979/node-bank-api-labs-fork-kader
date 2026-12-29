import { transactions } from "./data/transactions.js";
import { filterByCategory } from "./functions/search.js";
import { getBalance } from "./functions/balance.js";

console.log(process.argv)

const args = process.argv.slice(2);
const category = args[0];

console.log(transactions)