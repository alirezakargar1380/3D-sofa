export function fNumber(value: number): string {
  return value.toLocaleString('fa-IR');
}

export function fToman(value: number): string {
  return `${fNumber(value)} تومان`;
}

export function fCompact(value: number): string {
  return value.toLocaleString('fa-IR', { notation: 'compact', maximumFractionDigits: 1 });
}
