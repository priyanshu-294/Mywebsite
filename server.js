const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

// USER ROUTE (pehle se hai)
app.get("/user/:handle", async (req, res) => {
  try {
    const handle = req.params.handle;

    const response = await axios.get(
      `https://codeforces.com/api/user.info?handles=${handle}`
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// ➕ NEW CONTEST ROUTE (ye add karna hai)
app.get("/contests", async (req, res) => {
  try {
    const response = await axios.get(
      "https://codeforces.com/api/contest.list"
    );

    const upcoming = response.data.result.filter(
      (c) => c.phase === "BEFORE"
    );

    res.json(upcoming);
  } catch (err) {
    res.status(500).json({ error: "Error fetching contests" });
  }
});

// SERVER START
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

app.get("/rating/:handle", async (req, res) => {
  try {
    const handle = req.params.handle;

    const response = await axios.get(
      `https://codeforces.com/api/user.rating?handle=${handle}`
    );

    res.json(response.data.result);
  } catch (err) {
    res.status(500).json({ error: "Error fetching rating" });
  }
});