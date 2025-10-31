import React, { useState } from "react";
import { generateImage } from "../lib/generator";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setError(null);

    if (!prompt.trim()) {
      setError("Please enter a prompt.");
      return;
    }

    setLoading(true);
    try {
      const url = await generateImage(prompt);
      setImageUrl(url);
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h2>AI Image Generator</h2>

      <textarea
        rows={4}
        style={{ width: "100%" }}
        placeholder="Describe the image you want to generate..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={handleGenerate} disabled={loading}>
          {loading ? "Generating..." : "Generate Image"}
        </button>
      </div>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}

      {imageUrl && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={imageUrl}
            alt="Generated"
            style={{ width: "100%", borderRadius: "8px" }}
          />
          <a
            href={imageUrl}
            download="generated-image.png"
            style={{ display: "block", marginTop: "10px" }}
          >
            Download Image
          </a>
        </div>
      )}
    </div>
  );
}
