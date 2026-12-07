import { useQuery } from '@tanstack/react-query';

import { useNetworks } from 'src/contexts/network-provider';
import * as assert from 'src/utils/assert';

type TApiTypes = {
  actor_types: { actor_type_id: number; label: string }[];
  curstate_actor_types: { actor_type_id: number; code_hash: string; singleton_state: object | null }[];
  sector_lifecycle_types: { lifecycle_id: number; label: string }[];
};

export type TTypes = {
  sectorLifecycleTypes: Map<number, string>;
};

export function useTypes() {
  const { selectedNetwork } = useNetworks();

  return useQuery<TTypes>({
    queryKey: ['useTypes', selectedNetwork.id],
    staleTime: Infinity,
    queryFn: async () => {
      const url = new URL('types', selectedNetwork.apiUrl);
      const response = await fetch(url);
      assert.ok(response.ok, `Failed to fetch 'types'.`);
      const result = (await response.json()) as TApiTypes;
      return {
        sectorLifecycleTypes: new Map(
          result.sector_lifecycle_types.map((t) => [t.lifecycle_id, t.label])
        ),
      };
    },
  });
}
