const express = require("express");
const math = require("mathjs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// Evaluate expressions
app.post("/calculate", (req, res) => {
    try {
        const result = math.evaluate(req.body.expression);
        res.json({ result });
    } catch {
        res.json({ result: "Error" });
    }
});

// nCr
app.post("/ncr", (req, res) => {
    const { n, r } = req.body;
    const result = math.combinations(n, r);
    res.json({ result });
});

// nPr
app.post("/npr", (req, res) => {
    const { n, r } = req.body;
    const result = math.permutations(n, r);
    res.json({ result });
});

// Definite Integral (numerical)
app.post("/integral", (req, res) => {
    const { expr, a, b } = req.body;

    const f = x => math.evaluate(expr, { x });

    let sum = 0;
    let steps = 1000;
    let dx = (b - a) / steps;

    for (let i = 0; i < steps; i++) {
        sum += f(a + i * dx) * dx;
    }

    res.json({ result: sum });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});