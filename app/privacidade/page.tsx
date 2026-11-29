"use client";

import { useEffect } from "react";

export default function PrivacidadePage() {
  useEffect(() => {
    window.location.replace("/");
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-white text-ink">
      <meta httpEquiv="refresh" content="0;url=/" />
      <p className="text-sm text-ink-muted">Redirecionando para o início...</p>
    </main>
  );
}
