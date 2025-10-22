export function formatNumberIN(value, fractionDigits = 0) {
  if (value === null || value === undefined || isNaN(value)) return '0';
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: fractionDigits,
  }).format(Number(value));
}

// Raw numbers are in Crores; many views show "K Cr" by dividing by 100
export function formatThousandsOfCr(rawValue, fractionDigits = 0) {
  const kCr = Number(rawValue) / 100;
  return `₹${formatNumberIN(kCr, fractionDigits)} K Cr`;
}

export function formatKCr(value, fractionDigits = 0) {
  return `₹${formatNumberIN(value, fractionDigits)} K Cr`;
}

export function formatPercent(value, fractionDigits = 1) {
  const num = Number(value) || 0;
  return `${num.toFixed(fractionDigits)}%`;
}

export function truncateLabel(label, max = 14) {
  if (!label) return '';
  return label.length > max ? `${label.slice(0, max - 1)}…` : label;
}