export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const api = `https://api.telegram.org/bot${env.BOT_TOKEN}`;
    const secret = env.BOT_TOKEN.replace(/[^A-Za-z0-9]/g, "");

    if (url.pathname === "/setup") {
      const r = await fetch(`${api}/setWebhook?url=${url.origin}&secret_token=${secret}`);
      return new Response(await r.text());
    }
    if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== secret)
      return new Response("Bot dey alive");

    const { message } = await req.json();
    if (message?.text) {
      const t = message.text.toLowerCase();
      let reply = "Send 'menu' or 'order'.";
      if (t === "/start") reply = "Welcome! Send 'menu' or 'order'.";
      else if (t.includes("menu")) reply = "Catfish, Assorted, Ponmo, Peppered meat, Zobo.";
      else if (t.includes("order")) reply = "Order here: https://taste-republic-ng.lowkeyhardasl.workers.dev";
      await fetch(`${api}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: message.chat.id, text: reply }),
      });
    }
    return new Response("ok");
  },
};
