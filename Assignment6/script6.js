let n = parseInt(prompt("Enter a positive integer:"));
let html = "<table border='1' cellspacing='0' cellpadding='5'>";
for (let i = 1; i <= n; i++) {
  html += "<tr>";
  for (let j = 1; j <= n; j++) {
    html += `<td>${i * j}</td>`;
  }
  html += "</tr>";
}
html += "</table>";
document.getElementById("table").innerHTML = html;