import { useQuery } from '@tanstack/react-query';

import { useNetworks } from 'src/contexts/network-provider';
import * as assert from 'src/utils/assert';

type TApiMeta = {
  state_base_for_epoch: number;
  state_base_for_unixtime: string;
  state_root: string;
  supply_max_afil: string;
  consensus_min_bytes: number;
  consensus_min_miners: number;
};

export type TMeta = {
  stateBaseForEpoch: number;
  stateBaseForUnixtime: string;
  stateRoot: string;
  supplyMaxAfil: string;
  consensusMinBytes: number;
  consensusMinMiners: number;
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
      return {
        stateBaseForEpoch: result.state_base_for_epoch,
        stateBaseForUnixtime: result.state_base_for_unixtime,
        stateRoot: result.state_root,
        supplyMaxAfil: result.supply_max_afil,
        consensusMinBytes: result.consensus_min_bytes,
        consensusMinMiners: result.consensus_min_miners,
      };
    },
    staleTime: Infinity,
  });
}
