let members = {
  member1: { name: "Muhammath", type: "Gold", fee: 5000, expiryDays: 0 },
  member2: { name: "Alaa", type: "Silver", fee: 3000, expiryDays: 5 },
  member3: { name: "Ruskan", type: "Gold", fee: 5000, expiryDays: 20 },
  member4: { name: "Dasha", type: "Basic", fee: 2000, expiryDays: -2 },
  member5: { name: "Asloof", type: "Silver", fee: 3000, expiryDays: 15 }
};
let totalIncome = 0;

for (let member in members) {
  totalIncome = totalIncome + members[member].fee;
  if (members[member].expiryDays <= 0) {
    console.log(members[member].name + " - Membership Expired");
  } else if (members[member].expiryDays < 7) {
    console.log(members[member].name + " - Membership Expiring Soon");
  } else {
    console.log(members[member].name + " - Membership Active");
  }
}
console.log("Total Monthly Income: Rs." + totalIncome);