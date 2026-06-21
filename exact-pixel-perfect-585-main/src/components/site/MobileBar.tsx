import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { site, whatsappLink } from "@/data/site";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-forest/10 bg-card shadow-[0_-4px_20px_-8px_rgba(0,0,0,0.15)] lg:hidden">
      <a
        href={`tel:${site.phone.replace(/\s/g, "")}`}
        className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-forest"
      >
        <Phone className="h-5 w-5" />
        Call
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center gap-1 border-x border-forest/10 py-2.5 text-xs font-medium text-[oklch(0.55_0.15_150)]"
      >
        <MessageCircle className="h-5 w-5" />
        WhatsApp
      </a>
      <Link
        to="/contact"
        className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-husk"
      >
        <FileText className="h-5 w-5" />
        Enquire
      </Link>
    </div>
  );
}
