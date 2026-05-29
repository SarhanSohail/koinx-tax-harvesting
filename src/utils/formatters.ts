export function formatINR(n: number): string {
  if (!isFinite(n)) return '₹0.00';
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';

  if (abs >= 1e7) {
    return `${sign}₹${(abs / 1e7).toFixed(2)}Cr`;
  }
  if (abs >= 1e5) {
    return `${sign}₹${(abs / 1e5).toFixed(2)}L`;
  }

  return (
    sign +
    '₹' +
    abs.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function formatSmall(n: number): string {
  const abs = Math.abs(n);
  if (abs === 0) return '0.00';
  if (abs < 1e-10) return n.toExponential(2);
  if (abs < 0.001) return n.toFixed(6);
  if (abs < 1) return n.toFixed(4);
  return n.toFixed(2);
}

export function formatHolding(n: number): string {
  const abs = Math.abs(n);
  if (abs === 0) return '0';
  if (abs < 1e-10) return n.toExponential(2);
  if (abs < 0.001) return n.toFixed(6);
  if (abs < 1) return n.toFixed(4);
  return n.toFixed(2);
}
