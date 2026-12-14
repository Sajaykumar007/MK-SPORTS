import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  // ⚠️ IMPORTANT: Unga actual WhatsApp number ku maathunga
  // Format: countrycode + number (no +, no spaces)
  // Example: 919876543210
  const whatsappNumber = "919876543210";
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
        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-30"></div>
        
        {/* Button */}
        <div className="relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
          <MessageCircle className="w-7 h-7 text-white fill-white" />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="bg-brand-black border border-white/10 text-white text-xs font-semibold px-4 py-2 rounded whitespace-nowrap shadow-xl">
            Chat with us on WhatsApp
            <div className="absolute top-full right-6 w-2 h-2 bg-brand-black border-r border-b border-white/10 transform rotate-45 -mt-1"></div>
          </div>
        </div>
      </div>
    </a>
  );
}