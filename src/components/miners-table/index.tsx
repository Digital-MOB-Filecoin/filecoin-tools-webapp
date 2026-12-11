import { ColumnPicker } from 'src/components/column-picker';
import { CopyButton } from 'src/components/copy-button';
import { Table } from 'src/components/table';
import { useColumnVisibility } from 'src/hooks/useColumnVisibility';
import { getProviderSectorsLink } from 'src/routes';
import { formatAttoFil } from 'src/utils/functions/format-attoFil.ts';
import { formatFileSize } from 'src/utils/functions/format-filesize.ts';

import * as SC from './styles.ts';

type ColumnKey = 'actorId' | 'sectors' | 'power' | 'pledge' | 'feeDebt';

const ALL_COLUMNS: { id: ColumnKey; label: string }[] = [
  { id: 'actorId', label: 'Provider ID' },
  { id: 'sectors', label: 'Sectors' },
  { id: 'power', label: 'Raw Power' },
  { id: 'pledge', label: 'Pledge' },
  { id: 'feeDebt', label: 'Fee Debt' },
];

interface Props {
  pages?: { data: TProvider[] }[];
  status: 'error' | 'success' | 'pending';
  error: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  loadingMore?: boolean;
}

export function MinersTable({ pages, status, error, hasMore, onLoadMore, loadingMore }: Props) {
  const { visibility, toggle } = useColumnVisibility(
    'miners-columns',
    ALL_COLUMNS.map((c) => c.id)
  );

  const visibleColumns = ALL_COLUMNS.filter((c) => visibility[c.id] !== false);

  const mapRow = (item: TProvider) => ({
    id: item.actorId,
    actorId: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <SC.Link to={getProviderSectorsLink(item.actorId)} className="text-overflow">
          f0{item.actorId}
        </SC.Link>
        <CopyButton copyValue={`f0${item.actorId}`} />
      </div>
    ),
    sectors: item.sectorsPerF04.toLocaleString(),
    power: formatFileSize(String(item.kibPowerPerF04 * 1024)),
    pledge: formatAttoFil(item.afilPledge),
    feeDebt: formatAttoFil(item.afilFeeDebt),
  });

  const rows = pages?.map((page, i) => ({
    page: i + 1,
    data: page.data.map(mapRow),
  }));

  const filters = (
    <SC.FiltersRow>
      <ColumnPicker
        columns={ALL_COLUMNS}
        visibility={visibility}
        onToggle={(id) => toggle(id as ColumnKey)}
      />
    </SC.FiltersRow>
  );

  return (
    <Table
      title="Miners"
      status={status}
      error={error}
      columns={visibleColumns.map((c) => ({ id: c.id, title: c.label }))}
      rows={rows}
      filters={filters}
      onLoadMore={onLoadMore}
      hasMore={hasMore}
      loadingMore={loadingMore}
    />
  );
}
