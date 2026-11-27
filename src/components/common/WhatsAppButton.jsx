import WhatsAppIcon from './WhatsAppIcon';

const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || '+919111221331').replace(/\D/g, '');

export default function WhatsAppButton({ productName }) {
  const getMessage = () => {
    if (productName) {
      return `Hello A & H MEDICARE, I am interested in ${productName}. Please share product details, availability and quotation.`;
    }
    return 'Hello A & H MEDICARE, I am interested in your products. Please share product details, availability and quotation.';
  };

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(getMessage())}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={productName ? `WhatsApp enquiry for ${productName}` : 'WhatsApp enquiry'}
      className="
        fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#21B6D7] 
        text-white flex items-center justify-center shadow-[0_8px_24px_-6px_rgba(33,182,215,0.4)] 
        smooth-transition hover:scale-110 hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2
        md:w-16 md:h-16 md:bottom-8 md:right-8
        transition-all duration-300
      "
    >
      <WhatsAppIcon size={28} strokeWidth={2.5} />
    </a>
  );
}
