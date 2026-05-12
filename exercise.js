const express = require("express");

const cors = require("cors");

const app = express();

app.use(cors());
const port = 4444;
const secret_user = [
  {
    name: "Winner",
    lastname: "001",
    position: "Dev",
    lastName: "Steve",
  },
  {
    name: "Bank",
    lastname: "002",
    position: "Programmer",
    lastName: "Billie",
  },
  {
    name: "Jolyn",
    lastname: "003",
    position: "DJ",
    lastName: "Starchaser",
  },
  {
    name: "Johnny",
    lastname: "004",
    position: "FBI",
    lastName: "English",
  },
  {
    name: "Van Dark Fong",
    lastname: "005",
    position: "Comedy",
    lastName: "เ ก เ ร",
  },
];

app.get("/", (req, res) => {
  res.send("hello johnny");
});

app.get("/users", (req, res) => {
  res.send(secret_user);
});

app.listen(port, () => {
  console.log("server is running on:", port, "good to see you");
});
