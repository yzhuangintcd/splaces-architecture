import { AtSign, Link2, Music2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="flex flex-col justify-between gap-6 border-t border-stone-300 px-6 py-8 text-xs uppercase tracking-[0.14em] text-stone-500 md:flex-row md:px-12">
      <p>© 2026 SPLACES Architecture Studio</p>
      <div className="flex gap-5">
        <a href="#facebook" aria-label="Facebook" className="hover:text-stone-950"><Link2 size={16} /></a>
        <a href="#instagram" aria-label="Instagram" className="hover:text-stone-950"><AtSign size={16} /></a>
        <a href="#tiktok" aria-label="TikTok" className="hover:text-stone-950"><Music2 size={16} /></a>
      </div>
    </footer>
  );
}