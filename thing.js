const items = [
  {
    name: "NY Knicks Jersey",
    category: "Eastern conference",
    price: 75,
    qty: 1,
    img:"knicks.webp",

  
  },

  {
    name: " LA Lakers Jersey",
    category: "Western conference",
    price: 90,
    qty: 1,
    img:"lakersjersey.webp",
  },

  {
    name: "Toronto Raptors Jersey",
    category: "Eastern conference",
    price: 70,
    qty: 1,
    img:"torontojersey.webp",
  },

  {
    name: "Houston Rockets Jersey",
    category: "Western conference",
    price: 65,
    qty: 1,
    img:"rocketsjersey.webp",
  },
  {
    name: "Atlanta Hawks Jersey",
    category: "Eastern conference",
    price: 60,
    qty: 1,
    img:"hawksjersey.webp",
  },
  {
    name: "Denver Nuggets Jersey",
    category: "Western conference",
    price: 70,
    qty: 1,
    img:"nuggetsjersey.webp",
  },

  {
    name: "Detroit Pistons Jersey",
    category: "Eastern conference",
    price: 67,
    qty: 1,
    img:"pistonsjersey.webp",
  },
  {
    name: " Phoenix Suns Jersey",
    category: "Western conference",
    price: 65,
    qty: 1,
    img:"sunsjersey.webp",
  },
  {
    name: "Miami Heat Jersey",
    category: "Eastern conference",
    price: 72,
    qty: 1,
    img:"heatjersey.webp",
  },

  {
    name: "Oklahoma Thunder Jersey",
    category: "Western conference",
    price: 80,
    qty: 1,
    img:"thunderjersey.webp",
  },

  {
    name: "Orlando Magic Jersey",
    category: "Eastern conference",
    price: 65,
    qty: 1,
    img:"magicjersey.webp",
  },
  {
    name: "Utah Jazz Jersey",
    category: "Western conference",
    price: 50,
    qty: 1,
    img:"utahjersey.webp",
  },
  {
    name: "Brooklyn Nets Jersey",
    category: "Eastern conference",
    price: 53,
    qty: 1,
    img:"netsjersey.webp",
  },
  {
    name: "Golden State Warriors Jersey",
    category: "Western conference",
    price:80,
    qty: 1,
    img:"warriorsjersey.webp",
  },
  {
    name: "Cleveland Cavaliers Jersey",
    category: "Eastern conference",
    price: 69,
    qty: 1,
    img:"cavjersey.webp",
  },
  {
    name: "Memphis Grizzlies Jersey",
    category: "Western conference",
    price: 70,
    qty: 1,
    img:"memphisjersey.webp",
  },
  {
    name: "Boston Celtics Jersey",
    category: "Eastern conference",
    price: 75,
    qty: 1,
    img:"bostonjersey.webp",
  },
  {
    name: "San Antonio Spurs Jersey",
    category: "Western conference",
    price: 80,
    qty: 1,
    img:"sanjersey.webp",
  },
  {
    name: "Charlotte Hornets Jersey",
    category: "Eastern conference",
    price: 65,
    qty: 1,
    img:"hornetsjersey.webp",
  },

  {
    name: "New Orlean Pelicans Jersey",
    category: "Western conference",
    price: 70,
    qty: 1,
    img:"pelicansjersey.webp",
  },
];
const cart = [];

function addtoCart(itemnumber) {
  let chosenitem = items[itemnumber];
  cart.push(chosenitem);
 console.log( chosenitem.name);

physicalcart()
  showCart();
}


function calculateTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }
  const totalDisplay = document.querySelector(".totaldisplay");
  if (totalDisplay) {
   totalDisplay.textContent = "total: $" + total;
  }
  console.log("total price: $" + total);
  return total

}

function removeFromCart(cartIndex) {
  cart.splice(cartIndex, 1);
 physicalcart()
}


function inject(item) {
  const container = document.querySelector(".container");
  items.forEach((item) => {
  container.insertAdjacentHTML(
   "beforeend",
   `<div class="card"data-category="${item.category}"  >
  <h2 class="cardtitle">${item.name}</h2>
   <img src="${item.img}" alt="" />
   <p class="cardprice">$${item.price}</p>
   <button class="cardbtn">Add To Cart</button>
  </div>`
  );
});
}

inject()


  const buttons = document.querySelectorAll(".cardbtn");
buttons.forEach((button,index) =>
button.addEventListener("click", function (event) {
     addtoCart(index);
    
    
  }),
);
function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (category === cardCat || category === "all") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}
filterByCat("all");

const allBtn = document.querySelector(".allbtn");
const eastBtn = document.querySelector(".eastbtn");
const westBtn = document.querySelector(".westbtn");

allBtn.addEventListener("click", function () {
 filterByCat("all");});

eastBtn.addEventListener("click", function () {
 filterByCat("Eastern conference");
})
;

westBtn.addEventListener("click", function () {
filterByCat("Western conference");
}
);

function physicalcart() {
 const cartItemsDiv = document.querySelector(".cartitems");
cartItemsDiv.innerHTML = "";
  for (let i = 0; i < cart.length; i++) {
    cartItemsDiv.insertAdjacentHTML(
    "beforeend",
    `<div class="listofstuff">
     <p>${cart[i].name} - $${cart[i].price}</p>
    <button class="removebtn">Remove</button>
     </div>`
    );
  }
  const removeButtons = document.querySelectorAll(".removebtn");
  removeButtons.forEach((button, index) => {
   button.addEventListener("click", function () {
    removeFromCart(index);
    });
  }
);

  calculateTotal();
}


function showCart() {
document.querySelector(".pop").style.display = "flex";
}



document.querySelector(".cartbtn").addEventListener("click", showCart);
