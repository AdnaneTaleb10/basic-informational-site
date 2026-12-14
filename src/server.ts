import http, { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const _dirname = path.dirname(fileURLToPath(import.meta.url));
const VIEWS_DIR = path.join(_dirname, "..", "views");

const PORT = 3000;

const serveHtmlFile = (
  res: ServerResponse,
  filePath: string,
  statusCode: number,
) => {
  const pathToFile = path.join(VIEWS_DIR, filePath);
  fs.readFile(pathToFile, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
      return;
    }
    res.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8" });

    res.end(data);
  });
};

const server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    if (req.method === "GET" && req.url === "/") {
      serveHtmlFile(res, "index.html", 200);
      return;
    }

    if (req.method === "GET" && req.url === "/about") {
      serveHtmlFile(res, "about.html", 200);
      return;
    }

    if (req.method === "GET" && req.url === "/contact-me") {
      serveHtmlFile(res, "contact-me.html", 200);
      return;
    }

    serveHtmlFile(res, "404.html", 404);
    return;
  },
);

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
