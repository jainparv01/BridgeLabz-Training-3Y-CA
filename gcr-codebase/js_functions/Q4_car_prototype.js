// Q4: Constructor function and shared prototype method

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

Car.prototype.getDetails = function () {
    console.log(`Brand: ${this.brand}, Model: ${this.model}`);
};

const car1 = new Car("Toyota", "Camry");
const car2 = new Car("Honda", "City");

car1.getDetails();
car2.getDetails();

// Both objects share the same method through Car.prototype.
console.log(
    "Shared method:",
    car1.getDetails === car2.getDetails
);
