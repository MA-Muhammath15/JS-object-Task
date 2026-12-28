let customers = {
  customer1: { name: "Muhammad", type: "Life", premium: 20000, duration: 0.5 },
  customer2: { name: "Aisha", type: "Health", premium: 15000, duration: 3 },
  customer3: { name: "Alaa", type: "Vehicle", premium: 10000, duration: 7 },
  customer4: { name: "Ahmed", type: "Life", premium: 25000, duration: 5 },
  customer5: { name: "Sima", type: "Health", premium: 12000, duration: 10 }
};
let totalPremium = 0;

for (let customer in customers) {
  totalPremium = totalPremium + customers[customer].premium;
  if (customers[customer].duration < 1) {
    console.log(customers[customer].name + " - Short Term Policy");
  } else if (customers[customer].duration <= 5) {
    console.log(customers[customer].name + " - Standard Policy");
  } else {
    console.log(customers[customer].name + " - Long Term Policy");
  }
}
console.log("Total Premium Collected: Rs." + totalPremium);