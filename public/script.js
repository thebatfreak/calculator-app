// BASIC CALCULATION
async function calculate() {
  let expr = document.getElementById("expr").value;

  let res = await fetch("/calculate", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ expression: expr })
  });

  let data = await res.json();
  document.getElementById("result").innerText = data.result;
}

// ADD INPUT
function add(val) {
  document.getElementById("expr").value += val;
}

// CLEAR
function clearInput() {
  document.getElementById("expr").value = "";
  document.getElementById("result").innerText = "";
}

// =======================
// 🔥 ADVANCED FUNCTIONS
// =======================

// nCr
async function nCr() {
  let n = prompt("Enter n:");
  let r = prompt("Enter r:");

  let res = await fetch("/ncr", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ n: Number(n), r: Number(r) })
  });

  let data = await res.json();
  document.getElementById("result").innerText = data.result;
}

// nPr
async function nPr() {
  let n = prompt("Enter n:");
  let r = prompt("Enter r:");

  let res = await fetch("/npr", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ n: Number(n), r: Number(r) })
  });

  let data = await res.json();
  document.getElementById("result").innerText = data.result;
}

// Integral
async function integral() {
  let expr = prompt("Enter function in x (example: x^2):");
  let a = prompt("Lower limit:");
  let b = prompt("Upper limit:");

  let res = await fetch("/integral", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      expr: expr,
      a: Number(a),
      b: Number(b)
    })
  });

  let data = await res.json();
  document.getElementById("result").innerText = data.result;
}
let chart;

function plotGraph() {
  let expr = document.getElementById("expr").value;

  let xValues = [];
  let yValues = [];

  for (let x = -10; x <= 10; x += 0.5) {
    try {
      let y = math.evaluate(expr, { x: x });
      xValues.push(x);
      yValues.push(y);
    } catch {
      yValues.push(null);
    }
  }

  let ctx = document.getElementById("graph").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: xValues,
      datasets: [{
        label: "f(x)",
        data: yValues,
        borderWidth: 2,
        fill: false
      }]
    }
  });
}

// MATRIX OPERATIONS

async function matrixAdd() {
  let A = prompt("Enter matrix A (e.g. [[1,2],[3,4]]):");
  let B = prompt("Enter matrix B:");

  let result = math.add(JSON.parse(A), JSON.parse(B));
  document.getElementById("result").innerText = JSON.stringify(result);
}

async function matrixMultiply() {
  let A = prompt("Enter matrix A:");
  let B = prompt("Enter matrix B:");

  let result = math.multiply(JSON.parse(A), JSON.parse(B));
  document.getElementById("result").innerText = JSON.stringify(result);
}

function matrixDet() {
  let A = prompt("Enter matrix:");

  let result = math.det(JSON.parse(A));
  document.getElementById("result").innerText = result;
}

function matrixInv() {
  let A = prompt("Enter matrix:");

  let result = math.inv(JSON.parse(A));
  document.getElementById("result").innerText = JSON.stringify(result);
}