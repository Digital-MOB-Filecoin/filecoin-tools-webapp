import { useQuery } from '@tanstack/react-query';

import * as assert from 'src/utils/assert';

import { useNetworks } from 'src/contexts/network-provider';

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

type TApiResponse = {
  provider: TApiProvider | null;
  sector: TApiSector;
};

export function useSector({
  providerId,
  sectorId,
}: {
  providerId?: string;
  sectorId?: string;
}) {
  const { selectedNetwork } = useNetworks();

  return useQuery<{ sector: TSector; provider: TProvider | null }>({
    enabled: !!providerId && !!sectorId,
    queryKey: ['useSector', providerId, sectorId, selectedNetwork.id],
    queryFn: async () => {
      assert.ok(providerId, '"providerId" is required.');
      assert.ok(sectorId, '"sectorId" is required.');

      const numericId = providerId.toLowerCase().startsWith('f0')
        ? providerId.slice(2)
        : providerId;

      const path = `providers/${numericId}/sectors/${sectorId}`;
      const url = new URL(path, selectedNetwork.apiUrl);

      const response = await fetch(url);
      assert.ok(response.ok, `Failed to fetch '${path}'.`);

      const result = (await response.json()) as TApiResponse;
      const item = result.sector;
      const p = result.provider;

      return {
        sector: {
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
        },
        provider: p ? {
          actorId: p.actor_id,
          ownerId: p.owner_id,
          beneficiaryId: p.beneficiary_id,
          workerId: p.worker_id,
          postCycleOffsetEpochs: p.post_cycle_offset_epochs,
          sectorsPerF04: p.sectors_per_f04,
          kibPowerPerF04: p.kib_power_per_f04,
          afilPrecommit: p.afil_precommit,
          afilPledge: p.afil_pledge,
          afilVesting: p.afil_vesting,
          afilFeeDebt: p.afil_fee_debt,
        } : null,
      };
    },
  });
}
