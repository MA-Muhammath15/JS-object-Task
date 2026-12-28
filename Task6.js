let parcels = {
  parcel1: { tracking: "P001", destination: "Colombo", weight: 0.5, status: "pending" },
  parcel2: { tracking: "P002", destination: "Kandy", weight: 3, status: "delivered" },
  parcel3: { tracking: "P003", destination: "Galle", weight: 7, status: "pending" },
  parcel4: { tracking: "P004", destination: "Jaffna", weight: 1, status: "delivered" },
  parcel5: { tracking: "P005", destination: "Ampara", weight: 5, status: "pending" }
};

for (let parcel in parcels) {
  let charge = 0;
  if (parcels[parcel].weight <= 1) {
    charge = 250;
  } else if (parcels[parcel].weight <= 5) {
    charge = 500;
  } else {
    charge = 1000;
  }
  console.log(parcels[parcel].tracking + " to " + parcels[parcel].destination + " - " + parcels[parcel].weight + "kg - Rs." + charge + " - " + parcels[parcel].status);
}