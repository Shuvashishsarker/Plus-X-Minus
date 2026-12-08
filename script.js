let decrease = document.getElementById("decrease");
let reset = document.getElementById("reset");
let increase = document.getElementById("increase");
let h = document.getElementById("content");

let count = 0;
reset.onclick = () => {
  count = 0;
  h.textContent = count;
};
decrease.onclick = () => {
  count--;
  h.textContent = count;
};
increase.onclick = () => {
  count++;
  h.textContent = count;
};
