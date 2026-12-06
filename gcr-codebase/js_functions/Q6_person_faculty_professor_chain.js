// Q6: Person -> Faculty -> Professor prototype chain

function Person(name) {
    this.name = name;
}

Person.prototype.introduce = function () {
    console.log(`Person: ${this.name}`);
};

function Faculty(name, department) {
    Person.call(this, name);
    this.department = department;
}

Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;

Faculty.prototype.showDepartment = function () {
    console.log(`Department: ${this.department}`);
};

function Professor(name, department, subject) {
    Faculty.call(this, name, department);
    this.subject = subject;
}

Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;

Professor.prototype.teach = function () {
    console.log(`Subject: ${this.subject}`);
};

const professor1 = new Professor(
    "Dr. Sharma",
    "Computer Science",
    "JavaScript"
);

// Professor object can access its own method and methods up the chain.
professor1.introduce();
professor1.showDepartment();
professor1.teach();

console.log(
    "Faculty prototype in chain:",
    Faculty.prototype.isPrototypeOf(professor1)
);
console.log(
    "Person prototype in chain:",
    Person.prototype.isPrototypeOf(professor1)
);
