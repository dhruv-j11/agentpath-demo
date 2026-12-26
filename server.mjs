// Serves site/ on 127.0.0.1:4391 for the Playwright test.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const root = join(import.meta.dirname, "site");
const files = { "/": "index.html", "/checkout.js": "checkout.js", "/checkout.css": "checkout.css" };
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };

createServer(async (request, response) => {
  const name = files[new URL(request.url, "http://localhost").pathname];
  if (!name) return response.writeHead(404).end("Not found");
  response.writeHead(200, { "content-type": types[extname(name)] }).end(await readFile(join(root, name)));
}).listen(4391, "127.0.0.1");
