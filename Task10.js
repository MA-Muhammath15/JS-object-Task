let customers = {
  customer1: { name: "Muhammed", limit: 50, used: 30, fee: 2000 },
  customer2: { name: "Alaa", limit: 50, used: 46, fee: 2000 },
  customer3: { name: "Ruskan", limit: 100, used: 100, fee: 3500 },
  customer4: { name: "Asloof", limit: 50, used: 55, fee: 2000 },
  customer5: { name: "sima", limit: 100, used: 120, fee: 3500 }
};

for (let customer in customers) {
  let remaining = customers[customer].limit - customers[customer].used;
  let extraCharge = 0;
  let status = "Normal Usage";

  if (customers[customer].used > customers[customer].limit) {
    extraCharge = (customers[customer].used - customers[customer].limit) * 100;
    status = "Data Limit Reached";
  } else if (customers[customer].used == customers[customer].limit) {
    status = "Data Limit Reached";
  } else if (customers[customer].used > customers[customer].limit * 90 / 100) {
    status = "Data Limit Almost Reached";
  }

  let finalBill = customers[customer].fee + extraCharge;
  console.log(customers[customer].name + " - Remaining: " + remaining + "GB - " + status + " - Final Bill: Rs." + finalBill);
}