// Lê a imagem de um comprovante com a API da Anthropic. A chave fica só no servidor (secret ANTHROPIC_API_KEY).
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { image, categorias } = await req.json();
    if (!image || String(image).length > 6_000_000) throw new Error("imagem inválida");
    const prompt =
      "Você lê comprovantes de pagamento brasileiros (Pix, cartão de débito ou crédito, nota, recibo). Responda somente com um objeto JSON com as chaves: tipo (g para gasto, r para dinheiro recebido), valor (número em reais com ponto decimal), data (AAAA-MM-DD ou null), descricao (nome curto do estabelecimento ou destinatário, até 40 caracteres), categoria (exatamente uma destas: " +
      (categorias || []).join(", ") +
      "), pagamento (Pix, Débito, Crédito, Dinheiro ou null). Pix enviado é gasto e Pix recebido é entrada. Se não houver valor legível, use valor null.";
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": Deno.env.get("ANTHROPIC_API_KEY") ?? "",
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: Deno.env.get("MODEL") ?? "claude-sonnet-4-6",
        max_tokens: 400,
        messages: [{ role: "user", content: [
          { type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } },
          { type: "text", text: prompt },
        ] }],
      }),
    });
    const j = await r.json();
    const txt = (j.content ?? []).map((c: { text?: string }) => c.text ?? "").join("");
    const out = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
    return new Response(JSON.stringify(out), { headers: { ...cors, "content-type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400, headers: { ...cors, "content-type": "application/json" } });
  }
});
