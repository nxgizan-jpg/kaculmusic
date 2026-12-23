// Vercel serverless function scaffold.
// API key lagu hanya dibaca di server melalui Environment Variables.
// Tambahkan EPIDEMIC_API_KEY di Vercel → Project → Settings → Environment Variables.
// PENTING: masukkan endpoint API resmi dan format request sesuai dokumentasi penyedia.
// Jangan menebak endpoint API provider; bagian fetch di bawah sengaja berupa TODO.
export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.EPIDEMIC_API_KEY;
  if (!apiKey) {
    // Frontend akan memakai lagu demo dari settings.js selama backend belum dikonfigurasi.
    return res.status(200).json({ songs: [], mode: "demo", message: "Set EPIDEMIC_API_KEY dan hubungkan endpoint resmi." });
  }

  // TODO: Hubungkan ke API resmi sesuai dokumentasi penyedia lagu.
  // Contoh pola (bukan endpoint nyata):
  // const upstream = await fetch("OFFICIAL_API_ENDPOINT_FROM_PROVIDER_DOCS", {
  //   headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" }
  // });
  // if (!upstream.ok) return res.status(502).json({ error: "Penyedia lagu sedang bermasalah." });
  // const providerData = await upstream.json();
  // return res.status(200).json({ songs: mapProviderResponseToSongSchema(providerData) });

  return res.status(501).json({
    error: "API key sudah tersedia di server, tetapi endpoint resmi belum dikonfigurasi.",
    hint: "Lengkapi api/songs.js berdasarkan dokumentasi API resmi. Jangan kirim key ke frontend."
  });
}
