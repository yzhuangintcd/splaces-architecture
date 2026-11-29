import { Mail } from "lucide-react";
import { contact } from "@/data/siteData";

// Social icons removed until real profile links exist. To add one later, e.g. Instagram:
// <a href="https://instagram.com/<handle>" target="_blank" rel="noopener noreferrer" aria-label="Instagram">…</a>
export default function Footer() {
  return (
    <footer className="flex flex-col justify-between gap-6 border-t border-stone-300 px-6 py-8 text-xs uppercase tracking-[0.14em] text-stone-500 md:flex-row md:px-12">
      <p>© 2026 SPLACES Architecture Studio</p>
      <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 normal-case tracking-[0.08em] hover:text-stone-950">
        <Mail size={16} /> {contact.email}
      </a>
    </footer>
  );
}
