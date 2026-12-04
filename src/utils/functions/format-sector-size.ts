export function formatSectorSize(log2Size?: number | null): string {
  if (log2Size == null || log2Size < 30) return '--';
  return `${2 ** (log2Size - 30)} GiB`;
}
