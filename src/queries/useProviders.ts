import { useInfiniteQuery } from '@tanstack/react-query';

import { useNetworks } from 'src/contexts/network-provider';
import * as assert from 'src/utils/assert';

type TApiProvider = {
  actor_id: number;
  owner_id: number;
  beneficiary_id: number;
  worker_id: number;
  post_cycle_offset_epochs: number;
  sectors_per_f04: number;
  kib_power_per_f04: number;
  afil_precommit: string;
  afil_pledge: string;
  afil_vesting: string;
  afil_fee_debt: string;
};

type TApiPage = {
  data: TApiProvider[];
  limit: number;
  offset: number;
};

export type TProvidersPage = {
  data: TProvider[];
  limit: number;
  offset: number;
};

export function mapProvider(item: TApiProvider): TProvider {
  return {
    actorId: item.actor_id,
    ownerId: item.owner_id,
    beneficiaryId: item.beneficiary_id,
    workerId: item.worker_id,
    postCycleOffsetEpochs: item.post_cycle_offset_epochs,
    sectorsPerF04: item.sectors_per_f04,
    kibPowerPerF04: item.kib_power_per_f04,
    afilPrecommit: item.afil_precommit,
    afilPledge: item.afil_pledge,
    afilVesting: item.afil_vesting,
    afilFeeDebt: item.afil_fee_debt,
  };
}

export function useProviders() {
  const { selectedNetwork } = useNetworks();

  return useInfiniteQuery<TProvidersPage>({
    queryKey: ['useProviders', selectedNetwork.id],
    queryFn: async ({ pageParam }) => {
      const url = new URL('providers', selectedNetwork.apiUrl);
      url.searchParams.set('limit', '30');
      url.searchParams.set('offset', String(pageParam));
      const response = await fetch(url);
      assert.ok(response.ok, "Failed to fetch 'providers'.");
      const result = (await response.json()) as TApiPage;
      return {
        data: result.data.map(mapProvider),
        limit: result.limit,
        offset: result.offset,
      };
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) =>
      lastPage.data.length === lastPage.limit
        ? lastPage.offset + lastPage.limit
        : undefined,
  });
}
