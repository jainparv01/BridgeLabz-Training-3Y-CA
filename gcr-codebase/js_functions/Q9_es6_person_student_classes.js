// Q9: Rewrite Person -> Student inheritance using ES6 classes

class Person {
    constructor(name) {
        this.name = name;
    }

    printName() {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, branch) {
        super(name); // Calls the Person constructor.
        this.branch = branch;
    }

    printBranch() {
        console.log(`Branch: ${this.branch}`);
    }
}

const student1 = new Student("Parv", "Computer Science and Engineering");

student1.printName();
student1.printBranch();

console.log(
    "Person prototype in chain:",
    Person.prototype.isPrototypeOf(student1)
);

// These methods provide the same behavior as the constructor-function
// and prototype implementation in Q5.
