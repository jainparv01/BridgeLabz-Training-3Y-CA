// Q8. Movie Ticket Booking System (Inheritance + Prototype Chain)
class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

MovieTicket.prototype.printTicket = function () {
    console.log("----- Movie Ticket -----");
    console.log(`Movie: ${this.movieName}`);
    console.log(`Seat: ${this.seatNo}`);
    console.log(`Ticket price: ₹${this.price}`);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

const onlineTicket = new OnlineTicket("3 Idiots", "A12", 250, 30);

onlineTicket.printTicket(); // Inherited from MovieTicket.prototype.
console.log(`Convenience fee: ₹${onlineTicket.convenienceFee}`);
console.log(`Total amount: ₹${onlineTicket.getTotalAmount()}`);
console.log(
    "Prototype chain works:",
    MovieTicket.prototype.isPrototypeOf(onlineTicket)
);
