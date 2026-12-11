import { useInfiniteQuery } from '@tanstack/react-query';

import { useNetworks } from 'src/contexts/network-provider';
import * as assert from 'src/utils/assert';

type TApiSector = {
  actor_id: number;
  sector_id: number;
  piece_id: number;
  piece_cid: string;
  piece_log2_size: number;
  lifecycle_id: number;
  is_alive: boolean;
  proving_state: number;
  is_proving: boolean;
  deadline_idx: number | null;
  scheduled_expiry_epoch: number | null;
  kib_power: number;
  afil_pledge: string;
  lifecycle_epoch: number;
};

type TApiPage = {
  data: TApiSector[];
  limit: number;
  offset: number;
};

export type TPage = {
  data: TSector[];
  limit: number;
  offset: number;
};

function mapSector(item: TApiSector): TSector {
  return {
    actorId: item.actor_id,
    sectorId: item.sector_id,
    pieceId: item.piece_id,
    pieceCid: item.piece_cid,
    pieceLog2Size: item.piece_log2_size,
    lifecycleId: item.lifecycle_id,
    isAlive: item.is_alive,
    provingState: item.proving_state,
    isProving: item.is_proving,
    deadlineIdx: item.deadline_idx,
    scheduledExpiryEpoch: item.scheduled_expiry_epoch,
    kibPower: item.kib_power,
    afilPledge: item.afil_pledge,
    lifecycleEpoch: item.lifecycle_epoch,
  };
}

export function useProviderSectors({
  providerId,
  sectorId,
  includeInactive = false,
}: {
  providerId?: string;
  sectorId?: string;
  includeInactive?: boolean;
}) {
  const { selectedNetwork } = useNetworks();

  return useInfiniteQuery<TPage>({
    enabled: !!providerId,
    queryKey: ['useProviderSectors', providerId, sectorId, includeInactive, selectedNetwork.id],
    queryFn: async ({ pageParam }) => {
      assert.ok(providerId, '"providerId" is required.');
      const numericId = providerId.toLowerCase().startsWith('f0')
        ? providerId.slice(2)
        : providerId;
      const path = `providers/${numericId}/sectors`;
      const url = new URL(path, selectedNetwork.apiUrl);
      url.searchParams.set('limit', '30');
      url.searchParams.set('offset', String(pageParam));
      if (sectorId) url.searchParams.set('sector_id', sectorId);
      if (includeInactive) url.searchParams.set('include_inactive', 'true');
      const response = await fetch(url);
      assert.ok(response.ok, `Failed to fetch '${path}'.`);
      const result = (await response.json()) as TApiPage;
      return {
        data: result.data.map(mapSector),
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
