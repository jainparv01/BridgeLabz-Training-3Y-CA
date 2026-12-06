// Q4. Employee Inheritance (Method Overriding + Runtime Polymorphism)
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return `${this.name} works in the ${this.department} department.`;
    }
}

class Manager extends Employee {
    work() {
        return `${this.name} manages the ${this.department} department and guides the team.`;
    }
}

const employees = [
    new Employee("Riya", "Development"),
    new Manager("Arjun", "Sales"),
    new Employee("Meera", "Human Resources"),
    new Manager("Dev", "Engineering")
];

// The same work() call produces different results based on the object's class.
employees.forEach(employee => console.log(employee.work()));
