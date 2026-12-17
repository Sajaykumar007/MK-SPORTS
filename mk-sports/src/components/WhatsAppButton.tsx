import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = '919876543210';
  const whatsappMessage = "Hello MK Sports! I'm interested in joining your academy.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-brand-neon rounded-full animate-ping opacity-30" />
        <div className="relative w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-glow-neon border border-white/20 transition-all duration-300 group-hover:scale-110">
          <MessageCircle className="w-7 h-7 text-white fill-white" />
        </div>

        <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="glass-card text-white text-xs font-semibold px-4 py-2 rounded-lg whitespace-nowrap shadow-xl">
            Chat with us on WhatsApp
          </div>
        </div>
      </div>
    </a>
  );
}
