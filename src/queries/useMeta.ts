import { useQuery } from '@tanstack/react-query';

import { useNetworks } from 'src/contexts/network-provider';
import * as assert from 'src/utils/assert';

type TApiMeta = {
  schema_version: unknown;
  state: unknown;
  state_base_of_epoch: number;
};

export type TMeta = {
  stateBaseOfEpoch: number;
};

export function useMeta() {
  const { selectedNetwork } = useNetworks();

  return useQuery<TMeta>({
    queryKey: ['useMeta', selectedNetwork.id],
    queryFn: async () => {
      const url = new URL('meta', selectedNetwork.apiUrl);
      const response = await fetch(url);
      assert.ok(response.ok, "Failed to fetch 'meta'.");
      const result = (await response.json()) as TApiMeta;
      return { stateBaseOfEpoch: result.state_base_of_epoch };
    },
    staleTime: Infinity,
  });
}
