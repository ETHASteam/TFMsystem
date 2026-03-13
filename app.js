
function generate() {
let system = document.getElementById("system").value;
let location = document.getElementById("location").value;
let component = document.getElementById("component").value;
let count = document.getElementById("count").value;

let result = "";

for (let i=1;i<=count;i++) {
let num = String(i).padStart(2,'0');
result += "=" + system + "." + location + "-" + component + num + "\n";
}

document.getElementById("result").textContent = result;
}
