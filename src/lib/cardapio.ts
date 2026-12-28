export const CARDAPIO_SEMANAL = [
  { dia: "Segunda-feira", weekday: "Mon", pratos: ["Estrogonofe", "Dobradinha"] },
  { dia: "Terça-feira", weekday: "Tue", pratos: ["Parmegiana", "Purê de batata"] },
  { dia: "Quarta-feira", weekday: "Wed", pratos: ["Rabada com agrião", "Pirão da rabada"] },
  { dia: "Quinta-feira", weekday: "Thu", pratos: ["Lasanha"] },
  { dia: "Sexta-feira", weekday: "Fri", pratos: ["Feijoada"] },
] as const;

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Sao_Paulo",
  weekday: "short",
});

export function diaEspecialAt(date: Date) {
  const weekday = formatter.format(date);
  return CARDAPIO_SEMANAL.find((item) => item.weekday === weekday);
}
