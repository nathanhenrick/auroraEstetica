/** "2026-12-14" vira "14 de dezembro de 2026". Meio-dia para o fuso não trocar o dia. */
export const dataPorExtenso = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

/** Data de hoje no formato do campo de data ("2026-12-14"), no horário do computador. */
export const hojeIso = (agora = new Date()) => agora.toLocaleDateString('sv-SE')
