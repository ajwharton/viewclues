const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/subscribe") {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204 });
      }
      if (request.method !== "POST") {
        return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
      }

      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ ok: false, error: "Invalid JSON payload" }, 400);
      }

      const rawEmail = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
      if (!rawEmail || rawEmail.length > 254 || !EMAIL_RE.test(rawEmail)) {
        return jsonResponse({ ok: false, error: "Please enter a valid email address." }, 400);
      }

      const locale = body?.locale === "fr" ? "fr" : "en";
      const sourcePath =
        typeof body?.sourcePath === "string" ? body.sourcePath.slice(0, 120) : "/";

      try {
        const result = await env.WAITLIST_DB.prepare(
          "INSERT OR IGNORE INTO subscribers (email, locale, source_path) VALUES (?1, ?2, ?3)"
        )
          .bind(rawEmail, locale, sourcePath)
          .run();

        const alreadySubscribed = (result.meta?.changes ?? 0) === 0;
        console.log(
          JSON.stringify({
            event: "waitlist_subscribe",
            locale,
            sourcePath,
            alreadySubscribed,
          })
        );

        return jsonResponse({ ok: true, alreadySubscribed }, 200);
      } catch (err) {
        console.error(
          JSON.stringify({
            event: "waitlist_subscribe_error",
            message: err instanceof Error ? err.message : String(err),
          })
        );
        return jsonResponse({ ok: false, error: "Could not save your signup. Please try again." }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
