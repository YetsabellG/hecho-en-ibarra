"use client";

import { useState } from "react";
import { Copy, Share2 } from "lucide-react";

export default function ShareProfileButton({ url }: { url: string }) {
  const [message, setMessage] = useState("");

  async function shareProfile() {
    const absoluteUrl = new URL(url, window.location.origin).toString();
    try {
      if (navigator.share) {
        await navigator.share({ title: "Mi emprendimiento en Hecho en Ibarra", url: absoluteUrl });
        setMessage("Perfil compartido.");
      } else {
        await navigator.clipboard.writeText(absoluteUrl);
        setMessage("Enlace copiado.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(absoluteUrl);
        setMessage("Enlace copiado.");
      } catch {
        setMessage("No se pudo copiar el enlace. Ábrelo y cópialo desde el navegador.");
      }
    }
  }

  return <div><button type="button" onClick={shareProfile} className="inline-flex items-center gap-2 rounded-full border border-[#eadbca] bg-[#fffdf9] px-5 py-3 text-sm font-bold text-[#891C20] hover:border-[#891C20]"><Share2 size={17}/><Copy size={15}/>Compartir o copiar enlace</button>{message && <p role="status" className="mt-2 text-sm text-[#6c7d68]">{message}</p>}</div>;
}
