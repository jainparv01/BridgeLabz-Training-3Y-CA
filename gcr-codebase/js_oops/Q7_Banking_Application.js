// Q7. Banking Application (Private Fields + Error Handling)
class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        if (typeof initialBalance !== "number" || !Number.isFinite(initialBalance) || initialBalance < 0) {
            throw new Error("Initial balance must be a valid non-negative number.");
        }
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new Error("Deposit amount must be a positive number.");
        }

        this.#balance += amount;
        return this.#balance;
    }

    withdraw(amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new Error("Withdrawal amount must be a positive number.");
        }

        if (amount > this.#balance) {
            throw new Error("Insufficient balance. Withdrawal cannot be completed.");
        }

        this.#balance -= amount;
        return this.#balance;
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount(5000);

try {
    account.deposit(2000);
    console.log("After deposit, balance: ₹" + account.getBalance());
} catch (error) {
    console.error(error.message);
}

try {
    account.withdraw(1000);
    console.log("After withdrawal, balance: ₹" + account.getBalance());
} catch (error) {
    console.error(error.message);
}

try {
    account.withdraw(10000);
    console.log("After withdrawal, balance: ₹" + account.getBalance());
} catch (error) {
    console.error("Transaction failed: " + error.message);
}
