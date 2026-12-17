import { DIA_FECHAMENTO_ASSINATURAS } from "@/lib/site-config";

/**
 * Retorna o último dia útil (não sábado/domingo) do mês da data de referência.
 * Não considera feriados nacionais, só fins de semana.
 */
export function getLastBusinessDayOfMonth(referenceDate: Date = new Date()): Date {
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth();

  // Dia 0 do mês seguinte = último dia do mês atual
  const lastDay = new Date(year, month + 1, 0);

  const dayOfWeek = lastDay.getDay(); // 0 = domingo, 6 = sábado

  if (dayOfWeek === 0) {
    lastDay.setDate(lastDay.getDate() - 2); // domingo -> sexta
  } else if (dayOfWeek === 6) {
    lastDay.setDate(lastDay.getDate() - 1); // sábado -> sexta
  }

  return lastDay;
}

/**
 * Data de hoje no horário de Brasília (meia-noite), independente do fuso do
 * servidor (a Vercel roda em UTC).
 */
export function getTodayInSaoPaulo(now: Date = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);

  return new Date(get("year"), get("month") - 1, get("day"));
}

/**
 * Próxima data de envio: até o dia de fechamento, o último dia útil deste mês;
 * depois dele, o último dia útil do mês seguinte.
 */
export function getNextShipmentDate(today: Date = getTodayInSaoPaulo()): Date {
  const reference =
    today.getDate() > DIA_FECHAMENTO_ASSINATURAS
      ? new Date(today.getFullYear(), today.getMonth() + 1, 1)
      : today;

  return getLastBusinessDayOfMonth(reference);
}

/**
 * Formata uma data como "26 de fevereiro de 2027", em português.
 */
export function formatDateExtenso(date: Date): string {
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

  return formatted;
}
