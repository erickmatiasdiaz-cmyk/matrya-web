export const whatsappNumber = "56984795290";
export const whatsappDisplay = "+56 9 8479 5290";

export function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
