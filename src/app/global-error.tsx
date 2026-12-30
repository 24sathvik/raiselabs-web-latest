"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main style={{ minHeight: "100vh", display: "grid", placeContent: "center", textAlign: "center", gap: 16, fontFamily: "sans-serif" }}>
          <h1>Something went wrong</h1>
          <p>Please try again, or call us on +91 9177770365.</p>
          <button onClick={reset}>Try again</button>
        </main>
      </body>
    </html>
  );
}
