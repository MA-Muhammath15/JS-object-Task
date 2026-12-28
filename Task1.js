let vehicles = {
  vehicle1: { name: "Car", pricePerDay: 5000, isAvailable: true, rentalDays: 10 },
  vehicle2: { name: "Van", pricePerDay: 7000, isAvailable: true, rentalDays: 3 },
  vehicle3: { name: "Bike", pricePerDay: 2000, isAvailable: false, rentalDays: 5 },
  vehicle4: { name: "Bus", pricePerDay: 15000, isAvailable: true, rentalDays: 8 },
  vehicle5: { name: "Jeep", pricePerDay: 8000, isAvailable: true, rentalDays: 2 }
};

for (let vehicle in vehicles) {
  if (vehicles[vehicle].isAvailable == false) {
    console.log(vehicles[vehicle].name + " - Not Available");
  } else {
    let total = vehicles[vehicle].pricePerDay * vehicles[vehicle].rentalDays;
    if (vehicles[vehicle].rentalDays > 7) {
      total = total - (total * 15 / 100);
    }
    console.log(vehicles[vehicle].name + " - Available - Final Cost: Rs." + total);
  }
}