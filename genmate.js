const http = require("http");

const port = 5000;

const user = [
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

const server = http.createServer((req, res) => {
  console.log(`${req.url} ${req.method} ${req.headers}`);
  if (req.method === "GET") {
    if (req.url === "/") {
      res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
      res.end("Hi welcome to my teammate!");
    }
    if (req.url === "/user") {
      res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(user));
    }
    if (req.url === "/randomUser") {
      res.setHeader("content-type", "application/json; charset=utf-8");
      const randomNumber = Math.floor(Math.random() * user.length);

      res.end(JSON.stringify(user[randomNumber]));
    }
    if (req.url.startsWith("/users/")) {
      const param = Number(req.url.split("/")[2]);
      console.log(param);
      res.setHeader("Content-Type", "application/json");
      res.writeHead(200);
      res.write(JSON.stringify(users.find((e) => e.jsd_number === param)));
      res.end();
    }
  }
});

server.listen(port, () => {
  console.log(`server is running port ${port} 🌍`);
});
