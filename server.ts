const root = import.meta.dir;
const port = 4173;

Bun.serve({
  hostname: "127.0.0.1",
  port,
  fetch(req) {
    const path = new URL(req.url).pathname;
    if (path === "/" || path === "/index.html") {
      return new Response(Bun.file(`${root}/index.html`), {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Glyph running at http://127.0.0.1:${port}`);
