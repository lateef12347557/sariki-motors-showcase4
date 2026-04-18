import { whatsappLink } from "@/lib/cars";
import { useSettings } from "@/lib/useSettings";
import { MessageCircle } from "lucide-react";

export function WhatsAppFab({ message }: { message?: string }) {
  const settings = useSettings();
  const msg = message ?? `Hello ${settings.brand_name}, I'd like to enquire.`;
  return (
    <a
      href={whatsappLink(msg, settings.whatsapp_number)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 bg-whiskey text-espresso pl-4 pr-5 py-3 shadow-elegant hover:bg-whiskey-glow transition-all duration-300"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="size-5" strokeWidth={2.2} />
      <span className="text-[11px] tracking-[0.2em] uppercase font-medium hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
