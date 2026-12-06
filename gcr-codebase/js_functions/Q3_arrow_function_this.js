// Q3: Arrow functions do not have their own `this`

const user = {
    name: "Parv",

    // An arrow function inherits `this` from its surrounding scope.
    // In this case, `this.name` is typically undefined.
    showName: () => {
        console.log("Arrow function:", this.name);
    }
};

user.showName();

// Fix: use a normal method so `this` refers to the user object.
user.showName = function () {
    console.log("Normal function:", this.name);
};

user.showName();
