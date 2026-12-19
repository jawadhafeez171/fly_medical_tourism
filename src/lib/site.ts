/** Public address, without a final slash. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.flymedicaltourism.com";

const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
export const whatsappUrl = number ? `https://wa.me/${number}` : undefined;
