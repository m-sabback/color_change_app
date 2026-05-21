//let boxElm = document.querySelector(".counter_box");

let numElm = document.querySelector(".number");
let decrBtn = document.querySelector(".decrease_btn");
let incrBtn = document.querySelector(".increase_btn");
let resetBtn = document.querySelector(".reset_btn");
let i = 0;

// historyOfColor

let ulElm = document.querySelector(".last5Color");

function displayNum() {
  numElm.textContent = i;
  if (numElm.textContent == 0) {
    numElm.style.backgroundColor = `rgb(255, 255, 255)`;
  }
}

incrBtn.addEventListener("click", () => {
  increaseNumber();
  displayNum();
});

decrBtn.addEventListener("click", () => {
  decreaseNumber();
  displayNum();
});

resetBtn.addEventListener("click", () => {
  resetNumber();
  displayNum();
});

function increaseNumber() {
  i++;
  displayNum();
  changeColor();
  // displayHistoryOfColor();
}

function decreaseNumber() {
  if (i === 0) {
    i = 0;
    numElm.style.backgroundColor = `rgb(255, 255, 255)`;
    displayNum();
    //  displayHistoryOfColor();
  } else {
    i--;
    displayNum();
    changeColor();
    //  displayHistoryOfColor();
  }
}
function resetNumber() {
  i = 0;
  displayNum();
  //displayHistoryOfColor();
  numElm.style.backgroundColor = `rgb(255, 255, 255)`;
}

displayNum();

// color changer code.

function getRandomNumber() {
  return Math.floor(Math.random() * 255);
}

function getRandomColor() {
  let r = getRandomNumber(),
    g = getRandomNumber(),
    b = getRandomNumber();

  return `rgb(${r}, ${g}, ${b})`;
}

function changeColor() {
  numElm.style.backgroundColor = getRandomColor();
  let valueOfColor = numElm.style.backgroundColor;
  //historyOfColor(valueOfColor);
  //createElm(last5Color);
}

// color history.

/*let last5Color = [];

function historyOfColor(color) {
  last5Color.unshift(color);
}

function createElm(arr) {
  let newliElm = document.createElement("li");
  let newArr = arr.map((elm) => {
    newliElm.innerHTML = `<li>${elm}</li>`;
  });
  return newliElm;
}

function displayHistoryOfColor() {
  let x = createElm(last5Color);
  ulElm.append(x);
}*/
