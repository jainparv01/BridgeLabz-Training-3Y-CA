// Q5. Ride-Sharing Application
class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);
        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance, driver) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
        this.driver = driver;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance === "") {
            throw new Error("Trip distance must be provided.");
        }

        if (typeof this.distance !== "number" || !Number.isFinite(this.distance) || this.distance < 0) {
            throw new Error("Trip distance must be a valid non-negative number.");
        }

        const farePerKm = 12; // Example fare rate: ₹12 per kilometre.
        return this.distance * farePerKm;
    }
}

const driver = new Driver("Rahul", 4.8, "Sedan", "UP 80 AB 1234");
const trip = new Trip("Mathura", "Agra", 60, driver);

try {
    console.log(`Driver: ${driver.name}, Rating: ${driver.rating}`);
    console.log(`Vehicle: ${driver.vehicle} (${driver.vehicleNumber})`);
    console.log(`Route: ${trip.fromLocation} to ${trip.toLocation}`);
    console.log(`Fare: ₹${trip.calculateFare()}`);
} catch (error) {
    console.error(`Unable to calculate fare: ${error.message}`);
}

try {
    const invalidTrip = new Trip("Mathura", "Agra", -10, driver);
    console.log(`Fare: ₹${invalidTrip.calculateFare()}`);
} catch (error) {
    console.error(`Unable to calculate fare: ${error.message}`);
}
