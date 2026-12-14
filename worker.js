const ALLOW = "https://ilfanhamdi.github.io";
const TARGETS = { turath: "https://api.turath.io", shamela: "https://mcp.shamela.ws" };

export default {
  async fetch(r) {
    const c = {
      "Access-Control-Allow-Origin": ALLOW,
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version",
      "Access-Control-Expose-Headers": "Mcp-Session-Id"
    };
    if (r.method === "OPTIONS") return new Response(null, { status: 204, headers: c });
    const o = r.headers.get("Origin");
    if (o && o !== ALLOW) return new Response("Forbidden", { status: 403, headers: c });
    const u = new URL(r.url);
    const [, key, ...rest] = u.pathname.split("/");
    const t = TARGETS[key];
    if (!t) return new Response("Not found", { status: 404, headers: c });
    const q = new Request(t + "/" + rest.join("/") + u.search, r);
    q.headers.delete("Origin");
    const p = await fetch(q);
    const h = new Headers(p.headers);
    for (const k in c) h.set(k, c[k]);
    return new Response(p.body, { status: p.status, headers: h });
  }
};
