import { ReactNode } from 'react';

import { ColumnPicker } from 'src/components/column-picker';
import { CopyButton } from 'src/components/copy-button';
import { Label } from 'src/components/label';
import { Table } from 'src/components/table';
import { useColumnVisibility } from 'src/hooks/useColumnVisibility';
import { getProviderSectorsLink, getSectorLink, getSectorsByPieceLink } from 'src/routes';
import { formatAttoFil } from 'src/utils/functions/format-attoFil.ts';
import { formatFileSize } from 'src/utils/functions/format-filesize.ts';
import { formatSectorSize } from 'src/utils/functions/format-sector-size.ts';

import * as SC from './styles.ts';

type ColumnKey = 'actorId' | 'sectorId' | 'pieceCid' | 'sectorSize' | 'isAlive' | 'kibPower' | 'afilPledge';

const ALL_COLUMNS: { id: ColumnKey; label: string }[] = [
  { id: 'actorId', label: 'Provider ID' },
  { id: 'sectorId', label: 'Sector Number' },
  { id: 'pieceCid', label: 'Piece CID' },
  { id: 'sectorSize', label: 'Sector Size' },
  { id: 'isAlive', label: 'State' },
  { id: 'kibPower', label: 'Raw Power / Sector' },
  { id: 'afilPledge', label: 'Pledge / Sector' },
];

interface Props {
  pages?: { data: TSector[] }[];
  status: 'error' | 'success' | 'pending';
  error: boolean;
  title: string;
  filters?: ReactNode;
  emptyContent?: ReactNode;
  hideColumns?: ColumnKey[];
  hasMore?: boolean;
  onLoadMore?: () => void;
  loadingMore?: boolean;
  storageKey?: string;
}

export function SectorsTable({
  pages,
  status,
  error,
  title,
  filters,
  emptyContent,
  hideColumns = [],
  hasMore,
  onLoadMore,
  loadingMore,
  storageKey,
}: Props) {
  const eligibleColumns = ALL_COLUMNS.filter((c) => !hideColumns.includes(c.id));

  const { visibility, toggle } = useColumnVisibility(
    storageKey ?? '__sectors_table_noop__',
    eligibleColumns.map((c) => c.id)
  );

  const visibleColumns = storageKey
    ? eligibleColumns.filter((c) => visibility[c.id] !== false)
    : eligibleColumns;

  const mapRow = (item: TSector) => ({
    id: `${item.actorId}-${item.sectorId}`,
    actorId: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <SC.Link to={getProviderSectorsLink(item.actorId)} className="text-overflow">
          f0{item.actorId}
        </SC.Link>
        <CopyButton copyValue={`f0${item.actorId}`} />
      </div>
    ),
    sectorId: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <SC.Link to={getSectorLink(item.actorId, item.sectorId)} className="text-overflow">
          {item.sectorId}
        </SC.Link>
        <CopyButton copyValue={item.sectorId} />
      </div>
    ),
    pieceCid: item.pieceId >= -100 && item.pieceId <= 0 ? (
      <span style={{ color: 'inherit', opacity: 0.5 }}>Empty sector</span>
    ) : item.pieceCid ? (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <SC.Link to={getSectorsByPieceLink(item.pieceCid)} className="text-overflow" title={item.pieceCid}>
          {item.pieceCid.length > 16
            ? `${item.pieceCid.slice(0, 10)}…${item.pieceCid.slice(-6)}`
            : item.pieceCid}
        </SC.Link>
        <CopyButton copyValue={item.pieceCid} />
      </div>
    ) : '—',
    sectorSize: formatSectorSize(item.pieceLog2Size),
    isAlive: <Label status={item.isAlive && item.isProving ? 'active' : item.isAlive ? 'not-proving' : 'terminated'} />,
    kibPower: formatFileSize(String(item.kibPower * 1024)),
    afilPledge: formatAttoFil(item.afilPledge),
  });

  const rows = pages?.map((page, i) => ({
    page: i + 1,
    data: page.data.map(mapRow),
  }));

  const columnPickerEl = storageKey ? (
    <ColumnPicker
      columns={eligibleColumns}
      visibility={visibility}
      onToggle={(id) => toggle(id as ColumnKey)}
    />
  ) : null;

  const combinedFilters =
    columnPickerEl || filters ? (
      <SC.FiltersRow>
        {columnPickerEl}
        {filters}
      </SC.FiltersRow>
    ) : undefined;

  return (
    <Table
      status={status}
      error={error}
      title={title}
      columns={visibleColumns.map((c) => ({ id: c.id, title: c.label }))}
      rows={rows}
      filters={combinedFilters}
      emptyContent={emptyContent}
      onLoadMore={onLoadMore}
      hasMore={hasMore}
      loadingMore={loadingMore}
    />
  );
}
