import { CopyButton } from 'src/components/copy-button';
import { Table } from 'src/components/table';
import { getProviderSectorsLink } from 'src/routes';
import { formatAttoFil } from 'src/utils/functions/format-attoFil.ts';
import { formatFileSize } from 'src/utils/functions/format-filesize.ts';

import * as SC from './styles.ts';

const COLUMNS = [
  { id: 'actorId', title: 'Provider ID' },
  { id: 'sectors', title: 'Sectors' },
  { id: 'power', title: 'Raw Power' },
  { id: 'pledge', title: 'Pledge' },
  { id: 'feeDebt', title: 'Fee Debt' },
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

  return (
    <Table
      title="Miners"
      status={status}
      error={error}
      columns={COLUMNS}
      rows={rows}
      onLoadMore={onLoadMore}
      hasMore={hasMore}
      loadingMore={loadingMore}
    />
  );
}
