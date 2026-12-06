// Q3 – Transaction Validator
"use strict";

class TransactionValidationError extends Error {
  constructor(message, type) {
    super(message);
    this.name = "TransactionValidationError";
    this.type = type;
  }
}

const transactions = [
  { id: 1, amount: 2000 },
  { id: 2, amount: -500 },
  { id: 3 },
  null
];

const validTransactions = [];
const invalidTransactions = [];

console.log("Q3: TRANSACTION VALIDATOR");

for (let index = 0; index < transactions.length; index++) {
  const transaction = transactions[index];

  try {
    // Set a VS Code breakpoint on the next line to inspect index and transaction.
    console.log(`Checking entry ${index + 1}:`, transaction);

    if (transaction === null) {
      throw new TransactionValidationError("Transaction entry is null.", "NULL_ENTRY");
    }
    if (transaction.id === undefined || transaction.amount === undefined) {
      throw new TransactionValidationError("Transaction is missing id or amount.", "MISSING_FIELD");
    }
    if (transaction.amount < 0) {
      throw new TransactionValidationError("Transaction amount cannot be negative.", "NEGATIVE_AMOUNT");
    }

    validTransactions.push(transaction);
    console.log(`VALID: Transaction ${transaction.id}`);
  } catch (error) {
    invalidTransactions.push({
      index: index + 1,
      transaction,
      type: error.type || error.name,
      message: error.message
    });
    console.log(`INVALID: ${error.type || error.name} - ${error.message}`);
  }
}

console.log("\n--- TRANSACTION REPORT ---");
console.log("Valid transactions:", validTransactions);
console.log("Invalid transactions:", invalidTransactions);
console.log(`Successful: ${validTransactions.length}`);
console.log(`Failed: ${invalidTransactions.length}`);
