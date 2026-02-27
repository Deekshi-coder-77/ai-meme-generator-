import { useState } from "react";

import { generateMeme } from "../api";

const tones = ["sarcastic", "dark", "wholesome"];

export default function MemeForm() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("sarcastic");
  const [meme, setMeme] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setError("");

    try {
      const data = await generateMeme({ topic, tone, template: "drake" });
      setMeme(data);
    } catch (err) {
      setError(err.response?.data?.error || "Unable to generate meme.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h1>AI Meme Generator</h1>
      <input
        value={topic}
        onChange={(event) => setTopic(event.target.value)}
        placeholder="Enter meme topic"
      />
      <select value={tone} onChange={(event) => setTone(event.target.value)}>
        {tones.map((toneOption) => (
          <option value={toneOption} key={toneOption}>
            {toneOption}
          </option>
        ))}
      </select>
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Meme"}
      </button>

      {error && <p>{error}</p>}

      {meme?.imageUrl && (
        <article>
          <h2>Caption</h2>
          <p>{meme.caption}</p>
          <img src={`${import.meta.env.VITE_API_URL || "http://localhost:5000"}${meme.imageUrl}`} alt="Generated meme" width="450" />
        </article>
      )}
    </section>
  );
}
