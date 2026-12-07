import { Navigate, useParams } from 'react-router-dom';

import { Card } from 'src/components/card';
import { CopyButton } from 'src/components/copy-button';
import { Label } from 'src/components/label';
import { ShareButton } from 'src/components/share-button';
import { useNetworks } from 'src/contexts/network-provider';
import { Layout } from 'src/layouts/common/styles';
import { useSector } from 'src/queries/useSector.ts';
import { useTypes } from 'src/queries/useTypes.ts';
import { ROUTES, getProviderSectorsLink, getSectorsByPieceLink, providerIdPattern, sectorIdPattern } from 'src/routes';
import { formatAttoFil } from 'src/utils/functions/format-attoFil.ts';
import { formatDate } from 'src/utils/functions/format-date.ts';
import { formatFileSize } from 'src/utils/functions/format-filesize.ts';
import { formatSectorSize } from 'src/utils/functions/format-sector-size.ts';

import * as SC from './styles';

export function SectorPage() {
  const { providerId, sectorId } = useParams<{
    providerId: typeof providerIdPattern;
    sectorId: typeof sectorIdPattern;
  }>();

  const { heightToDate } = useNetworks();

  if (!providerId || !sectorId) {
    return <Navigate to={ROUTES.INDEX} />;
  }

  const numericId = providerId.toLowerCase().startsWith('f0') ? providerId.slice(2) : providerId;
  const displayId = `f0${numericId}`;

  const { data, error, isLoading, isError, isSuccess } = useSector({ providerId, sectorId });
  const { data: types } = useTypes();

  return (
    <Layout as="main">
      <SC.DealInfoContainer>
        <SC.FirstRow>
          <SC.DealIdContainer>
            <SC.H2>Sector</SC.H2>
            <SC.DealId>Sector Number</SC.DealId>
            <SC.DealIdRow>
              <SC.H3>{sectorId}</SC.H3>
              <CopyButton copyValue={sectorId} />
              {isSuccess && <Label status={data.isAlive ? 'active' : 'terminated'} />}
            </SC.DealIdRow>
          </SC.DealIdContainer>
          <ShareButton link={window.location.href} />
        </SC.FirstRow>

        {isError ? (
          <>{error.message}</>
        ) : (
          <SC.SecondRow>
            <Card
              title="Provider ID"
              value={displayId}
              valueAsNode={
                <SC.Link to={getProviderSectorsLink(numericId)}>{displayId}</SC.Link>
              }
              copyButton
              loading={isLoading}
            />
            <Card
              title="Sector Number"
              value={sectorId}
              copyButton
              loading={isLoading}
            />
            <Card
              title="Piece CID"
              value={data?.pieceCid ?? '--'}
              valueAsNode={
                data?.pieceCid ? (
                  <SC.Link to={getSectorsByPieceLink(data.pieceCid)} title={data.pieceCid}>
                    {data.pieceCid}
                  </SC.Link>
                ) : '--'
              }
              copyButton
              loading={isLoading}
            />
            <Card
              title="Alive"
              value={data != null ? (data.isAlive ? 'Yes' : 'No') : '--'}
              loading={isLoading}
            />
            <Card
              title="Proving"
              value={data != null ? (data.isProving ? 'Yes' : 'No') : '--'}
              loading={isLoading}
            />
            <Card
              title="Proving Window"
              infoTooltip="Which of the 48 daily 30-minute windows (0–47) this sector submits its Proof-of-Spacetime in. Each window is 60 epochs (~30 min); the sector proves once every 2880 epochs (~24h)."
              value={data?.deadlineIdx != null ? `${data.deadlineIdx} / 47` : '--'}
              loading={isLoading}
            />
            <Card
              title="Scheduled Expiry"
              infoTooltip="Chain epoch at which this sector is scheduled to expire."
              value={data?.scheduledExpiryEpoch != null ? String(data.scheduledExpiryEpoch) : '--'}
              valueAsNode={
                data?.scheduledExpiryEpoch != null ? (
                  <div>
                    <div>{formatDate(heightToDate(data.scheduledExpiryEpoch))}</div>
                    <SC.SubValue>epoch {data.scheduledExpiryEpoch}</SC.SubValue>
                  </div>
                ) : '--'
              }
              loading={isLoading}
            />
            <Card
              title="Sector Size"
              value={formatSectorSize(data?.pieceLog2Size)}
              loading={isLoading}
            />
            <Card
              title="Raw Power"
              infoTooltip="Raw byte power contributed by this sector to the network."
              value={data != null ? formatFileSize(String(data.kibPower * 1024)) : '--'}
              loading={isLoading}
            />
            <Card
              title="Pledge"
              infoTooltip="Initial pledge collateral locked for this sector."
              value={formatAttoFil(data?.afilPledge)}
              loading={isLoading}
            />
            <Card
              title="Last State Change"
              infoTooltip="Lifecycle event and chain epoch of the most recent state change for this sector."
              value={data?.lifecycleEpoch ? String(data.lifecycleEpoch) : '--'}
              valueAsNode={
                data ? (
                  <div>
                    {data.lifecycleId > 0 && types?.sectorLifecycleTypes.get(data.lifecycleId) && (
                      <SC.EventTypeBadge style={{ marginBottom: 4 }}>
                        {`Sector ${types.sectorLifecycleTypes.get(data.lifecycleId)}`}
                      </SC.EventTypeBadge>
                    )}
                    {data.lifecycleEpoch ? (
                      <>
                        <div>{formatDate(heightToDate(data.lifecycleEpoch))}</div>
                        <SC.SubValue>epoch {data.lifecycleEpoch}</SC.SubValue>
                      </>
                    ) : '--'}
                  </div>
                ) : '--'
              }
              loading={isLoading}
            />
          </SC.SecondRow>
        )}
      </SC.DealInfoContainer>
    </Layout>
  );
}
