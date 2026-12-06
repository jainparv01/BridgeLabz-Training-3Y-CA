// Q6: Employee Management System (Classes + Object Methods)
class Employee {
  constructor(id, name, department, monthlySalary) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.monthlySalary = monthlySalary;
  }

  getAnnualSalary() {
    return this.monthlySalary * 12;
  }

  applyBonus(percent) {
    if (percent < 0) throw new Error("Bonus percentage cannot be negative.");
    this.monthlySalary = Number((this.monthlySalary * (1 + percent / 100)).toFixed(2));
  }
}

const employees = [
  new Employee(1, "Aarav", "IT", 50000),
  new Employee(2, "Diya", "HR", 42000),
  new Employee(3, "Kabir", "Finance", 48000),
  new Employee(4, "Meera", "Marketing", 45000),
  new Employee(5, "Rohan", "IT", 55000)
];

document.getElementById("calculate-payroll").addEventListener("click", () => {
  const salaryLines = employees.map(employee =>
    `${employee.name} (${employee.department}): ₹${employee.getAnnualSalary().toLocaleString("en-IN")} per year`
  );
  const totalAnnualPayout = employees.reduce(
    (total, employee) => total + employee.getAnnualSalary(), 0
  );
  const output = `${salaryLines.join("\n")}\n\nTotal annual company payout: ₹${totalAnnualPayout.toLocaleString("en-IN")}`;
  console.log(output);
  document.getElementById("payroll-output").textContent = output;
});
