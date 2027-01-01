import { MessageCircle, Phone } from "lucide-react";
import { siteData } from "@/lib/site-data";

export function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href={siteData.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Nishita on WhatsApp">
      <MessageCircle size={21} strokeWidth={1.7} />
      <Phone className="whatsapp-phone" size={10} strokeWidth={2.3} />
    </a>
  );
}
