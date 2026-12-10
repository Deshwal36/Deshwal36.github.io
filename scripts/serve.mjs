import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const root = resolve(process.argv[3] ?? "out");
const port = Number(process.argv[2] ?? 4173);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

await stat(resolve(root, "index.html"));

createServer(async (request, response) => {
  if (!["GET", "HEAD"].includes(request.method)) {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let path;
  try {
    const url = new URL(request.url, "http://localhost");
    path = resolve(root, "." + decodeURIComponent(url.pathname));
    if (path !== root && !path.startsWith(root + sep))
      throw new Error("Invalid path");
  } catch {
    response.writeHead(400).end();
    return;
  }

  let status = 200;
  let file;
  try {
    if ((await stat(path)).isDirectory()) path = resolve(path, "index.html");
    file = await stat(path);
    if (!file.isFile()) throw new Error("Not a file");
  } catch {
    status = 404;
    path = resolve(root, "404.html");
    file = await stat(path).catch(() => undefined);
  }

  if (!file) {
    response.writeHead(status).end();
    return;
  }

  response.writeHead(status, {
    "Content-Type":
      (path === resolve(root, "feed.xml")
        ? "application/rss+xml; charset=utf-8"
        : types[extname(path)]) ?? "application/octet-stream",
    "Content-Length": file.size,
    "X-Content-Type-Options": "nosniff",
  });
  if (request.method === "HEAD") {
    response.end();
  } else {
    const stream = createReadStream(path);
    stream.on("error", () => response.destroy());
    stream.pipe(response);
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Serving ${root} at http://127.0.0.1:${port}`);
});
