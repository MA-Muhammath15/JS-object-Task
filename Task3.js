let customers = {
  customer1: { name: "Muhammath", units: 25 },
  customer2: { name: "Alaa", units: 80 },
  customer3: { name: "Ruskan", units: 150 },
  customer4: { name: "Asloof", units: 100 },
  customer5: { name: "Dasha", units: 200 }
};

for (let customer in customers) {
  let bill = 0;
  if (customers[customer].units <= 30) {
    bill = customers[customer].units * 10;
  } else if (customers[customer].units <= 100) {
    bill = (30 * 10) + ((customers[customer].units - 30) * 15);
  } else {
    bill = (30 * 10) + (70 * 15) + ((customers[customer].units - 100) * 20);
  }
  if (bill > 2000) {
    bill = bill + (bill * 5 / 100);
  }
  console.log(customers[customer].name + " - Units: " + customers[customer].units + " - Bill: Rs." + bill);
}