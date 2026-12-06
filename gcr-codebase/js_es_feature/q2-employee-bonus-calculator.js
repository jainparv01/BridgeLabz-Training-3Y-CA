// Q2 – Employee Bonus Calculator
"use strict";

const employees = [
  { name: "Amit", salary: "45000", years: "5" },
  { name: "Sara", salary: "38000", years: "2" },
  { name: "Kiran", salary: "52000", years: "7" }
];

console.log("Q2: EMPLOYEE BONUS CALCULATOR");

for (const employee of employees) {
  try {
    if (!employee || !employee.name || employee.salary === undefined || employee.years === undefined) {
      throw new Error("Employee record is missing a required property.");
    }

    const salary = Number(employee.salary);
    const years = Number(employee.years);

    if (!Number.isFinite(salary) || !Number.isFinite(years)) {
      throw new TypeError(`Invalid numeric data for ${employee.name}.`);
    }

    const bonusRate = years > 3 ? 0.10 : 0.05;
    const bonus = salary * bonusRate;
    const totalPay = salary + bonus;

    console.log(
      `${employee.name}: Salary = ₹${salary.toFixed(2)}, Experience = ${years} years, ` +
      `Bonus (${bonusRate * 100}%) = ₹${bonus.toFixed(2)}, Total = ₹${totalPay.toFixed(2)}`
    );
  } catch (error) {
    console.log(`Employee error: ${error.name} - ${error.message}`);
  }
}

// Strict mode prevents accidental assignment to undeclared variables.
// For example, writing "bonusTotal = 0" without let/const/var would throw.
