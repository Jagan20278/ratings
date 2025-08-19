export function normalize(str = "") {
  return str.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}
