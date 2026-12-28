import { WORDS } from "./words.ts";
// Envia o código por e-mail. Se o aluno pedir novidades, a mesma mensagem traz o link de confirmação; só quem toca nele entra na lista (Brevo).
// O código e o e-mail passam por aqui e não são gravados no banco nem nos registros da função.
// Segredos (painel do Supabase, Edge Functions, Secrets): BREVO_API_KEY, MAIL_FROM, SITE_URL, BREVO_LIST_ID.
// Publicar com verify_jwt desligado: o formulário é público; quem protege é mail_gate (supabase-email.sql).
const env = (k: string) => Deno.env.get(k) ?? "";
const SITE = (env("SITE_URL") || "https://depaularodrigo.github.io/Rdp-English/").replace(/\/?$/, "/");
const ORIGINS = new Set([new URL(SITE).origin, "https://depaularodrigo.github.io"]);
// WORDS (words.ts) limita a mensagem às palavras do site: sem isso, alguém poderia enviar frases próprias a estranhos em nome do site.

const TXT = {
  pt: { subject: "Seu código do Four Words", hi: "Este é o seu código no Four Words:", how: "Digite estas quatro palavras no site, em qualquer aparelho, para voltar ao seu progresso.", open: "Abrir o Four Words", warn: "Quem tiver o código vê o seu progresso. Se você não pediu esta mensagem, ignore-a.", news: "Você também pediu para receber novidades sobre inglês. Para confirmar, toque aqui:", yes: "Confirmar" },
  en: { subject: "Your Four Words code", hi: "This is your Four Words code:", how: "Enter these four words on the site, on any device, to get back to your progress.", open: "Open Four Words", warn: "Anyone with the code can see your progress. If you did not ask for this message, ignore it.", news: "You also asked to receive news about English. To confirm, tap here:", yes: "Confirm" },
};

async function sha(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
async function gate(args: unknown): Promise<string> {
  let key = "";
  try { key = JSON.parse(env("SUPABASE_SECRET_KEYS")).default ?? ""; } catch { /* projeto só com a chave antiga */ }
  key ||= env("SUPABASE_SERVICE_ROLE_KEY");
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("ey")) headers.Authorization = "Bearer " + key;
  const r = await fetch(env("SUPABASE_URL") + "/rest/v1/rpc/mail_gate", { method: "POST", headers, body: JSON.stringify(args) });
  if (!r.ok) throw new Error("gate " + r.status);
  return await r.json();
}
async function brevo(path: string, body: unknown): Promise<boolean> {
  try {
    const r = await fetch("https://api.brevo.com/v3/" + path, {
      method: "POST", headers: { "api-key": env("BREVO_API_KEY"), "Content-Type": "application/json", accept: "application/json" },
      body: JSON.stringify(body), signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) console.error("brevo", path, r.status);   // só o número do erro: a resposta pode conter o e-mail
    await r.body?.cancel();
    return r.ok;
  } catch { console.error("brevo", path, "sem resposta"); return false; }
}

// Link de confirmação: o e-mail e o prazo vão cifrados no próprio link (AES-GCM), sem nada guardado no banco. Vale 7 dias.
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
async function linkKey() {
  const raw = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("confirmar|" + env("BREVO_API_KEY")));
  return await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function seal(email: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await linkKey(), new TextEncoder().encode(JSON.stringify([email, Date.now() + 7 * 864e5])));
  return b64(new Uint8Array([...iv, ...new Uint8Array(c)]));
}
async function unseal(tok: string): Promise<string | null> {
  try {
    const u = unb64(tok);
    const d = await crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, await linkKey(), u.slice(12));
    const [email, until] = JSON.parse(new TextDecoder().decode(d));
    return Date.now() < until ? email : null;
  } catch { return null; }
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  const cors: Record<string, string> = { Vary: "Origin" };
  if (ORIGINS.has(origin)) Object.assign(cors, { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Headers": "content-type, apikey", "Access-Control-Allow-Methods": "POST" });
  const out = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return out(405, { error: "metodo" });
  if (!ORIGINS.has(origin)) return out(403, { error: "origem" });
  if (!env("BREVO_API_KEY") || !env("MAIL_FROM")) return out(503, { error: "desligado" });

  let b: Record<string, unknown>;
  try { const s = await req.text(); if (s.length > 1000) throw 0; b = JSON.parse(s); if (!b || typeof b !== "object") throw 0; } catch { return out(400, { error: "pedido" }); }
  if (typeof b.confirm === "string") {
    const who = await unseal(b.confirm);
    if (!who) return out(400, { error: "link" });
    const ok = await brevo("contacts", { email: who, listIds: [Number(env("BREVO_LIST_ID"))], updateEnabled: true, emailBlacklisted: false });
    return ok ? out(200, { ok: true }) : out(502, { error: "envio" });
  }
  const code = String(b.code ?? ""), email = String(b.email ?? "").trim(), news = b.news === true;
  const w = code.split(" ");
  if (w.length !== 4 || !w.every((x) => WORDS.has(x))) return out(400, { error: "codigo" });
  if (email.length > 200 || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(email)) return out(400, { error: "email" });
  const canNews = news && !!env("BREVO_LIST_ID");
  const ip = req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";

  let g: string;
  try { g = await gate({ p_hash: await sha("english-practice:" + code), p_ip: ip, p_email: email, p_n: 1 }); }
  catch (e) { console.error(String(e)); return out(500, { error: "servidor" }); }
  if (g !== "ok") return out(g === "codigo" ? 400 : 429, { error: g });

  const t = TXT[b.lang === "en" ? "en" : "pt"];
  const link = canNews ? SITE + "#confirmar=" + await seal(email) : "";
  const sent = await brevo("smtp/email", {
    sender: { name: "Four Words", email: env("MAIL_FROM") }, to: [{ email }], subject: t.subject, tags: ["codigo"],
    textContent: `${t.hi}\n\n${code}\n\n${t.how}\n${SITE}\n\n${link ? `${t.news}\n${link}\n\n` : ""}${t.warn}`,
    htmlContent: `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#000;max-width:480px;margin:auto"><p>${t.hi}</p><p style="font-size:24px;font-weight:bold;background:#eae5e2;padding:18px;border-radius:10px;text-align:center">${code}</p><p>${t.how}</p><p><a href="${SITE}" style="color:#985734">${t.open}</a></p>${link ? `<p>${t.news} <a href="${link}" style="color:#985734">${t.yes}</a></p>` : ""}<p style="font-size:13px;color:#5b5852">${t.warn}</p></div>`,
  });
  if (!sent) return out(502, { error: "envio" });
  return out(200, { ok: true, news: canNews });
});
