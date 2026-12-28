let people = 5;
let tables = {
  table1: { number: 1, capacity: 2, isAvailable: true },
  table2: { number: 2, capacity: 4, isAvailable: true },
  table3: { number: 3, capacity: 6, isAvailable: false },
  table4: { number: 4, capacity: 8, isAvailable: true },
  table5: { number: 5, capacity: 4, isAvailable: false },
  table6: { number: 6, capacity: 3, isAvailable: true }
};
let found = 0;

for (let table in tables) {
  if (tables[table].isAvailable == true && tables[table].capacity >= people) {
    console.log("Table " + tables[table].number + " - Capacity: " + tables[table].capacity + " - Suitable");
    found++;
  }
  else if (tables[table].isAvailable == true && tables[table].capacity < people) {
    console.log("Table " + tables[table].number + " - Capacity: " + tables[table].capacity + " - Not Suitable");
  }
  else {
    console.log("Table " + tables[table].number + " - Capacity: " + tables[table].capacity + " - Not Available");
  }
}
if (found == 6) { 
  console.log("All Tables Are full");
}