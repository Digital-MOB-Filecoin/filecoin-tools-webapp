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

const W_POST_PROVING_PERIOD = 2880;
const W_POST_CHALLENGE_WINDOW = 60;

function nextDeadlineEpoch(currentEpoch: number, offset: number, deadlineIdx: number): number {
  const periodsElapsed = Math.floor((currentEpoch - offset) / W_POST_PROVING_PERIOD);
  const periodStart = periodsElapsed * W_POST_PROVING_PERIOD + offset;
  const open = periodStart + deadlineIdx * W_POST_CHALLENGE_WINDOW;
  return open > currentEpoch ? open : open + W_POST_PROVING_PERIOD;
}

export function SectorPage() {
  const { providerId, sectorId } = useParams<{
    providerId: typeof providerIdPattern;
    sectorId: typeof sectorIdPattern;
  }>();

  const { heightToDate, dateToHeight } = useNetworks();

  if (!providerId || !sectorId) {
    return <Navigate to={ROUTES.INDEX} />;
  }

  const numericId = providerId.toLowerCase().startsWith('f0') ? providerId.slice(2) : providerId;
  const displayId = `f0${numericId}`;

  const { data, error, isLoading, isError, isSuccess } = useSector({ providerId, sectorId });
  const { data: types } = useTypes();

  const sector = data?.sector ?? null;
  const provider = data?.provider ?? null;

  const proveDeadlineEpoch =
    sector?.deadlineIdx != null && provider != null
      ? (() => {
          const current = dateToHeight(new Date());
          return current != null
            ? nextDeadlineEpoch(current, provider.postCycleOffsetEpochs, sector.deadlineIdx!)
            : null;
        })()
      : null;

  return (
    <Layout as="main">
      <SC.DealInfoContainer>
        <SC.FirstRow>
          <SC.DealIdContainer>
            <SC.H2>Sector</SC.H2>
            <SC.DealIdRow>
              <SC.DealId>Provider</SC.DealId>
              <SC.Link to={getProviderSectorsLink(numericId)}>{displayId}</SC.Link>
              <CopyButton copyValue={displayId} />
              <SC.DealId style={{ marginLeft: 8 }}>Sector Number</SC.DealId>
              <SC.H3>{sectorId}</SC.H3>
              <CopyButton copyValue={sectorId} />
              {isSuccess && <Label status={sector!.isAlive && sector!.isProving ? 'active' : sector!.isAlive ? 'not-proving' : 'terminated'} />}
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
              value={sector?.pieceCid ?? '--'}
              valueAsNode={
                sector != null && sector.pieceId >= -100 && sector.pieceId <= 0 ? (
                  <span style={{ opacity: 0.5 }}>Empty sector</span>
                ) : sector?.pieceCid ? (
                  <SC.Link to={getSectorsByPieceLink(sector.pieceCid)} title={sector.pieceCid}>
                    {sector.pieceCid}
                  </SC.Link>
                ) : '--'
              }
              copyButton={!(sector != null && sector.pieceId >= -100 && sector.pieceId <= 0)}
              loading={isLoading}
            />
            <Card
              title="Alive"
              value={sector != null ? (sector.isAlive ? 'Yes' : 'No') : '--'}
              loading={isLoading}
            />
            <Card
              title="Proving"
              value={sector != null ? (sector.isProving ? 'Yes' : 'No') : '--'}
              loading={isLoading}
            />
            <Card
              title="Prove Deadline"
              infoTooltip="Next epoch at which this sector must submit a Proof-of-Spacetime, computed from the provider's post cycle offset and this sector's deadline window."
              value={proveDeadlineEpoch != null ? String(proveDeadlineEpoch) : '--'}
              valueAsNode={
                proveDeadlineEpoch != null ? (
                  <div>
                    <div>{formatDate(heightToDate(proveDeadlineEpoch))}</div>
                    <SC.SubValue>epoch {proveDeadlineEpoch}</SC.SubValue>
                  </div>
                ) : '--'
              }
              loading={isLoading}
            />
            <Card
              title="Scheduled Expiry"
              infoTooltip="Chain epoch at which this sector is scheduled to expire."
              value={sector?.scheduledExpiryEpoch != null ? String(sector.scheduledExpiryEpoch) : '--'}
              valueAsNode={
                sector?.scheduledExpiryEpoch != null ? (
                  <div>
                    <div>{formatDate(heightToDate(sector.scheduledExpiryEpoch))}</div>
                    <SC.SubValue>epoch {sector.scheduledExpiryEpoch}</SC.SubValue>
                  </div>
                ) : '--'
              }
              loading={isLoading}
            />
            <Card
              title="Sector Size"
              value={formatSectorSize(sector?.pieceLog2Size)}
              loading={isLoading}
            />
            <Card
              title="Raw Power"
              infoTooltip="Raw byte power contributed by this sector to the network."
              value={sector != null ? formatFileSize(String(sector.kibPower * 1024)) : '--'}
              loading={isLoading}
            />
            <Card
              title="Pledge"
              infoTooltip="Initial pledge collateral locked for this sector."
              value={formatAttoFil(sector?.afilPledge)}
              loading={isLoading}
            />
            <Card
              title="Last State Change"
              infoTooltip="Lifecycle event and chain epoch of the most recent state change for this sector."
              value={sector?.lifecycleEpoch ? String(sector.lifecycleEpoch) : '--'}
              valueAsNode={
                sector ? (
                  <div>
                    {sector.lifecycleId > 0 && types?.sectorLifecycleTypes.get(sector.lifecycleId) && (
                      <SC.EventTypeBadge style={{ marginBottom: 4 }}>
                        {`Sector ${types.sectorLifecycleTypes.get(sector.lifecycleId)}`}
                      </SC.EventTypeBadge>
                    )}
                    {sector.lifecycleEpoch ? (
                      <>
                        <div>{formatDate(heightToDate(sector.lifecycleEpoch))}</div>
                        <SC.SubValue>epoch {sector.lifecycleEpoch}</SC.SubValue>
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
