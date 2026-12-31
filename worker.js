const json = (data, status = 200) => new Response(JSON.stringify(data), {status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const norm = value => String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
async function hashToken(value) { const bytes = new TextEncoder().encode(norm(value)); const digest = await crypto.subtle.digest("SHA-256", bytes); return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join(""); }
async function ensureTokens(env) { await env.DB.prepare("CREATE TABLE IF NOT EXISTS invite_tokens (id TEXT PRIMARY KEY, token_hash TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL, used_at TEXT, used_by TEXT, revoked_at TEXT)").run(); }
function isAdmin(request, env) { return Boolean(env.ADMIN_TOKEN) && request.headers.get("authorization") === `Bearer ${env.ADMIN_TOKEN}`; }
function newCode() { const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; const b=new Uint8Array(12); crypto.getRandomValues(b); const s=[...b].map(x=>chars[x%chars.length]).join(""); return `GF-${s.slice(0,4)}-${s.slice(4,8)}-${s.slice(8,12)}`; }
async function api(request, env) {
  const url=new URL(request.url), path=url.pathname;
  if(path==="/api/token-check"&&request.method==="POST") { try { await ensureTokens(env); const {token}=await request.json(); const h=await hashToken(token); const row=await env.DB.prepare("SELECT id FROM invite_tokens WHERE token_hash=? AND used_at IS NULL AND revoked_at IS NULL").bind(h).first(); return row?json({ok:true}):json({error:"Der Token ist ungültig, wurde schon benutzt oder ist deaktiviert."},403); } catch { return json({error:"Token konnte nicht geprüft werden."},500); } }
  if(path==="/api/tokens") {
    if(!isAdmin(request,env)) return json({error:"Admin-Anmeldung fehlgeschlagen."},401);
    await ensureTokens(env);
    if(request.method==="GET") { const {results=[]}=await env.DB.prepare("SELECT id,created_at,used_at,used_by,revoked_at FROM invite_tokens ORDER BY created_at DESC LIMIT 100").all(); return json({items:results}); }
    if(request.method==="POST") { const token=newCode(), id=crypto.randomUUID(); await env.DB.prepare("INSERT INTO invite_tokens (id,token_hash,created_at) VALUES (?,?,?)").bind(id,await hashToken(token),new Date().toISOString()).run(); return json({id,token},201); }
    if(request.method==="DELETE") { const id=url.searchParams.get("id"); if(!id)return json({error:"ID fehlt."},400); await env.DB.prepare("UPDATE invite_tokens SET revoked_at=? WHERE id=? AND used_at IS NULL").bind(new Date().toISOString(),id).run(); return json({ok:true}); }
  }
  if(path!=="/api/applications") return json({error:"Not found"},404);
  if(request.method==="POST") {
    try { await ensureTokens(env); const x=await request.json(); for(const k of ["name","firstName","genres","why","accessToken"]) if(typeof x[k]!=="string"||!x[k].trim()) return json({error:`Feld fehlt: ${k}`},400); if(x.name.length>80||x.firstName.length>80||x.genres.length>250||x.why.length>1600) return json({error:"Eingabe zu lang."},400);
      const tokenHash=await hashToken(x.accessToken); const usedAt=new Date().toISOString(); const claim=await env.DB.prepare("UPDATE invite_tokens SET used_at=?,used_by=? WHERE token_hash=? AND used_at IS NULL AND revoked_at IS NULL").bind(usedAt,x.firstName.trim(),tokenHash).run(); if(!claim.meta||claim.meta.changes!==1) return json({error:"Dieser Token ist ungültig oder wurde bereits verwendet."},403);
      const id=crypto.randomUUID(), created=usedAt, profile=JSON.stringify({firstName:x.firstName.trim(),discord:(x.discord||"").trim(),steamProfile:(x.steamProfile||"").trim(),gameCount:(x.gameCount||"").trim(),ownedGames:(x.ownedGames||"").trim()});
      await env.DB.prepare("INSERT INTO applications (id,name,profile,genres,library,frequency,teamplay,scenario,contribute,why,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)").bind(id,x.name.trim(),profile,x.genres.trim(),JSON.stringify({questions:x.questions||[],answers:x.answers||{}}),x.frequency||"",x.teamplay||"", "", "", x.why.trim(),created).run(); return json({ok:true,id},201);
    } catch { return json({error:"Speichern fehlgeschlagen. Bitte Admins um Hilfe."},500); }
  }
  if(!isAdmin(request,env)) return json({error:"Admin-Anmeldung fehlgeschlagen."},401);
  if(request.method==="GET") { const {results=[]}=await env.DB.prepare("SELECT * FROM applications ORDER BY created_at DESC").all(); return json({items:results}); }
  if(request.method==="PATCH") { const x=await request.json(); if(typeof x.id!=="string"||!Number.isInteger(x.score)||x.score<0||x.score>15)return json({error:"Ungültige Eingabe."},400); await env.DB.prepare("UPDATE applications SET score=? WHERE id=?").bind(x.score,x.id).run(); return json({ok:true}); }
  if(request.method==="DELETE") { const id=url.searchParams.get("id"); if(!id)return json({error:"ID fehlt."},400); await env.DB.prepare("DELETE FROM applications WHERE id=?").bind(id).run(); return json({ok:true}); }
  return json({error:"Method not allowed"},405);
}
export default { async fetch(request,env) { const url=new URL(request.url); if(url.pathname.startsWith("/api/")) return api(request,env); return env.ASSETS.fetch(request); } };
