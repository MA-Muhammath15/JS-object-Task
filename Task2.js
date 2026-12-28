let products = {
  product1: { name: "Phone", stock: 0, minStock: 5, price: 50000 },
  product2: { name: "Laptop", stock: 3, minStock: 5, price: 150000 },
  product3: { name: "Mouse", stock: 20, minStock: 10, price: 2000 },
  product4: { name: "Keyboard", stock: 8, minStock: 10, price: 5000 },
  product5: { name: "Monitor", stock: 15, minStock: 5, price: 40000 },
  product6: { name: "Cable", stock: 2, minStock: 5, price: 1000 }
};

for (let product in products) {
  if (products[product].stock == 0) {
    console.log(products[product].name + " - Out of Stock - Need Restocking");
  } else if (products[product].stock < 5) {
    console.log(products[product].name + " - Critical Stock - Need Restocking");
  } else if (products[product].stock < products[product].minStock) {
    console.log(products[product].name + " - Stock Available - Below Minimum - Need Restocking");
  } else {
    console.log(products[product].name + " - Stock Available");
  }
}