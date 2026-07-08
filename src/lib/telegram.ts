type TgResponse = { ok: boolean; status?: number; delivered?: number; total?: number; skipped?: string };

export async function sendTelegramMessage(text: string): Promise<TgResponse> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const idsRaw = process.env.TELEGRAM_CHAT_IDS;
  if (!token || !idsRaw) return { ok: false, skipped: "no-creds" };

  const ids = idsRaw.split(",").map((s) => s.trim()).filter(Boolean);
  let delivered = 0;

  await Promise.all(
    ids.map(async (chat_id) => {
      try {
        const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id,
            text,
            parse_mode: "HTML",
            disable_web_page_preview: true,
          }),
        });
        if (r.ok) delivered += 1;
      } catch (e) {
        console.error("[telegram] send failed", chat_id, e);
      }
    }),
  );

  return { ok: delivered > 0, delivered, total: ids.length };
}
