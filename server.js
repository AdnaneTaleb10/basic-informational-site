import http from "http";
import fs from "fs";

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    fs.readFile("./views/index.html", "utf-8", (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end();
        return;
      }

      res.writeHead(200, {
        "content-type": "text/html",
      });
      res.end(data);
    });
  } else if (req.url === "/about" && req.method === "GET") {
    fs.readFile("./views/routes/about.html", "utf-8", (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end();
        return;
      }

      res.writeHead(200, {
        "content-type": "text/html",
      });
      res.end(data);
    });
  } else if (req.url === "/contact-me" && req.method === "GET") {
    fs.readFile("./views/routes/contact-me.html", "utf-8", (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end();
        return;
      }

      res.writeHead(200, {
        "content-type": "text/html",
      });
      res.end(data);
    });
  } else {
    fs.readFile("./views/routes/404.html", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, {
          "Content-Type": "text/plain",
        });

        res.end("Internal Server Error");
        return;
      }

      res.writeHead(404, {
        "content-type": "text/html",
      });
      res.end(data);
    });
  }
});

server.listen(3000, () => console.log("Server is running!"));
