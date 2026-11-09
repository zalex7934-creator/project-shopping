const items = [
  {
    name: "NY Knicks Jersey",
    category: "eastern conference",
    price: 75,
    qty: 1,
  },

  {
    name: " LA Lakers Jersey",
    category: "Western conference",
    price: 90,
    qty: 1,
  },

  {
    name: "Toronto Raptors Jersey",
    category: "Eastern conference",
    price: 70,
    qty: 1,
  },

  {
    name: "Houston Rockets Jersey",
    category: "Western conference",
    price: 65,
    qty: 1,
  },
  {
    name: "Atlanta Hawks Jersey",
    category: "Eastern conference",
    price: 60,
    qty: 1,
  },
  {
    name: "Denver Nuggets Jersey",
    category: "Western conference",
    price: 70,
    qty: 1,
  },

  {
    name: "Detroit Pistons Jersey",
    category: "Eastern conference",
    price: 67,
    qty: 1,
  },
  {
    name: " Pheonix Suns Jersey",
    category: "Western conference",
    price: 65,
    qty: 1,
  },
  {
    name: "Miami Heat Jersey",
    category: "Eastern conference",
    price: 72,
    qty: 1,
  },

  {
    name: "Oklahoma Thunder Jersey",
    category: "Western conference",
    price: 80,
    qty: 1,
  },

  {
    name: "Orlando Magic Jersey",
    category: "Eastern conference",
    price: 65,
    qty: 1,
  },
  {
    name: "Utah Jazz Jersey",
    category: "Western conference",
    price: 50,
    qty: 1,
  },
  {
    name: "Broolyn Nets Jersey",
    category: "Eastern conference",
    price: 53,
    qty: 1,
  },
  {
    name: "Golden State Warriors Jersey",
    category: "Western conference",
    price: 80,
    qty: 1,
  },
  {
    name: "Cleveland Cavaliers",
    category: "Eastern conference",
    price: 69,
    qty: 1,
  },
  {
    name: "Memphis Grizzlies Jersey",
    category: "Western conference",
    price: 70,
    qty: 1,
  },
  {
    name: "Boston Celtics Jersey",
    category: "Eastern conference",
    price: 75,
    qty: 1,
  },
  {
    name: "San Antonio Spurs Jersey",
    category: "Western conference",
    price: 80,
    qty: 1,
  },
  {
    name: "Charlotte Hornets Jersey",
    category: "Eastern conference",
    price: 65,
    qty: 1,
  },

  {
    name: "New Orlean Pelicans Jersey",
    category: "Western conference",
    price: 70,
    qty: 1,
  },
];
const cart = [];

function Addtocart(itemnumber) {
  let chosenitem = items[itemnumber];
  cart.push(chosenitem);
}
function removefromcart(itemremoved) {
  let tempCart = [];
  for (let i = 0; i < cart.length; i++) {
    if (i !== itemremoved) {
      tempCart.push(cart[i]);
    }
  }
  cart = tempCart;
}

function calculateTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }
  console.log("Total Price: $" + total);
  return total;
}
