import React, { useState } from "react";
import UrlStatsPage from "./Component/UrlStatsPage";
import "./index.css";
import "./style.css";

export default function App() {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [showStats, setShowStats] = useState(false);

  const handleShorten = () => {
    if (!url) {
      alert("Please enter a valid URL");
      return;
    }

    const expiryMinutes = validity ? parseInt(validity) : 30;
    const expiryTime = Date.now() + expiryMinutes * 60 * 1000;

    const mapping = {
      originalUrl: url,
      shortcode: shortcode || Math.random().toString(36).substring(2, 8),
      expiry: expiryTime,
    };

    setResult(`http://localhost:3000/${mapping.shortcode}`);
  };

  return (
    <div className="app-container">
      <h1>URL Shortener</h1>
      {!showStats ? (
        <div>
          <div className="url-shortener">
            <input
              type="text"
              placeholder="Enter a long URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="input-field"
            />
            <input
              type="text"
              placeholder="Validity (minutes)"
              value={validity}
              onChange={(e) => setValidity(e.target.value)}
              className="input-field"
            />
            <input
              type="text"
              placeholder="Custom Shortcode (optional)"
              value={shortcode}
              onChange={(e) => setShortcode(e.target.value)}
              className="input-field"
            />
            <button onClick={handleShorten} className="button">
              Shorten URL
            </button>
          </div>
          {result && (
            <div className="short-url">
              <p>Shortened URL:</p>
              <a href={result} target="_blank" rel="noopener noreferrer">
                {result}
              </a>
            </div>
          )}
          <button className="button" onClick={() => setShowStats(true)}>
            Go to URL Statistics
          </button>
        </div>
      ) : (
        <UrlStatsPage onBack={() => setShowStats(false)} />
      )}
    </div>
  );
}