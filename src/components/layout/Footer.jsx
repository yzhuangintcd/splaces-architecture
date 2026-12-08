import { ArrowUpRight, Mail } from "lucide-react";
import { contact } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="flex flex-col justify-between gap-6 border-t border-stone-300 px-6 py-8 text-xs uppercase tracking-[0.14em] text-stone-500 md:flex-row md:items-center md:px-12">
      <p>© 2026 SPLACES Architecture Studio</p>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        {contact.social.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-stone-950">
            {label} <ArrowUpRight size={13} />
          </a>
        ))}
        <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 normal-case tracking-[0.08em] hover:text-stone-950">
          <Mail size={16} /> {contact.email}
        </a>
      </div>
    </footer>
  );
}
