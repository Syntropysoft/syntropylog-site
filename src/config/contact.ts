/**
 * Contacto del estudio. Vive acá y no en un componente: es un dato personal y
 * el repo prohíbe escribirlo como literal en el JSX.
 *
 * Solo dígitos, con código de país y sin "+" (ej. 5491112345678).
 * `null` = todavía no cargado: los botones de WhatsApp no se renderizan, en vez
 * de publicar un link roto.
 */
export const WHATSAPP_NUMBER: string | null = '5491144378352';

const WHATSAPP_FORMAT = /^\d{8,15}$/;

/** Link de WhatsApp con el mensaje ya escrito, o `null` si no hay un número válido. Pura. */
export function whatsappHref(text: string, number: string | null = WHATSAPP_NUMBER): string | null {
  if (!number || !WHATSAPP_FORMAT.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** El perfil profesional de quien hace el estudio: el pie y «Quién lo hace» lo enlazan. */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/gabriel-alejandro-gomez-652a5111/';
