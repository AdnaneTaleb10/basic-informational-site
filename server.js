import http from "http";
import fs from "fs";

function serveFile(filePath, statusCode, res, contentType = "text/html") {
  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      res.writeHead(500, {
        "Content-Type": "text/plain",
      });

      return res.end("Internal Server Error");
    }

    res.writeHead(statusCode, {
      "content-type": contentType,
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    serveFile("./views/index.html", 200, res);
  } else if (req.url === "/about" && req.method === "GET") {
    serveFile("./views/routes/about.html", 200, res);
  } else if (req.url === "/contact-me" && req.method === "GET") {
    serveFile("./views/routes/contact-me.html", 200, res);
  } else if (req.url === "/styles/style.css" && req.method === "GET") {
    serveFile("./styles/style.css", 200, res, "text/css");
  } else {
    serveFile("./views/routes/404.html", 404, res);
  }
});

server.listen(3000, () => console.log("Server is running!"));
