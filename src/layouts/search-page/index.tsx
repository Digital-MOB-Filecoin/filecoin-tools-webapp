import { useState } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';

import { CopyButton } from 'src/components/copy-button';
import { SectorsTable } from 'src/components/deals-table';
import { ShareButton } from 'src/components/share-button';
import { ToggleFilter } from 'src/components/toggle-filter';
import { Layout } from 'src/layouts/common/styles';
import { useProviderSectors } from 'src/queries/useProviderSectors.ts';
import { useSectorsByPiece } from 'src/queries/useSectorsByPiece.ts';
import { ROUTES } from 'src/routes';

import * as SC from './styles';

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';

  const isProviderId = /^(f0)?\d+$/i.test(q);
  const numericId = isProviderId ? (q.toLowerCase().startsWith('f0') ? q.slice(2) : q) : '';
  const displayId = isProviderId ? `f0${numericId}` : '';
  const decodedCid = isProviderId ? '' : decodeURIComponent(q);

  const [showTerminated, setShowTerminated] = useState(false);

  const pieceQuery = useSectorsByPiece({
    pieceCid: isProviderId ? undefined : decodedCid,
    includeInactive: showTerminated,
  });

  const providerQuery = useProviderSectors({
    providerId: isProviderId ? numericId : undefined,
    includeInactive: showTerminated,
  });

  const { data, status, isError, hasNextPage, fetchNextPage, isFetchingNextPage } = isProviderId
    ? providerQuery
    : pieceQuery;

  const isEmpty =
    status === 'success' && !showTerminated && (data?.pages[0]?.data.length ?? 0) === 0;

  const emptyContent = isEmpty ? (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <span>No active sectors found.</span>
      <SC.InactiveSearchButton variation="secondary" onClick={() => setShowTerminated(true)}>
        Search including terminated sectors
      </SC.InactiveSearchButton>
    </div>
  ) : undefined;

  if (!q) {
    return <Navigate to={ROUTES.INDEX} replace />;
  }

  return (
    <Layout as="main">
      <SC.SearchInfoContainer>
        <SC.FirstRow>
          <SC.IdContainer>
            {isProviderId ? (
              <>
                <SC.H2>Storage Provider</SC.H2>
                <SC.Subtitle>Provider ID</SC.Subtitle>
                <SC.IdRow>
                  <SC.H3>{displayId}</SC.H3>
                  <CopyButton copyValue={displayId} />
                </SC.IdRow>
              </>
            ) : (
              <>
                <SC.H2>Piece CID</SC.H2>
                <SC.Subtitle>Sectors storing this piece</SC.Subtitle>
                <SC.IdRow>
                  <SC.H3 style={{ wordBreak: 'break-all' }}>{decodedCid}</SC.H3>
                  <CopyButton copyValue={decodedCid} />
                </SC.IdRow>
              </>
            )}
          </SC.IdContainer>
          <ShareButton link={window.location.href} />
        </SC.FirstRow>

        <SC.TableContainer>
          <SectorsTable
            title="Sectors"
            pages={data?.pages}
            status={status}
            error={isError}
            emptyContent={emptyContent}
            hideColumns={isProviderId ? ['actorId'] : undefined}
            hasMore={hasNextPage}
            onLoadMore={() => fetchNextPage()}
            loadingMore={isFetchingNextPage}
            storageKey={isProviderId ? 'provider-sectors-columns' : undefined}
            filters={
              <ToggleFilter
                label="Show terminated sectors"
                checked={showTerminated}
                onChange={setShowTerminated}
              />
            }
          />
        </SC.TableContainer>
      </SC.SearchInfoContainer>
    </Layout>
  );
}
