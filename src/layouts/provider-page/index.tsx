import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';

import { Card } from 'src/components/card';
import { CopyButton } from 'src/components/copy-button';
import { SectorsTable } from 'src/components/deals-table';
import { Input } from 'src/components/input';
import { ShareButton } from 'src/components/share-button';
import { ToggleFilter } from 'src/components/toggle-filter';
import { Layout } from 'src/layouts/common/styles';
import { useProvider } from 'src/queries/useProvider.ts';
import { useProviderSectors } from 'src/queries/useProviderSectors.ts';
import { ROUTES, providerIdPattern } from 'src/routes';
import { formatAttoFil } from 'src/utils/functions/format-attoFil.ts';
import { formatFileSize } from 'src/utils/functions/format-filesize.ts';

import * as SC from './styles';

export function ProviderPage() {
  const { providerId } = useParams<{
    providerId: typeof providerIdPattern;
  }>();

  const [sectorIdInput, setSectorIdInput] = useState('');
  const [sectorIdFilter, setSectorIdFilter] = useState('');
  const [showTerminated, setShowTerminated] = useState(false);

  if (!providerId) {
    return <Navigate to={ROUTES.INDEX} />;
  }

  const numericId = providerId.toLowerCase().startsWith('f0') ? providerId.slice(2) : providerId;
  const displayId = `f0${numericId}`;

  const { data: provider, isLoading } = useProvider({ providerId });

  const {
    data,
    status,
    isError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useProviderSectors({
    providerId,
    sectorId: sectorIdFilter || undefined,
    includeInactive: showTerminated,
  });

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

  return (
    <Layout as="main">
      <SC.DealInfoContainer>
        <SC.FirstRow>
          <SC.DealIdContainer>
            <SC.H2>Storage Provider</SC.H2>
            <SC.DealId>Provider ID</SC.DealId>
            <SC.DealIdRow>
              <SC.H3>{displayId}</SC.H3>
              <CopyButton copyValue={displayId} />
            </SC.DealIdRow>
          </SC.DealIdContainer>
          <ShareButton link={window.location.href} />
        </SC.FirstRow>

        <SC.SecondRow>
          <Card
            title="Owner ID"
            value={provider ? `f0${provider.ownerId}` : '--'}
            copyButton
            loading={isLoading}
          />
          <Card
            title="Worker ID"
            value={provider ? `f0${provider.workerId}` : '--'}
            copyButton
            loading={isLoading}
          />
          <Card
            title="Beneficiary ID"
            value={provider ? `f0${provider.beneficiaryId}` : '--'}
            copyButton
            loading={isLoading}
          />
          <Card
            title="Sectors"
            infoTooltip="Sector count reported via the f04 built-in actor."
            value={provider != null ? String(provider.sectorsPerF04) : '--'}
            loading={isLoading}
          />
          <Card
            title="Raw Power"
            infoTooltip="Raw byte power reported via the f04 built-in actor."
            value={provider != null ? formatFileSize(String(provider.kibPowerPerF04 * 1024)) : '--'}
            loading={isLoading}
          />
          <Card
            title="Pledge"
            infoTooltip="Total locked pledge in FIL."
            value={formatAttoFil(provider?.afilPledge)}
            loading={isLoading}
          />
          <Card
            title="Vesting"
            infoTooltip="Vesting funds in FIL."
            value={formatAttoFil(provider?.afilVesting)}
            loading={isLoading}
          />
          <Card
            title="Precommit"
            infoTooltip="Locked precommit funds in FIL."
            value={formatAttoFil(provider?.afilPrecommit)}
            loading={isLoading}
          />
          <Card
            title="Fee Debt"
            infoTooltip="Accumulated fee debt in FIL."
            value={formatAttoFil(provider?.afilFeeDebt)}
            loading={isLoading}
          />
        </SC.SecondRow>

        <SC.TableContainer>
          <SectorsTable
            title="Sectors"
            pages={data?.pages}
            status={status}
            error={isError}
            hideColumns={['actorId']}
            emptyContent={emptyContent}
            hasMore={hasNextPage}
            onLoadMore={() => fetchNextPage()}
            loadingMore={isFetchingNextPage}
            storageKey="provider-sectors-columns"
            filters={
              <>
                <Input
                  placeholder="Sector number"
                  value={sectorIdInput}
                  onChange={(e) => setSectorIdInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && setSectorIdFilter(sectorIdInput)}
                  inputMode="numeric"
                  pattern="[0-9]*"
                />
                <ToggleFilter
                  label="Include terminated sectors"
                  checked={showTerminated}
                  onChange={setShowTerminated}
                />
              </>
            }
          />
        </SC.TableContainer>
      </SC.DealInfoContainer>
    </Layout>
  );
}
