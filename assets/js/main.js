
document.querySelector(".light-mood").onclick = function() {
  document.querySelector("body").classList.remove("dark");
};


document.querySelector(".dark-mood").onclick = function() {
  document.querySelector("body").classList.add("dark");
};
