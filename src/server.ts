import http, { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const _dirname = path.dirname(fileURLToPath(import.meta.url));
const VIEWS_DIR = path.join(_dirname, "..", "views");

const PORT = 3000;

const server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    if (req.method === "GET" && req.url === "/") {
      const filePath = path.join(VIEWS_DIR, "index.html");
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "text/plain" });
          res.end("Internal Server Error");
          return;
        }

        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });

        res.end(data);
      });
    }

    if (req.method === "GET" && req.url === "/about") {
      const filePath = path.join(VIEWS_DIR, "about.html");
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "text/plain" });
          res.end("Internal Server Error");
          return;
        }

        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });

        res.end(data);
      });

      return;
    }

    const notFoundView = path.join(VIEWS_DIR, "404.html");
    res.writeHead(404, { "Content-Type": "text/plain" });
    fs.readFile(notFoundView, (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Internal Server Error");
        return;
      }

      res.writeHead(404, {
        "Content-Type": "text/html; charset=utf-8",
      });

      res.end(data);
    });
    return;
  },
);

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
