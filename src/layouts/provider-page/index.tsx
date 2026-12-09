import { Navigate, useParams } from 'react-router-dom';

import { Card } from 'src/components/card';
import { CopyButton } from 'src/components/copy-button';
import { ShareButton } from 'src/components/share-button';
import { Layout } from 'src/layouts/common/styles';
import { useProvider } from 'src/queries/useProvider.ts';
import { ROUTES, providerIdPattern } from 'src/routes';
import { formatAttoFil } from 'src/utils/functions/format-attoFil.ts';
import { formatFileSize } from 'src/utils/functions/format-filesize.ts';

import * as SC from './styles';

export function ProviderPage() {
  const { providerId } = useParams<{
    providerId: typeof providerIdPattern;
  }>();

  if (!providerId) {
    return <Navigate to={ROUTES.INDEX} />;
  }

  const numericId = providerId.toLowerCase().startsWith('f0') ? providerId.slice(2) : providerId;
  const displayId = `f0${numericId}`;

  const { data: provider, isLoading } = useProvider({ providerId });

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
            infoTooltip="Total locked pledge in attoFIL."
            value={formatAttoFil(provider?.afilPledge)}
            loading={isLoading}
          />
          <Card
            title="Vesting"
            infoTooltip="Vesting funds in attoFIL."
            value={formatAttoFil(provider?.afilVesting)}
            loading={isLoading}
          />
          <Card
            title="Precommit"
            infoTooltip="Locked precommit funds in attoFIL."
            value={formatAttoFil(provider?.afilPrecommit)}
            loading={isLoading}
          />
          <Card
            title="Fee Debt"
            infoTooltip="Accumulated fee debt in attoFIL."
            value={formatAttoFil(provider?.afilFeeDebt)}
            loading={isLoading}
          />
        </SC.SecondRow>
      </SC.DealInfoContainer>
    </Layout>
  );
}
