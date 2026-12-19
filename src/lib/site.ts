export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || undefined;

const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
export const whatsappUrl = number ? `https://wa.me/${number}` : undefined;
