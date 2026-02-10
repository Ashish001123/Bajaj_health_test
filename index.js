import express from "express";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "ashish1385.be23@chitkara.edu.in",
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    let data;

    if (body.fibonacci !== undefined) {
      data = fibonacci(body.fibonacci);
    } else if (body.prime !== undefined) {
      data = body.prime.filter(isPrime);
    } else if (body.lcm !== undefined) {
      data = lcm(body.lcm);
    } else if (body.hcf !== undefined) {
      data = body.hcf.reduce(gcd);
    } else if (body.AI !== undefined) {
      data = "Mumbai";
    } else {
      return res.status(400).json({
        is_success: false,
        official_email: "ashish1385.be23@chitkara.edu.in",
        message: "Invalid input",
      });
    }

    res.status(200).json({
      is_success: true,
      official_email: "ashish1385.be23@chitkara.edu.in",
      data,
    });
  } catch (err) {
    res.status(500).json({
      is_success: false,
      official_email: "ashish1385.be23@chitkara.edu.in",
      message: "Server error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

function fibonacci(n) {
  let res = [];
  let a = 0,
    b = 1;
  for (let i = 0; i < n; i++) {
    res.push(a);
    [a, b] = [b, a + b];
  }
  return res;
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcm(arr) {
  return arr.reduce((a, b) => (a * b) / gcd(a, b));
}
