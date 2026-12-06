"use client";
import { Button } from "@mantine/core";

import { useState } from "react";

export default function HomePage() {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function checkBackend() {
    setLoading(true);
    setResponse("");

    try {
      const result = await fetch("/api/health");
      const body = await result.text();

      if (!result.ok) {
        throw new Error(`Request failed (${result.status}): ${body}`);
      }

      setResponse(body);
    } catch (error) {
      setResponse(error instanceof Error ? error.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <Button type="button" onClick={checkBackend} disabled={loading}>
        {loading ? "Checking…" : "Check backend health"}
      </Button>
      {response && <p role="status">Backend response: {response}</p>}
    </main>
  );
}
