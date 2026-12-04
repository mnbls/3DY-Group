// TODO: isi dengan kontak resmi 3DY Group.
// Nomor WhatsApp dalam format internasional tanpa "+" atau spasi, mis. "6281234567890".
export const WHATSAPP_NUMBER = ""
export const SALES_EMAIL = ""

/** Link WhatsApp dengan pesan terisi. Kosong bila nomor belum diatur. */
export function whatsappLink(message: string) {
  if (!WHATSAPP_NUMBER) return ""
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
