import { useQuery } from '@tanstack/react-query';

import { useNetworks } from 'src/contexts/network-provider';
import * as assert from 'src/utils/assert';
import { mapProvider } from './useProviders.ts';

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

export function useProvider({ providerId }: { providerId?: string }) {
  const { selectedNetwork } = useNetworks();

  return useQuery<TProvider>({
    enabled: !!providerId,
    queryKey: ['useProvider', providerId, selectedNetwork.id],
    queryFn: async () => {
      assert.ok(providerId, '"providerId" is required.');
      const numericId = providerId.toLowerCase().startsWith('f0')
        ? providerId.slice(2)
        : providerId;
      const path = `providers/${numericId}`;
      const url = new URL(path, selectedNetwork.apiUrl);
      const response = await fetch(url);
      assert.ok(response.ok, `Failed to fetch '${path}'.`);
      return mapProvider((await response.json()) as TApiProvider);
    },
  });
}
