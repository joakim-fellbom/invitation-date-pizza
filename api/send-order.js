export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { base, ingredients } = req.body || {};
  if (!["Crème fraîche", "Sauce tomate"].includes(base) || !Array.isArray(ingredients)) {
    return res.status(400).json({ error: "Commande invalide" });
  }
  if (ingredients.length > 60 || ingredients.some(x => typeof x !== "string" || x.length > 80)) {
    return res.status(400).json({ error: "Sélection invalide" });
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(500).json({ error: "Configuration email manquante" });

  const safe = s => s.replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
  const list = ingredients.length
    ? ingredients.map(x => `<li>${safe(x)}</li>`).join("")
    : "<li>Aucun supplément sélectionné</li>";

  const html = `
    <div style="font-family:Arial,sans-serif;color:#332a23;max-width:620px;margin:auto;background:#fffaf0;padding:28px;border-radius:16px">
      <p style="color:#46634a;letter-spacing:3px;font-size:12px;font-weight:bold">NUOVA ORDINAZIONE • 16 DICEMBRE 2026</p>
      <h1 style="color:#b8322b">🍕 Une commande pour le chef Joakim !</h1>
      <p>Ciao Joakim,</p>
      <p>Shainez vient de valider sa commande pour votre soirée pizza du <strong>mercredi 16 décembre à 19h</strong>.</p>
      <div style="background:#f7efdf;padding:18px;border-radius:12px">
        <h2 style="margin-top:0">La composition</h2>
        <p><strong>Base :</strong> ${safe(base)}</p>
        <p><strong>Ingrédients :</strong></p><ul>${list}</ul>
      </div>
      <p><strong>📍 Adresse du date :</strong><br>41 cours de Vincennes, Paris</p>
      <p style="margin-top:24px">Consigne de la cliente : préparer cette pizza avec beaucoup d'amour, une pincée de bonne humeur et surtout ne pas oublier le dessert. ❤️</p>
      <p>Grazie mille,<br><strong>Le service des commandes de Shainez</strong></p>
    </div>`;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "Date Pizza <onboarding@resend.dev>",
        to: ["joakimfellbom@gmail.com"],
        cc: ["shainez.sellami@icloud.com"],
        subject: "🍕 Nouvelle commande — Pizza du 16 décembre",
        html
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: "Le service email a refusé l'envoi", details: data });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ error: "Erreur du service email" });
  }
}
