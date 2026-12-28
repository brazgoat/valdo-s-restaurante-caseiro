// Horário de funcionamento: segunda a sábado, das 11:15 às 14:30 (horário de Brasília).
export const OPEN_MINUTES = 11 * 60 + 15;
export const CLOSE_MINUTES = 14 * 60 + 30;
export const HORARIO_TEXTO = "Segunda a sábado, das 11h15 às 14h30";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Sao_Paulo",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function isOpenAt(date: Date): boolean {
  const parts = formatter.formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  if (get("weekday") === "Sun") return false;
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  return minutes >= OPEN_MINUTES && minutes < CLOSE_MINUTES;
}
