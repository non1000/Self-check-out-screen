const input = document.getElementById("item-search");
const first = document.getElementById("initial-screen");
const second = document.getElementById("screen-two");
const list = document.getElementById("suggestion");
const food = document.getElementById("food-list");
const total = document.getElementById("total");
const summer = document.getElementById("final-total");
const link = document.getElementById("link");
const final = document.getElementById("final-screen");
const secret = document.getElementById("secret-screen");
const picture = document.getElementById("picture");
const lastList = document.getElementById("final-list");
const tax = document.getElementById("tax");
const sound = new Audio(
  "./assets/images/McDonald’s Beeping Sound Effect  Meme.mp3",
);

let menu = [];
let receipt = [];
let wasteRender = [];
//DECLARATIONS
fetch("http://127.0.0.1:5000/menu")
  .then((response) => response.json())
  .catch(() => fetch("./assets/menu.json").then((response) => response.json()))
  .then((data) => {
    menu = data;
    console.log(menu);
  });

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addItem(input.value);
    console.log("Submitted:", input.value);
    input.value = "";
    document.querySelectorAll("li").forEach((element) => {
      element.remove();
    });
  }
});

input.addEventListener("input", () => {
  const lower = input.value.toLowerCase();
  const li = document.createElement("li");
  const match = menu.filter((m) => m.items.toLowerCase().includes(lower));
  list.innerHTML = "";
  if (match.length == 0) {
    li.textContent = "item not in list";
    list.appendChild(li);
    return;
  }

  match.slice(0, 8).forEach((m) => {
    const li = document.createElement("li");
    li.textContent = m.items;

    li.addEventListener("click", () => {
      event.preventDefault();
      addItem(li.textContent);
      input.value = "";
      document.querySelectorAll("li").forEach((element) => {
        element.remove();
      });
    });
    list.appendChild(li);
  });
});

function render() {
  food.innerHTML = "";
  let sum = 0;

  receipt.forEach((item) => {
    //item here is a new variable used for looping
    const row = document.createElement("div");
    row.className = "row";
    const name = document.createElement("h2");
    name.textContent = item.items;
    const price = document.createElement("h2");
    price.textContent = Number(item.cost).toFixed(2);
    sum += Number(item.cost);

    row.appendChild(name);
    row.appendChild(price);
    food.appendChild(row);
  });
  total.textContent = "TOTAL $" + sum.toFixed(2);
}
console.log(receipt);

function addItem(text) {
  const typed = text.toLowerCase();
  const found = menu.find((m) => m.items.toLowerCase().includes(typed));

  if (!found) return;
  receipt.push(found);
  render();
}

document.getElementById("order").addEventListener("click", () => {
  first.hidden = true;
  second.hidden = false;
  input.focus();
  sound.play();
});

link.addEventListener("click", () => {
  second.hidden = true;
  if(receipt[0].items === "Fiesther Rice"){
    secret.hidden = false;
    const esther = document.createElement("img");
    esther.src = './assets/images/Ciesta.jpg';
    secret.appendChild(esther);
  } 
  else if(receipt[0].items === "Victorian Child"){
    secret.hidden = false;
    const vic = document.createElement("img");
    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    vic.src = isMobile ? "./assets/images/victorian child mobile.jpg" : "./assets/images/victorian child pc.jpg";
    secret.appendChild(vic);

  }else if(receipt[0].items === "Happiness"){
    secret.hidden = false;
    const joy = document.createElement("img");
    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    joy.src = isMobile ? "./assets/images/happiness mobile.jpg" : "./assets/images/happiness pc.png";
    secret.appendChild(joy);

  } else{
      final.hidden = false;
      receipter();
  }
});

function receipter() {
  lastList.innerHTML = "";
  let sum = 0;
  receipt.forEach((item) => {
    const row = document.createElement("div");
    row.className = "row";
    const name = document.createElement("h2");
    name.textContent = item.items;
    const price = document.createElement("h2");
    price.textContent = Number(item.cost).toFixed(2);

    row.appendChild(name);
    row.appendChild(price);
    lastList.appendChild(row);
    sum += Number(item.cost);
  });
  const price = document.createElement("h2");
  let taxPercentage = (0.5 * sum).toFixed(2);
  price.textContent = taxPercentage;
  sum += Number(taxPercentage);
  tax.appendChild(price);
  summer.textContent = "TOTAL $" + sum.toFixed(2);
}
