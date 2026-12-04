const ONE_FIL = 1_000_000_000_000_000_000n;

export function formatAttoFil(value?: string): string {
  if (!value) return '--';
  try {
    const atto = BigInt(value);
    const fil = Number((atto * 10_000n) / ONE_FIL) / 10_000;
    return `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 4 }).format(fil)} FIL`;
  } catch {
    return '--';
  }
}
