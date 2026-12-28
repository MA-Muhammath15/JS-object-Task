let passengerBudget = 60000;
let flights = {
  flight1: { number: "f001", destination: "Dubai", price: 55000, seats: 10 },
  flight2: { number: "f002", destination: "London", price: 180000, seats: 5 },
  flight3: { number: "f003", destination: "Chennai", price: 40000, seats: 0 },
  flight4: { number: "f004", destination: "Singapore", price: 90000, seats: 3 },
  flight5: { number: "f005", destination: "Male", price: 45000, seats: 8 }
};

for (let flight in flights) {
  if (flights[flight].seats == 0) {
    console.log(flights[flight].number + " - " + flights[flight].destination + " - Flight Fully Booked");
  } else if (passengerBudget >= flights[flight].price) {
    console.log(flights[flight].number + " - " + flights[flight].destination + " - Ticket Booking Successful");
  } else {
    console.log(flights[flight].number + " - " + flights[flight].destination + " - Budget Not Sufficient");
  }
}