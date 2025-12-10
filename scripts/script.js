/*
  Jared Schroeder
  script.js
  12/9/25
*/

function enlarge(targetObj) {
  var currSize = targetObj.clientWidth;
  
  targetObj.style.width = (currSize + 40) + "px";
};

function shrink(targetObj) {
  var currSize = targetObj.clientWidth;
  
  targetObj.style.width = (currSize - 40) + "px";
};

const sizes = document.querySelectorAll(".reSize");

sizes.forEach(elem => {
  elem.addEventListener("mouseenter", function() {
    enlarge(this);
  });
  
  elem.addEventListener("mouseleave", function() {
    shrink(this);
  });
});