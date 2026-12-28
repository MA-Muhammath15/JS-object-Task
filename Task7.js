let ticketsNeeded = 2;
let shows = {
  show1: { movie: "Movie A", seats: 50, price: 1000, showTime: 14 },
  show2: { movie: "Movie B", seats: 0, price: 1200, showTime: 19 },
  show3: { movie: "Movie C", seats: 20, price: 800, showTime: 10 },
  show4: { movie: "Movie D", seats: 30, price: 1500, showTime: 21 },
  show5: { movie: "Movie E", seats: 10, price: 1000, showTime: 17 }
};

for (let show in shows) {
  if (shows[show].seats == 0) {
    console.log(shows[show].movie + " - House Full");
  } else {
    let total = shows[show].price * ticketsNeeded;
    if (shows[show].showTime < 18) {
      total = total - (total * 10 / 100);
    }
    console.log(shows[show].movie + " - Seats: " + shows[show].seats + " - Total: Rs." + total);
  }
}