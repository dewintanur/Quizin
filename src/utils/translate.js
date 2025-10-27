export async function translateText(text, target = "id") {
  try {
    const res = await fetch("http://localhost:5000/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target }),
    });

    if (!res.ok) throw new Error("Gagal terjemahkan teks");
    const data = await res.json();
    return data.translatedText;
  } catch (err) {
    console.error("❌ Gagal translate:", err);
    return text;
  }
}
