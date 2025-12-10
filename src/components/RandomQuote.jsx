// Miniprojects4: Random Quote Generator

import React, { useEffect, useState } from "react";

function RandomQuoteGenerator() {
  const [quote, setQuote] = useState("");

  const fetchQuote = async () => {
    try {
      const response = await fetch("https://dummyjson.com/quotes/random");
      const data = await response.json();
      setQuote(`${data.quote} — ${data.author}`);
    } catch (error) {
      setQuote("Failed to fetch quote. Check your internet or API URL.");
      console.error("Error fetching quote:", error);
    }
  };

  useEffect(() => {
    fetchQuote();  
    const interval = setInterval(fetchQuote, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px", width: "500px" }}>
      <h2>Random Quote Generator</h2>

      <div
        style={{
          padding: "20px",
          background: "#9ac2e7ff",
          borderRadius: "8px",
          fontSize: "18px",
          fontStyle: "italic",
          boxShadow: "0 0 10px #e9aaaaff",
        }}
      >
        {quote}
      </div>
    </div>
  );
}

export default RandomQuoteGenerator;
