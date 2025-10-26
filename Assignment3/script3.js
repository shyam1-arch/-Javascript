let a = parseFloat(prompt("Enter side a:"));
let b = parseFloat(prompt("Enter side b:"));
let c = parseFloat(prompt("Enter side c:"));
let result = "";
if (a === b && b === c) {
  result = "Equilateral triangle";
} else if (a === b || b === c || a === c) {
  result = "Isosceles triangle";
} else {
  result = "Scalene triangle";
}
document.getElementById("result").innerHTML = `The triangle is <b>${result}</b>.`;