const express = require("express");

const app = express();
const port = 4565;
const genmate_c = [
  {
    name: "Winner",
    jsd_number: 1,
    id: 1,
  },
  {
    name: "Bank",
    jsd_number: 3,
    id: 2,
  },
  {
    name: "Joe",
    jsd_number: 10,
    id: 3,
  },
  {
    name: "Ong",
    jsd_number: 11,
    id: 4,
  },
  {
    name: "Prem",
    jsd_number: 23,
    id: 5,
  },
  {
    name: "Fong",
    jsd_number: 36,
    id: 6,
  },
];

app.get("/", (req, res) => {
  res.send("hello johnny");
});

app.get("/users", (req, res) => {
  res.send(genmate_c);
});

app.listen(port, () => {
  console.log("server is running on:", port, "good to see you");
});
