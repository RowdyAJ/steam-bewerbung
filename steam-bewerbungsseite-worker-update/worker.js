const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

function isAdmin(request, env) {
  return Boolean(env.ADMIN_TOKEN) && request.headers.get("authorization") === `Bearer ${env.ADMIN_TOKEN}`;
}

async function api(request, env) {
  const url = new URL(request.url);
  if (url.pathname !== "/api/applications") return json({ error: "Not found" }, 404);

  if (request.method === "POST") {
    try {
      const x = await request.json();
      for (const key of ["name", "genres", "why"]) {
        if (typeof x[key] !== "string" || !x[key].trim()) return json({ error: `Feld fehlt: ${key}` }, 400);
      }
      if (x.name.length > 80 || x.genres.length > 250 || x.why.length > 1600) return json({ error: "Eingabe zu lang." }, 400);
      const id = crypto.randomUUID();
      const created = new Date().toISOString();
      await env.DB.prepare("INSERT INTO applications (id,name,profile,genres,library,frequency,teamplay,scenario,contribute,why,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, x.name.trim(), x.profile || "", x.genres.trim(), x.library || "", x.frequency || "", x.teamplay || "", x.scenario || "", x.contribute || "", x.why.trim(), created).run();
      return json({ ok: true, id }, 201);
    } catch {
      return json({ error: "Speichern fehlgeschlagen." }, 500);
    }
  }

  if (!isAdmin(request, env)) return json({ error: "Admin-Anmeldung fehlgeschlagen." }, 401);

  if (request.method === "GET") {
    const { results = [] } = await env.DB.prepare("SELECT * FROM applications ORDER BY created_at DESC").all();
    return json({ items: results });
  }
  if (request.method === "PATCH") {
    const x = await request.json();
    if (typeof x.id !== "string" || !Number.isInteger(x.score) || x.score < 0 || x.score > 15) return json({ error: "Ungültige Eingabe." }, 400);
    await env.DB.prepare("UPDATE applications SET score=? WHERE id=?").bind(x.score, x.id).run();
    return json({ ok: true });
  }
  if (request.method === "DELETE") {
    const id = url.searchParams.get("id");
    if (!id) return json({ error: "ID fehlt." }, 400);
    await env.DB.prepare("DELETE FROM applications WHERE id=?").bind(id).run();
    return json({ ok: true });
  }
  return json({ error: "Method not allowed" }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return api(request, env);
    return env.ASSETS.fetch(request);
  }
};
