// Q5: Inheritance using constructor functions and prototypes

function Person(name) {
    this.name = name;
}

Person.prototype.printName = function () {
    console.log(`Name: ${this.name}`);
};

function Student(name, branch) {
    Person.call(this, name);
    this.branch = branch;
}

// Link Student.prototype to Person.prototype.
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.printBranch = function () {
    console.log(`Branch: ${this.branch}`);
};

const student1 = new Student("Parv", "Computer Science and Engineering");

student1.printName();
student1.printBranch();

console.log(
    "Person prototype in chain:",
    Person.prototype.isPrototypeOf(student1)
);
