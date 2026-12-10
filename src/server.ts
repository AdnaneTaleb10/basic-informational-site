import http, { IncomingMessage, ServerResponse } from "node:http";

const PORT = 3000;

const server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    console.log(req.method);
    console.log(req.url);
  },
);

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
