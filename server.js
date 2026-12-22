const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = Number(process.env.PORT) || 3000;
const publicDir = path.join(__dirname, "public");
const notes = [
  { id: 1, title: "Ship the landing page", done: true },
  { id: 2, title: "Write the launch post", done: false },
  { id: 3, title: "Invite the beta list", done: false },
];

function send(res, status, body, type = "application/json") {
  res.writeHead(status, { "content-type": type });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function route(req, res) {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/notes") return send(res, 200, notes);
  if (url.pathname === "/api/stats") {
    // Bug on purpose: `done` is misspelled, so this throws and the API answers 500.
    const open = notes.filter((n) => !n.dnoe.valueOf()).length;
    return send(res, 200, { open, total: notes.length });
  }
  if (url.pathname === "/healthz") return send(res, 200, { ok: true });
  const rel = url.pathname === "/" ? "index.html" : path.normalize(url.pathname).replace(/^[/\\]+/, "");
  const file = path.join(publicDir, rel);
  if (!file.startsWith(publicDir)) return send(res, 404, { error: "not found" });
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, { error: "not found" });
    const type = file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "text/javascript" : "text/html";
    send(res, 200, data, type);
  });
}

http
  .createServer((req, res) => {
    try {
      route(req, res);
    } catch (err) {
      console.error(err);
      send(res, 500, { error: "Internal Server Error" });
    }
  })
  .listen(port, () => console.log(`notes-demo listening on ${port}`));
